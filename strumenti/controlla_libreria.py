"""Controllo automatico della libreria "Laboratorio elettrico (IT)" per QElectroTech.

Uso:
    python controlla_libreria.py <cartella 1_LabElettrico> [qet_labels.xml]

Le segnalazioni sono divise in ERRORI (bloccanti: codice di uscita 1) e NOTE
(informative: per esempio testi fuori dal riquadro, che QElectroTech accetta).
Il controllo e' strutturale: non verifica che i simboli siano corretti dal punto
di vista elettrico (numerazioni, passo dei poli, ecc.).
"""
import collections
import glob
import os
import re
import sys
import xml.etree.ElementTree as ET

LINK_TYPES = {'simple', 'master', 'slave', 'terminal', 'thumbnail', 'next_report', 'previous_report'}
RE_UUID = re.compile(r'^\{?[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}\}?$')
# simboli senza sigla/morsetti per natura (viste frontali, montaggio, unifilari)
SENZA_SIGLA = re.compile(r'Fronte_quadro|Montaggio|14_Unifilari|Centralini')
TESTI = ('text', 'dynamic_text', 'input')

errori, note = [], []


def err(f, m): errori.append('%s: %s' % (f, m))
def nota(f, m): note.append('%s: %s' % (f, m))


def num(v, cosa):
    try:
        x = float(v)
    except (TypeError, ValueError):
        raise ValueError('%s non numerico (%r)' % (cosa, v))
    if x != x or x in (float('inf'), float('-inf')):
        raise ValueError('%s non valido (%r)' % (cosa, v))
    return x


def uuid_norm(u):
    return u.strip('{}').lower()


def controlla_cartelle(root):
    for d, ds, fs in os.walk(root):
        rel = os.path.relpath(d, root)
        if 'qet_directory' not in fs:
            err(rel, 'cartella senza qet_directory')
            continue
        try:
            r = ET.parse(os.path.join(d, 'qet_directory')).getroot()
        except Exception as e:
            err(rel, 'qet_directory illeggibile: %s' % e)
            continue
        if r.tag != 'qet-directory':
            err(rel, 'qet_directory con radice %r invece di qet-directory' % r.tag)
        if not [n for n in r.iter('name') if n.get('lang') == 'it' and (n.text or '').strip()]:
            err(rel, 'cartella senza nome italiano')


def controlla_elemento(f, rel, uuids, stats):
    r = ET.parse(f).getroot()
    if r.tag != 'definition':
        err(rel, 'radice %r invece di definition' % r.tag)
        return
    W, H = num(r.get('width'), 'width'), num(r.get('height'), 'height')
    hx, hy = num(r.get('hotspot_x'), 'hotspot_x'), num(r.get('hotspot_y'), 'hotspot_y')
    if W <= 0 or H <= 0:
        err(rel, 'larghezza/altezza non positive (%g x %g)' % (W, H))
    elif W % 10 or H % 10:
        err(rel, 'larghezza/altezza non multiple di 10 (%g x %g)' % (W, H))
    u = r.find('uuid')
    uid = u.get('uuid') if u is not None else None
    if not uid:
        err(rel, 'manca uuid')
    elif not RE_UUID.match(uid):
        err(rel, 'uuid non valido %r' % uid)
    elif uuid_norm(uid) in uuids:
        err(rel, 'uuid uguale a ' + uuids[uuid_norm(uid)])
    else:
        uuids[uuid_norm(uid)] = rel
    names = {n.get('lang'): (n.text or '').strip() for n in r.iter('name')}
    if not names.get('it'):
        err(rel, 'manca il nome italiano')
    lt = r.get('link_type', 'simple')
    stats['link_' + lt] += 1
    if lt not in LINK_TYPES:
        err(rel, 'link_type sconosciuto %r' % lt)
    kinds = {k.get('name'): k.text for k in r.iter('kindInformation')}
    if lt == 'slave':
        if kinds.get('type') not in ('simple', 'power', 'delayOn', 'delayOff', 'delayOnOff'):
            err(rel, 'contatto: tipo %r' % kinds.get('type'))
        if kinds.get('state') not in ('NO', 'NC', 'SW'):
            err(rel, 'contatto: stato %r' % kinds.get('state'))
    if lt == 'master' and kinds.get('type') not in ('coil', 'protection', 'commutator'):
        err(rel, 'comando: tipo %r' % kinds.get('type'))
    desc = r.find('description')
    if desc is None:
        err(rel, 'manca description')
        return
    terms = list(desc.iter('terminal'))
    pos = collections.Counter()
    tuu = []
    for t in terms:
        x, y = num(t.get('x'), 'x del morsetto'), num(t.get('y'), 'y del morsetto')
        if x % 10 or y % 10:
            err(rel, 'morsetto fuori griglia (%g,%g)' % (x, y))
        if not (-hx <= x <= W - hx and -hy <= y <= H - hy):
            err(rel, 'morsetto fuori dal riquadro (%g,%g)' % (x, y))
        if t.get('orientation') not in ('n', 's', 'e', 'w'):
            err(rel, 'morsetto senza orientamento (%g,%g)' % (x, y))
        pos[(x, y)] += 1
        tu = t.get('uuid')
        if not tu:
            err(rel, 'morsetto senza uuid (%g,%g)' % (x, y))
        elif not RE_UUID.match(tu):
            err(rel, 'uuid del morsetto non valido %r' % tu)
        else:
            tuu.append(uuid_norm(tu))
    for p, c in pos.items():
        if c > 1:
            err(rel, 'due morsetti nello stesso punto %s' % (p,))
    if len(tuu) != len(set(tuu)):
        err(rel, 'uuid dei morsetti ripetuti')
    lab = [t for t in desc.iter('dynamic_text')
           if t.get('text_from') == 'ElementInfo' and t.findtext('info_name') == 'label']
    speciale = SENZA_SIGLA.search(rel) or lt == 'thumbnail'
    if terms and not lab and not speciale and 'sorgente' not in rel:
        err(rel, 'nessun testo per la sigla')
    if len(lab) > 1:
        nota(rel, '%d testi per la sigla' % len(lab))
    if not terms:
        stats['senza_morsetti'] += 1
        if not speciale:
            err(rel, 'nessun morsetto')
    # ingombro del disegno dentro il riquadro (margine 2 px)
    x0, x1, y0, y1 = -hx - 2, W - hx + 2, -hy - 2, H - hy + 2
    for e in desc:
        xs, ys = [], []
        for k in ('x', 'x1', 'x2'):
            if e.get(k) is not None: xs.append(num(e.get(k), k))
        for k in ('y', 'y1', 'y2'):
            if e.get(k) is not None: ys.append(num(e.get(k), k))
        if e.tag in ('rect', 'ellipse', 'arc') and xs and ys:
            xs.append(xs[0] + num(e.get('width', 0), 'width'))
            ys.append(ys[0] + num(e.get('height', 0), 'height'))
        if e.tag == 'circle' and xs and ys:
            dmt = num(e.get('diameter', 0), 'diameter')
            xs.append(xs[0] + dmt); ys.append(ys[0] + dmt)
        if e.tag == 'polygon':
            i = 1
            while e.get('x%d' % i) is not None:
                xs.append(num(e.get('x%d' % i), 'x%d' % i)); ys.append(num(e.get('y%d' % i), 'y%d' % i)); i += 1
        fuori = [a for a in xs if not x0 <= a <= x1] + [b for b in ys if not y0 <= b <= y1]
        if fuori and e.tag != 'terminal':
            m = 'disegno fuori riquadro (%s)' % e.tag
            (nota if e.tag in TESTI else err)(rel, m)


def controlla_sigle(labels, root):
    try:
        r = ET.parse(labels).getroot()
    except Exception as e:
        err('qet_labels.xml', 'XML non valido: %s' % e)
        return
    if r.tag != 'labels':
        err('qet_labels.xml', 'radice %r invece di labels' % r.tag)
    nome = os.path.basename(os.path.normpath(root))
    top = [c for c in r.findall('category') if c.get('name') == nome]
    if len(top) != 1:
        err('qet_labels.xml', '%d categorie %r (ne serve una)' % (len(top), nome))
        return

    def visita(cat, d, rel):
        figli = cat.findall('category')
        nomi = [c.get('name') for c in figli]
        for n, k in collections.Counter(nomi).items():
            if k > 1: err('qet_labels.xml', 'categoria ripetuta %s/%s' % (rel, n))
        sotto = sorted(x for x in os.listdir(d) if os.path.isdir(os.path.join(d, x)))
        for s in sotto:
            if s not in nomi: err('qet_labels.xml', 'manca la categoria per la cartella %s/%s' % (rel, s))
        for c in figli:
            n = c.get('name')
            if n not in sotto:
                err('qet_labels.xml', 'categoria %s/%s senza cartella' % (rel, n))
            else:
                visita(c, os.path.join(d, n), rel + '/' + n)
    visita(top[0], root, nome)


def main():
    if len(sys.argv) < 2:
        print(__doc__); sys.exit(2)
    root = sys.argv[1].rstrip('/\\')
    if not os.path.isdir(root):
        print('ERRORE: la cartella %r non esiste' % root); sys.exit(1)
    stats = collections.Counter()
    uuids = {}
    controlla_cartelle(root)
    for f in sorted(glob.glob(os.path.join(root, '**', '*.elmt'), recursive=True)):
        stats['elementi'] += 1
        rel = os.path.relpath(f, root)
        try:
            controlla_elemento(f, rel, uuids, stats)
        except ET.ParseError as e:
            err(rel, 'XML non valido: %s' % e)
        except ValueError as e:
            err(rel, str(e))
    if stats['elementi'] == 0:
        err(root, 'nessun simbolo trovato')
    if len(sys.argv) > 2:
        controlla_sigle(sys.argv[2], root)
    print(dict(stats))
    if note:
        print('\nNOTE (%d, non bloccanti):' % len(note))
        for r in note: print('  ' + r)
    if errori:
        print('\nERRORI (%d):' % len(errori))
        for r in errori: print('  ' + r)
    print('\nRISULTATO: %d errori, %d note su %d simboli' % (len(errori), len(note), stats['elementi']))
    sys.exit(1 if errori else 0)


if __name__ == '__main__':
    main()

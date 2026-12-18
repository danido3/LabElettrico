#!/usr/bin/env python3
"""Ripara i difetti tipici dei simboli presi da altre librerie (raccolte aggiuntive).

Uso: python ripara_simboli.py <cartella elements> [--prova]   (i simboli didattici di 00_Generici e dei trainer non vengono toccati)
     --prova  non scrive nulla, dice solo cosa cambierebbe

Per ogni file .elmt:
  - morsetti sulla griglia di 10 px: il morsetto va al punto libero della griglia
    piu' vicino e un tratto di linea lo ricollega al punto in cui era disegnato;
  - due morsetti nello stesso punto: il secondo va al punto libero piu' vicino;
  - UUID mancanti (simbolo e morsetti) o ripetuti tra simboli: nuovi UUID stabili;
  - archi con larghezza o altezza negativa: raddrizzati; nulli: tolti;
  - riquadro (width, height, hotspot) allargato fino a contenere tutto il disegno,
    con larghezza e altezza multiple di 10;
  - testo della sigla aggiunto ai simboli con morsetti che non lo hanno;
  - testi ElementInfo senza info_name: diventano il testo della sigla (o vengono tolti);
  - bobine/comandi (master) senza tipo: tipo "coil".
Le coordinate del disegno non cambiano, quindi i simboli gia' usati negli schemi
restano al loro posto.
"""
import math, os, re, sys, uuid, collections
import xml.etree.ElementTree as ET

NS = uuid.UUID('5d7c6a0e-4f3b-5b8e-9c1d-2a6b8e4f0c11')
STILE_LINEA = 'line-style:normal;line-weight:normal;filling:none;color:black'
RE_UUID = re.compile(r'^\{?[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}\}?$')
def CL_didattico(rel):
    """simboli didattici (cartelle 00_Generici e trainer): hanno il loro controllo e non si toccano"""
    parti = rel.replace(os.sep, '/').split('/')
    return '00_Generici' in parti or '5_Trainer_laboratorio' in parti
DIREZ = {'n': (0, -1), 's': (0, 1), 'e': (1, 0), 'w': (-1, 0)}


def nuovo_uuid(*parti):
    return '{%s}' % uuid.uuid5(NS, '/'.join(parti))


def f(v, d=0.0):
    try:
        return float(v)
    except (TypeError, ValueError):
        return d


def fmt(v):
    return ('%g' % round(v, 4))


def ingombro(desc):
    """Rettangolo che contiene disegno e morsetti (i testi non contano)."""
    xs, ys = [], []
    for e in desc:
        t = e.tag
        if t == 'line':
            xs += [f(e.get('x1')), f(e.get('x2'))]; ys += [f(e.get('y1')), f(e.get('y2'))]
        elif t in ('rect', 'ellipse', 'arc'):
            x, y, w, h = f(e.get('x')), f(e.get('y')), f(e.get('width')), f(e.get('height'))
            xs += [x, x + w]; ys += [y, y + h]
        elif t == 'circle':
            x, y, d = f(e.get('x')), f(e.get('y')), f(e.get('diameter'))
            xs += [x, x + d]; ys += [y, y + d]
        elif t == 'polygon':
            i = 1
            while e.get('x%d' % i) is not None:
                xs.append(f(e.get('x%d' % i))); ys.append(f(e.get('y%d' % i))); i += 1
        elif t == 'terminal':
            xs.append(f(e.get('x'))); ys.append(f(e.get('y')))
    return (min(xs), min(ys), max(xs), max(ys)) if xs else None


def punto_libero(x, y, occupati, ori):
    """Punto della griglia piu' vicino a (x, y) non ancora occupato; a parita' di
    distanza preferisce la direzione verso cui esce il morsetto."""
    dx, dy = DIREZ.get(ori, (0, 0))
    cand = []
    bx, by = math.floor(x / 10) * 10, math.floor(y / 10) * 10
    for gx in range(int(bx) - 30, int(bx) + 41, 10):
        for gy in range(int(by) - 30, int(by) + 41, 10):
            if (gx, gy) in occupati:
                continue
            d = math.hypot(gx - x, gy - y)
            verso = (gx - x) * dx + (gy - y) * dy      # >0 = verso l'esterno
            cand.append((round(d, 6), -verso, gx, gy))
    cand.sort()
    return cand[0][2], cand[0][3]


def linea(x1, y1, x2, y2):
    return ET.Element('line', {'x1': fmt(x1), 'y1': fmt(y1), 'x2': fmt(x2), 'y2': fmt(y2),
                               'end1': 'none', 'end2': 'none', 'length1': '1.5', 'length2': '1.5',
                               'style': STILE_LINEA, 'antialias': 'false'})


def ripara(path, rel, uuid_visti, cont):
    testo = open(path, encoding='utf-8').read()
    r = ET.fromstring(testo)
    if r.tag != 'definition':
        return False
    desc = r.find('description')
    if desc is None:
        return False
    cambi = []

    # UUID del simbolo
    u = r.find('uuid')
    if u is None:
        u = ET.Element('uuid'); r.insert(0, u)
    uid = u.get('uuid') or ''
    chiave = uid.strip('{}').lower()
    if not RE_UUID.match(uid) or chiave in uuid_visti:
        u.set('uuid', nuovo_uuid('elemento', rel)); cambi.append('uuid simbolo')
        chiave = u.get('uuid').strip('{}').lower()
    uuid_visti[chiave] = rel

    # archi
    for a in list(desc.findall('arc')):
        w, h = f(a.get('width')), f(a.get('height'))
        if w == 0 or h == 0:
            # ellisse schiacciata: si disegna come un tratto, lo sostituisce una linea uguale
            x, y = f(a.get('x')), f(a.get('y'))
            cx, cy = x + w / 2, y + h / 2
            st, an = f(a.get('start')), f(a.get('angle'), 360)
            pts = [(cx + w / 2 * math.cos(math.radians(st + an * k / 48)),
                    cy - h / 2 * math.sin(math.radians(st + an * k / 48))) for k in range(49)]
            xs, ys = [q[0] for q in pts], [q[1] for q in pts]
            pos = list(desc).index(a); desc.remove(a)
            if max(xs) - min(xs) > 0.01 or max(ys) - min(ys) > 0.01:
                l = linea(min(xs), min(ys), max(xs), max(ys))
                if a.get('style'): l.set('style', a.get('style'))
                desc.insert(pos, l)
            cambi.append('arco schiacciato -> linea'); continue
        if w < 0:
            a.set('x', fmt(f(a.get('x')) + w)); a.set('width', fmt(-w)); cambi.append('arco raddrizzato')
        if h < 0:
            a.set('y', fmt(f(a.get('y')) + h)); a.set('height', fmt(-h)); cambi.append('arco raddrizzato')
    for tag in ('rect', 'ellipse'):
        for a in list(desc.findall(tag)):
            if f(a.get('width')) <= 0 or f(a.get('height')) <= 0:
                desc.remove(a); cambi.append('%s nullo tolto' % tag)

    # morsetti: uuid, griglia, doppioni
    morsetti = list(desc.iter('terminal'))
    occupati = set()
    giusti = [t for t in morsetti if f(t.get('x')) % 10 == 0 and f(t.get('y')) % 10 == 0]
    for t in giusti:                       # quelli gia' in griglia tengono il posto (il primo)
        p = (int(f(t.get('x'))), int(f(t.get('y'))))
        if p in occupati:
            continue
        occupati.add(p); t.set('_ok', '1')
    tu_visti = set()
    for i, t in enumerate(morsetti):
        tu = t.get('uuid') or ''
        if not RE_UUID.match(tu) or tu.strip('{}').lower() in tu_visti:
            t.set('uuid', nuovo_uuid('morsetto', rel, str(i))); cambi.append('uuid morsetto')
        tu_visti.add(t.get('uuid').strip('{}').lower())
        if t.get('orientation') not in DIREZ:
            t.set('orientation', 'n'); cambi.append('orientamento morsetto')
        if t.get('_ok'):
            del t.attrib['_ok']; continue
        x, y = f(t.get('x')), f(t.get('y'))
        gx, gy = punto_libero(x, y, occupati, t.get('orientation'))
        occupati.add((gx, gy))
        t.set('x', str(gx)); t.set('y', str(gy))
        # ricollega: prima lungo x poi lungo y (o viceversa secondo l'uscita del morsetto)
        if t.get('orientation') in ('n', 's'):
            pezzi = [(x, y, gx, y), (gx, y, gx, gy)]
        else:
            pezzi = [(x, y, x, gy), (x, gy, gx, gy)]
        pos = list(desc).index(t)
        for k, (a, b, c, d) in enumerate(p for p in pezzi if (p[0], p[1]) != (p[2], p[3])):
            desc.insert(pos + k, linea(a, b, c, d))
        cambi.append('morsetto in griglia')

    # testi ElementInfo senza info_name
    sigle = [d for d in desc.iter('dynamic_text') if d.get('text_from') == 'ElementInfo' and d.findtext('info_name') == 'label']
    vecchie = [d for d in desc.iter('input') if d.get('tagg') == 'label']
    for d in list(desc.iter('dynamic_text')):
        if d.get('text_from') == 'ElementInfo' and not (d.findtext('info_name') or '').strip():
            if sigle or vecchie:
                desc.remove(d)
            else:
                n = d.find('info_name')
                if n is None:
                    n = ET.SubElement(d, 'info_name')
                n.text = 'label'; sigle.append(d)
            cambi.append('testo senza info_name')

    # comando senza tipo
    if r.get('link_type') == 'master':
        k = r.find('kindInformations')
        if k is None:
            k = ET.Element('kindInformations'); r.insert(list(r).index(desc), k)
        tipo = [x for x in k.findall('kindInformation') if x.get('name') == 'type']
        if not tipo:
            x = ET.SubElement(k, 'kindInformation', {'name': 'type'}); tipo = [x]
        if (tipo[0].text or '') not in ('coil', 'protection', 'commutator'):
            tipo[0].text = 'coil'; cambi.append('tipo comando')

    # riquadro
    W, H = f(r.get('width')), f(r.get('height'))
    hx, hy = f(r.get('hotspot_x')), f(r.get('hotspot_y'))
    box = ingombro(desc)
    sx, sy, ex, ey = -hx, -hy, W - hx, H - hy
    if box:
        sx, sy = min(sx, box[0] - 1), min(sy, box[1] - 1)
        ex, ey = max(ex, box[2] + 1), max(ey, box[3] + 1)
    nhx, nhy = math.ceil(-sx), math.ceil(-sy)
    nW = math.ceil((ex + nhx) / 10) * 10
    nH = math.ceil((ey + nhy) / 10) * 10
    if (nW, nH, nhx, nhy) != (W, H, hx, hy):
        r.set('width', str(nW)); r.set('height', str(nH))
        r.set('hotspot_x', str(nhx)); r.set('hotspot_y', str(nhy)); cambi.append('riquadro')
        sx, sy, ex, ey = -nhx, -nhy, nW - nhx, nH - nhy

    # testo della sigla
    if morsetti and not sigle and not vecchie and r.get('link_type') != 'thumbnail':
        box = ingombro(desc) or (sx, sy, ex, ey)
        destra = any(t.get('orientation') == 'e' for t in morsetti)
        sinistra = any(t.get('orientation') == 'w' for t in morsetti)
        if not destra:
            x, y = box[2] + 3, box[1]
        elif not sinistra:
            x, y = box[0] - 28, box[1]
        else:
            x, y = box[0], box[1] - 16
        d = ET.SubElement(desc, 'dynamic_text', {
            'x': fmt(x), 'y': fmt(y), 'z': '50', 'text_width': '-1', 'Halignment': 'AlignLeft',
            'Valignment': 'AlignTop', 'frame': 'false', 'rotation': '0', 'keep_visual_rotation': 'true',
            'text_from': 'ElementInfo', 'uuid': nuovo_uuid('sigla', rel),
            'font': 'Liberation Sans,9,-1,5,50,0,0,0,0,0,Regular'})
        ET.SubElement(d, 'text'); ET.SubElement(d, 'info_name').text = 'label'
        cambi.append('testo sigla')

    if not cambi:
        return False
    for c in set(cambi):
        cont[c] += cambi.count(c)
    if '--prova' not in sys.argv:
        ET.indent(r, '    ')
        open(path, 'w', encoding='utf-8').write(ET.tostring(r, encoding='unicode') + '\n')
    return True


def main():
    base = sys.argv[1]
    cont = collections.Counter(); visti = {}; n = 0
    for cart, dirs, files in sorted(os.walk(base)):
        dirs.sort()
        for nome in sorted(files):
            if nome.endswith('.elmt'):
                p = os.path.join(cart, nome)
                if CL_didattico(os.path.relpath(p, base)):   # i simboli didattici non si toccano
                    u = ET.parse(p).getroot().find('uuid')
                    if u is not None and u.get('uuid'): visti[u.get('uuid').strip('{}').lower()] = p
                    continue
                if ripara(p, os.path.relpath(p, base), visti, cont):
                    n += 1
    print('simboli modificati: %d' % n)
    for k, v in cont.most_common():
        print('  %-24s %d' % (k, v))


if __name__ == '__main__':
    main()

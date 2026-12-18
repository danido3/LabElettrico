#!/usr/bin/env python3
"""Controllo leggero delle raccolte aggiuntive (2_Componenti, 3_Fronte_quadro,
5_Pneumatica, 8_Cataloghi_marche...): sono simboli presi da altre librerie, quindi
non si pretendono i dati della libreria LabElettrico, ma devono aprirsi in QElectroTech.

Uso: python controlla_raccolte.py <cartella elements> [qet_labels.xml]
ERRORI (uscita 1): XML non leggibile, file .elmt che non e' un elemento, cartella
senza qet_directory, percorso troppo lungo per Windows, categoria di qet_labels.xml
senza cartella, e i difetti di disegno controllati anche per la libreria
(controlla_libreria.py): morsetti fuori griglia, doppi o senza uuid, uuid ripetuti,
riquadro con misure non multiple di 10 o che non contiene il disegno, archi con
misure non valide, simboli con morsetti senza testo per la sigla.
Non sono errori, per le raccolte: simboli senza morsetti (viste frontali, testi,
cartigli) e sigla nel formato vecchio <input tagg="label">, che QElectroTech
converte da solo.
NOTE: elementi senza nome italiano, percorsi lunghi con nomi utente lunghi.
Per correggere i difetti di disegno: python strumenti/ripara_simboli.py elements
"""
import os, re, sys, hashlib, collections, xml.etree.ElementTree as ET
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import controlla_libreria as CL

ESCLUSE = {'1_LabElettrico'}          # ha il suo controllo completo
# %APPDATA%\QElectroTech\QElectroTech\elements\ con un nome utente di 20 caratteri (errore)
# e di 40 caratteri (nota)
def prefisso(n):
    return len('C:\\Users\\' + 'x' * n + '\\AppData\\Roaming\\QElectroTech\\QElectroTech\\elements\\')
PREFISSO_WIN = prefisso(20)
PREFISSO_LUNGO = prefisso(40)
LIMITE = 259

def impronta(e):
    """Contenuto del simbolo senza uuid e numero di versione, indipendente dall'ordine."""
    if e.tag == 'uuid':
        return ''
    a = sorted((k, v) for k, v in e.attrib.items() if k not in ('uuid', 'version'))
    t = re.sub(r'\s+', ' ', (e.text or '').strip())
    return '<%s%s>%s' % (e.tag, a, t) + ''.join(sorted(impronta(c) for c in e))

def main():
    if len(sys.argv) < 2:
        print(__doc__); return 2
    base = sys.argv[1].rstrip('/\\')
    labels = sys.argv[2] if len(sys.argv) > 2 else None
    err, note = [], []
    uuid_el, stat = {}, collections.Counter()
    raccolte = sorted(d for d in os.listdir(base) if os.path.isdir(os.path.join(base, d)) and d not in ESCLUSE)
    conteggio = {}
    lunghi = [0]
    stessi_nomi, copie = collections.defaultdict(list), collections.defaultdict(list)
    for rac in raccolte:
        n = senza_it = 0
        for cart, dirs, files in os.walk(os.path.join(base, rac), onerror=lambda e: err.append('cartella illeggibile: %s' % e)):
            rel_c = os.path.relpath(cart, base)
            if 'qet_directory' not in files:
                err.append('%s: manca qet_directory' % rel_c)
            else:
                try:
                    if ET.parse(os.path.join(cart, 'qet_directory')).getroot().tag != 'qet-directory':
                        err.append('%s/qet_directory: radice diversa da qet-directory' % rel_c)
                except ET.ParseError as e:
                    err.append('%s/qet_directory: XML non valido (%s)' % (rel_c, e))
            for f in files:
                rel = os.path.join(rel_c, f)
                if PREFISSO_WIN + len(rel) > LIMITE:
                    err.append('%s: percorso troppo lungo per Windows (%d caratteri)' % (rel, PREFISSO_WIN + len(rel)))
                elif PREFISSO_LUNGO + len(rel) > LIMITE:
                    lunghi[0] += 1
                if not f.endswith('.elmt'):
                    continue
                n += 1
                try:
                    r = ET.parse(os.path.join(cart, f)).getroot()
                except ET.ParseError as e:
                    err.append('%s: XML non valido (%s)' % (rel, e)); continue
                if r.tag != 'definition' or r.get('type') != 'element':
                    err.append('%s: non e\' un elemento di QElectroTech' % rel); continue
                # difetti di disegno, con le stesse regole della libreria
                prima = len(CL.errori)
                try:
                    CL.controlla_elemento(os.path.join(cart, f), rel, uuid_el, stat)
                except (ValueError, ET.ParseError) as e:
                    CL.errori.append('%s: %s' % (rel, e))
                vecchia_sigla = any(i.get('tagg') == 'label' for i in r.iter('input'))
                for m in CL.errori[prima:]:
                    if m.endswith(': nessun morsetto') or m.endswith(': manca il nome italiano'):
                        continue
                    if m.endswith(': nessun testo per la sigla') and vecchia_sigla:
                        continue
                    err.append(m)
                del CL.errori[prima:]
                it = [x.text or '' for x in r.iter('name') if x.get('lang') == 'it']
                if not it:
                    senza_it += 1
                else:
                    stessi_nomi[(rel_c, it[0].strip().lower())].append(f)
                copie[hashlib.md5(impronta(r).encode()).hexdigest()].append(rel)
        conteggio[rac] = n
        if senza_it:
            note.append('%s: %d simboli senza nome italiano' % (rac, senza_it))
    # doppioni: copie identiche e simboli con lo stesso nome nella stessa cartella
    for v in copie.values():
        if len(v) > 1:
            err.append('doppione: %s sono identici' % ' e '.join(sorted(v)))
    for (c, _), v in stessi_nomi.items():
        if len(v) > 1:
            err.append('%s: %s hanno lo stesso nome italiano (usa strumenti/distingui_nomi.py)' % (c, ', '.join(sorted(v))))
    # i simboli tolti come doppioni non devono essere di nuovo nel pacchetto, perche'
    # INSTALLA li sposta via dalla collezione dell'utente
    rimossi = os.path.join(os.path.dirname(os.path.abspath(base)), 'elementi_rimossi.txt')
    if os.path.exists(rimossi):
        for riga in open(rimossi, encoding='utf-8'):
            riga = riga.split('#')[0].strip()
            if not riga:
                continue
            tolto, _, resta = [x.strip() for x in riga.partition('=>')]
            if os.path.exists(os.path.join(base, tolto)):
                err.append('elementi_rimossi.txt: %s e\' ancora nel pacchetto' % tolto)
            if resta and not os.path.exists(os.path.join(base, resta)):
                err.append('elementi_rimossi.txt: manca %s, il simbolo che lo sostituisce' % resta)
    if lunghi[0]:
        note.append('%d percorsi superano i 259 caratteri se il nome utente di Windows e\' piu\' lungo di 20 caratteri' % lunghi[0])
    if labels:
        try:
            r = ET.parse(labels).getroot()
            for c in r.findall('category'):
                nome = c.get('name')
                if nome in ESCLUSE:
                    continue
                if not os.path.isdir(os.path.join(base, nome)):
                    err.append('qet_labels.xml: categoria %s senza cartella' % nome)
        except ET.ParseError as e:
            err.append('qet_labels.xml: XML non valido (%s)' % e)
    for r_, n in conteggio.items():
        print('%-22s %5d simboli' % (r_, n))
    if err:
        print('\nERRORI (%d):' % len(err)); [print('  ' + e) for e in err]
    if note:
        print('\nNOTE (%d):' % len(note)); [print('  ' + x) for x in note[:40]]
        if len(note) > 40: print('  ... e altre %d' % (len(note) - 40))
    print('\nRISULTATO: %d errori, %d note su %d simboli' % (len(err), len(note), sum(conteggio.values())))
    return 1 if err else 0

if __name__ == '__main__':
    sys.exit(main())

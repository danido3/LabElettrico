#!/usr/bin/env python3
"""Controllo leggero delle raccolte aggiuntive (2_Componenti, 3_Fronte_quadro,
5_Pneumatica, 8_Cataloghi_marche...): sono simboli presi da altre librerie, quindi
non si pretendono i dati della libreria LabElettrico, ma devono aprirsi in QElectroTech.

Uso: python controlla_raccolte.py <cartella elements> [qet_labels.xml]
ERRORI (uscita 1): XML non leggibile, file .elmt che non e' un elemento, cartella
senza qet_directory, percorso troppo lungo per Windows, categoria di qet_labels.xml
senza cartella. NOTE: UUID ripetuti, elementi senza nome italiano.
"""
import os, sys, collections, xml.etree.ElementTree as ET

ESCLUSE = {'1_LabElettrico'}          # ha il suo controllo completo
# %APPDATA%\QElectroTech\QElectroTech\elements\ con un nome utente di 20 caratteri (errore)
# e di 40 caratteri (nota)
def prefisso(n):
    return len('C:\\Users\\' + 'x' * n + '\\AppData\\Roaming\\QElectroTech\\QElectroTech\\elements\\')
PREFISSO_WIN = prefisso(20)
PREFISSO_LUNGO = prefisso(40)
LIMITE = 259

def main():
    if len(sys.argv) < 2:
        print(__doc__); return 2
    base = sys.argv[1].rstrip('/\\')
    labels = sys.argv[2] if len(sys.argv) > 2 else None
    err, note = [], []
    uuid = collections.defaultdict(list)
    raccolte = sorted(d for d in os.listdir(base) if os.path.isdir(os.path.join(base, d)) and d not in ESCLUSE)
    conteggio = {}
    lunghi = [0]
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
                u = r.find('uuid')
                if u is not None and u.get('uuid'):
                    uuid[u.get('uuid').strip('{}').lower()].append(rel)
                if not any(x.get('lang') == 'it' for x in r.iter('name')):
                    senza_it += 1
        conteggio[rac] = n
        if senza_it:
            note.append('%s: %d simboli senza nome italiano' % (rac, senza_it))
    if lunghi[0]:
        note.append('%d percorsi superano i 259 caratteri se il nome utente di Windows e\' piu\' lungo di 20 caratteri' % lunghi[0])
    doppi = {k: v for k, v in uuid.items() if len(v) > 1}
    for k, v in sorted(doppi.items()):
        note.append('UUID ripetuto in %d simboli: %s' % (len(v), ', '.join(v)))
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

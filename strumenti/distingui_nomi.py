"""Rende distinguibili i simboli che nella stessa cartella hanno lo stesso nome italiano.

Nel pannello di QElectroTech due simboli con lo stesso nome sembrano doppioni anche quando
sono prodotti o varianti diverse (codici diversi, orizzontale/verticale, con o senza sigla).
Lo script aggiunge al nome italiano, tra parentesi, cio' che li distingue:
  1. il codice del costruttore o la designazione, se diversi per ogni simbolo;
  2. altrimenti una descrizione della variante (orientamento, lato dei morsetti,
     numero di morsetti, con/senza sigla, misure);
  3. se non basta, "variante 1", "variante 2", ... nell'ordine dei file.
Cambia solo il nome italiano; disegno, morsetti e informazioni restano uguali.
Lo script e' idempotente: lanciato una seconda volta non cambia nulla.

Uso:  python distingui_nomi.py <cartella elements> [--prova]
La cartella 1_LabElettrico viene saltata.
"""
import os, re, sys, glob, collections, itertools
import xml.etree.ElementTree as ET

LIB = '1_LabElettrico'
LATI = {'n': 'in alto', 's': 'in basso', 'e': 'a destra', 'w': 'a sinistra'}

def info(r, k):
    for e in r.iter('elementInformation'):
        if e.get('name') == k:
            return ' '.join((e.text or '').split())
    return ''

def nome_it(r):
    for n in r.find('names'):
        if n.get('lang') == 'it':
            return n
    return None

def caratteristiche(r):
    w, h = float(r.get('width', 0)), float(r.get('height', 0))
    t = r.findall('.//terminal')
    lati = sorted({x.get('orientation') for x in t})
    sigla = any(d.findtext('info_name') == 'label' for d in r.iter('dynamic_text')) or \
        any(i.get('tagg') == 'label' for i in r.iter('input'))
    c = {}
    c['orient'] = 'orizzontale' if w > h * 1.3 else 'verticale' if h > w * 1.3 else 'quadrato'
    nomi = [LATI[x] for x in lati]
    c['lati'] = ('morsetti ' + (', '.join(nomi[:-1]) + ' e ' + nomi[-1] if len(nomi) > 1 else nomi[0])) if nomi else 'senza morsetti'
    c['nmors'] = f'{len(t)} morsetti'
    c['sigla'] = 'con sigla' if sigla else 'senza sigla'
    c['misure'] = f'{int(w)}x{int(h)}'
    return c

def distinti(vals):
    return all(vals) and len({v.lower() for v in vals}) == len(vals)

def suffissi(gruppo):
    base = gruppo[0][2].text.strip().lower()
    for chiave in ('manufacturer_reference', 'designation'):
        vals = [info(r, chiave) for _, r, _ in gruppo]
        if distinti(vals) and not any(v.lower() in base for v in vals):
            return vals
    car = [caratteristiche(r) for _, r, _ in gruppo]
    chiavi = ['orient', 'lati', 'sigla', 'nmors', 'misure']
    for k in (1, 2):
        for comb in itertools.combinations(chiavi, k):
            vals = [', '.join(c[x] for x in comb) for c in car]
            if distinti(vals):
                return vals
    return [f'variante {i}' for i in range(1, len(gruppo) + 1)]

def main(cartella, prova):
    G = collections.defaultdict(list)
    for p in sorted(glob.glob(os.path.join(cartella, '**', '*.elmt'), recursive=True)):
        if os.path.relpath(p, cartella).split(os.sep)[0] == LIB:
            continue
        albero = ET.parse(p)
        n = nome_it(albero.getroot())
        if n is None or not (n.text or '').strip():
            continue
        G[(os.path.dirname(p), n.text.strip().lower())].append((p, albero.getroot(), n))
    cambiati = 0
    for gruppo in G.values():
        if len(gruppo) < 2:
            continue
        for (p, r, n), s in zip(gruppo, suffissi(gruppo)):
            nuovo = f'{n.text.strip()} ({s})'
            print(f'{os.path.relpath(p, cartella)}: {nuovo}')
            cambiati += 1
            if not prova:
                testo = open(p, encoding='utf-8').read()
                vecchio = ET.tostring(n, encoding='unicode').split('>', 1)[1].rsplit('<', 1)[0]
                riga = re.search(r'<name lang="it">' + re.escape(vecchio) + r'</name>', testo)
                if not riga:
                    raise SystemExit(f'nome non trovato in {p}')
                esc = nuovo.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
                testo = testo[:riga.start()] + f'<name lang="it">{esc}</name>' + testo[riga.end():]
                open(p, 'w', encoding='utf-8').write(testo)
    print(f'\n{cambiati} nomi resi distinguibili' + (' (prova, nessun file scritto)' if prova else ''))

if __name__ == '__main__':
    if len(sys.argv) < 2:
        raise SystemExit(__doc__)
    main(sys.argv[1], '--prova' in sys.argv)

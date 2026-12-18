"""Test di regressione del controllo: copie della libreria con errori voluti.
Uso: python tests/test_controllo.py   (esce con 1 se un test fallisce)"""
import os, re, shutil, subprocess, sys, tempfile
QUI = os.path.dirname(os.path.abspath(__file__))
BASE = os.path.normpath(os.path.join(QUI, '..'))
SCRIPT = os.path.join(BASE, 'strumenti', 'controlla_libreria.py')
LIB = os.path.join(BASE, 'elements', 'LabElettrico')
LAB = os.path.join(BASE, 'elements', 'qet_labels.xml')
SIMBOLO = os.path.join('1_Schema_funzionale', '07_Morsetti_connettori', '01_Morsetti', '00_Generici', 'morsetto.elmt')


def esegui(lib, lab):
    p = subprocess.run([sys.executable, SCRIPT, lib, lab], capture_output=True, text=True)
    return p.returncode, p.stdout + p.stderr


def caso(nome, modifica, atteso, file=SIMBOLO, sigle=False):
    tmp = tempfile.mkdtemp()
    try:
        lib = os.path.join(tmp, 'LabElettrico'); shutil.copytree(LIB, lib)
        lab = os.path.join(tmp, 'qet_labels.xml'); shutil.copy(LAB, lab)
        bersaglio = lab if sigle else os.path.join(lib, file)
        t = open(bersaglio, encoding='utf-8').read()
        t2 = modifica(t)
        assert t2 != t, 'la modifica del test "%s" non ha cambiato niente' % nome
        open(bersaglio, 'w', encoding='utf-8').write(t2)
        rc, out = esegui(lib, lab)
        ok = rc == 1 and atteso in out
        print('%-4s %s' % ('OK' if ok else 'NO', nome))
        if not ok: print(out[-800:])
        return ok
    finally:
        shutil.rmtree(tmp)


def uno(pat, rep):
    return lambda t: re.sub(pat, rep, t, count=1)


CASI = [
    ('uuid con una sola graffa', uno(r'<uuid uuid="\{([^}]*)\}"', r'<uuid uuid="{\1"'), 'uuid non valido'),
    ('type diverso da element', uno(r'type="element"', 'type="sbagliato"'), 'attributo type'),
    ('nome italiano mancante', uno(r'<name lang="it">[^<]*</name>', ''), 'manca il nome italiano'),
    ('morsetto fuori griglia', uno(r'(<terminal [^>]*?)x="0"', r'\1x="3"'), 'morsetto fuori griglia'),
    ('testo dinamico senza info_name', uno(r'<info_name>label</info_name>', ''), 'senza info_name'),
    ('linea senza x2', uno(r'(<line [^>]*?) x2="[^"]*"', r'\1'), 'linea senza x2'),
    ('prefisso doppio', uno(r'(<category name="01_Pulsanti">\s*<prefix>S</prefix>)', r'\1<prefix>Q</prefix>'), 'prefissi', SIMBOLO, True),
    ('categoria mancante', uno(r'<category name="01_Pulsanti">', '<category name="99_Inesistente">'), 'senza cartella', SIMBOLO, True),
]


RACCOLTE = os.path.join(BASE, 'strumenti', 'controlla_raccolte.py')


def raccolte():
    """Controllo leggero delle raccolte aggiuntive: quelle attuali passano, un file rotto no."""
    ris = []
    p = subprocess.run([sys.executable, RACCOLTE, os.path.join(BASE, 'elements'), LAB], capture_output=True, text=True)
    ris.append(p.returncode == 0); print('%-4s %s' % ('OK' if ris[-1] else 'NO', 'raccolte attuali senza errori'))
    if not ris[-1]: print(p.stdout[-800:])
    tmp = tempfile.mkdtemp()
    try:
        r = os.path.join(tmp, '9_Prova', 'sotto'); os.makedirs(r)
        for d in (os.path.join(tmp, '9_Prova'), r):
            open(os.path.join(d, 'qet_directory'), 'w').write('<qet-directory><names><name lang="it">x</name></names></qet-directory>')
        open(os.path.join(r, 'rotto.elmt'), 'w').write('<definition type="element"><names>')
        os.makedirs(os.path.join(tmp, '9_Prova', 'senza_nome'))
        p = subprocess.run([sys.executable, RACCOLTE, tmp], capture_output=True, text=True)
        ris.append(p.returncode == 1 and 'XML non valido' in p.stdout and 'manca qet_directory' in p.stdout)
        print('%-4s %s' % ('OK' if ris[-1] else 'NO', 'raccolta con file rotto e cartella senza qet_directory'))
    finally:
        shutil.rmtree(tmp)
    # simbolo con morsetto fuori griglia e senza uuid: il controllo lo trova, la riparazione lo corregge
    tmp = tempfile.mkdtemp()
    try:
        src = os.path.join(BASE, 'elements', 'LabElettrico', '4_Pneumatica')
        dst = os.path.join(tmp, 'LabElettrico', '4_Pneumatica'); shutil.copytree(src, dst)
        shutil.copy(os.path.join(BASE, 'elements', 'LabElettrico', 'qet_directory'), os.path.join(tmp, 'LabElettrico'))
        f = os.path.join(dst, '01_Compressori_serbatoi', 'reservoir.elmt')
        t = open(f, encoding='utf-8').read()
        t2 = re.sub(r'(<terminal[^>]*?) x="(-?\d+)"', lambda m: '%s x="%d"' % (m.group(1), int(m.group(2)) + 3), t, count=1)
        t2 = re.sub(r'(<terminal[^>]*?) uuid="[^"]*"', r'\1', t2, count=1)
        assert t2 != t
        open(f, 'w', encoding='utf-8').write(t2)
        p = subprocess.run([sys.executable, RACCOLTE, tmp], capture_output=True, text=True)
        ris.append(p.returncode == 1 and 'morsetto fuori griglia' in p.stdout and 'morsetto senza uuid' in p.stdout)
        print('%-4s %s' % ('OK' if ris[-1] else 'NO', 'raccolta: morsetto fuori griglia e senza uuid trovati'))
        subprocess.run([sys.executable, os.path.join(BASE, 'strumenti', 'ripara_simboli.py'), tmp], capture_output=True)
        p = subprocess.run([sys.executable, RACCOLTE, tmp], capture_output=True, text=True)
        ris.append(p.returncode == 0)
        print('%-4s %s' % ('OK' if ris[-1] else 'NO', 'raccolta: dopo ripara_simboli.py nessun errore'))
        if not ris[-1]: print(p.stdout[-600:])
    finally:
        shutil.rmtree(tmp)
    # doppioni: una copia identica viene trovata; due simboli diversi con lo stesso nome
    # vengono trovati e distingui_nomi.py li rende distinguibili
    tmp = tempfile.mkdtemp()
    try:
        dst = os.path.join(tmp, 'LabElettrico', '4_Pneumatica')
        shutil.copytree(os.path.join(BASE, 'elements', 'LabElettrico', '4_Pneumatica'), dst)
        shutil.copy(os.path.join(BASE, 'elements', 'LabElettrico', 'qet_directory'), os.path.join(tmp, 'LabElettrico'))
        d = os.path.join(dst, '01_Compressori_serbatoi')
        shutil.copy(os.path.join(d, 'reservoir.elmt'), os.path.join(d, 'copia.elmt'))
        p = subprocess.run([sys.executable, RACCOLTE, tmp], capture_output=True, text=True)
        ris.append(p.returncode == 1 and 'doppione:' in p.stdout)
        print('%-4s %s' % ('OK' if ris[-1] else 'NO', 'raccolta: copia identica trovata'))
        f = os.path.join(d, 'copia.elmt')
        t = open(f, encoding='utf-8').read()
        t = re.sub(r'<uuid uuid="[^"]*"', '<uuid uuid="{00000000-0000-5000-8000-000000000001}"', t, count=1)
        t = t.replace('<name lang="en">', '<name lang="en">Copia ', 1)
        open(f, 'w', encoding='utf-8').write(t)
        p = subprocess.run([sys.executable, RACCOLTE, tmp], capture_output=True, text=True)
        ris.append(p.returncode == 1 and 'stesso nome italiano' in p.stdout and 'doppione:' not in p.stdout)
        print('%-4s %s' % ('OK' if ris[-1] else 'NO', 'raccolta: stesso nome nella stessa cartella trovato'))
        subprocess.run([sys.executable, os.path.join(BASE, 'strumenti', 'distingui_nomi.py'), tmp], capture_output=True)
        p = subprocess.run([sys.executable, RACCOLTE, tmp], capture_output=True, text=True)
        ris.append(p.returncode == 0)
        print('%-4s %s' % ('OK' if ris[-1] else 'NO', 'raccolta: dopo distingui_nomi.py nessun errore'))
        if not ris[-1]: print(p.stdout[-600:])
    finally:
        shutil.rmtree(tmp)
    return ris


def main():
    rc, out = esegui(LIB, LAB)
    ok = [rc == 0]
    print('%-4s %s' % ('OK' if rc == 0 else 'NO', 'libreria attuale senza errori'))
    for c in CASI:
        ok.append(caso(*c))
    vuota = tempfile.mkdtemp()
    rc, out = esegui(vuota, LAB)
    ok.append(rc == 1 and 'nessun simbolo trovato' in out); print('%-4s %s' % ('OK' if ok[-1] else 'NO', 'cartella vuota'))
    shutil.rmtree(vuota)
    ok += raccolte()
    print('\n%d test su %d superati' % (sum(ok), len(ok)))
    sys.exit(0 if all(ok) else 1)


if __name__ == '__main__':
    main()

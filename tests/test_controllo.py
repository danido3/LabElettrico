"""Test di regressione del controllo: copie della libreria con errori voluti.
Uso: python tests/test_controllo.py   (esce con 1 se un test fallisce)"""
import os, re, shutil, subprocess, sys, tempfile
QUI = os.path.dirname(os.path.abspath(__file__))
BASE = os.path.normpath(os.path.join(QUI, '..'))
SCRIPT = os.path.join(BASE, 'strumenti', 'controlla_libreria.py')
LIB = os.path.join(BASE, 'elements', '1_LabElettrico')
LAB = os.path.join(BASE, 'elements', 'qet_labels.xml')
SIMBOLO = os.path.join('07_Morsetti', 'morsetto.elmt')


def esegui(lib, lab):
    p = subprocess.run([sys.executable, SCRIPT, lib, lab], capture_output=True, text=True)
    return p.returncode, p.stdout + p.stderr


def caso(nome, modifica, atteso, file=SIMBOLO, sigle=False):
    tmp = tempfile.mkdtemp()
    try:
        lib = os.path.join(tmp, '1_LabElettrico'); shutil.copytree(LIB, lib)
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
    print('\n%d test su %d superati' % (sum(ok), len(ok)))
    sys.exit(0 if all(ok) else 1)


if __name__ == '__main__':
    main()

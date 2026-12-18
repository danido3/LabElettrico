"""Catalogo PDF dei simboli didattici della libreria (cartelle 00_Generici e trainer):
cartelle in ordine, nome, file, sigla.
Uso: python genera_catalogo.py elements/LabElettrico elements/qet_labels.xml <file.pdf>"""
import os, sys, io, xml.etree.ElementTree as ET, cairosvg
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from render_elmt import svg
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
LIB, LABELS, OUT = sys.argv[1:4]
for fam, f in (('S', 'LiberationSans-Regular.ttf'), ('B', 'LiberationSans-Bold.ttf')):
    for d in ('/usr/share/fonts/truetype/liberation', '/usr/share/fonts/liberation', '/usr/share/fonts/truetype/liberation2'):
        if os.path.exists(os.path.join(d, f)): pdfmetrics.registerFont(TTFont(fam, os.path.join(d, f))); break

def dname(d):
    p = os.path.join(d, 'qet_directory')
    if os.path.exists(p):
        for n in ET.parse(p).getroot().iter('name'):
            if n.get('lang') == 'it': return n.text
    return os.path.basename(d)

# prefissi da qet_labels.xml
pref = {}
def walk(node, path):
    for c in node.findall('category'):
        p = path + [c.get('name')]
        x = c.find('prefix')
        if x is not None and x.text: pref['/'.join(p)] = x.text
        walk(c, p)
walk(ET.parse(LABELS).getroot(), [])
def prefix(rel):
    parts = rel.split('/'); out = ''
    for i in range(1, len(parts) + 1):
        out = pref.get('/'.join(parts[:i]), out)
    return out

def png(path):
    W, H, hx, hy, body = svg(path)
    sc = min(4, 300 / max(W, 1), 200 / max(H, 1))
    s = f'<svg xmlns="http://www.w3.org/2000/svg" width="320" height="220"><rect width="320" height="220" fill="white"/><g transform="translate({160-(W/2-hx)*sc},{110-(H/2-hy)*sc}) scale({sc})">{body}</g></svg>'
    s = s.replace('fill="red"', 'fill="#d33"')
    return ImageReader(io.BytesIO(cairosvg.svg2png(bytestring=s.encode(), output_width=640, output_height=440)))

secs = []
base = os.path.dirname(LIB.rstrip('/'))
for d, subs, files in os.walk(LIB):
    subs.sort()
    el = sorted(f for f in files if f.endswith('.elmt'))
    parti = os.path.relpath(d, LIB).replace(os.sep, '/').split('/')
    if el and ('00_Generici' in parti or '5_Trainer_laboratorio' in parti):
        rel = os.path.relpath(d, base).replace(os.sep, '/')
        chain = []; p = d
        while os.path.abspath(p) != os.path.abspath(LIB):
            if os.path.basename(p) != '00_Generici':
                chain.insert(0, dname(p))
            p = os.path.dirname(p)
        secs.append((' › '.join(chain), rel, [os.path.join(d, f) for f in el]))

c = canvas.Canvas(OUT, pagesize=A4); PW, PH = A4
M = 36; COLS = 4; CW = (PW - 2 * M) / COLS; CH = 118
tot = sum(len(s[2]) for s in secs)
# copertina
c.setFont('B', 22); c.drawString(M, PH - 120, 'Laboratorio elettrico (IT)')
c.setFont('S', 13); c.drawString(M, PH - 145, 'Catalogo dei simboli per QElectroTech 0.200')
c.setFont('S', 10)
y = PH - 175; c.drawString(M, y, f'{tot} simboli didattici (cartelle 00 - Generici) in {len(secs)} gruppi. Tra parentesi quadre la sigla assegnata in automatico.'); y -= 20
for t, rel, fs in secs:
    c.setFont('S', 8.5); c.drawString(M + 10, y, f'{t}  ({len(fs)})'); y -= 11
    if y < 30: c.showPage(); c.setFont('S', 10); y = PH - 60
c.showPage()
page = 2
y = PH - M
def newpage():
    global y, page
    c.setFont('S', 7); c.drawRightString(PW - M, 20, str(page)); c.showPage(); page += 1; y = PH - M
for t, rel, fs in secs:
    if y - 22 - CH < M: newpage()
    c.setFont('B', 11); c.drawString(M, y - 10, t); y -= 22
    pre = prefix(rel)
    for i, f in enumerate(fs):
        col = i % COLS
        if col == 0 and i > 0: y -= CH
        if y - CH < M:
            newpage(); c.setFont('B', 11); c.drawString(M, y - 10, t + ' (segue)'); y -= 22
        x = M + col * CW
        c.setStrokeColorRGB(.85, .85, .85); c.rect(x + 2, y - CH + 4, CW - 4, CH - 4)
        c.drawImage(png(f), x + 6, y - 82, CW - 12, 72, preserveAspectRatio=True, anchor='c')
        r = ET.parse(f).getroot()
        nm = next((n.text for n in r.iter('name') if n.get('lang') == 'it'), os.path.basename(f))
        c.setFont('S', 7.5); words = nm.split(); lines = ['']
        for w in words:
            if pdfmetrics.stringWidth((lines[-1] + ' ' + w).strip(), 'S', 7.5) > CW - 14: lines.append(w)
            else: lines[-1] = (lines[-1] + ' ' + w).strip()
        yy = y - 92
        for ln in lines[:2]: c.drawString(x + 7, yy, ln); yy -= 9
        lab = os.path.basename(f) + (f'   [{pre}]' if pre else '')
        fs_ = 6
        while fs_ > 4 and pdfmetrics.stringWidth(lab, 'S', fs_) > CW - 14: fs_ -= 0.25
        c.setFont('S', fs_); c.setFillColorRGB(.4, .4, .4)
        c.drawString(x + 7, y - CH + 9, lab); c.setFillColorRGB(0, 0, 0)
    y -= CH + 8
c.setFont('S', 7); c.drawRightString(PW - M, 20, str(page)); c.showPage()
c.save(); print(tot, 'simboli,', page, 'pagine')

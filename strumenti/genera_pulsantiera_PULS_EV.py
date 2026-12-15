import uuid, sys
NS = uuid.UUID('3b7d6a10-0000-4c0d-9d3e-0000005e1e0e')
U = lambda s: '{%s}' % uuid.uuid5(NS, s)
def font(sz, bold=False): return 'Liberation Sans,%g,-1,5,%d,0,0,0,0,0,Regular' % (sz, 75 if bold else 50)
def st(fill='none', weight='normal', color='black', ls='normal'): return f'line-style:{ls};line-weight:{weight};filling:{fill};color:{color}'
P = 20
TERMS = [('I_.%d' % i, 'I_.%d' % i, 'red') for i in range(8)] + [('+24V', '+24V', 'red'), ('EMERG.1', 'EM', 'HTMLYellowGold'), ('EMERG.2', 'EM', 'HTMLYellowGold'), ('0V', '0V', 'black')] + [('Q_.%d' % i, 'Q_.%d' % i, 'red') for i in range(4)]
HX0, HX1, HY0, HY1 = -40, 340, -175, 30
TB = 50
L = []
def line(x1, y1, x2, y2, s=None): L.append(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" end1="none" end2="none" length1="1.5" length2="1.5" style="{s or st()}" antialias="false" />')
def rect(x, y, w, h, s=None, r=0): L.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" ry="{r}" style="{s or st()}" antialias="false" />')
def ell(x, y, w, h, s=None): L.append(f'<ellipse x="{x}" y="{y}" width="{w}" height="{h}" style="{s or st()}" antialias="true" />')
def text(s, x, y, f=None, color='#000000'): L.append(f'<text text="{s}" x="{x}" y="{y}" rotation="0" font="{f or font(4)}" color="{color}" />')
def term(name, x, y, ori): L.append(f'<terminal uuid="{U(name)}" x="{x}" y="{y}" orientation="{ori}" name="{name}" type="Generic" />')
# custodia
rect(HX0, HY0, HX1 - HX0, HY1 - HY0, st('HTMLGrayGainsboro', 'hight'), 4)
text('PULSANTIERA mod. PULS/EV', HX0 + 6, HY0 + 11, font(6, True)); text('Elettronica Veneta', HX0 + 6, HY0 + 19, font(4))
rect(HX0 + 4, HY0 + 24, HX1 - HX0 - 8, 88, st('white'))
# 1 e 3: pulsanti doppi Start/Stop con spia
def doppio(cx, n):
    x = cx - 15; y = HY0 + 30
    rect(x - 3, y - 3, 36, 80, st('black'))
    rect(x, y, 30, 30, st('HTMLGreenForestGreen')); text('I', cx - 1.5, y + 20, font(10, True), '#FFFFFF')
    rect(x, y + 32, 30, 8, st('white'))
    rect(x, y + 44, 30, 30, st('red')); ell(cx - 7, y + 51, 14, 16, st('none', 'hight', 'white'))
    text('START/STOP %d' % n, cx - 20, y + 92, font(4.5, True))
def selettore(cx):
    y = HY0 + 30
    rect(cx - 17, y, 34, 12, st('white')); text('I  0  II', cx - 9, y + 9, font(5, True))
    rect(cx - 17, y + 18, 34, 34, st('black'))
    ell(cx - 13, y + 22, 26, 26, st('HTMLGreenForestGreen')); rect(cx - 3, y + 23, 6, 24, st('black'))
    text('SELETTORE', cx - 15, y + 92, font(4.5, True))
def reset(cx):
    y = HY0 + 30
    rect(cx - 17, y, 34, 12, st('white')); text('RESET', cx - 10, y + 9, font(5, True))
    rect(cx - 17, y + 18, 34, 34, st('black')); ell(cx - 13, y + 22, 26, 26, st('blue')); ell(cx - 8, y + 27, 16, 16, st('cyan'))
    text('RESET', cx - 10, y + 92, font(4.5, True))
def emerg(cx):
    y = HY0 + 30
    rect(cx - 19, y, 38, 12, st('yellow')); text('EMERG.', cx - 12, y + 9, font(5, True))
    rect(cx - 17, y + 18, 34, 34, st('black')); ell(cx - 24, y + 11, 48, 48, st('red')); ell(cx - 16, y + 19, 32, 32, st('none', 'normal', 'black'))
    text('EMERGENZA', cx - 15, y + 92, font(4.5, True))
doppio(0, 1); selettore(75); doppio(150, 2); reset(220); emerg(295)
# tabella comandi -> ingressi
righe = [('S0', 'START 1', 'NA', 'I_.0'), ('S1', 'STOP 1', 'NC', 'I_.1'), ('S2', 'selettore pos. I', 'NA', 'I_.2'), ('S3', 'selettore pos. II', 'NA', 'I_.3'),
         ('S4', 'START 2', 'NA', 'I_.4'), ('S5', 'STOP 2', 'NC', 'I_.5'), ('S6', 'RESET', 'NC', 'I_.6'), ('S7', 'EMERGENZA', 'NC', 'I_.7 + EM-EM')]
for k, (s, f, c, i) in enumerate(righe):
    col, row = divmod(k, 4)
    x = HX0 + 6 + 170 * col; y = HY0 + 132 + 9 * row
    text(f'{s}  {f}  ({c})  -  {i}', x, y, font(4.5))
text('Spie P0...P3 = uscite Q_.0...Q_.3 (verso 0V)  -  comuni: +24V, 0V', HX0 + 6, HY0 + 170, font(4.5))
# fila di boccole da 2 mm
rect(-12, HY1 - 26, len(TERMS) * P + 4, 24, st('white'))
for i, (n, lab, col) in enumerate(TERMS):
    x = i * P
    text(lab, x - (3 if len(lab) <= 2 else 6), HY1 - 19, font(4))
    ell(x - 4, HY1 - 14, 8, 8, st(col)); ell(x - 1.5, HY1 - 11.5, 3, 3, st('white'))
    line(x, HY1 - 6, x, TB); term(n, x, TB, 's')
text('Boccole 2 mm (stessi segnali sul connettore a 25 poli)', 208, HY0 + 170, font(3.5))
body = '\n        '.join(L)
xml = f'''<definition version="0.100.0" type="element" link_type="simple" width="420" height="250" hotspot_x="50" hotspot_y="190">
    <uuid uuid="{U('puls-ev-element')}" />
    <names>
        <name lang="it">Pulsantiera Elettronica Veneta PULS/EV</name>
        <name lang="en">Elettronica Veneta PULS/EV push-button station</name>
    </names>
    <elementInformations>
        <elementInformation name="label" show="1" />
        <elementInformation name="description" show="1">Pulsantiera didattica per trainer PLC: START 1/STOP 1, selettore I-0-II, START 2/STOP 2, RESET, EMERGENZA; 4 spie su Q_.0-Q_.3</elementInformation>
        <elementInformation name="category" show="1">Trainer</elementInformation>
        <elementInformation name="device_type" show="1">Pulsantiera</elementInformation>
        <elementInformation name="voltage_rating" show="1">24 V DC</elementInformation>
        <elementInformation name="manufacturer" show="1">Elettronica Veneta</elementInformation>
        <elementInformation name="manufacturer_reference" show="1">PULS/EV</elementInformation>
        <elementInformation name="notes" show="1">Morsetti = boccole 2 mm (I_.0-I_.7, +24V, EMERG., 0V, Q_.0-Q_.3), come da schema di cablaggio generale del manuale PULS/EV. I_ e Q_ prendono il byte del PLC a cui si collega (es. I0.0 o I1.0). EM-EM = secondo contatto NC del pulsante di emergenza, libero. Lo stesso segnale arriva sul connettore a 25 poli.</elementInformation>
    </elementInformations>
    <informations>Libreria "Laboratorio elettrico (IT)" per QElectroTech 0.200.
Simbolo disegnato per questa libreria come vista frontale semplificata della pulsantiera Elettronica Veneta PULS/EV.</informations>
    <description>
        {body}
        <dynamic_text x="{HX1 + 4}" y="{HY0 - 4}" z="5" text_width="-1" Halignment="AlignLeft" Valignment="AlignTop" frame="false" rotation="0" keep_visual_rotation="false" text_from="ElementInfo" uuid="{U('label-text')}" font="Liberation Sans,9,-1,5,50,0,0,0,0,0,Regular">
            <text />
            <info_name>label</info_name>
        </dynamic_text>
    </description>
</definition>
'''
open(sys.argv[1], 'w', encoding='utf-8').write('<?xml version="1.0" encoding="UTF-8"?>\n' + xml)

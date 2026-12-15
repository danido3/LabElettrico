import uuid, sys
NS = uuid.UUID('3b7d6a10-0700-4c0d-9d3e-0000005e1e0e')
U = lambda s: '{%s}' % uuid.uuid5(NS, s)
def font(sz, bold=False): return 'Liberation Sans,%g,-1,5,%d,0,0,0,0,0,Regular' % (sz, 75 if bold else 50)
def st(fill='none', weight='normal', color='black', ls='normal'): return f'line-style:{ls};line-weight:{weight};filling:{fill};color:{color}'
L = []
def line(x1, y1, x2, y2, s=None): L.append(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" end1="none" end2="none" length1="1.5" length2="1.5" style="{s or st()}" antialias="false" />')
def arrow(x1, y1, x2, y2, s=None): L.append(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" end1="none" end2="simple" length1="3" length2="4" style="{s or st()}" antialias="false" />')
def rect(x, y, w, h, s=None, r=0): L.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" ry="{r}" style="{s or st()}" antialias="false" />')
def ell(x, y, w, h, s=None): L.append(f'<ellipse x="{x}" y="{y}" width="{w}" height="{h}" style="{s or st()}" antialias="true" />')
def text(s, x, y, f=None, color='#000000'): L.append(f'<text text="{s}" x="{x}" y="{y}" rotation="0" font="{f or font(4)}" color="{color}" />')
def term(name, x, y, ori): L.append(f'<terminal uuid="{U(name)}" x="{x}" y="{y}" orientation="{ori}" name="{name}" type="Generic" />')
# ---------------- nastro (vista laterale)
BY0, BY1 = -120, -80          # nastro
rect(-50, -185, 290, 135, st('HTMLGrayGainsboro', 'hight'), 4)
text('MODULO NASTRO TRASPORTATORE mod. MCS-700/EV', -44, -175, font(6, True)); text('Elettronica Veneta  -  24 V DC', -44, -167, font(4))
ell(-30, BY0, 40, 40, st('white', 'hight')); ell(-14, BY0 + 16, 8, 8, st('black'))           # tamburo sinistro
ell(190, BY0, 40, 40, st('white', 'hight')); text('M', 205, BY0 + 18, font(7, True)); text('=', 206, BY0 + 28, font(7, True))   # tamburo motore
line(-10, BY0, 210, BY0, st('none', 'eleve')); line(-10, BY1, 210, BY1, st('none', 'eleve'))  # cinghia
rect(-10, BY0 - 3, 220, 3, st('black'))
rect(70, BY0 - 23, 22, 20, st('HTMLGrayDarkGray')); text('pezzo', 72, BY0 - 11, font(4), '#FFFFFF')
# sensore a fibra ottica
rect(120, BY0 - 40, 26, 12, st('black')); text('19B1', 123, BY0 - 32, font(4.5, True), '#FFFFFF')
line(133, BY0 - 28, 133, BY0 - 12, st('none', 'hight', 'yellow')); ell(129, BY0 - 13, 8, 6, st('yellow'))
text('sensore a fibra ottica', 150, BY0 - 33, font(4))
# motore in CC
text('motore CC', 196, BY1 + 12, font(4.5))
# frecce dei due sensi di marcia
arrow(30, BY0 + 14, 90, BY0 + 14); text('19K1 - marcia oraria', 32, BY0 + 24, font(4.5))
arrow(170, BY0 + 14, 110, BY0 + 14); text('19K2 - marcia antioraria', 112, BY0 + 24, font(4.5))
# ---------------- box d'interfaccia
rect(-50, -40, 290, 80, st('white', 'hight'), 3)
text('BOX D\'INTERFACCIA', -44, -31, font(5, True)); text('boccole 2 mm (stessi segnali sul connettore a 25 poli)', 60, -31, font(4))
line(98, -24, 98, 34, st('none', 'hight'))
text('DIGITAL INPUTS', -44, -19, font(4.5, True)); text('DIGITAL OUTPUTS', 104, -19, font(4.5, True))
TERMS = [('19B1', 0, 'red', 'sensore pezzo', '+24 V = pezzo presente', 'pin 2'),
         ('19K1', 120, 'red', 'rele\' marcia oraria', '+24 V = nastro in marcia', 'pin 15'),
         ('19K2', 160, 'red', 'rele\' marcia antioraria', '', 'pin 16'),
         ('0V', 40, 'black', 'alimentazione (-)', '', 'pin 1, 14'),
         ('+24V', 200, 'red', 'alimentazione (+) 1L+', '', 'pin 13, 25')]
for n, x, col, d1, d2, pin in TERMS:
    text(n, x - 6 if len(n) > 2 else x - 3, 13, font(5, True))
    ell(x - 5, 17, 10, 10, st(col)); ell(x - 2, 20, 4, 4, st('white'))
    line(x, 27, x, 60); term(n, x, 60, 's')
    text(pin, x + 7, 25, font(3.5))
text('19B1: uscita del sensore (+24 V con pezzo davanti)', -44, -9, font(4))
text('0V / +24V: alimentazione 24 V DC', -44, -1, font(4))
text('19K1 / 19K2: bobine dei rele\' del motore', 104, -9, font(4))
text('(+24 V su 19K1 = orario, su 19K2 = antiorario)', 104, -1, font(4))
body = '\n        '.join(L)
xml = f'''<definition version="0.100.0" type="element" link_type="simple" width="320" height="260" hotspot_x="60" hotspot_y="195">
    <uuid uuid="{U('mcs700-element')}" />
    <names>
        <name lang="it">Nastro trasportatore Elettronica Veneta MCS-700/EV</name>
        <name lang="en">Elettronica Veneta MCS-700/EV conveyor module</name>
    </names>
    <elementInformations>
        <elementInformation name="label" show="1" />
        <elementInformation name="description" show="1">Modulo nastro trasportatore didattico: motore in CC a due sensi di marcia comandato da due rele' (19K1 orario, 19K2 antiorario), sensore a fibra ottica 19B1 per la presenza del pezzo</elementInformation>
        <elementInformation name="category" show="1">Trainer</elementInformation>
        <elementInformation name="device_type" show="1">Nastro trasportatore</elementInformation>
        <elementInformation name="voltage_rating" show="1">24 V DC</elementInformation>
        <elementInformation name="manufacturer" show="1">Elettronica Veneta</elementInformation>
        <elementInformation name="manufacturer_reference" show="1">MCS-700/EV</elementInformation>
        <elementInformation name="notes" show="1">Morsetti = boccole 2 mm del box d'interfaccia (manuale MCS-700/EV): 19B1 uscita del sensore a fibra ottica, 19K1 e 19K2 bobine dei rele' del motore (con diodo, verso 0V), 0V massa, +24V alimentazione 1L+. Gli stessi segnali sono sul connettore a 25 poli: 1 e 14 = 0V, 2 = 19B1, 13 e 25 = +24V, 15 = 19K1, 16 = 19K2. Non dare +24 V insieme a 19K1 e 19K2.</elementInformation>
    </elementInformations>
    <informations>Libreria "Laboratorio elettrico (IT)" per QElectroTech 0.200.
Simbolo disegnato per questa libreria come vista semplificata del modulo Elettronica Veneta MCS-700/EV e del suo box d'interfaccia.</informations>
    <description>
        {body}
        <dynamic_text x="244" y="-182" z="5" text_width="-1" Halignment="AlignLeft" Valignment="AlignTop" frame="false" rotation="0" keep_visual_rotation="false" text_from="ElementInfo" uuid="{U('label-text')}" font="Liberation Sans,9,-1,5,50,0,0,0,0,0,Regular">
            <text />
            <info_name>label</info_name>
        </dynamic_text>
    </description>
</definition>
'''
open(sys.argv[1], 'w', encoding='utf-8').write('<?xml version="1.0" encoding="UTF-8"?>\n' + xml)

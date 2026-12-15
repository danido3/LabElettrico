import uuid, sys
NS = uuid.UUID('3b7d6a10-0710-4c0d-9d3e-0000005e1e0e')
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
def tag(s, x, y): rect(x, y - 6, len(s) * 4.0 + 3, 8, st('yellow')); text(s, x + 1.5, y, font(4.5, True))
X0, X1 = -50, 330
# ---------------- robot (vista laterale semplificata)
rect(X0, -200, X1 - X0, 150, st('HTMLGrayGainsboro', 'hight'), 4)
text('MODULO ROBOT mod. MCS-710/EV', X0 + 6, -190, font(6, True)); text('Elettronica Veneta  -  24 V DC  -  aria compressa max 6 bar', X0 + 6, -182, font(4))
AL = 'HTMLGrayDarkGray'
rect(-30, -62, 210, 8, st(AL))                                    # base
rect(90, -150, 16, 88, st(AL))                                    # colonna rotante
rect(110, -92, 30, 26, st('white', 'hight')); text('M =', 116, -76, font(5.5, True))   # motore CC + riduttore
rect(140, -88, 18, 18, st('white')); text('ENC', 142, -77, font(4.5, True))             # encoder
tag('CHA/CHB', 140, -96)
rect(66, -76, 22, 8, st('black')); tag('18B1', 54, -82)                                 # induttivo zero meccanico
rect(-10, -168, 120, 14, st('white', 'hight')); line(110, -161, 124, -161, st('none', 'hight'))   # cilindro avanti/indietro
text('cilindro avanti/indietro', 20, -158, font(4))
rect(4, -171, 10, 3, st('red')); tag('18B4', 2, -174)                                  # reed ritratto
rect(86, -171, 10, 3, st('red')); tag('18B5', 82, -174)                                # reed avanti
rect(-4, -154, 16, 48, st('white', 'hight'))                                            # cilindro alto/basso
line(4, -106, 4, -96, st('none', 'eleve'))
rect(-8, -96, 24, 6, st('black'))                                                         # ventosa
text('ventosa', -40, -92, font(4)); text('cilindro', -40, -136, font(4)); text('alto/basso', -40, -129, font(4))
rect(12, -150, 3, 10, st('red')); tag('18B3', 18, -144)                                  # reed alto
rect(12, -118, 3, 10, st('red')); tag('18B2', 18, -112)                                  # reed basso
rect(-6, -74, 20, 12, st('HTMLGrayDarkGray')); text('pezzo', -5, -66, font(3.5), '#FFFFFF')
arrow(112, -128, 150, -128); arrow(150, -122, 112, -122); text('rotazione', 112, -134, font(4)); text('18K2 orario', 152, -127, font(3.5)); text('18K1 antior.', 152, -119, font(3.5))
# legenda
lg = [('18Y1', 'EV 5/2 monostabile: robot alto/basso'), ('18Y2', 'EV: ventosa (presa del pezzo)'),
      ('18Y3', 'EV 5/2 monost.: braccio avanti/indietro'), ('18K1/18K2', 'rele\' motore: antiorario / orario'),
      ('18B1', 'induttivo: zero meccanico'), ('18B2/18B3', 'reed: robot in basso / in alto'),
      ('18B4/18B5', 'reed: braccio ritratto / avanti'), ('CHA/CHB', 'encoder del motore (canali A, B)')]
for k, (a, b) in enumerate(lg):
    y = -168 + 9 * k
    text(a, 196, y, font(4, True)); text(b, 236, y, font(3.8))
text('Uscite: si attivano con +24 V sulla boccola.', 196, -92, font(3.8))
text('Sensori: +24 V sulla boccola quando attivi.', 196, -84, font(3.8))
# ---------------- box d'interfaccia
rect(X0, -40, X1 - X0, 82, st('white', 'hight'), 3)
text('BOX D\'INTERFACCIA', X0 + 6, -31, font(5, True)); text('boccole 2 mm (stessi segnali sul connettore a 25 poli: il numero piccolo e\' il pin)', 50, -31, font(4))
line(160, -22, 160, 36, st('none', 'hight'))
text('DIGITAL INPUTS', X0 + 6, -18, font(4.5, True)); text('DIGITAL OUTPUTS', 166, -18, font(4.5, True))
TERMS = [('18B1', 0, 'red', '2'), ('18B2', 20, 'red', '3'), ('18B3', 40, 'red', '4'), ('18B4', 60, 'red', '5'), ('18B5', 80, 'red', '6'),
         ('CHA', 100, 'red', '7'), ('CHB', 120, 'red', '8'), ('0V', 140, 'black', '1,14'),
         ('18Y1', 180, 'red', '15'), ('18Y2', 200, 'red', '16'), ('18Y3', 220, 'red', '17'), ('18K1', 240, 'red', '18'), ('18K2', 260, 'red', '19'), ('+24V', 280, 'red', '13,25')]
for n, x, col, pin in TERMS:
    text(pin, x - (2 if len(pin) == 1 else 4 if len(pin) == 2 else 6), 0, font(3.5))
    text(n, x - (3 if len(n) <= 2 else 5 if len(n) == 3 else 7), 12, font(4.5, True))
    ell(x - 5, 16, 10, 10, st(col)); ell(x - 2, 19, 4, 4, st('white'))
    line(x, 26, x, 70); term(n, x, 70, 's')
body = '\n        '.join(L)
xml = f'''<definition version="0.100.0" type="element" link_type="simple" width="400" height="290" hotspot_x="60" hotspot_y="210">
    <uuid uuid="{U('mcs710-element')}" />
    <names>
        <name lang="it">Modulo robot Elettronica Veneta MCS-710/EV</name>
        <name lang="en">Elettronica Veneta MCS-710/EV robot module</name>
    </names>
    <elementInformations>
        <elementInformation name="label" show="1" />
        <elementInformation name="description" show="1">Modulo robot pneumatico didattico: cilindro alto/basso (18Y1), ventosa (18Y2), cilindro avanti/indietro (18Y3), rotazione con motore CC a due rele' (18K1 antiorario, 18K2 orario) ed encoder (CHA, CHB); sensori 18B1 induttivo, 18B2-18B5 reed</elementInformation>
        <elementInformation name="category" show="1">Trainer</elementInformation>
        <elementInformation name="device_type" show="1">Robot pneumatico</elementInformation>
        <elementInformation name="voltage_rating" show="1">24 V DC</elementInformation>
        <elementInformation name="manufacturer" show="1">Elettronica Veneta</elementInformation>
        <elementInformation name="manufacturer_reference" show="1">MCS-710/EV</elementInformation>
        <elementInformation name="notes" show="1">Morsetti = boccole 2 mm del box d'interfaccia (manuale MCS-710/EV). Connettore 25 poli: 1 e 14 = 0V, 2 = 18B1, 3 = 18B2, 4 = 18B3, 5 = 18B4, 6 = 18B5, 7 = CHA, 8 = CHB, 13 e 25 = +24V, 15 = 18Y1, 16 = 18Y2, 17 = 18Y3, 18 = 18K1, 19 = 18K2. Elettrovalvole 5/2 monostabili: la posizione resta finche' la bobina e' alimentata. Non comandare insieme 18K1 e 18K2. Aria compressa 4-5 bar per le esercitazioni (max 6 bar).</elementInformation>
    </elementInformations>
    <informations>Libreria "Laboratorio elettrico (IT)" per QElectroTech 0.200.
Simbolo disegnato per questa libreria come vista semplificata del modulo robot Elettronica Veneta MCS-710/EV e del suo box d'interfaccia.</informations>
    <description>
        {body}
        <dynamic_text x="{X1 + 4}" y="-197" z="5" text_width="-1" Halignment="AlignLeft" Valignment="AlignTop" frame="false" rotation="0" keep_visual_rotation="false" text_from="ElementInfo" uuid="{U('label-text')}" font="Liberation Sans,9,-1,5,50,0,0,0,0,0,Regular">
            <text />
            <info_name>label</info_name>
        </dynamic_text>
    </description>
</definition>
'''
open(sys.argv[1], 'w', encoding='utf-8').write('<?xml version="1.0" encoding="UTF-8"?>\n' + xml)

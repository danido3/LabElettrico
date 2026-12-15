"""Simboli CPU S7-1200 come vista frontale semplificata."""
import uuid, sys
NS = uuid.UUID('6f1c2a52-1215-4c0d-9d3e-000000001215')
def font(sz, bold=False): return 'Liberation Sans,%g,-1,5,%d,0,0,0,0,0,Regular' % (sz, 75 if bold else 50)
def st(fill='none', weight='normal', color='black', ls='normal'):
    return f'line-style:{ls};line-weight:{weight};filling:{fill};color:{color}'
P = 20
DI = [('I0.%d' % i, '.%d' % i) for i in range(8)] + [('I1.%d' % i, '.%d' % i) for i in range(6)]
SPECS = {
 '1215C_DC_DC_DC': dict(
    seed='', cpu='CPU 1215C', ver='DC/DC/DC', code='6ES7215-1AG40-0XB0', name='PLC Siemens S7-1200 CPU 1215C DC/DC/DC',
    en='Siemens S7-1200 CPU 1215C DC/DC/DC',
    top=[('L+', 'L+'), ('M', 'M'), ('FE', 'FE'), ('L+out', 'L+'), ('Mout', 'M'), ('1M', '1M')] + DI,
    top_groups=[('24 V DC', -8, False), ('SENSOR', 52, False), ('DI a', 140, True), ('DI b', 300, True)],
    top2=None,
    bot=[(100, [('2M', '2M'), ('AQ0', '0'), ('AQ1', '1'), ('3M', '3M'), ('AI0', '0'), ('AI1', '1')], 'X11', True,
          [('AQ', 26, True), ('AI', 86, True)]),
         (240, [('4L+', '4L+'), ('4M', '4M')] + [('Q0.%d' % i, '.%d' % i) for i in range(8)] + [('Q1.%d' % i, '.%d' % i) for i in range(2)], 'X12', False,
          [('24 V DC', -6, False), ('DQ a', 40, True), ('DQ b', 160, True)])],
    out_leds=(240, 2, 12), ports=2, hx1=480,
    data='14 DI 24 V DC  /  10 DQ 24 V DC 0,5 A  /  2 AI 0-10 V  /  2 AQ 0-20 mA',
    note='1M = comune ingressi  -  4L+ / 4M = alimentazione uscite  -  AI non usati: cortocircuitarli',
    desc='PLC Siemens SIMATIC S7-1200 CPU 1215C DC/DC/DC: 14 ingressi 24 V DC, 10 uscite a transistor 24 V DC 0,5 A, 2 ingressi analogici 0-10 V, 2 uscite analogiche 0-20 mA, 2 porte PROFINET',
    volt='24 V DC',
    notes='Morsetti come da manuale di sistema S7-1200 (CPU 1215C DC/DC/DC): X10 alimentazione e ingressi digitali, X11 analogici (connettore dorato), X12 uscite digitali. I nomi dei morsetti sono gli indirizzi predefiniti (I0.0..., Q0.0..., AI0 = IW64, AI1 = IW66, AQ0 = QW64, AQ1 = QW66).'),
 '1214C_AC_DC_RLY': dict(
    seed='1214C-AC-DC-RLY', cpu='CPU 1214C', ver='AC/DC/RLY', code='6ES7214-1BG40-0XB0', name='PLC Siemens S7-1200 CPU 1214C AC/DC/Relè',
    en='Siemens S7-1200 CPU 1214C AC/DC/Relay',
    top=[('L1', 'L1'), ('N', 'N'), ('FE', 'FE'), ('L+out', 'L+'), ('Mout', 'M'), ('1M', '1M')] + DI,
    top_groups=[('120-240 V AC', -8, False), ('SENSOR', 52, False), ('DI a', 140, True), ('DI b', 300, True)],
    top2=(420, [('2M', '2M'), ('AI0', '0'), ('AI1', '1')], 'X11', [('AI', 22, True)]),
    bot=[(160, [('1L', '1L')] + [('Q0.%d' % i, '.%d' % i) for i in range(5)] + [('2L', '2L')] + [('Q0.%d' % i, '.%d' % i) for i in range(5, 8)] + [('Q1.%d' % i, '.%d' % i) for i in range(2)], 'X12', False,
          [('DQ a', 40, True), ('DQ a', 160, True), ('DQ b', 200, True)])],
    out_leds=(160, None, 12), ports=1, hx1=480,
    data='14 DI 24 V DC  /  10 DQ a rele\' 2 A  /  2 AI 0-10 V  /  alimentazione 85-264 V AC',
    note='1M = comune ingressi  -  1L = comune uscite .0-.4, 2L = comune uscite .5-b.1  -  AI non usati: cortocircuitarli',
    desc='PLC Siemens SIMATIC S7-1200 CPU 1214C AC/DC/Relè: alimentazione 85-264 V AC, 14 ingressi 24 V DC, 10 uscite a relè 2 A, 2 ingressi analogici 0-10 V, 1 porta PROFINET',
    volt='120-240 V AC',
    notes='Morsetti come da manuale di sistema S7-1200 (CPU 1214C AC/DC/Relay): X10 alimentazione e ingressi digitali, X11 ingressi analogici (connettore dorato), X12 uscite a relè con due comuni (1L per DQ a.0-a.4, 2L per DQ a.5-b.1). I nomi dei morsetti sono gli indirizzi predefiniti (I0.0..., Q0.0..., AI0 = IW64, AI1 = IW66). L+/M di X10 sono l\'uscita 24 V DC per i sensori.'),
}
def build(key, out):
    S = SPECS[key]
    U = lambda s: '{%s}' % uuid.uuid5(NS, S['seed'] + s)
    HX0, HX1, HY0, HY1 = -60, S['hx1'], -80, 150
    TT, TB = -100, 170
    L = []
    def line(x1, y1, x2, y2, s=None): L.append(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" end1="none" end2="none" length1="1.5" length2="1.5" style="{s or st()}" antialias="false" />')
    def rect(x, y, w, h, s=None, r=0): L.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" ry="{r}" style="{s or st()}" antialias="false" />')
    def ell(x, y, w, h, s=None): L.append(f'<ellipse x="{x}" y="{y}" width="{w}" height="{h}" style="{s or st()}" antialias="true" />')
    def text(s, x, y, rot=0, f=None): L.append(f'<text text="{s}" x="{x}" y="{y}" rotation="{rot}" font="{f or font(4)}" color="#000000" />')
    def term(name, x, y, ori): L.append(f'<terminal uuid="{U(name)}" x="{x}" y="{y}" orientation="{ori}" name="{name}" type="Generic" />')
    def morsettiera(x0, n, y, fill='white'):
        rect(x0 - 9, y, n * P - 2, 22, st(fill))
        for i in range(n):
            x = x0 + i * P
            if i: line(x - 10, y, x - 10, y + 22)
            ell(x - 4, y + 7, 8, 8, st('white')); line(x - 2.5, y + 13.5, x + 2.5, y + 8.5)
    def lab(s, x, y): text(s, x - 3 if len(s) < 3 else x - 5, y, 0, font(4.5))
    rect(HX0, HY0, HX1 - HX0, HY1 - HY0, st('HTMLGrayGainsboro', 'hight'), 4)
    # X10
    morsettiera(0, len(S['top']), HY0 + 2)
    for i, (n, l) in enumerate(S['top']):
        x = i * P; line(x, TT, x, HY0 + 2); term(n, x, TT, 'n'); lab(l, x, HY0 + 31)
    text('X10', HX0 + 4, HY0 + 15, 0, font(6, True))
    for g, gx, b in S['top_groups']: text(g, gx, HY0 + 39, 0, font(4.5 if b else 4, b))
    for i in range(6, 20):
        x = i * P; rect(x - 3, HY0 + 44, 6, 4, st('green')); text(S['top'][i][0], x - 6, HY0 + 55, 0, font(3.5))
    if S['top2']:
        x0, pins, nm, groups = S['top2']
        morsettiera(x0, len(pins), HY0 + 2, 'HTMLYellowGold')
        for i, (n, l) in enumerate(pins):
            x = x0 + i * P; line(x, TT, x, HY0 + 2); term(n, x, TT, 'n'); lab(l, x, HY0 + 31)
        for g, gx, b in groups: text(g, x0 + gx, HY0 + 39, 0, font(4.5, b))
        text(nm, x0 + 2, HY0 + 52, 0, font(6, True))
    # pannello centrale
    rect(HX0 + 6, -18, HX1 - HX0 - 12, 92, st('white'))
    for k, s in enumerate(('RUN/STOP', 'ERROR', 'MAINT')):
        rect(HX0 + 12, -8 + 12 * k, 8, 5, st('green' if k == 0 else 'none')); text(s, HX0 + 23, -3 + 12 * k, 0, font(4.5))
    text('SIEMENS', 20, 4, 0, font(11, True))
    text('SIMATIC', 20, 20, 0, font(7, True)); text('S7-1200', 75, 20, 0, font(7))
    text(S['cpu'], 260, 6, 0, font(10, True)); text(S['ver'], 262, 20, 0, font(7, True))
    text(S['code'], 262, 30, 0, font(4.5))
    rect(HX1 - 90, -12, 72, 30, st('none', 'normal', 'black', 'dashed')); text('SIMATIC', HX1 - 80, 0, 0, font(4)); text('MEMORY CARD', HX1 - 80, 8, 0, font(4))
    text(S['data'], 20, 42, 0, font(4.5)); text(S['note'], 20, 52, 0, font(4))
    for k in range(S['ports']):
        x = HX0 + 14 + 36 * k
        rect(x, 58, 5, 4, st('green')); text('LINK', x + 7, 62, 0, font(3.5))
        rect(x, 65, 5, 4, st('HTMLYellowGold')); text('Rx/Tx', x + 7, 69, 0, font(3.5))
    # in basso
    GY = HY1 - 40
    ob, skip, n = S['out_leds']
    for base, pins, nm, gold, groups in S['bot']:
        morsettiera(base, len(pins), HY1 - 26, 'HTMLYellowGold' if gold else 'white')
        for i, (tn, l) in enumerate(pins):
            x = base + i * P; line(x, HY1 - 4, x, TB); term(tn, x, TB, 's'); lab(l, x, HY1 - 31)
            if tn.startswith('Q'):
                rect(x - 3, HY1 - 52, 6, 4, st('green')); text(tn, x - 6, HY1 - 55, 0, font(3.5))
        for g, gx, b in groups: text(g, base + gx, GY, 0, font(4.5 if b else 4, b))
        text(nm, base - 9, TB + 10, 0, font(6, True))
    for k in range(S['ports']):
        x = HX0 + 8 + 38 * k
        rect(x, HY1 - 26, 32, 22, st('white')); rect(x + 6, HY1 - 20, 20, 12, st('black')); rect(x + 11, HY1 - 8, 10, 3, st('black'))
        text('X1 P%d R' % (k + 1) if S['ports'] > 1 else 'X1 P1', x + 3, HY1 - 29, 0, font(4))
    text('PROFINET (LAN)', HX0 + 10, HY1 - 40, 0, font(4.5, True))
    body = '\n        '.join(L)
    W = HX1 - HX0 + 20
    xml = f'''<definition version="0.100.0" type="element" link_type="simple" width="{W}" height="300" hotspot_x="70" hotspot_y="110">
    <uuid uuid="{U('cpu1215c-dcdcdc-element')}" />
    <names>
        <name lang="it">{S['name']}</name>
        <name lang="en">{S['en']}</name>
    </names>
    <elementInformations>
        <elementInformation name="label" show="1" />
        <elementInformation name="description" show="1">{S['desc']}</elementInformation>
        <elementInformation name="category" show="1">PLC</elementInformation>
        <elementInformation name="device_type" show="1">PLC</elementInformation>
        <elementInformation name="voltage_rating" show="1">{S['volt']}</elementInformation>
        <elementInformation name="manufacturer" show="1">Siemens</elementInformation>
        <elementInformation name="manufacturer_reference" show="1">{S['code']}</elementInformation>
        <elementInformation name="notes" show="1">{S['notes']}</elementInformation>
    </elementInformations>
    <informations>Libreria "Laboratorio elettrico (IT)" per QElectroTech 0.200.
Simbolo disegnato per questa libreria come vista frontale semplificata; piedinatura dal manuale Siemens S7-1200.</informations>
    <description>
        {body}
        <dynamic_text x="{HX1 + 4}" y="{HY0 - 18}" z="5" text_width="-1" Halignment="AlignLeft" Valignment="AlignTop" frame="false" rotation="0" keep_visual_rotation="false" text_from="ElementInfo" uuid="{U('label-text')}" font="Liberation Sans,9,-1,5,50,0,0,0,0,0,Regular">
            <text />
            <info_name>label</info_name>
        </dynamic_text>
    </description>
</definition>
'''
    open(out, 'w', encoding='utf-8').write('<?xml version="1.0" encoding="UTF-8"?>\n' + xml)
if __name__ == '__main__':
    build(sys.argv[1], sys.argv[2])

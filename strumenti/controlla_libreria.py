import os,re,glob,collections,sys
import xml.etree.ElementTree as ET
ROOT=sys.argv[1]
issues=collections.defaultdict(list); uuids={}; stats=collections.Counter()
def iss(f,m): issues[os.path.relpath(f,ROOT)].append(m)
for d,ds,fs in os.walk(ROOT):
    if 'qet_directory' not in fs: iss(d,'cartella senza qet_directory')
    else:
        try:
            r=ET.parse(os.path.join(d,'qet_directory')).getroot()
            if not [n for n in r.iter('name') if n.get('lang')=='it' and (n.text or '').strip()]: iss(d,'cartella senza nome italiano')
        except Exception as e: iss(d,'qet_directory illeggibile: %s'%e)
for f in sorted(glob.glob(ROOT+'/**/*.elmt',recursive=True)):
    stats['elementi']+=1
    try: r=ET.parse(f).getroot()
    except Exception as e: iss(f,'XML non valido: %s'%e); continue
    if r.tag!='definition': iss(f,'radice non definition')
    W,H,hx,hy=[int(float(r.get(k,'0'))) for k in ('width','height','hotspot_x','hotspot_y')]
    if W%10 or H%10: iss(f,'larghezza/altezza non multiple di 10 (%d x %d)'%(W,H))
    u=r.find('uuid'); uid=u.get('uuid') if u is not None else None
    if not uid: iss(f,'manca uuid')
    elif uid in uuids: iss(f,'uuid uguale a '+uuids[uid])
    else: uuids[uid]=os.path.relpath(f,ROOT)
    names={n.get('lang'):(n.text or '').strip() for n in r.iter('name')}
    if not names.get('it'): iss(f,'manca il nome italiano')
    lt=r.get('link_type','simple'); stats['link_'+lt]+=1
    kinds={k.get('name'):k.text for k in r.iter('kindInformation')}
    if lt=='slave':
        if kinds.get('type') not in ('simple','power','delayOn','delayOff','delayOnOff'): iss(f,'contatto: tipo %r'%kinds.get('type'))
        if kinds.get('state') not in ('NO','NC','SW'): iss(f,'contatto: stato %r'%kinds.get('state'))
    if lt=='master' and kinds.get('type') not in ('coil','protection','commutator'): iss(f,'comando: tipo %r'%kinds.get('type'))
    desc=r.find('description')
    terms=[t for t in desc.iter('terminal')] if desc is not None else []
    pos=collections.Counter()
    for t in terms:
        x,y=float(t.get('x')),float(t.get('y'))
        if x%10 or y%10: iss(f,'morsetto fuori griglia (%g,%g)'%(x,y))
        if not (-hx<=x<=W-hx and -hy<=y<=H-hy): iss(f,'morsetto fuori dal riquadro (%g,%g)'%(x,y))
        if t.get('orientation') not in ('n','s','e','w'): iss(f,'morsetto senza orientamento')
        pos[(x,y)]+=1
        if not t.get('uuid'): iss(f,'morsetto senza uuid')
    for p,c in pos.items():
        if c>1: iss(f,'due morsetti nello stesso punto %s'%(p,))
    tu=[t.get('uuid') for t in terms if t.get('uuid')]
    if len(tu)!=len(set(tu)): iss(f,'uuid dei morsetti ripetuti')
    lab=[t for t in desc.iter('dynamic_text') if t.get('text_from')=='ElementInfo' and t.findtext('info_name')=='label'] if desc is not None else []
    path=os.path.relpath(f,ROOT)
    front=re.search(r'Fronte_quadro|Montaggio|14_Unifilari|Centralini',path)
    if terms and not lab and not front and not re.search('sorgente',path): iss(f,'nessun testo per la sigla')
    if len(lab)>1: iss(f,'%d testi per la sigla'%len(lab))
    # disegno dentro il riquadro
    for e in (desc if desc is not None else []):
        for k in ('x','x1','x2'):
            v=e.get(k)
            if v is not None and not (-hx-2<=float(v)<=W-hx+2): iss(f,'disegno fuori riquadro in x (%s=%s, %s)'%(k,v,e.tag)); break
        for k in ('y','y1','y2'):
            v=e.get(k)
            if v is not None and e.tag not in('text','dynamic_text') and not (-hy-2<=float(v)<=H-hy+2): iss(f,'disegno fuori riquadro in y (%s=%s, %s)'%(k,v,e.tag)); break
    if not terms and not front: stats['senza_morsetti']+=1; iss(f,'(info) nessun morsetto')
# --- risultato: errori (bloccanti) e note (informative)
TESTI = ('dynamic_text', 'text', 'input')
def e_nota(m):
    if m.startswith('(info)'): return True
    # QElectroTech accetta testi fuori dal riquadro dell'elemento: e' solo una nota
    if m.startswith('disegno fuori riquadro') and m.rstrip(')').split(', ')[-1] in TESTI: return True
    return False
errori, note = [], []
for k, v in issues.items():
    for m in dict.fromkeys(v):
        (note if e_nota(m) else errori).append('%-75s %s' % (k[:75], m))
print(dict(stats))
if note:
    print('\nNOTE (%d, non bloccanti):' % len(note))
    for r in note: print('  ' + r)
if errori:
    print('\nERRORI (%d):' % len(errori))
    for r in errori: print('  ' + r)
print('\nRISULTATO: %d errori, %d note' % (len(errori), len(note)))
sys.exit(1 if errori else 0)

import sys,glob,os,re,math,html
import xml.etree.ElementTree as ET
def style(s):
    d=dict(kv.split(':') for kv in (s or '').split(';') if ':' in kv)
    w={'thin':0.5,'normal':1,'hight':2,'eleve':2}.get(d.get('line-weight','normal'),1)
    dash='stroke-dasharray="2,2"' if d.get('line-style') in('dashed','dotted') else ''
    fill={'black':'black','white':'white'}.get(d.get('filling','none'),'none')
    col=d.get('color','black')
    return f'stroke="{col}" stroke-width="{w}" fill="{fill}" {dash}'
def svg(path):
    r=ET.parse(path).getroot(); desc=r.find('description')
    W=float(r.get('width')); H=float(r.get('height')); hx=float(r.get('hotspot_x')); hy=float(r.get('hotspot_y'))
    out=[]
    for e in desc:
        t=e.tag; s=style(e.get('style'))
        if t=='line': out.append(f'<line x1="{e.get("x1")}" y1="{e.get("y1")}" x2="{e.get("x2")}" y2="{e.get("y2")}" {s}/>')
        elif t=='rect': out.append(f'<rect x="{e.get("x")}" y="{e.get("y")}" width="{e.get("width")}" height="{e.get("height")}" {s}/>')
        elif t in('circle',): d=float(e.get('diameter')); out.append(f'<circle cx="{float(e.get("x"))+d/2}" cy="{float(e.get("y"))+d/2}" r="{d/2}" {s}/>')
        elif t=='ellipse': w=float(e.get('width'));h=float(e.get('height')); out.append(f'<ellipse cx="{float(e.get("x"))+w/2}" cy="{float(e.get("y"))+h/2}" rx="{w/2}" ry="{h/2}" {s}/>')
        elif t=='polygon':
            pts=[]; i=1
            while e.get(f'x{i}') is not None: pts.append(f'{e.get(f"x{i}")},{e.get(f"y{i}")}'); i+=1
            tag='polygon' if e.get('closed','true')!='false' else 'polyline'
            out.append(f'<{tag} points="{" ".join(pts)}" {s}/>')
        elif t=='arc':
            x,y,w,h=[float(e.get(k)) for k in('x','y','width','height')]; st=float(e.get('start')); an=float(e.get('angle'))
            cx,cy,rx,ry=x+w/2,y+h/2,w/2,h/2
            a1=math.radians(st); a2=math.radians(st+an)
            p1=(cx+rx*math.cos(a1),cy-ry*math.sin(a1)); p2=(cx+rx*math.cos(a2),cy-ry*math.sin(a2))
            large=1 if abs(an)>180 else 0; sweep=0 if an>0 else 1
            out.append(f'<path d="M{p1[0]},{p1[1]} A{rx},{ry} 0 {large} {sweep} {p2[0]},{p2[1]}" {s}/>')
        elif t=='text':
            fs=e.get("size") or (e.get("font","x,6").split(",")[1])
            rt=e.get("rotation","0") or "0"
            out.append(f'<text transform="translate({e.get("x")},{e.get("y")}) rotate({rt})" font-size="{fs}" font-family="sans-serif">{html.escape(e.get("text") or "")}</text>')
        elif t=='dynamic_text' and e.get('text_from')=='UserText':
            fs=re.search(r',(\d+),',e.get('font','x,6,')); fs=fs.group(1) if fs else 6
            out.append(f'<text x="{e.get("x")}" y="{float(e.get("y"))+float(fs)}" font-size="{fs}" font-family="sans-serif" fill="#888">{html.escape(e.findtext("text") or "")}</text>')
        elif t=='terminal': out.append(f'<circle cx="{e.get("x")}" cy="{e.get("y")}" r="1.2" fill="red"/>')
    return W,H,hx,hy,''.join(out)

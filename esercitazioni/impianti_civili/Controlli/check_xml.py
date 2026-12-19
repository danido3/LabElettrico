import json,sys,collections, pathlib
from lxml import etree as E
# Exact persisted project data; reconstruct qet.* calls used by original check script only.
res=[]
for fn in sorted(pathlib.Path(sys.argv[1]).glob('*.qet')):
 root=E.parse(str(fn)).getroot();defs={}
 for el in root.findall('collection//element'):
  pp=[];u=el
  while u.tag!='collection':pp.append(u.get('name'));u=u.getparent()
  defs['embed://'+'/'.join(reversed(pp))]=el.find('definition')
 project={'file':fn.name,'folios':[]}
 for d in root.findall('diagram'):
  used=collections.Counter();cs=[]
  for c in d.findall('conductors/conductor'):
   for i in ('1','2'):used[(c.get('element'+i),c.get('terminal'+i))]+=1
   cs.append({'uuid':c.get('uuid'),'num':c.get('num','')})
  els=[]
  for e in d.findall('elements/element'):
   dd=defs[e.get('type')];u=e.get('uuid');term=[(t.get('name') or '')+' ('+str(used[(u,t.get('uuid'))])+' conductor'+('s' if used[(u,t.get('uuid'))]!=1 else '')+')' for t in dd.findall('description/terminal')]
   info={q.get('name'):q.text or '' for q in e.findall('elementInformations/elementInformation')};name=dd.findtext('names/name[@lang="it"]') or dd.findtext('names/name[@lang="en"]') or 'simbolo';links=[q.get('uuid') for q in e.findall('links_uuids/link_uuid')]
   els.append({'uuid':u,'label':info.get('label',''),'name':name,'lt':dd.get('link_type') or 'simple','term':term,'links':links})
  project['folios'].append({'title':d.get('title'),'elements':els,'conductors':cs})
 res.append(project)
print(json.dumps(res,ensure_ascii=False))

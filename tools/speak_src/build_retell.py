import json,os
H=os.path.dirname(os.path.abspath(__file__));E={};c=None
for n,l in enumerate(open(H+'/retell.txt',encoding='utf8'),1):
    l=l.strip()
    if not l: continue
    if l[0]=='@': c=l[1:];E[c]=[];continue
    p=l.split('|');assert len(p)==5,(n,len(p));k=[x.strip() for x in p[3].split(';')];w=p[4].split(';');assert len(k)==5 and len(w)==5,n
    E[c].append({'i':p[0],'t':p[1],'x':p[2],'k':k,'w':w})
assert all(len(v)==3 for v in E.values()) and list(E)==['A1','A2','B1','B2','C1','C2']
print({b:[len(s['x'].split()) for s in v] for b,v in E.items()})
json.dump(E,open(H+'/../../content/retell_en.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))

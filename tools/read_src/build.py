# python3 build.py -> ../../content/readx_en.json  (textos originales de ShadowFlow, formatos tipo Cambridge)
import json,os,re,random
H=os.path.dirname(os.path.abspath(__file__));O={'g':[],'m':[]};c=None
for l in open(H+'/R.txt',encoding='utf8').read().split('\n'):
    if not l.strip():continue
    if l[:3]=='#G ':lv,t=l[3:].split('|');c={'lv':lv,'t':t,'p':[],'o':[],'a':{}};O['g'].append(c);k='g'
    elif l[:3]=='#M ':lv,t,s=l[3:].split('|');c={'lv':lv,'t':t,'s':s,'x':[],'q':[]};O['m'].append(c);k='m'
    elif k=='g' and re.match(r'(\d|X)= ',l):c['o'].append([l[0],l[3:]])
    elif k=='g':c['p'].append(l)
    elif l[:2]=='q|':_,q,a,e=l.split('|');c['q'].append([q,'ABCD'.index(a),e])
    else:a,n,x=l.split('|');c['x'].append([n,x])
for g in O['g']:
    o=g['o'];random.Random(g['t']).shuffle(o);n=len([x for x in o if x[0]!='X'])
    g['a']=[[x[0] for x in o].index(str(i+1)) for i in range(n)];g['o']=[x[1] for x in o]
    assert sum(p.count('[') for p in g['p'])==n==5,g['t']
for m in O['m']:assert len(m['x'])==4 and len(m['q']) in(8,10)
json.dump(O,open(H+'/../../content/readx_en.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
print([(g['lv'],g['t'],len(' '.join(g['p']+g['o']).split())) for g in O['g']],[(m['lv'],m['t'],len(m['q']),sum(len(x[1].split()) for x in m['x'])) for m in O['m']])
# las citas de las explicaciones deben estar en el texto correcto
for m in O['m']:
    for q,a,e in m['q']:
        for z in re.findall(r'"([^"]+)"',e):
            for part in re.split(r'…',z):
                part=part.strip(' .!');
                if part and part.lower() not in m['x'][a][1].lower():print('!! cita',m['t'],q,part)

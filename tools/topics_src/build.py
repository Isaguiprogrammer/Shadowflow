# python3 build.py -> ../../content/topics_en.json   (contenido original de ShadowFlow)
import json,os,re,sys,collections
H=os.path.dirname(os.path.abspath(__file__));LV=['A1','A2','B1','B2','C1','C2'];out={'t':{},'f':{}};bad=[]
MALE=set('Hughes Tariq Declan Gareth Walter Felix Yusuf Fraser Quispe Kenji Ruiz Bianchi Novak Boris Ingvar Teo Rasmus Adeyemi Falk Anselm Lucian Magnus Matteo Cosmo Bellamy Ignatius Edmund Tom Ben Max Leo Sam Jack Luke Mark Daniel David Peter Paul Oliver Harry George Adam Alex Chris Mike Omar Marco James Nick Rob Robert Will Dan Joe Steve Tim Simon Martin Henry Noah Oscar Hugo Ravi Diego Carlos Pablo Mr Reyes Ray Samuel Theo Finn Jake Liam Bruno Diaz'.split())
seen={}
for lv in LV:
    T=[];c=None
    for n,l in enumerate(open(f'{H}/{lv}.txt',encoding='utf8'),1):
        l=l.rstrip('\n')
        if not l.strip(): continue
        if l[0]=='#':
            i,es,en=[x.strip() for x in l[1:].split('|')];c={'i':i,'es':es,'en':en,'v':[],'a':[],'d':[],'q':[]};T.append(c)
            for k in (es.lower(),en.lower()):
                if k in seen: print('título repetido',lv,k,'↔',seen[k])
                seen[k]=lv
            continue
        k,r=l[0],l[2:].strip()
        if k=='G':c['g']=r
        elif k=='S':c['s']=r
        elif k=='P':c['p']=r
        elif k=='V':
            p=r.split('|');assert len(p)==5 and p[0] in 'nvax',(lv,n,l);c['v'].append(p)
        elif k in '1234':
            q=[x.strip() for x in r.split(';') if x.strip()];assert len(q)==2,(lv,n,l);c['q'].append(q)
        elif k=='5':
            a,b=r.split('||');c['c']=[a.strip(),b.strip()]
        elif k=='A':
            p=r.split('|');assert len(p)==2 and p[0].rstrip().endswith('?'),(lv,n,l);c['a'].append(p)
        elif k=='D':
            p=r.split('|');assert len(p)==2 and p[0] in 'AB',(lv,n,l);c['d'].append(p)
        elif k=='M':
            p=r.split('||');assert len(p)==4,(lv,n,l);c['m']=p
        else: raise Exception((lv,n,l))
    for c in T:
        assert len(c['q'])==4 and len(c['a'])==3 and len(c['d'])==4 and all(k in c for k in 'gspcm'),(lv,c['es'])
        k=collections.Counter(v[0] for v in c['v'])
        if len(c['v'])!=8 or min(k.get(x,0) for x in 'nvax')<1: bad.append((lv,c['es'],dict(k)))
        w=[len(x.split()) for x in c['m'][1:]]
        if not w[0]<w[1]<w[2]: bad.append((lv,c['es'],'modelos',w))
        nm=re.findall(r'[A-Z][a-z]+',c['s'].split('.')[0]);c['x']=1 if any(x in MALE for x in nm) else 0
    assert len(T)==20,(lv,len(T));out['t'][lv]=T
cur=None;K='st as ex op fu ch sk mo re eg ag di xp ju de co ov cl kt'.split()
for l in open(H+'/FRASES.txt',encoding='utf8'):
    l=l.strip()
    if not l: continue
    if l[0]=='@':cur=out['f'][l[1:]]={k:[] for k in K};continue
    p=l.split('|');assert len(p)==4,l;cur[p[0]].append(p[1:])
for lv in LV:
    assert all(len(v)==2 for v in out['f'][lv].values()),lv
f=H+'/../../content/topics_en.json';json.dump(out,open(f,'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
qs=[q for lv in LV for t in out['t'][lv] for s in t['q'] for q in s]
print(sum(map(len,out['t'].values())),'temas',len(qs),'preguntas',len(set(qs)),'distintas',sum(len(t['v']) for lv in LV for t in out['t'][lv]),'palabras',os.path.getsize(f)//1024,'KB');print('REVISAR',bad)
for lv in LV: print(lv,[round(sum(len(t['m'][i].split()) for t in out['t'][lv])/20) for i in (1,2,3)],[t['s'].split('.')[0][:38]+('♂' if t['x'] else '♀') for t in out['t'][lv]])

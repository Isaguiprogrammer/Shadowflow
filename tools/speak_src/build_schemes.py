import json,os
H=os.path.dirname(os.path.abspath(__file__))
FN=['ini','pre','res','rea','des','seg','man'];E={};c=x=None
sp=lambda t,s:[i.strip() for i in t.split(s)]
for n,l in [(f+str(i),l) for f in('schemes','schemes_b','schemes_i','schemes_a') for i,l in enumerate(open(H+'/'+f+'.txt',encoding='utf8'),1)]:
    l=l.strip()
    if not l: continue
    if l[0]=='@': c=l[1:];E[c]=[];continue
    if l[0]=='=':
        p=l[1:].split('|');assert len(p)==6,n
        x={'id':p[0],'i':p[1],'n':p[2],'cat':p[3],'df':int(p[4]),'sk':p[5],'f':{},'d':[],'b':[],'v':[],'w':[]};E[c].append(x);continue
    k,t=l.split(': ',1)
    if k in FN: x['f'][k]=[sp(i,'~') for i in sp(t,' | ')];assert all(len(i)==2 for i in x['f'][k]),n
    elif k in 'AB': x['d'].append([k]+sp(t,'~'))
    elif k=='bld': a,b=t.split('|');x['b'].append([sp(a,';'),b])
    elif k=='voc': x['v']=[sp(i,'~') for i in sp(t,' | ')];assert all(len(i)==3 for i in x['v']),n
    elif k=='var':
        x['w']=[[a,sp(b,';')] for a,b in (sp(i,'~') for i in sp(t,' | '))]
    elif k=='meta': x['m']=sp(t,';');assert len(x['m'])==4,n
    else: assert k in('sit','goal','pA','pB','tw'),(n,k);x[k]=t
ORD=['B%02d'%i for i in range(1,13)]+['I%02d'%i for i in range(1,13)]+['AD%02d'%i for i in range(1,7)]
assert set(E)==set(ORD),set(ORD)^set(E);E={k:E[k] for k in ORD}
LG={}
for n,l in enumerate(open(H+'/long.txt',encoding='utf8'),1):
    l=l.strip()
    if not l: continue
    if l[0]=='@': c,f=l[1:].split('|');LG[c]={'f':f,'q':[]};continue
    p=l.split('|');assert len(p)==5,n
    st=[sp(i,'=') for i in p[4].split(';')];assert len(st)==5 and all(len(i)==2 for i in st),(n,st)
    LG[c]['q'].append([p[0],p[1],p[2],p[3],st])
assert list(LG)==ORD and all(len(x['q'])==3 for x in LG.values())
qs=[q[2] for x in LG.values() for q in x['q']];assert len(set(qs))==90
seen={}
for c,L in E.items():
    W=[]
    for x in L:
        assert len({i['id'] for i in L})==len(L),c
        assert set(x['f'])==set(FN) and x['w'] and x['b'] and x['tw'],(c,x['id'])
        for d in x['d']:
            assert d[1] not in seen,d[1];seen[d[1]]=1;W.append(len(d[1].split()))
    print(c,len(L),'palabras por turno: media',round(sum(W)/len(W)),'max',max(W))
json.dump({'L':LG,'E':E},open(H+'/../../content/schemes_en.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))

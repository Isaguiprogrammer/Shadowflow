import json,os
H=os.path.dirname(os.path.abspath(__file__))
FN=['ini','pre','res','rea','des','seg','man'];E={};c=x=None
sp=lambda t,s:[i.strip() for i in t.split(s)]
for n,l in enumerate(open(H+'/schemes.txt',encoding='utf8'),1):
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
seen={}
for c,L in E.items():
    W=[]
    for x in L:
        assert set(x['f'])==set(FN) and x['w'] and x['b'] and x['tw'],(c,x['id'])
        for d in x['d']:
            assert d[1] not in seen,d[1];seen[d[1]]=1;W.append(len(d[1].split()))
    print(c,len(L),'palabras por turno: media',round(sum(W)/len(W)),'max',max(W))
json.dump(E,open(H+'/../../content/schemes_en.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))

# python3 build.py -> ../../content/use_en.json   Contenido original de ShadowFlow (solo el FORMATO sigue los examenes Cambridge)
import re,json,os,random,sys
H=os.path.dirname(os.path.abspath(__file__));bad=[];OUT={};N={}
CON={"won't":'will not',"can't":'can not','cannot':'can not',"let's":'let us'}
def words(x):
    x=x.lower()
    for a,b in CON.items():x=x.replace(a,b)
    x=re.sub(r"n't",' not',x);x=re.sub(r"'(ve|re|ll|d|m)\b",r' \1',x);return x.split()
def shuf(c,ds,seed):
    o=[c]+ds
    if len(set(x.lower() for x in o))!=len(o):bad.append(('opciones repetidas',o))
    random.Random(seed).shuffle(o);return o,o.index(c)
def line(l,lv,strict):
    p=[x.strip() for x in l.split('|')];t=p[0]
    if t=='m':
        o,i=shuf(p[2],p[3:6],l);assert len(p)==7,l
        if p[1].count('___')!=1:bad.append(('hueco',l))
        return {'t':'m','q':p[1],'o':o,'i':i,'e':p[6]}
    if t=='g':
        if p[1].count('___')!=1:bad.append(('hueco',l))
        return {'t':'g','q':p[1],'a':p[2].split('/'),'e':p[3]}
    if t=='w':
        if p[1].count('___')!=1:bad.append(('hueco',l))
        for a in p[3].split('/'):
            if a.lower()==p[2].lower():bad.append(('igual a base',l))
        return {'t':'w','q':p[1],'b':p[2],'a':p[3].split('/'),'e':p[4]}
    if t=='f':
        assert len(p)==5,l
        if p[1].count(p[2])<1:bad.append(('parte no esta',l))
        return {'t':'f','q':p[1],'x':p[2],'a':p[3].split('/'),'e':p[4]}
    if t=='o':
        s=p[1];end=s[-1];w=s[:-1].split();r=random.Random(l);o=w[:]
        for _ in range(9):
            r.shuffle(o)
            if o!=w:break
        o[o.index(w[0])]=w[0] if w[0]=='I' or w[0] in('Lima','Look!') else w[0][0].lower()+w[0][1:]
        return {'t':'o','w':o,'a':[s],'p':end,'e':p[2]}
    if t=='k':
        assert len(p)==6,l;a=p[4].split('/')
        if p[2].count('___')!=1:bad.append(('hueco',l))
        lo,hi=(1,8) if lv=='C2' else (3,6) if lv=='C1' else (2,5)
        for x in a:
            n=len(words(x));k=p[3].lower()
            if k not in words(x) and k not in re.findall(r"[a-z]+",x.lower()) and not(k=='not' and "n't" in x):bad.append(('sin palabra clave',p[3],x))
            if strict and lv in('B2','C1','C2') and not lo<=n<=hi:bad.append((lv,'palabras',n,x))
        return {'t':'k','s':p[1],'q':p[2],'b':p[3],'a':a,'e':p[5]}
    raise SystemExit('linea '+l)
def text(kind,s,lv):
    g=[]
    def r(m):
        x,why=m.group(1).split('|')
        if kind=='P1':
            o=x.split(';');assert len(o)==4,x;q,i=shuf(o[0],o[1:],x+why);
            up=False;g.append({'o':q,'i':i,'e':why})
        elif kind=='P3':b,a=x.split('>');g.append({'b':b,'a':a.split('/'),'e':why})
        else:
            g.append({'a':x.split('/'),'e':why})
            if lv!='A1' and any(' ' in z for z in x.split('/')):bad.append(('una palabra',x))
        return '{%d}'%(len(g)-1)
    t=re.sub(r'\{([^}]*)\}',r,s)
    if kind=='P1':
        for x in g:pass
    return t,g
MAS={};_l=None
for l in open(H+'/../content_src/mas2/U_mas.txt',encoding='utf8').read().split('\n'):
    if l.startswith('@'):_l=l[1:].strip();continue
    if _l:MAS[_l]=MAS.get(_l,'')+l+'\n'
for lv in('A1','A2','B1','B2','C1','C2'):
    src=''.join(open(H+'/'+f,encoding='utf8').read()+'\n' for f in sorted(os.listdir(H)) if f.startswith(lv) and f.endswith('.txt'))
    src+=MAS.get(lv,'')
    A,T=[],[];cur=None;part=None
    for l in src.split('\n'):
        l=l.rstrip()
        if not l:continue
        if l.startswith('#A '):
            i,ic,t,s=[x.strip() for x in l[3:].split('|')];cur={'id':lv.lower()+'_'+i,'ic':ic,'t':t,'s':s,'n':[],'q':[]};A.append(cur);part=None
        elif l[:3] in('#T ','#X '):
            cur={'t':l[3:].strip(),'p':[]};
            if l[1]=='X':cur['x']=1
            T.append(cur);part=None
        elif l.startswith('= '):cur['n'].append([x.strip() for x in l[2:].split('|')]+['']*(3-len(l.split('|'))))
        elif re.match(r'P[1-4]\b',l):part={'k':l[:2],'t':l[2:].strip()};cur['p'].append(part)
        elif part is not None and part['k']!='P4':part['x'],part['g']=text(part['k'],l,lv)
        elif part is not None:part.setdefault('q',[]).append(line(l,lv,True))
        else:cur['q'].append(line(l,lv,False))
    OUT[lv]={'a':A,'t':T};na=sum(len(a['q']) for a in A);nt=sum(len(p.get('g') or p.get('q')) for t in T for p in t['p']);N[lv]=(len(A),na,len(T),nt)
    for t in T:
        c=[len(p.get('g') or p.get('q')) for p in t['p']];w=[len(re.sub(r'\{\d+\}','x',p['x']).split()) for p in t['p'] if 'x' in p];print(lv,t['t'],c,w)
        if lv in('B2','C1','C2') and c!=[8,8,8,6]:bad.append((lv,t['t'],c))
W={};cur=None
for l in (open(H+'/../write_src/W.txt',encoding='utf8').read()+'\n'+open(H+'/../content_src/mas2/W_mas.txt',encoding='utf8').read()).split('\n'):
    if not l.strip():continue
    if l[0]=='@':lv=l[1:].strip();W.setdefault(lv,[]);continue
    if l.startswith('#A '):
        i,ic,t,s=[x.strip() for x in l[3:].split('|')];cur={'id':'w_'+i,'ic':ic,'t':t,'s':s,'n':[],'q':[]};W[lv].append(cur)
    elif l.startswith('= '):cur['n'].append([x.strip() for x in l[2:].split('|')]+['']*(3-len(l.split('|'))))
    else:cur['q'].append(line(l,lv,False))
for k,v in W.items():OUT[k]['w']=v
print('writing',sum(len(a['q']) for v in W.values() for a in v))
ids=[a['id'] for v in OUT.values() for a in v['a']+v.get('w',[])];assert len(ids)==len(set(ids))
json.dump(OUT,open(H+'/../../content/use_en.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
print(N,'total',sum(a+b for _,a,_,b in N.values()),os.path.getsize(H+'/../../content/use_en.json'))
for b in bad:print('!!',b)

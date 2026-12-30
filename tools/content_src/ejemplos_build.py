#!/usr/bin/env python3
"""Arma content/ejemplos_en.json: palabras nuevas por nivel y frases de ejemplo para los juegos, sin IA.
Todo sale de contenido propio del repositorio; aquí no se inventa ni se traduce nada.  Uso: python3 tools/content_src/ejemplos_build.py
  lv[nivel] = [palabra, español, ipa, ejemplo, traducción del ejemplo ('' si no hay), tipo]
  s         = [frase en inglés, traducción o '', nivel 0-5]   (primero las traducidas)
  irr       = {verbo o nombre: [formas irregulares]}"""
import json,re,subprocess,pathlib
R=pathlib.Path(__file__).resolve().parents[2]
LV=['A1','A2','B1','B2','C1','C2']
J=lambda f:json.loads((R/'content'/f).read_text('utf8'))

NODE=r'''
const fs=require('fs'),vm=require('vm'),L=f=>fs.readFileSync(f,'utf8');
const stub=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':stub,apply:()=>stub,set:()=>true});
const ctx=vm.createContext({window:{},document:stub,localStorage:stub,S:{}});
const course=L('src/aprender/curso.js').split('\n').find(l=>l.startsWith('const COURSE='));
const a=L('src/listening/audio-ia.js'),i=a.indexOf('const GRAM=['),gram=a.slice(i,a.indexOf('\n];',i)+3);
[course,gram,L('src/contenido/clases-1.js'),L('src/contenido/meses-en.js')].forEach(s=>vm.runInContext(s,ctx));
const o=vm.runInContext('({COURSE,EXES,PRAC,GRAM})',ctx),P=[],V=[];
const bs=(x,lv)=>{if(Array.isArray(x)){if(x[0]==='b'&&x.length>=3&&typeof x[1]==='string')P.push([x[2],x[1],lv]);else x.forEach(y=>bs(y,lv))}else if(x&&typeof x==='object')Object.values(x).forEach(y=>bs(y,lv))};
o.GRAM.forEach(t=>{(t.c||[]).forEach(c=>{(c[2]||[]).forEach(e=>P.push([e[0],e[1],t.lv]));bs(c[5],t.lv)});bs(o.PRAC[t.id],t.lv);(t.v||[]).forEach(v=>V.push([v[0],v[2],t.lv]))});
process.stdout.write(JSON.stringify({COURSE:o.COURSE,EXES:o.EXES,P,V}));
'''
D=json.loads(subprocess.run(['node','-e',NODE],cwd=R,capture_output=True,check=True).stdout)

IRR={}
for l in '''be am is are was were been being|have has had having|do does did done doing|go goes went gone going|say said|get got gotten getting|make made making|know knew known|think thought|take took taken taking|see saw seen
come came coming|give gave given giving|find found|tell told|become became becoming|leave left leaving|feel felt|put putting|bring brought|begin began begun beginning|keep kept|hold held|write wrote written writing|stand stood
hear heard|let letting|mean meant|set setting|meet met|run ran running|pay paid|sit sat sitting|speak spoke spoken|lie lay lain lying|lead led|read|grow grew grown|lose lost losing|fall fell fallen|send sent|build built
understand understood|draw drew drawn|break broke broken|spend spent|cut cutting|rise rose risen rising|drive drove driven driving|buy bought|wear wore worn|choose chose chosen choosing|eat ate eaten|teach taught|catch caught
fight fought|throw threw thrown|sleep slept|win won winning|forget forgot forgotten forgetting|sell sold|sing sang sung|swim swam swum swimming|fly flew flown flies|drink drank drunk|ride rode ridden riding|steal stole stolen
hide hid hidden hiding|shake shook shaken shaking|wake woke woken waking|freeze froze frozen freezing|bite bit bitten biting|blow blew blown|hit hitting|hurt|cost|shut shutting|quit quitting|spread|bend bent|lend lent
deal dealt|dream dreamt dreamed|learn learnt learned|burn burnt burned|shine shone shining|shoot shot|stick stuck|strike struck striking|swear swore sworn|tear tore torn|feed fed|seek sought|bind bound|dig dug digging
hang hung|ring rang rung|sink sank sunk|spin spun spinning|spring sprang sprung|sweep swept|weep wept|weave wove woven weaving|withdraw withdrew withdrawn|undergo underwent undergone|overcome overcame overcoming
undertake undertook undertaken|arise arose arisen arising|forgive forgave forgiven forgiving|bear bore borne born|breed bred|cling clung|creep crept|flee fled|grind ground|kneel knelt|leap leapt|slide slid sliding|split splitting
sting stung|swing swung|tread trod trodden|wind wound|foresee foresaw foreseen|mislead misled|uphold upheld|withstand withstood|child children|man men|woman women|person people|foot feet|tooth teeth|mouse mice|goose geese
life lives|wife wives|knife knives|leaf leaves|shelf shelves|half halves|thief thieves|wolf wolves|loaf loaves|good better best|bad worse worst|far further furthest farther|crisis crises|analysis analyses|phenomenon phenomena|criterion criteria
can could|will would|shall should|may might|i me my mine|he him his|she her hers|we us our|they them their'''.replace('\n','|').split('|'):
    a=l.split()
    if len(a)>1:IRR[a[0]]=a[1:]

norm=lambda t:re.sub(r'\s+',' ',str(t or '').replace('’',"'").replace('‘',"'")).strip()
bad=re.compile(r'[…_<>\[\]{}@#=→*/|~+]|\.\.\.|\(')
def okS(t):
    n=len(t.split());return 3<=n<=18 and not bad.search(t) and re.match(r'^["“\'A-Z0-9£$]',t) and re.search(r'[.!?]["”\']?$',t) and len(t)<=120
def okEs(t):return bool(t) and not re.search(r'[…_<>@#=→*|]|\.\.\.',t)
def has(w,t):return re.search(r'(?<![\w\'-])'+re.escape(w)+r'(?![\w\'-])',t,re.I) is not None

# 1) frases con traducción
S={}
def add(en,es,l):
    en,es=norm(en),norm(es)
    if not okS(en) or not okEs(es):return
    k=en.lower()
    if k not in S:S[k]=[en,es,l]
C=[]                                     # vocabulario del curso, con su ejemplo
for l,lv in enumerate(LV):
    for u,U in enumerate(D['COURSE'][lv]):
        T=(D['EXES'].get(lv) or {}).get(str(u+1)) or []
        for i,x in enumerate(U):
            es=T[i] if i<len(T) else ''
            C.append([l,norm(x[0]),norm(x[1]),norm(x[3]) if len(x)>3 else '',norm(x[2]),norm(es),'']);add(x[2],es,l)
for en,es,lv in D['P']:add(en,es,LV.index(lv) if lv in LV else 2)
cards,topics,sch=J('cards_en.json'),J('topics_en.json'),J('schemes_en.json')
for c in cards['cards']:
    l=LV.index(c['l'][:2]);add(c['ex'],c.get('exs'),l);add(c['en'],c['es'],l)
    if c.get('ex') and okEs(c['es']) and not bad.search(c['en']):C.append([l,norm(c['en']).rstrip('.!'),norm(c['es']).rstrip('.!'),'',norm(c['ex']),norm(c.get('exs')),'x'])
for lv,a in cards['rep'].items():
    for p in a:add(p[0],p[1],LV.index(lv))
for lv,a in topics['t'].items():
    for t in a:
        for p in t['a']:add(p[0],p[1],LV.index(lv))
for k,v in sch['L'].items():
    for q in v.get('q',[]):add(q[2],q[3],{'B':0,'I':2,'A':4}[k[0]])
for lv,a in topics['t'].items():
    for t in a:
        for x in t['v']:C.append([LV.index(lv),norm(x[1]),norm(x[2]),'',norm(x[4]),'',{'n':'noun','v':'verb','a':'adjective'}.get(x[0],'phrase')])
trad=list(S.values())
# vocabulario de las clases de gramática: solo si alguna frase traducida lo usa tal cual
for w,es,lv in D['V']:
    w=norm(w)
    if lv in LV and len(w)>3 and okEs(norm(es)) and '/' not in w+es and '(' not in w:
        l=LV.index(lv);q=[s for s in trad if s[2]<=l and has(w,s[0])]
        if q:q=min(q,key=lambda s:(-s[2],abs(len(s[0])-40)));C.append([l,w,re.sub(r'\s*\(.*','',norm(es)),'',q[0],q[1],''])

# 2) palabras nuevas: gana la del nivel más bajo y, dentro de él, la que trae traducción del ejemplo
out={l:[] for l in LV};seen={}
def limpia(w,ex):
    w=re.sub(r'^to (?=\w+( \w+)?$)','',w.rstrip('.!,'))
    propio=re.search(r'(?<!^)\b'+re.escape(w),ex) or (w[:1].isupper() and w in ('Monday','English','Spanish','Christmas'))
    return w if propio or re.match(r'^(I\b|[A-Z]{2,})',w) else w[:1].lower()+w[1:]
for l,w,es,ipa,ex,exes,pos in sorted(C,key=lambda x:(x[0],not x[5])):
    if bad.search(w) or not okEs(es) or not ex or bad.search(ex) or len(w)>40 or len(w.split())>6 or len(re.sub('[^a-z]','',w.lower()))<2:continue
    w=limpia(w,ex)
    if pos=='x':es,pos=es[:1].lower()+es[1:],'phrase'
    if w.lower()==ex.lower().rstrip('.!?'):continue
    if not has(w,ex):continue            # el ejemplo la trae en otra forma: buscar otra frase mezclaría significados
    k=w.lower()
    if k in seen:
        y=seen[k];y[2]=y[2] or ipa;continue
    seen[k]=y=[w,es,ipa,ex,exes,pos];out[LV[l]].append(y)

# 3) frases sin traducción (lecturas y audios propios): solo las que traen una palabra que aún no tiene ejemplo
tok=lambda t:set(re.findall(r"[a-z][a-z'-]*[a-z]",t.lower()))
cov=set()
for s in trad:cov|=tok(s[0])
for a in out.values():
    for x in a:cov|=tok(x[3])
raw=[]
def text(t,l):
    for s in re.split(r'(?<=[.!?])\s+(?=[A-Z])',norm(t)):
        if okS(s) and 5<=len(s.split())<=17 and '"' not in s and '“' not in s:raw.append([s,'',l])
for lv,a in J('rp_en.json').items():
    for x in a:
        for p in x['paragraphs']:text(p,LV.index(lv))
for lv,a in J('read_en.json')['levels'].items():
    for x in (a if isinstance(a,list) else sum((v for v in a.values() if isinstance(v,list)),[])):
        if isinstance(x,dict):
            for p in x.get('p',[]):
                if isinstance(p,str):text(p,LV.index(lv[:2]))
for lv,a in J('listen_en.json')['levels'].items():
    for x in (a if isinstance(a,list) else sum((v for v in a.values() if isinstance(v,list)),[])):
        if isinstance(x,dict):
            for p in x.get('segs',[]):text(p[1],LV.index(lv[:2]))
for lv,a in J('retell_en.json').items():
    for x in a:text(x['x'],LV.index(lv))
extra=[]
for s in sorted(raw,key=lambda s:(s[2],len(s[0]))):
    n=tok(s[0])-cov
    if any(len(w)>2 for w in n):cov|=n;extra.append(s)
# no repetir en «s» las frases que ya van con su palabra
ya={x[3].lower() for a in out.values() for x in a if x[4]}
s=[x for x in trad if x[0].lower() not in ya]+extra
f=R/'content/ejemplos_en.json'
f.write_text(json.dumps({'v':1,'lv':out,'s':s,'irr':IRR},ensure_ascii=False,separators=(',',':')),'utf8')
print({l:(len(a),sum(1 for x in a if x[4])) for l,a in out.items()},'(palabras, con ejemplo traducido)')
print('frases',len(s),'traducidas',len(s)-len(extra),'palabras distintas con ejemplo',len(cov),'peso KB',f.stat().st_size//1024)

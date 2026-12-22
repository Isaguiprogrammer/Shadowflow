# python3 build.py -> ../../content/dict_en_es.json   (ver FUENTES al final)
import json,subprocess,os,unicodedata,sys
from score import *
from over import OE,OS
META=re.compile(r'surname|given name|feminine|masculine|plural|singular|form of|spelling|article|pronoun|expression of|or police|apocopic|communicate|conjugat|tense|more than|not again|or "|/|^a |^an |\.\.\.|:',re.I)
SLUR=re.compile(r'nigg|negrata|sudaca|faggot|\bfag|maric|spic\b|wetback|kike|chink\b|tranny|retard|blowjob|cunt|tortiller|bollera|dyke',re.I)
def cl(T,O):
    R={}
    for k,l in T.items():
        if len(k)>40 or not re.search(r'[a-záéíóúñü]',k):continue
        x=[(s,b,p) for s,b,p in l if not (META.search(b) and k not in('forma','plural','artículo','verbo','pronombre','singular','tenso','tensa')) and norm(b)!=k or (norm(b)==k and p!='N')]
        # misma forma que la palabra: solo si no hay mas opciones o es cognado real
        x=[(s,b,p) for s,b,p in x if p!='N' or FE.get(k,99999)<50000 or FS.get(k,99999)<50000 or ' ' in k]
        x=[z for z in x if not SLUR.search(z[1]) and not SLUR.search(k) and not re.search(r'[\]\["“”]|\. ',z[1])]
        x=[z for z in x if ',' not in z[1] and len(z[1].split())<=(4 if ' ' not in k else 8)]
        com=[z for z in x if ' ' in z[1] or norm(z[1]) in O]
        if com:x=com
        if x:R[k]=x
    return R
e,s=cl(E,FS),cl(S,FE)
V=re.compile(r'^[a-zñáéíóúü]+[aeií]r(se)?$')
esv={k:[b for _,b,p in l if p=='v'] for k,l in s.items() if V.match(k)}
esv={k:v for k,v in esv.items() if v}
for k,v in OS.items():
    if V.match(k) and k in esv:esv[k]=[re.sub(r' \(.*','',v[0])]
esv.update({'ser':['be'],'estar':['be'],'haber':['have'],'poder':['can'],'gustar':['like'],'deber':['must'],'soler':['usually'],'ir':['go'],'querer':['want'],'saber':['know'],'dejar':['leave'],'decir':['say'],'pasar':['pass'],'llevar':['take'],'llamar':['call'],'parecer':['seem'],'quedar':['stay'],'traer':['bring'],'poner':['put'],'ver':['see']})
for k in list(esv):
    if k.endswith('se'):
        esv.setdefault(k[:-2],esv[k])
        del esv[k]
esl=[k for k in esv]
env=sorted({b.split()[0].lower() for v in esv.values() for b in v[:1]}|{k for k,l in e.items() if ' ' not in k and any(p=='v' for _,_,p in l[:4]) and k in FE}|{k for k in OE if k in FE and ' ' not in k and any(re.search(r'(ar|er|ir|ír)(se)?$',z) for z in OE[k])})
env=[v for v in env if re.match(r'^[a-z]+$',v)]
json.dump({'es':esl,'en':env},open('/tmp/dict/verbs_in.json','w'))
print(subprocess.run(['node',os.path.dirname(os.path.abspath(__file__))+'/conj.js'],env={**os.environ,'NODE_PATH':'/tmp/dict/n/node_modules'},capture_output=True,text=True))
F=json.load(open('/tmp/dict/forms.json'))
import irreg
irreg.fix(F['es'],esl)
ENF=F['en']
VW='aeiou'
def ing(v):
    if v in('be','see','flee','agree','free'):return v+'ing'
    g=(ENF.get(v) or {}).get('g')
    DBL={'stop','run','get','put','sit','cut','hit','let','plan','swim','win','begin','forget','shut','drop','shop','rob','dig','grab','hug','jog','rub','slip','step','trip','wrap','spin','quit','bet','set','upset','admit','commit','permit','occur','prefer','refer','regret','control','cancel','chat','clap','nod','pop','rip','skip','slap','snap','tap','trap','whip','ban','beg','pin','stir','tip','zip','submit','omit','drag','brag','flip','knit','pat','pet','rot','scan','scrub','spit','split','spread'}-{'cancel','spread'}
    if v in DBL:return v+v[-1]+'ing'
    if v.endswith('ie'):return v[:-2]+'ying'
    if v.endswith('e') and not v.endswith(('ee','oe','ye')):return v[:-1]+'ing'
    return v+'ing'
DBLP={'stop','plan','drop','shop','rob','grab','hug','jog','rub','slip','step','trip','wrap','admit','commit','permit','occur','prefer','refer','regret','control','chat','clap','nod','pop','rip','skip','slap','snap','tap','trap','whip','ban','beg','pin','stir','tip','zip','submit','omit','drag','brag','flip','pat','pet','rot','scan','scrub'}
IRR={'be':('was','been'),'have':('had','had'),'go':('went','gone'),'do':('did','done'),'read':('read','read'),'put':('put','put'),'get':('got','gotten')}
def past(v):
    if v in IRR:return IRR[v]
    o=ENF.get(v) or {};p,pp=o.get('p'),o.get('pp')
    if p:
        p=p.split('/')[0]
        if isinstance(pp,list):pp=pp[0]
        reg=v+'ed'
        if p.endswith('ed') and v in DBLP:p=pp=v+v[-1]+'ed'
        return p,(pp or p).split('/')[0]
    return None,None
def third(v):
    if v=='have':return 'has'
    if v=='be':return 'is'
    if re.search(r'(s|x|z|ch|sh|o)$',v):return v+'es'
    if re.search(r'[^aeiou]y$',v):return v[:-1]+'ies'
    return v+'s'
SUBJ=['I','you','he/she','we','you (plural)','they']
def conj(phrase,t,p):
    w=phrase.split();v,rest=w[0].lower(),(' '+' '.join(w[1:]) if len(w)>1 else '')
    S_=SUBJ[p]
    if v=='can':
        return S_+{'pr':' can','pt':' could','im':' could','fu':' will be able to','co':' could','sp':' can','si':' could'}[t]
    if v=='must':return S_+{'pr':' must','pt':' had to','im':' had to','fu':' will have to','co':' should','sp':' must','si':' had to'}[t]
    if v=='usually':return S_+{'im':' used to'}.get(t,' usually')
    if v=='be':
        b={'pr':['am','are','is','are','are','are'][p],'sp':['am','are','is','are','are','are'][p],'fu':'will be','co':'would be'}.get(t) or ['was','were','was','were','were','were'][p]
        return S_+' '+b+rest
    if t in('fu','co'):return S_+(' will ' if t=='fu' else ' would ')+v+rest
    if t in('pr','sp'):return S_+' '+(third(v) if p==2 else v)+rest
    q=past(v)[0]
    return S_+' '+q+rest if q else None
TN={'pr':'presente','pt':'pasado','im':'pasado','fu':'futuro','co':'condicional','sp':'subjuntivo','si':'subjuntivo'}
PRI={'pr':0,'pt':1,'im':2,'fu':3,'co':4,'sp':6,'si':7}
def acc(x):return ''.join(c for c in unicodedata.normalize('NFD',x) if c not in '\u0301')
def na(x):return unicodedata.normalize('NFC',acc(x))
ES,EN={},{}   # palabra -> (lista, nota)
def head(T,O,R):
    for k,l in T.items():
        q=[re.sub(r'^to ','',b) for _,b,_ in l][:4];R[k]=(q,'')
    for k,v in O.items():R[k]=(v,'')
head(s,OS,ES);head(e,OE,EN)
own=set(ES)
# --- conjugaciones en espanol
forms=collections.defaultdict(list)
for f,L in F['es'].items():
    if f in FS and f not in OS:
        for v,t,p in L:
            if p==4 or f==v:continue
            forms[f].append((PRI[t]+math.log(FS.get(v,60000))*.45,v,t,p))
nconj=0
CAND=collections.defaultdict(list)
def cand(f,rank,q,note):
    if f in FS and f not in OS and q:CAND[f].append((rank,q,note))
for f,L in forms.items():
    L.sort();out=[];note=''
    for _,v,t,p in L[:3]:
        c=conj(esv[v][0],t,p)
        if c and c not in out:out.append(c);note=note or 'de «'+v+'» · '+TN[t]
    if out:cand(f,FS.get(L[0][1],60000)*1.6,out[:3],note);nconj+=1
# gerundios y participios
IG={'decir':'diciendo','pedir':'pidiendo','venir':'viniendo','dormir':'durmiendo','morir':'muriendo','sentir':'sintiendo','seguir':'siguiendo','servir':'sirviendo','mentir':'mintiendo','poder':'pudiendo','ir':'yendo','reír':'riendo','sonreír':'sonriendo','repetir':'repitiendo','vestir':'vistiendo','conseguir':'consiguiendo','preferir':'prefiriendo','divertir':'divirtiendo','elegir':'eligiendo','corregir':'corrigiendo','despedir':'despidiendo','sugerir':'sugiriendo','convertir':'convirtiendo','competir':'compitiendo','perseguir':'persiguiendo','impedir':'impidiendo'}
IP={'hacer':'hecho','decir':'dicho','ver':'visto','escribir':'escrito','abrir':'abierto','romper':'roto','poner':'puesto','volver':'vuelto','morir':'muerto','cubrir':'cubierto','descubrir':'descubierto','resolver':'resuelto','devolver':'devuelto','describir':'descrito','imprimir':'impreso','freír':'frito','satisfacer':'satisfecho','componer':'compuesto','proponer':'propuesto','suponer':'supuesto','ir':'ido','reír':'reído','oír':'oído','creer':'creído','leer':'leído','traer':'traído','caer':'caído','poseer':'poseído'}
def ger(v):
    if v in IG:return IG[v]
    b=v[:-2]
    if v.endswith('ar'):return b+'ando'
    if b[-1:] in 'aeou' :return b+'yendo'
    if b[-1:] in 'ñ' or b.endswith('ll'):return b+'endo'
    return b+'iendo'
def par(v):
    if v in IP:return IP[v]
    b=v[:-2]
    return b+('ado' if v.endswith('ar') else 'ído' if b[-1:] in 'aeo' else 'ido')
def ing_ph(x):
    w=x.split();return ' '.join([ing(w[0].lower())]+w[1:])
SPG={'can':'being able to','must':'having to'}
def put(f,q,n,r=None):
    m=re.search('«(.*?)»',n);cand(f,(r or 1)*FS.get(m.group(1) if m else '',60000),q,n)
for v,tr in esv.items():
    b=tr[0];g=SPG.get(b) or ing_ph(b)
    put(ger(v),[g],'de «'+v+'» · gerundio')
    pp=past(b.split()[0].lower())[1] if b not in SPG else None
    if pp:
        q=' '.join([pp]+b.split()[1:]);P_=par(v)
        for f in (P_,P_[:-1]+'a',P_[:-1]+'os',P_[:-1]+'as'):put(f,[q],'de «'+v+'» · participio')
    PR={'me':'me','te':'you','lo':'it','la':'it','los':'them','las':'them','le':'him/her','les':'them','nos':'us'}
    if b in SPG or b=='be':continue
    w=b.split()
    for c,en in PR.items():
        q=' '.join([w[0],en]+w[1:]) if len(w)<3 else b+' '+en
        put(v+c,[q],'«'+v+'» + '+c);
        gg=ger(v);ac=re.sub(r'(a|e)ndo$',lambda m:{'a':'á','e':'é'}[m.group(1)]+'ndo',gg)
        put(ac+c,[' '.join([ing(w[0].lower()),en]+w[1:])],'«'+v+'» + '+c)
        for f in set(x for x,L in ()):pass
    put(v+'se',tr[:3],'«'+v+'» reflexivo')
# imperativos con pronombre: dejame, mirame...
pres3={}
for f,L in F['es'].items():
    for v,t,p in L:
        if t=='pr' and p==2:pres3[v]=f
IMP={'hacer':'haz','decir':'di','poner':'pon','tener':'ten','salir':'sal','venir':'ven','ir':'ve','ser':'sé'}
bare={}
for v in esv:
    b=esv[v][0]
    if b in SPG or b=='be':continue
    i=IMP.get(v) or pres3.get(v)
    if i:
        for c,en in {'me':'me','te':'yourself','lo':'it','la':'it','los':'them','las':'them','le':'him/her','nos':'us'}.items():bare[na(i+c)]=(v,' '.join([b.split()[0],en]+b.split()[1:]),c)
for f in FS:
    if na(f) in bare:
        v,q,c=bare[na(f)];cand(f,FS.get(v,60000)*1.5,[q],'«'+v+'» imperativo + '+c)
# --- plurales y femeninos en espanol
IRP={'man':'men','woman':'women','child':'children','person':'people','foot':'feet','tooth':'teeth','mouse':'mice','goose':'geese','wife':'wives','life':'lives','knife':'knives','leaf':'leaves','half':'halves','wolf':'wolves','shelf':'shelves','thief':'thieves','fish':'fish','sheep':'sheep','deer':'deer','loaf':'loaves','ox':'oxen'}
UNC={'news','money','information','advice','furniture','luggage','homework','music','water','people','clothes','stuff','police','trousers','pants','hair','equipment','work','research','knowledge','evidence'}
def plen(x):
    w=x.split();n=w[-1]
    if n.lower() in UNC or n.endswith('s') and not n.endswith(('ss','us')):return x
    if n in IRP:n=IRP[n]
    elif n.endswith('man') and len(n)>4 and n!='human' and n!='german':n=n[:-3]+'men'
    elif re.search(r'(s|x|z|ch|sh)$',n) :n+='es'
    elif re.search(r'[^aeiou]y$',n):n=n[:-1]+'ies'
    elif n in('potato','tomato','hero','echo','veto'):n+='es'
    else:n+='s'
    return ' '.join(w[:-1]+[n])
posS={k:l[0][2] for k,l in s.items()}
def sing(f):
    c=[]
    if f.endswith('ces'):c.append(f[:-3]+'z')
    if f.endswith('es'):
        c+= [f[:-2]];b=f[:-2]
        for a,x in (('on','ón'),('an','án'),('en','én'),('in','ín'),('es','és'),('as','ás')):
            if b.endswith(a):c.insert(0,b[:-2]+x)
    if f.endswith('s'):c.append(f[:-1])
    return c
base=dict(ES)
for f in FS:
    if f in OS or len(f)<4:continue
    done=False
    for c in sing(f):
        for g,fem in ((c,0),(c[:-1]+'o',1) if c.endswith('a') else (c,0)):
            if g in base and not base[g][1]:
                q=base[g][0];pos=posS.get(g,'n');ownr=FS.get(g,60000)
                if g in OS and g not in posS:pos='a'
                cand(f,ownr,([plen(x) for x in q[:3]] if pos=='n' else q[:3]),'plural de «'+g+'»');done=True;break
        if done:break
    if done:continue
    if f.endswith('a') and posS.get(f[:-1]+'o')=='a' and f[:-1]+'o' in base and not base[f[:-1]+'o'][1]:cand(f,FS.get(f[:-1]+'o',60000)*1.2,base[f[:-1]+'o'][0][:3],'femenino de «'+f[:-1]+'o»');continue
    if f.endswith('ísimo') or f.endswith('ísima'):
        r=f[:-5]
        for g in (r+'o',r+'e',r):
            if g in base:cand(f,FS.get(g,60000),['very '+x for x in base[g][0][:2]],'de «'+g+'»');break
    elif f.endswith('mente') and f not in ES:
        r=f[:-5]
        for g in (r,r[:-1]+'o'):
            if g in base:
                x=base[g][0][0];ES[f]=([(x[:-1]+'ily' if x.endswith('y') else x[:-1]+'y' if x.endswith('le') else x+'ally' if x.endswith('ic') else x+'ly')],'');break
    else:
        for a,b in (('ito','o'),('ita','a'),('itos','o'),('itas','a'),('cito',''),('cita','')):
            if f.endswith(a) and len(f)>len(a)+2:
                r=f[:-len(a)]+b
                if r in base and not base[r][1]:cand(f,FS.get(r,60000)*3,['little '+x for x in base[r][0][:2]],'diminutivo de «'+r+'»');break
scS={k:l[0][0] for k,l in s.items()}
for f,L in CAND.items():
    L.sort(key=lambda x:x[0]);r0=L[0][0]
    if f in ES:
        weak=scS.get(f,9)<3.6
        ext=[x for r,q,n in L[:1] if r<3500 for x in q[:1]]
        a=ES[f][0];ES[f]=((L[0][1][:2]+a[:2]) if weak and r0<4000 else a[:3]+[x for x in ext if x not in a],'')
    else:
        q=list(L[0][1]);n=L[0][2]
        for r,q2,n2 in L[1:2]:
            if r<max(r0*6,1500):q=q[:2]+[x for x in q2[:1] if x not in q]
        ES[f]=(q[:3],n)
scE={k:l[0][0] for k,l in e.items()}
# --- formas en ingles
SPF={}
for f,L in F['es'].items():
    for v,t,p in L:SPF[(v,t,p)]=f
def esform(tr,kind):
    o=[]
    for x in tr:
        w=x.split();v=w[0];rf=v.endswith('se') and V.match(v)
        v0=v[:-2] if rf else v
        if not re.search(r'(ar|er|ir|ír)$',v0) or v0 not in esv:continue
        rest=(' '+' '.join(w[1:]) if len(w)>1 else '')
        if kind=='g':y=ger(v0) if v0!='ir' else 'yendo'
        elif kind=='pp':y=par(v0)
        elif kind=='p':y=SPF.get((v0,'pt',2))
        else:y=SPF.get((v0,'pr',2))
        if not y or not re.match(r'^[a-záéíóúñü]+$',y):continue
        if kind=='p' and rf:y='se '+y
        if kind=='s' and rf:y='se '+y
        if y+rest not in o:o.append(y+rest)
    return o[:3]
def ples(x):
    if ' ' in x:return x
    if re.search(r'[aeiouáéó]$',x):return x+'s'
    if x.endswith('z'):return x[:-1]+'ces'
    if x.endswith('s'):return na(x)+'es' if re.search('[áéíóú]s$',x) else x
    m=re.search(r'([áéíóú])n$',x)
    return (na(x) if m else x)+'es'
baseE=dict(EN);FE_all=set(FE)
def putE(f,q,n):
    if q and f and f not in OE and f in FE_all:
        if f in EN:
            a,b=EN[f];weak=scE.get(f,9)<4.6 or 'comparativo' in n or 'superlativo' in n
            EN[f]=((q[:2]+[x for x in a[:1] if x not in q]) if weak else a[:3]+[x for x in q[:1] if x not in a],n if weak else b)
        else:EN[f]=(q,n)
for v in env:
    tr=[x for x in baseE.get(v,([],''))[0]]+[b for _,b,p in e.get(v,[]) if p=='v']
    tr=list(dict.fromkeys(re.sub(r' \(.*','',x) for x in tr))
    if not tr:continue
    p,pp=past(v)
    if p==pp:
        q=esform(tr,'p')[:2]+esform(tr,'pp')[:1];putE(p,q,'pasado de «'+v+'»')
    else:
        putE(p,esform(tr,'p'),'pasado de «'+v+'»');putE(pp,esform(tr,'pp'),'participio de «'+v+'»')
    putE(ing(v),esform(tr,'g'),'«'+v+'» + -ing');putE(third(v),esform(tr,'s'),'«'+v+'» (he/she/it)')
posE={k:l[0][2] for k,l in e.items()}
for k,(q,n) in baseE.items():
    if ' ' in k or n:continue
    ns=[b for _,b,p in e.get(k,[]) if p=='n'] or (q if posE.get(k)=='n' or (k in OE and not e.get(k)) else [])
    if ns:putE(plen(k),[ples(x) for x in ns[:3]],'plural de «'+k+'»')
    if posE.get(k)=='a' or (k in OE and any(p=='a' for _,_,p in e.get(k,[])[:3])):
        st=k[:-1] if k.endswith('e') else k[:-1]+'i' if re.search(r'[^aeiou]y$',k) else k+k[-1] if re.search(r'^[^aeiou]+[aeiou][bdgmnpt]$',k) else k
        putE(st+'er',['más '+x for x in q[:2]],'comparativo de «'+k+'»');putE(st+'est',['el más '+x for x in q[:2]],'superlativo de «'+k+'»')
def out(R,F):
    o={}
    for k in sorted(R):
        q,n=R[k];q=[x for x in dict.fromkeys(q) if x][:4]
        if q:o[k]='|'.join(q)+('#'+n if n else '')
    return o
D={'v':1,'src':'Wiktionary (CC BY-SA) via mananoreboton/en-es-en-Dic (Apache-2.0); conjugaciones: spanish-verbs, english-verbs-helper (Apache-2.0); correcciones: ShadowFlow','en':out(EN,FE),'es':out(ES,FS)}
p=os.path.dirname(os.path.abspath(__file__))+'/../../content/dict_en_es.json'
json.dump(D,open(p,'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
print('en',len(D['en']),'es',len(D['es']),'bytes',os.path.getsize(p))
for n in (1000,3000,5000,10000,20000,50000):print(n,'faltan en',sum(1 for w,i in FE.items() if i<=n and w not in D['en']),'es',sum(1 for w,i in FS.items() if i<=n and w not in D['es']))
print('EN falta:',[w for w,i in FE.items() if i<3500 and w not in D['en']][:150]);print('ES falta:',[w for w,i in FS.items() if i<3500 and w not in D['es']][:200])

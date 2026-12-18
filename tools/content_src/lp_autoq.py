# Automatic question generator for listening items that carry a transcript (segs).
import re,hashlib
EN_STOP=set("""a about above after again all also am an and any are aren't as at be because been before being below between both but by can can't cannot could couldn't did didn't do does doesn't doing don't down during each few for from further had hadn't has hasn't have haven't having he her here hers herself him himself his how i if in into is isn't it its itself just let's me more most mustn't my myself no nor not of off on once only or other ought our ours ourselves out over own same shan't she should shouldn't so some such than that the their theirs them themselves then there these they this those through to too under until up very was wasn't we were weren't what when where which while who whom why will with won't would wouldn't you your yours yourself yourselves really actually something thing things people because maybe going gonna kind quite think know like really right yeah okay well""".split())
FR_STOP=set("le la les un une des du de d l au aux et ou mais donc or ni car que qui quoi dont où ce cet cette ces se sa son ses leur leurs mon ma mes ton ta tes notre nos votre vos il elle ils elles on nous vous je tu me te lui y en ne pas plus très trop aussi comme si bien tout tous toute toutes être avoir est sont était étaient sera ont avait avaient été fait faire peut peuvent pour par sur sous dans avec sans chez entre vers après avant depuis pendant contre selon alors ainsi encore déjà même autre autres quand cela ceci celui celle ceux elles dit disent veut très ici là puis cette cet quelque quelques plusieurs chaque notamment".split())
PT_STOP=set("o a os as um uma uns umas de do da dos das em no na nos nas por para com sem sobre entre até desde e ou mas que se como quando onde quem qual quais porque pois então também já ainda só mais menos muito muita muitos muitas bem mal eu tu ele ela nós vocês eles elas me te lhe nos lhes meu minha meus minhas seu sua seus suas nosso nossa isso isto aquilo esse essa esses essas este esta estes estas aquele aquela ser estar ter haver fazer ir foi era são está estão estava tinha tem têm tenho vai vão pode podem posso aqui ali lá agora hoje ontem sempre nunca coisa coisas gente né tipo assim ainda cada todo toda todos todas outro outra outros outras mesmo mesma depois antes durante".split())
STOPS={'en':EN_STOP,'fr':FR_STOP,'pt':PT_STOP}
WORD=re.compile(r"[^\W\d_]+(?:['’\-][^\W\d_]+)*",re.U)
def h(*a):return int(hashlib.md5('|'.join(map(str,a)).encode()).hexdigest()[:8],16)
def sentences(segs):
    out=[]
    for k,(sp,t) in enumerate(segs):
        for s in re.split(r'(?<=[.!?…])\s+',t.strip()):
            s=s.lstrip('-–— ');w=WORD.findall(s)
            if 4<=len(w)<=26 and not re.search(r'\d',s):out.append((k,s.strip(),w))
    return out
def spans(s):return [(m.group(0),m.start(),m.end()) for m in WORD.finditer(s)]
def content(w,stop):return len(w)>=5 and w.lower() not in stop and w.isalpha()
def pick_idx(n,m,seed):
    # m evenly spaced indices from range(n)
    if n==0:return []
    m=min(m,n);return sorted({min(n-1,int((i+.5)*n/m)) for i in range(m)})
def blank(s,sp,i,j):
    a=sp[i][1];b=sp[j][2];return s[:a]+'_____'+s[b:], s[a:b]
def keyish(w,stop):return len(w)>=4 and w.lower() not in stop and w.isalpha()
def elig(kd,s,ws,stop):
    sp=spans(s)
    if kd=='line':return 6<=len(ws)<=12 and s[0].isalpha() and not re.match(r"(?i)(yeah|oh|okay|ok|mm|um|uh|so|and|but)\b",s)
    n={'gap1':1,'mcgap':1,'gap2':2,'gap3':3}[kd]
    if n==1:return any(content(sp[i][0],stop) for i in range(1,len(sp)))
    return any(keyish(sp[i][0],stop) and keyish(sp[i+n-1][0],stop) for i in range(1,len(sp)-n+1))
def make(item,lv,lang='en',stop=EN_STOP,plan=None,seed=''):
    segs=item['segs'];S=sentences(segs)
    if len(S)<3:return []
    if stop is not EN_STOP:
        S2=[x for x in S if not any(w[0].isupper() for w in x[2][1:])]
        if len(S2)>=6:S=S2
    allw=[w for _,_,ws in S for w in ws if content(w,stop)]
    qs=[];used=set();m=len(plan)
    for qi,kd in enumerate(plan):
        tgt=(qi+.5)/m*len(S)
        E=[x for x in S if x[1] not in used and elig(kd,x[1],x[2],stop)]
        if not E and kd=='line':kd='gap3';E=[x for x in S if x[1] not in used and elig(kd,x[1],x[2],stop)]
        if not E and kd in('gap3','gap2'):kd='gap1';E=[x for x in S if x[1] not in used and elig(kd,x[1],x[2],stop)]
        if not E:continue
        k,s,ws=min(E,key=lambda x:abs(S.index(x)-tgt));used.add(s);sp=spans(s)
        if kd=='line':
            qs.append({'kind':'type','mode':'line','k':k,'q':'Escribe la frase completa que oyes. Empieza así: «'+' '.join(ws[:2])+' …»','a':[s],'explain':'Se oye: «'+s+'»'});continue
        n={'gap1':1,'mcgap':1,'gap2':2,'gap3':3}[kd]
        if n==1:opts=[i for i in range(1,len(sp)) if content(sp[i][0],stop)]
        else:opts=[i for i in range(1,len(sp)-n+1) if keyish(sp[i][0],stop) and keyish(sp[i+n-1][0],stop)]
        i=opts[h(seed,qi,s)%len(opts)];j=i+n-1
        q,ans=blank(s,sp,i,j);a=re.sub(r'\s+',' ',ans.strip(' ,.;:!?'))
        if kd=='mcgap':
            pool=[w for w in dict.fromkeys(allw) if w.lower()!=a.lower() and abs(len(w)-len(a))<=3]
            if len(pool)<3:pool=[w for w in dict.fromkeys(allw) if w.lower()!=a.lower()]
            pool=sorted(pool,key=lambda w:h(seed,qi,w))[:3]
            if len(pool)==3:
                qs.append({'kind':'gapmc','k':k,'q':q,'options':[a]+pool,'answer':0,'explain':'Se oye: «'+s+'»'});continue
        qs.append({'kind':'type','mode':'word' if n==1 else 'phrase','k':k,'q':q,'a':[a],'explain':'Se oye: «'+s+'»'})
    return qs
PLANS={'A1':['mcgap']*4+['gap1'],'A2':['mcgap']*4+['gap1'],'B1':['mcgap','mcgap','gap1','gap1','gap1'],
'B2':['gap1','gap1','gap1','gap2','gap2'],'C1':['gap2','gap2','gap3','gap3','line'],'C2':['gap3','gap3','line','line','line']}
def cloze(item,lv,stop=EN_STOP,seed=''):
    segs=item['segs'];S=sentences(segs)
    if len(S)<3:return None
    idx=pick_idx(len(S),5,seed);gaps=[];lines={}
    n={'B2':1,'C1':2,'C2':2}.get(lv,1)
    for gi,ix in enumerate(idx):
        k,s,ws=S[ix];sp=spans(s)
        opts=[i for i in range(1,len(sp)-n+1) if keyish(sp[i][0],stop) and keyish(sp[i+n-1][0],stop)] or [i for i in range(1,len(sp)) if content(sp[i][0],stop)]
        if not opts:continue
        i=opts[h(seed,'c',gi)%len(opts)];j=min(len(sp)-1,i+n-1)
        a=re.sub(r'\s+',' ',s[sp[i][1]:sp[j][2]])
        gaps.append((k,s,sp[i][1],sp[j][2],a))
    if len(gaps)<3:return None
    txt=[t for _,t in segs]
    # build passage lines with {n} placeholders (position inside the sentence inside the line)
    qs=[];repl={}
    for n_,(k,s,a0,b0,a) in enumerate(gaps):
        pos=txt[k].find(s)
        if pos<0:continue
        repl.setdefault(k,[]).append((pos+a0,pos+b0,n_))
        qs.append({'kind':'type','mode':'word' if n==1 else 'phrase','k':k,'q':'Hueco '+str(n_+1),'a':[a],'explain':'Se oye: «'+s+'»'})
    out=[]
    for k,t in enumerate(txt):
        for a0,b0,n_ in sorted(repl.get(k,[]),reverse=True):
            t=t[:a0]+'{'+str(n_)+'}'+t[b0:]
        out.append(t)
    return qs,out

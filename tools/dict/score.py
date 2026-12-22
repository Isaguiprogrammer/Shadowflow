import math
from base import *
VUL=re.compile(r'vulg|slang|sexual|coitus|intercourse|genital|penis|vagina|prostitut|urin|obsolete|archaic|dated|derog|offensive|pejorat|heraldry|chess|cricket|baseball|nautical|alchemy|anatom|biblical|surname|given name|coarse|taboo|euphem',re.I)
REG=re.compile(r'vulg|slang|obsolete|archaic|dated|derog|offensive|pejorat|taboo|coarse|colloq|chess|lunfardo|argot|arcaic|regional',re.I)
BAD=re.compile(r'\b(puta|puto|mierda|joder|coño|polla|verga|follar|culo|cagar|fuck|shit|cunt|cock|bitch|dick|pussy|asshole)\b',re.I)
def lc(w):return w if (len(w)>1 and w.isupper()) else w
def norm(x):return x.lower().strip()
P={'n':'n','m':'n','f':'n','mf':'n','fp':'n','mp':'n','v':'v','vt':'v','vr':'v','vi':'v','vtr':'v','vp':'v','vir':'v','vit':'v','vrr':'v','vm':'v','adj':'a','adv':'d','prep':'p','conj':'c','pron':'r','interj':'i','art':'t','determiner':'t','num':'u','cardinal num':'u','phrase':'h','proverb':'h','prep phrase':'d','prop':'N','contraction':'h','particle':'d','adjf':'a','adjmf':'a','idiom':'h'}
SK={'suffix','prefix','letter','symbol','abbr','initialism','acronym','propm'}
e2s=collections.defaultdict(dict);s2e=collections.defaultdict(dict)
def add(T,a,b,pos,sc):
    k=(norm(b),pos);o=T[norm(a)].get(k)
    if o is None or sc>o[0]:T[norm(a)][k]=[sc,b]
for i,(c,d,p,t) in enumerate(EN):
    if p in SK or p not in P:continue
    pr=2.6 if re.search(r'/.+/',t) and p!='prop' else 0
    vul=VUL.search(t)
    for j,(x,g,reg) in enumerate(split(d)):
        s=1+pr-.45*j-(2.5 if vul else 0)-(1.5 if REG.search(reg) else 0)-(.6 if reg else 0)
        x=re.sub(r'^(el|la|los|las|un|una) (?=\w+$)','',x) if P[p]=='n' else x
        add(e2s,c,x,P[p],s)
        if not vul:add(s2e,x,c,P[p],s*.5)
cnt=collections.Counter()
for c,d,p,t in ES:
    if p in SK or p not in P:continue
    m=REG.search(t);n=cnt[norm(c)]
    for j,(x,g,reg) in enumerate(split(d)):
        x=re.sub(r'^to (?=\w)','',x);x=re.sub(r'^(an?|the) (?=\w)','',x,flags=re.I)
        if re.search(r'used |indicat|name of|letter|person who|someone|something',x) or len(x.split())>4:continue
        if x[:1].isupper() and P[p]!='N' and x.lower() in FE:x=x.lower() if x!='I' else x
        s=2.2-.45*j-min(n,4)*.12-(2.5 if m else 0)-(1.5 if VUL.search(reg) else 0)-(.6 if reg else 0)
        add(s2e,c,x,P[p],s);
        if not m and len(split(d))<6:add(e2s,x,c,P[p],s*.5)
        n+=0
    cnt[norm(c)]+=1
def finish(T,O,F,G):
    R={}
    for a,cs in T.items():
        l=[]
        for (b,p),(s,raw) in cs.items():
            o=O.get(b,{}).get((a,p));s2=s+(2 if o and o[0]>.6 else 0)
            r=F.get(b) or (max((F.get(z,60000) for z in b.split()),default=60000)+4000 if ' ' in b else 60000)
            s2+=1.6*(1-math.log(max(r,20)/20)/math.log(3000))
            if ' ' in b:s2-=.7
            if BAD.search(b) and not BAD.search(a):s2-=6
            if raw[:1].isupper() and p!='N':s2-=.5
            if p=='N' and any(q!='N' for _,q in cs):s2-=3
            l.append((s2,raw,p))
        l.sort(key=lambda x:-x[0]);out=[];seen=set()
        for s,b,p in l:
            if norm(b) in seen:continue
            if out and s<l[0][0]-2.9:break
            seen.add(norm(b));out.append((round(s,1),b,p))
            if len(out)>=5:break
        if out and out[0][0]>-1:R[a]=out
    return R
# copia de puntajes previos (reciprocidad con valores originales)
import copy
E=finish(e2s,copy.deepcopy(s2e),FS,FE);S=finish(s2e,copy.deepcopy(e2s),FE,FS)
if __name__=='__main__':
    print(len(E),len(S))
    for T,F,n in ((S,FS,420),(E,FE,420)):
        print('\n'+' · '.join(w+'='+'/'.join(b for _,b,_ in T[w][:3]) if w in T else w+'=??' for w in list(F)[:n]))

import json,os,re
H=os.path.dirname(os.path.abspath(__file__))
E={};c=None
L=[l.rstrip('\n') for l in (open(H+'/exams.txt',encoding='utf8').read()+'\n'+open(H+'/../content_src/mas2/exams_mas.txt',encoding='utf8').read()).split('\n') if l.strip()]
i=0
while i<len(L):
    l=L[i]
    if l[0]=='@': c=l[1:].strip();E.setdefault(c,[]);i+=1;continue
    en,es=l[2:].split('|');a=L[i+1].split('|');b=L[i+2].split('|');d=L[i+3].split('|')
    assert len(a)==5 and len(b)==3 and len(d) in (5,6),(c,en,len(a),len(b),len(d))
    E[c].append([en,es,a,[b[0],b[1].split(';'),b[2]],d]);i+=4
T=[]
for blk in open(H+'/types.txt',encoding='utf8').read().strip().split('\n\n'):
    l=blk.split('\n');h=l[0].split('|');assert len(l)==11 and len(h)==5,(h,len(l))
    st=[x.split('~') for x in l[2:7]];assert all(len(x)==3 for x in st),h
    T.append({'id':h[0],'i':h[1],'n':h[2],'w':h[3],'f':h[4],'q':l[1].split(';'),'s':st,'xq':l[7],'x':[l[8],l[9]],'e':l[10]})
# cada tipo en 5 dificultades; [entre corchetes] = la frase que se reutiliza
W={}
for blk in open(H+'/types_lv.txt',encoding='utf8').read().strip().split('\n\n'):
    l=blk.split('\n');i,q=l[0][1:].split(' ',1);o={}
    assert len(l)==31,(i,len(l))
    for k,b in enumerate(('A1','A2','B1','B2','C1')):
        r=l[1+6*k:7+6*k];assert r[0]==b,(i,b,r[0])
        assert all(x.count('[')==x.count(']')>0 for x in r[1:]),(i,b)
        o[b]=r[1:]
    W[i]=(q,o)
for t in T:
    q,o=W.pop(t['id']);t['xq']=q;t['L']=o;t['s']=[[x[0]] for x in t['s']];del t['x']
assert not W
for b in ('A1','A2','B1','B2','C1'):
    n=[len(' '.join(t['L'][b]).split()) for t in T];print(b,min(n),max(n),sum(n)//len(n))
out={'ex':E,'tipos':T}
json.dump(out,open(H+'/../../content/exams_en.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
print({k:len(v) for k,v in E.items()},len(T))

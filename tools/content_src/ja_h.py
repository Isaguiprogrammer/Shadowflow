# helper compacto: ex = 'jp|romaji|es'
def X(s):
    a=s.split('|'); return [a[0],'(%s) %s'%(a[1],a[2])]
def K(why,secs,e,k,r,mc,gap,fix,ordq):
    c=[[t,f,[X(x) for x in ex],n] for t,f,ex,n in secs]
    q=[['mc',s,o,0,x] for s,o,x in mc]+[['gap',s,[a],x] for s,a,x in gap]+[['fix',s,w,r_,x] for s,w,r_,x in fix]+[['ord',s,es] for s,es in ordq]
    return {'why':why,'c':c,'e':[list(x) for x in e],'k':k,'r':[[a,b.split('|')[0],'(%s) %s'%(b.split('|')[1],b.split('|')[2])] for a,b in r],'q':q}
def N(id,ic,t,f,why,secs,e,k,r,mc,gap,fix,ordq):
    d=K(why,secs,e,k,r,mc,gap,fix,ordq)
    return (id,ic,t,f,why,d['c'],d['e'],d['k'],d['r'],d['q'])

def chk(CLS):
    for k,c in CLS.items():
        for q in c['q']:
            if q[0]=='ord': assert 3<=len(q[1].split())<=10,(k,q)
            if q[0]=='fix': assert q[2] and q[3] and q[2] in q[1] and q[2]!=q[3],(k,q)
            if q[0]=='mc': assert '___' in q[1] and len(set(q[2]))==len(q[2]),(k,q)
            if q[0]=='gap': assert '___' in q[1],(k,q)
        assert len(c['q'])>=6 and len(c['c'])>=2
        for e in c['e']: assert e[0]!=e[1],(k,e)

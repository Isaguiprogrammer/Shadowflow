from rp_h import Q
def L(title,topic,kind,segs,qs):
    assert len(qs)==5,(title,len(qs))
    for q in qs: assert len(set(q['options']))==4,(title,q['q'])
    return {'id':'','title':title,'topic':topic,'kind':kind,'segs':[[s,t] for s,t in segs],'qs':qs}

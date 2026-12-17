TY={'m':'main_idea','i':'inference','v':'vocabulary','r':'reference','t':'tone','d':'detail'}
def Q(ty,par,q,ok,w1,w2,w3,ex):
    return {'type':TY[ty],'paragraph':par,'q':q,'options':[ok,w1,w2,w3],'answer':0,'explain':ex}
def T(title,topic,paras,qs):
    assert len(qs)==10,(title,len(qs))
    for q in qs:
        assert len(set(q['options']))==4,(title,q['q'])
    return {'id':'','title':title,'topic':topic,'paragraphs':paras,'qs':qs}

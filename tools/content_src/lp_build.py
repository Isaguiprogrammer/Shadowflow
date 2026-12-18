import json,sys,importlib,os
sys.path.insert(0,os.path.dirname(__file__))
for lang in ['en','de','fr','pt','zh','ja']:
    out={}
    for lv in ['A1','A2','B1','B2','C1','C2']:
        try: m=importlib.import_module('lp_%s_%s'%(lang,lv.lower()))
        except ModuleNotFoundError: continue
        if lang=='en':
            m.TEXTS=m.TEXTS[:5]
            try:
                import lp_en_ext
                for (l2,i2),(pos,add) in lp_en_ext.EXT.items():
                    if l2==lv:
                        m.TEXTS[i2]['segs'][pos:pos]=[[a,b] for a,b in add]
            except ModuleNotFoundError: pass
        if os.path.exists(os.path.join(os.path.dirname(__file__),'real_%s.json'%lang)):
            m.TEXTS=m.TEXTS+json.load(open(os.path.join(os.path.dirname(__file__),'real_%s.json'%lang),encoding='utf8')).get(lv,[])
        if lang in('en','fr','pt'):
            import lp_autoq as A
            for i,t in enumerate(m.TEXTS):
                sd=lang+lv+str(i)
                if t.get('real') and not t['qs']:
                    if lv in('B2','C1','C2') and i%3==2:
                        r=A.cloze(t,lv,seed=sd,stop=A.STOPS[lang])
                        if r:t['qs'],t['cl']=r;continue
                    t['qs']=A.make(t,lv,plan=A.PLANS[lv],seed=sd,stop=A.STOPS[lang])
                elif lang=='en' and not t.get('real') and lv in('B1','B2','C1','C2'):
                    rp={'B1':['gap1'],'B2':['gap1','gap2'],'C1':['gap2','gap3'],'C2':['gap3','line']}[lv]
                    nq=A.make(t,lv,plan=rp,seed=sd+'x')
                    if len(nq)==len(rp):t['qs']=t['qs'][:5-len(rp)]+nq
        for i,t in enumerate(m.TEXTS): t['id']='%s_%s_%d'%(lang,lv,i)
        out[lv]=m.TEXTS
    if out:
        json.dump(out,open(os.path.join(os.path.dirname(__file__),'..','..','content','lp_%s.json'%lang),'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
        print(lang,{k:len(v) for k,v in out.items()})

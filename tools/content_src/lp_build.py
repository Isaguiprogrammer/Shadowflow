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
        if lang=='en' and os.path.exists(os.path.join(os.path.dirname(__file__),'real_en.json')):
            m.TEXTS=m.TEXTS+json.load(open(os.path.join(os.path.dirname(__file__),'real_en.json'),encoding='utf8')).get(lv,[])
        for i,t in enumerate(m.TEXTS): t['id']='%s_%s_%d'%(lang,lv,i)
        out[lv]=m.TEXTS
    if out:
        json.dump(out,open(os.path.join(os.path.dirname(__file__),'..','..','content','lp_%s.json'%lang),'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
        print(lang,{k:len(v) for k,v in out.items()})

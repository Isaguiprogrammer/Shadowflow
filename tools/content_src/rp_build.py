import json,sys,importlib,os
sys.path.insert(0,os.path.dirname(__file__))
for lang in ['en','de','fr','pt','zh','ja']:
    out={}
    for lv in ['A1','A2','B1','B2','C1','C2']:
        try: m=importlib.import_module('rp_%s_%s'%(lang,lv.lower()))
        except ModuleNotFoundError: continue
        assert len(m.TEXTS)==10,(lang,lv,len(m.TEXTS))
        for i,t in enumerate(m.TEXTS): t['id']='%s_%s_%d'%(lang,lv,i)
        out[lv]=m.TEXTS
    if out:
        json.dump(out,open(os.path.join(os.path.dirname(__file__),'..','..','content','rp_%s.json'%lang),'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
        print(lang,{k:len(v) for k,v in out.items()})

for lang in ['en','de','fr','pt','zh','ja']:
    try: m=importlib.import_module('rpx_%s'%lang)
    except ModuleNotFoundError: continue
    for lv,t in m.EXAMS.items(): t['id']='%s_%s_X'%(lang,lv)
    json.dump(m.EXAMS,open(os.path.join(os.path.dirname(__file__),'..','..','content','rpx_%s.json'%lang),'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
    print('exam',lang,list(m.EXAMS))

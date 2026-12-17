import json,sys,importlib,os
sys.path.insert(0,os.path.dirname(__file__))
out={}
for lv in ['A1','A2','B1','B2','C1','C2']:
    try: m=importlib.import_module('rp_en_'+lv.lower())
    except ModuleNotFoundError: continue
    assert len(m.TEXTS)==10,(lv,len(m.TEXTS))
    for i,t in enumerate(m.TEXTS): t['id']='en_%s_%d'%(lv,i)
    out[lv]=m.TEXTS
json.dump(out,open(os.path.join(os.path.dirname(__file__),'..','..','content','rp_en.json'),'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
print({k:len(v) for k,v in out.items()})

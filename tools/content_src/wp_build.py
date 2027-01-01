import json,sys,importlib,os
sys.path.insert(0,os.path.dirname(__file__))
for lang in ['en']:
    out={};x={}
    for lv in ['A1','A2','B1','B2','C1','C2']:
        try: m=importlib.import_module('wp_%s_%s'%(lang,lv.lower()))
        except ModuleNotFoundError: continue
        assert len(m.TASKS)==10,(lang,lv,len(m.TASKS))
        out[lv]=m.TASKS;x[lv]=m.EXAM
    if out:
        out['x']=x
        M=json.load(open(os.path.join(os.path.dirname(__file__),'mas2','tareas_mas.json'),encoding='utf8'));out['xm']=M['x']
        for lv in M:
            if lv!='x':out[lv]=out[lv]+M[lv]
        json.dump(out,open(os.path.join(os.path.dirname(__file__),'..','..','content','wp_%s.json'%lang),'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
        print('wp',lang,{k:len(v) for k,v in out.items() if k[0]!='x'},list(x))

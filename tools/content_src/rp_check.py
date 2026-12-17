import json,re,sys,os,importlib
sys.path.insert(0,os.path.dirname(__file__))
s=open(os.path.join(os.path.dirname(__file__),'..','..','index.html'),encoding='utf8').read()
i=s.index('const CEFR_RAW=');j=s.index('};',i)
raw=json.loads(s[i+len('const CEFR_RAW='):j+1])
R={'A1':1,'A2':2,'B1':3,'B2':4,'C1':5}
lvl={}
for k in ['C1','B2','B1','A2','A1']:
    for w in raw[k].split(): lvl[w]=R[k]
def look(w):
    if w in lvl: return lvl[w]
    for suf in ['s','es','ed','d','ing','ly','er','est','ied']:
        if w.endswith(suf):
            b=w[:-len(suf)]
            for c in (b,b+'e',b+'y',b[:-1] if len(b)>2 and b[-1]==b[-2] else b):
                if c in lvl: return lvl[c]
    return 0
lv=sys.argv[1];tgt=R.get(lv,6)
m=importlib.import_module('rp_en_'+lv.lower())
for n,t in enumerate(m.TEXTS):
    txt=' '.join(t['paragraphs'])+' '+' '.join(q['q']+' '+' '.join(q['options']) for q in t['qs'])
    ws=re.findall(r"[a-z]+(?:'[a-z]+)?",txt.lower())
    body=[w for w in re.findall(r"[a-z]+",' '.join(t['paragraphs']).lower())]
    hi=sorted({w for w in re.findall(r"[a-z]+",txt.lower()) if look(w)>tgt+1})
    unk=sorted({w for w in re.findall(r"[a-z]+",txt.lower()) if look(w)==0 and len(w)>3})
    avg=sum(look(w) for w in body if look(w))/max(1,len([w for w in body if look(w)]))
    print(n+1,t['title'],'| palabras',len(body),'| nivel medio %.1f'%avg,'| objetivo',tgt,'\n   por encima:',hi,'\n   desconocidas:',unk[:25])

#!/usr/bin/env python3
"""Une los seis niveles de patrones (tools/content_src/patterns/<nivel>.json) en content/patterns_en.json."""
import json,pathlib
R=pathlib.Path(__file__).resolve().parents[2];S=R/'tools/content_src/patterns'
o={l:{k:json.loads((S/f'{l}.json').read_text('utf8'))[k] for k in('pat','voc')} for l in('A1','A2','B1','B2','C1','C2')}
M=json.loads((R/'tools/content_src/mas2/patrones_mas.json').read_text('utf8'))
for l in o:
    for k in('pat','voc'):o[l][k]+=M[l][k]
for l in o:ids=[p['id'] for p in o[l]['pat']];assert len(ids)==len(set(ids)),'ids repetidos'
nj={}
for l,a,b in json.loads((R/'tools/content_src/no_juntos.json').read_text('utf8')):nj.setdefault(l,[]).append([a,b])
for l in nj:o[l]['nj']=nj[l]   # opciones casi iguales: no salen en la misma pregunta
(R/'content/patterns_en.json').write_text(json.dumps(o,ensure_ascii=False,separators=(',',':')),'utf8');print({l:len(v['pat']) for l,v in o.items()})

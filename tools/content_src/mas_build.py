#!/usr/bin/env python3
"""Une lo de mas/ (huecos.json, emparejar.json, mensajes.json) al final de content/readx_en.json y content/mensajes_en.json. Se puede repetir: no duplica.  python3 tools/content_src/mas_build.py"""
import json,pathlib,collections
B=pathlib.Path(__file__).resolve().parent;C=B.parents[1]/'content';J=lambda p:json.loads(p.read_text(encoding='utf-8'));W=lambda p,d:p.write_text(json.dumps(d,ensure_ascii=False,separators=(',',':')),encoding='utf-8')
X=J(C/'readx_en.json')
for f,k in(('huecos','g'),('emparejar','m')):
    for x in J(B/'mas'/(f+'.json')):
        i=next((i for i,y in enumerate(X[k]) if y['t']==x['t']),None)
        if i is None:X[k].append(x)
        else:X[k][i]=x
W(C/'readx_en.json',X);M=J(C/'mensajes_en.json')
for l,v in J(B/'mas/mensajes.json').items():
    for x in v:
        i=next((i for i,y in enumerate(M[l]) if y['t']==x['t']),None)
        if i is None:M[l].append(x)
        else:M[l][i]=x
W(C/'mensajes_en.json',M);print({k:dict(collections.Counter(x['lv'] for x in X[k])) for k in'gm'},{l:len(v) for l,v in M.items() if isinstance(v,list)})

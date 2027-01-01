#!/usr/bin/env python3
"""Aplica tools/content_src/correcciones.json sobre content/*.json. Va SIEMPRE después de los *_build.py (publicar.sh lo llama); se puede repetir sin problema.
Cada corrección: {"f":archivo sin .json,"id":"…","de":"texto actual","a":"texto nuevo","agrega":[respuestas]}"""
import json,pathlib,sys
R=pathlib.Path(__file__).resolve().parents[1];C=json.loads((R/'tools/content_src/correcciones.json').read_text('utf8'));D={};n=ya=0;mal=[]
J=lambda f:D.setdefault(f,json.loads((R/f'content/{f}.json').read_text('utf8')))
def busca(f,i):
    d=J(f);p=i.rsplit(':',1)
    if f=='use_en':
        if p[0][:3] in [l+'.' for l in d]:
            l,t,z=p[0].split('.');q=d[l]['t'][int(t[1:])]['p'][int(z[1:])];return (q.get('q') or q['g'])[int(p[1])],q
        for l in d:
            for s in('a','w'):
                for a in d[l].get(s,[]):
                    if a['id']==p[0]:return a['q'][int(p[1])],None
    if f in('listen_en','listenx_en','read_en','readx2_en'):
        for L in d['levels'].values():
            for t in L:
                if t['id']==p[0]:return next(q for q in t['q'] if q['id']==p[1]),None
    if f=='oido_en':
        for k in'nq':
            for L in d[k].values():
                for t in L:
                    if t['id']==p[0]:return (t['a'][int(p[1])] if len(p)>1 else t),None
    if f=='readx_en':return d[i[0]][int(p[0][1:])],None
    if f=='trucos_en':return d['l'][int(p[0])]['x'][int(p[1])],None
    if f=='patterns_en':return d[p[0]]['voc'][int(p[1])],None
    if f=='historias_en':
        for L in d['levels'].values():
            for h in L:
                if p[0].startswith(h['id']+'-'):return h['c'][int(p[0].rsplit('-',1)[1])-1],None
def cambia(x,de,a):
    """cambia el texto: primero el que es igual entero; si no, dentro de otro"""
    c=[0]
    def w(o,ent):
        it=o.items() if isinstance(o,dict) else enumerate(o) if isinstance(o,list) else []
        for k,v in list(it):
            if isinstance(v,str):
                if (v==de if ent else de in v) and not c[0]:o[k]=a if ent else v.replace(de,a,1);c[0]=1
            else:w(v,ent)
    w(x,True);c[0] or w(x,False);return c[0]
for z in C:
    r=busca(z['f'],z['id'])
    if not r:mal.append(('no está',z['id']));continue
    x,pa=r
    if z.get('agrega'):
        A=x if isinstance(x,list) else x['a']
        for t in z['agrega']:
            if t in A:ya+=1
            else:A.append(t);n+=1
    if ' / ' in z.get('de','') and isinstance(x,dict):   # lista completa de opciones o de respuestas
        v,w=z['de'].split(' / '),z['a'].split(' / ');k=next((k for k in('o','a') if x.get(k)==v),None)
        if k:x[k]=w;n+=1;continue
        if any(x.get(k)==w or (k=='a' and isinstance(x.get(k),list) and x[k][:len(w)]==w and not set(v)-set(w)&set(x[k])) for k in('o','a')):ya+=1;continue
    if z.get('de'):
        s=json.dumps(x,ensure_ascii=False)
        if json.dumps(z['a'],ensure_ascii=False)[1:-1] in s and not any(1 for _ in [0] if json.dumps(z['de'],ensure_ascii=False) in s and z['de']!=z['a'] and z['a'].find(z['de'])<0):ya+=1;continue
        if cambia(x,z['de'],z['a']):n+=1
        elif pa and z['a'] in pa.get('x',''):ya+=1
        elif pa and z['de'] in pa.get('x',''):pa['x']=pa['x'].replace(z['de'],z['a'],1);n+=1
        else:mal.append(('no encuentro',z['id'],z['de'][:60]))
for l in D.get('use_en',{}).values():   # ordenar: las palabras nunca salen ya ordenadas
    for r in l.get('a',[])+l.get('w',[]):
        for q in r['q']:
            if q.get('t')=='o':
                g=lambda t:''.join(c for c in t.lower() if c.isalnum())
                while any(g(''.join(q['w']))==g(t) for t in q['a']):q['w']=q['w'][1:]+q['w'][:1];n+=1
for f,d in D.items():(R/f'content/{f}.json').write_text(json.dumps(d,ensure_ascii=False,separators=(',',':')),'utf8')
print(n,'cambios,',ya,'ya estaban');[print('✗',*m) for m in mal];sys.exit(1 if mal else 0)

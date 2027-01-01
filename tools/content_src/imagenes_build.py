#!/usr/bin/env python3
"""Palabras con imagen: mas2/imagenes.txt (sets) y mas2/imagenes_mapa.json (palabra → dibujo) -> content/imagenes_en.json y content/img/w/<nombre>.webp
Uso: python3 tools/content_src/imagenes_build.py <carpeta EN de mulberry-symbols> <carpeta con node_modules/sharp>
Dibujos: Mulberry Symbols, © Steve Lee, CC BY-SA 4.0 (github.com/mulberrysymbols/mulberry-symbols). Después: aula_extra.py y sube AUV; sube WI_V en src/vocabulario/imagenes.js."""
import json,pathlib,re,subprocess,sys
B=pathlib.Path(__file__).resolve().parent;R=B.parents[1];EN=pathlib.Path(sys.argv[1]);L={};cur=None;er=[]
slug=lambda n:re.sub(r'_+','_',re.sub(r'[^a-z0-9]+','_',n.lower())).strip('_')
for n,l in enumerate((B/'mas2/imagenes.txt').read_text(encoding='utf-8').splitlines(),1):
    l=l.strip()
    if not l or l[0]=='#':continue
    if l[0]=='@':
        a,b,c=[x.strip() for x in l[1:].split('|')];cur={'id':b,'t':c,'w':[]};L.setdefault(a,[]).append(cur);continue
    p=[x.strip() for x in l.split('|')]
    if len(p)!=5 or not all(p):er.append(f'línea {n}');continue
    cur['w'].append([p[0],p[1],p[2],p[3],p[4]])
M=json.loads((B/'mas2/imagenes_mapa.json').read_text(encoding='utf-8'));U={}
for S in L.values():
    for s in S:
        if len(s['w'])!=10:er.append(s['id']+': %d palabras'%len(s['w']))
        for w in s['w']:M[re.sub(r'^(an?|the|to) ','',w[0].lower())]=w[2]
ids=[s['id'] for S in L.values() for s in S];assert len(ids)==len(set(ids)),'sets repetidos'
for f in list(M.values()):
    if not (EN/(f+'.svg')).exists():er.append('no existe '+f)
    g=slug(f)
    if U.setdefault(g,f)!=f:er.append('mismo nombre '+f+' / '+U[g])
if er:sys.exit('✗ '+'\n'.join(er[:30]))
for S in L.values():
    for s in S:
        for w in s['w']:w[2]=slug(w[2])
O=R/'content/img/w';O.mkdir(parents=True,exist_ok=True)
(R/'content/imagenes_en.json').write_text(json.dumps({'v':1,'L':L,'m':{k:slug(v) for k,v in sorted(M.items())}},ensure_ascii=False,separators=(',',':')),encoding='utf-8')
J=[[str(EN/(f+'.svg')),str(O/(g+'.webp'))] for g,f in U.items() if not (O/(g+'.webp')).exists()];T=pathlib.Path('/tmp/_img.json');T.write_text(json.dumps(J))
subprocess.run(['node','-e',"const s=require('sharp'),L=require('/tmp/_img.json');(async()=>{for(const [a,b] of L){try{await s(a,{density:200}).resize(232,232,{fit:'contain',background:{r:255,g:255,b:255,alpha:0}}).webp({quality:78,alphaQuality:80}).toFile(b)}catch(e){console.log('MAL',a,e.message)}}})()"],cwd=sys.argv[2],check=True)
K=set(x.stem for x in O.glob('*.webp'));print('OK',{k:len(v) for k,v in L.items()},len(M),'palabras',len(U),'dibujos',round(sum(x.stat().st_size for x in O.glob('*.webp'))/1e6,1),'MB; sobran',sorted(K-set(U))[:5])

#!/usr/bin/env python3
"""historias.txt -> content/historias_en.json. Después, la voz: python3 tools/content_src/historias_build.py --voz (Piper; deja content/audio/rm/<id>-<capítulo>.m4a y .json)"""
import json,pathlib,re,sys,subprocess,os
B=pathlib.Path(__file__).resolve().parent;R=B.parents[1];o={'v':1,'levels':{}};h=c=None;er=[]
for n,l in enumerate([l for f in('historias.txt','mas/historias_mas.txt','mas2/historias_mas2.txt') if (B/f).exists() for l in (B/f).read_text(encoding='utf-8').splitlines()],1):
    l=l.strip()
    if not l:continue
    if l.startswith('## '):
        p=[x.strip() for x in l[3:].split('|')]
        if len(p)!=5:er.append(f'línea {n}');continue
        h={'id':p[1],'title':p[2],'e':p[3],'d':p[4],'c':[]};o['levels'].setdefault(p[0],[]).append(h);continue
    if l.startswith('# '):
        t,_,r=l[2:].partition('|');c={'t':t.strip(),'r':r.strip() or '-','p':[],'w':[],'tf':[]};h['c'].append(c);continue
    if l.startswith('w:'):c['w']=[[y.strip() for y in x.split('=',1)] for x in l[2:].split(';') if x.strip()];continue
    if l.startswith('tf:'):c['tf']=[[x.rsplit('=',1)[0].strip(),x.rsplit('=',1)[1].strip().upper().startswith('T')] for x in l[3:].split(';') if x.strip()];continue
    c['p'].append(l)
for lv,H in o['levels'].items():
    for h in H:
        if len(h['c'])!=5:er.append(h['id']+' capítulos')
        for i,c in enumerate(h['c'],1):
            T=' '.join(c['p'])
            if len(c['w'])!=5 or len(c['tf'])!=3:er.append(f"{h['id']}-{i}: {len(c['w'])} palabras, {len(c['tf'])} tf")
            for w in c['w']:
                if len(w)!=2 or not re.search(r'(?<![A-Za-z])'+re.escape(w[0])+r'(?![A-Za-z])',T,re.I):er.append(f"{h['id']}-{i}: «{w[0]}» no está")
if er:sys.exit('✗ '+'\n'.join(er))
(R/'content/historias_en.json').write_text(json.dumps(o,ensure_ascii=False,separators=(',',':')),encoding='utf-8');print('OK',{k:len(v) for k,v in o['levels'].items()},sum(len(' '.join(c['p']).split()) for H in o['levels'].values() for h in H for c in h['c']),'palabras')
if '--voz' in sys.argv:
    t=R/'content/_his.json';t.write_text(json.dumps({'levels':{k:[{'id':f"{h['id']}-{i}",'p':c['p']} for h in H for i,c in enumerate(h['c'],1)] for k,H in o['levels'].items()}}))
    try:subprocess.run([sys.executable,str(B/'reading_audio.py'),'content/_his.json'],check=True,cwd=R)
    finally:t.unlink()

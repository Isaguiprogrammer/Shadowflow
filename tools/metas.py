#!/usr/bin/env python3
"""Cuenta las tareas de cada apartado por nivel (content/*.json) y escribe src/practica/metas-datos.js. Correrlo cada vez que se añada contenido.  --tabla: solo enseña la tabla"""
import json,pathlib,sys
R=pathlib.Path(__file__).resolve().parents[1];J=lambda f:json.loads((R/f'content/{f}.json').read_text('utf8'));LV=['A1','A2','B1','B2','C1','C2'];D={l:{} for l in LV}
sh,es,od,rx,me,hi,pa,wp,us,tp,li,lx,rd,r2,tr,fi,di=[J(f) for f in('shadow_en','escenas_en','oido_en','readx_en','mensajes_en','historias_en','patterns_en','wp_en','use_en','topics_en','listen_en','listenx_en','read_en','readx2_en','trucos_en','imagenes_en','dilo_en')]
for l in LV:
    d=D[l];two=lambda x:[t['id'] for k in([l,'B1+'] if l=='B1' else [l]) for t in x['levels'].get(k,[])]
    d['speak.sha']=[t['id'] for t in sh['levels'][l]];d['speak.esq']=len(tp['t'][l]);d['speak.img']=[t['id'] for t in es['l'] if t['lv']==l];d['speak.frs']=len(di['w'][l])+len(di['f'][l])
    d['writing.pat']=[p['id'] for p in pa[l]['pat']];d['writing.wvo']=len(pa[l]['voc']);d['writing.tar']=len(wp[l]);d['writing.ref']=[a['id'] for a in us[l].get('w',[])];d['writing.men']=len(me[l])
    d['study.path']=two(li)+two(lx);d['study.oid']=[i for i,g in enumerate(od['g']) if g['lv']==l];d['study.not']=[t['id'] for t in od['n'][l]];d['study.qui']=[t['id'] for t in od['q'][l]]
    d['reading.path']=two(rd)+two(r2);d['reading.gap']=[i for i,t in enumerate(rx['g']) if t['lv']==l];d['reading.mat']=[i for i,t in enumerate(rx['m']) if t['lv']==l];d['reading.his']=[h['id'] for h in hi['levels'][l]]
    d['use.use']=[a['id'] for a in us[l]['a']];d['vocab.fig']=[s['id'] for s in fi['L'][l]]
n=lambda k,x:(len(x) if isinstance(x,list) else x)*(5 if k=='reading.his' else 1)
print('%-13s'%''+' '.join('%4s'%l for l in LV));[print('%-13s'%k+' '.join('%4d'%n(k,D[l][k]) for l in LV)) for k in D['A1']];print('%-13s'%'TOTAL'+' '.join('%4d'%sum(n(k,x) for k,x in D[l].items()) for l in LV),'trucos',len(tr['l']))
if '--tabla' not in sys.argv:(R/'src/practica/metas-datos.js').write_text('/* Hecho por tools/metas.py: no editar */\nconst MT_D='+json.dumps(D,separators=(',',':'))+';\n','utf8')

/* ===================== METAS: cuánto hay y cuánto llevas en cada apartado de tu nivel =====================
   Mínimo para dar por hecho un nivel: 6 de cada 10 tareas en todos los apartados (así no se llega haciendo solo uno). El resto refuerza. Totales: tools/metas.py */
const MT_Q=(k,m)=>(hxS().q[k]||{}).b>=(m||60),MT_F={
 'speak.sha':id=>!!(shS().e[id]||{}).n,'speak.esq':(i,l)=>!!((spS().tp||{})[l+i]||{}).ok,'speak.img':id=>MT_Q('img:'+id),
 'writing.pat':(id,l)=>paB(l,id)>=OK_N,'writing.wvo':(i,l)=>MT_Q('wvo:'+l+i),'writing.tar':(i,l)=>((wpP(l)['t'+i]||{}).best||0)>=12,'writing.ref':id=>((ueS().a[id]||{}).b||0)>=70,'writing.men':(i,l)=>MT_Q('men:'+l+i),
 'study.path':id=>{const p=lmS().p[id];return !!(p&&(p.p||p.l))},'study.oid':i=>MT_Q('oid:'+i,80),'study.not':id=>MT_Q('not:'+id),'study.qui':id=>MT_Q('qui:'+id),
 'reading.path':id=>{const p=rmS().p[id];return !!(p&&(p.p||p.l))},'reading.gap':i=>((rxS().x['g'+i]||{}).b||0)>=60,'reading.mat':i=>((rxS().x['m'+i]||{}).b||0)>=60,
 'use.use':id=>((ueS().a[id]||{}).b||0)>=70,'vocab.fig':id=>MT_Q('fig:'+id,80)};
const mtLv=()=>EJ_LV.includes(S.level)?S.level:'A1';
function mtGet(k,l){l=l||mtLv();const x=(MT_D[l]||{})[k];if(x==null)return null;const L=Array.isArray(x)?x:[...Array(x).keys()];
  if(k==='speak.frs')return DT.d?{d:['w','f'].reduce((a,t)=>a+(DT.d[t][l]||[]).filter(s=>s[2].filter(z=>((dtS().b[t+':'+z[0]]||{}).p||0)>=80).length>=s[2].length*.6).length,0),t:L.length}:null;
  if(k==='reading.his')return {d:L.reduce((a,id)=>a+Object.keys(hxS().his[id]||{}).length,0),t:L.length*5};
  const f=MT_F[k];return f?{d:L.filter(i=>{try{return f(i,l)}catch(e){return false}}).length,t:L.length}:null}
const mtMin=t=>Math.ceil(t*.6),mtPill=(m,k)=>{const r=mtGet(m+'.'+k);return r&&r.t?r.d+'/'+r.t:''};
/* resumen de la habilidad: solo cuenta hasta el mínimo de cada apartado */
function mtBar(m){const l=mtLv(),K=Object.keys(MT_D[l]).filter(k=>k.startsWith(m+'.')).map(k=>mtGet(k,l)).filter(Boolean);if(!K.length)return '';const need=K.reduce((a,r)=>a+mtMin(r.t),0),got=K.reduce((a,r)=>a+Math.min(r.d,mtMin(r.t)),0),all=K.reduce((a,r)=>a+r.t,0),d=K.reduce((a,r)=>a+r.d,0),p=Math.round(got/need*100);
  return '<div class="mt-b"><div><b>'+(got>=need?'Mínimo de '+l+' completo':'Mínimo de '+l+': '+got+' de '+need+' tareas')+'</b><small>'+(got>=need?'Lo que queda es refuerzo: llevas '+d+' de '+all+'.':'6 de cada 10 en cada apartado. En total hay '+all+'.')+'</small></div><span class="vx-br" role="progressbar" aria-label="Mínimo del nivel" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+p+'"><i style="width:'+p+'%"></i></span></div>'}
/* ===================== BORRADORES: lo que escribes o marcas sin terminar se guarda solo y vuelve al abrir =====================
   S.hx.dr{clave:{t,v,tx,ts}}; se borra al terminar. Sirve a mensajes, notas, ¿quién lo dijo?, diario y el resumen de cuatro pasos */
const drK=()=>{const s=EJ.s,k=EJ.k;return !s||EJ.q||s.end?'':k==='dia'?'dia:'+dayKey():['men','not','qui'].includes(k)?k+':'+ejLv()+s.i:k==='c4'&&s.k===3?'c4:'+s.id+'-'+s.n:''};
function drSave(){const k=drK();if(!k)return;const s=EJ.s,g=hxS(),D=g.dr=g.dr&&typeof g.dr==='object'?g.dr:{},o={};['t','tx'].forEach(f=>{if(typeof s[f]==='string'&&s[f].trim())o[f]=s[f].slice(0,4000)});if(s.v&&typeof s.v==='object'&&Object.keys(s.v).length)o.v=Object.assign({},s.v);
  const n=JSON.stringify(Object.assign({},D[k],{ts:0})),m=JSON.stringify(Object.assign({},o,{ts:0}));if(!Object.keys(o).length){if(!D[k])return;delete D[k]}else{if(n===m)return;D[k]=Object.assign(o,{ts:Date.now()});const K=Object.keys(D);if(K.length>40)delete D[K.sort((a,b)=>D[a].ts-D[b].ts)[0]]}save()}
let drT;const drSoon=()=>{clearTimeout(drT);drT=setTimeout(drSave,400)};
document.addEventListener('input',e=>{if(e.target.closest&&e.target.closest('#ej'))drSoon()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearTimeout(drT);drSave()}});
{const _q=quSet;quSet=function(){_q.apply(this,arguments);drSoon()};
 const _s=ejStop;ejStop=function(){clearTimeout(drT);try{drSave()}catch(e){}return _s.apply(this,arguments)};
 const _d=ejDone;ejDone=function(){const g=hxS(),s=EJ.s;if(s&&g.dr){const e=s.end;s.end=0;const k=drK();s.end=e;if(k)delete g.dr[k]}return _d.apply(this,arguments)};
 const _y=dySave;dySave=function(){const r=_y.apply(this,arguments);const g=hxS();if(r&&g.dr)delete g.dr['dia:'+dayKey()];return r};
 const _c=c4One;c4One=function(){const s=EJ.s,o=(hxS().dr||{})[drK()];if(s&&s.k===3&&!s.end&&!s.tx&&o&&o.tx)s.tx=o.tx;return _c.apply(this,arguments)};
 const _w=ejDraw;ejDraw=function(){const g=hxS(),D=g.dr||{};if(EJ.k==='dia'&&!EJ.s&&!EJ.q&&D['dia:'+dayKey()])EJ.s={t:D['dia:'+dayKey()].t||'',fx:null};
  const s=EJ.s;if(s&&!s._dr){const o=D[drK()];s._dr=1;if(o){if(o.t&&!s.t)s.t=o.t;if(o.tx&&!s.tx)s.tx=o.tx;if(o.v&&!(s.v&&Object.keys(s.v).length))s.v=Object.assign({},o.v)}}return _w.apply(this,arguments)}}

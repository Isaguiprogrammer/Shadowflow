/* ===================== MI AVANCE: botón «Guardar», Guardados y «Mi progreso» por habilidad =====================
   S.kept = {clave:{sk,t,s,ts,del,x}}  clave = tipo:id (rm texto, lm audio, sp/we conversación, wr texto, pa patrón, au audio propio) */
const MIO={sk:'reading',tab:'prog'},MIO_SK={writing:'writing',speak:'speaking',study:'listening',reading:'reading'},MIO_M={writing:['output','Writing'],speaking:['output','Speaking'],listening:['input','Listening'],reading:['input','Reading']},KM={};
function kS(){const s=S.kept&&typeof S.kept==='object'&&!Array.isArray(S.kept)?S.kept:(S.kept={});return s}
const kHas=k=>!!(kS()[k]&&!kS()[k].del),kList=sk=>Object.entries(kS()).filter(([k,v])=>v&&!v.del&&v.sk===sk).sort((a,b)=>b[1].ts-a[1].ts);
/* al recortar listas largas se quita lo más viejo que no esté guardado */
function kTrim(L,max,pre){for(let i=L.length-1;i>=0&&L.length>max;i--)if(!kHas(pre+L[i].id))L.splice(i,1)}
SF_MERGE.push((m,nube,local)=>{const a=(nube||{}).kept,b=(local||{}).kept;if(!a&&!b)return;const o=Object.assign({},a);Object.entries(b||{}).forEach(([k,v])=>{if(!o[k]||(v.ts||0)>=(o[k].ts||0))o[k]=v});m.kept=o});
function kBtn(k,meta){KM[k]=meta;const on=kHas(k);return '<button type="button" class="kp'+(on?' on':'')+'" data-k="'+esc(k)+'" aria-pressed="'+on+'" onclick="event.stopPropagation();kTog(this.dataset.k)">'+kLbl(on)+'</button>'}
const kLbl=on=>'<i aria-hidden="true">'+(on?'★':'☆')+'</i> <span>'+(on?'Guardado':'Guardar')+'</span>';
function kTog(k){const s=kS(),on=!kHas(k);if(on){const m=KM[k]&&KM[k]();if(!m)return;s[k]=Object.assign(m,{ts:Date.now()})}else s[k]=Object.assign({},s[k],{del:1,ts:Date.now(),x:null});save();
  document.querySelectorAll('.kp').forEach(b=>{if(b.dataset.k!==k)return;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.innerHTML=kLbl(on)});
  toast(on?'Guardado. Lo encuentras en '+MIO_M[s[k].sk][1]+' → Guardados':'Quitado de Guardados')}

/* ---- dónde sale el botón ---- */
const kPut=(el,k,meta,where)=>{if(!el||el.querySelector('.kp'))return;el.insertAdjacentHTML(where||'beforeend',kBtn(k,meta))};
{const _f=rmDraw;rmDraw=function(){const r=_f.apply(this,arguments),t=rmGet(RM.id),b=document.querySelector('#rm .rm-x');if(t&&b){KM['rm:'+t.id]=()=>({sk:'reading',t:t.title,s:t.lv+' · '+(t.ai?'Creado con IA':'Ruta de lectura'),x:t.ai?t:null});b.insertAdjacentHTML('beforebegin',kBtn('rm:'+t.id,KM['rm:'+t.id]))}return r}}
/* un texto de IA guardado sigue abriéndose aunque ya no esté entre los 12 últimos */
{const _f=rmGet;rmGet=function(id){return _f.apply(this,arguments)||((kS()['rm:'+id]||{}).x||null)}}
{const _f=lmDraw;lmDraw=function(){const r=_f.apply(this,arguments),t=lmT(),b=document.querySelector('#lm .rm-x');if(t&&b){const m=()=>({sk:'listening',t:t.title,s:t.lv+' · Ruta de Listening'});KM['lm:'+t.id]=m;b.insertAdjacentHTML('beforebegin',kBtn('lm:'+t.id,m))}return r}}
{const _f=renderExQs;renderExQs=function(){const r=_f.apply(this,arguments),n=S.ex&&S.ex.name,e=$('l-qs');if(n&&e&&(S.ex.qs||[]).length){const lv=S.ex.level||S.level,ai=!!S.ex.ai,m=()=>{try{exSave(true)}catch(x){}return{sk:'listening',t:String((S.ex.ai&&S.ex.ai.topic)||n),s:lv+' · '+(ai?'Audio creado con IA':'Tu audio')}};kPut(e,'au:'+n,m,'afterbegin')}return r}}
{const _f=spRes;spRes=function(){const r=_f.apply(this,arguments),x=spS().h.find(h=>h.id===SP.sid);if(x)kPut(document.querySelector('#spv .cl-head'),'sp:'+x.id,()=>({sk:'speaking',t:x.t,s:(x.lv||'')+' · '+clDate(x.ts,{day:'numeric',month:'short'})}));return r}}
{const _f=esText;esText=function(){const r=_f.apply(this,arguments),T=SP.tx;if(T&&WE.v==='etx')kPut(document.querySelector('#w-esq .cl-head'),'we:'+T.id,()=>{if(!T.L.some(m=>m.r==='u')){toast('Escribe tu primer mensaje y luego guárdala');return null}weKeep(T);return{sk:'writing',t:T.ti,s:T.lv+' · Conversación escrita'}});return r}}
{const _f=paView;paView=function(){const r=_f.apply(this,arguments),p=PA.id&&paP(),lv=paLv();if(p)kPut(document.querySelector('#w-path .cl-head'),'pa:'+lv+':'+p.id,()=>({sk:'writing',t:p.t,s:lv+' · Textos por nivel'}));return r}}
{const _f=renderWrAnalysis;renderWrAnalysis=function(){const r=_f.apply(this,arguments),w=(S.wrhist||[]).find(x=>x.text===S.wr.checked),e=$('w-analysis');if(w&&e)kPut(e,'wr:'+w.id,()=>({sk:'writing',t:(w.task||w.text).replace(/\s+/g,' ').slice(0,60),s:w.level+' · Texto corregido · '+(w.analysis?w.analysis.total+'/20':'')}),'afterbegin');return r}}

/* ---- abrir un guardado ---- */
async function kOpen(k){const i=k.indexOf(':'),ty=k.slice(0,i),id=k.slice(i+1),no=()=>toast('No se pudo abrir. Revisa tu conexión');
  try{if(ty==='rm'){mnGo('reading','path');await rmOpen(id,'p')}
  else if(ty==='lm'){mnGo('study','path');await lmLoad();lmOpen(id)}
  else if(ty==='sp'){if(!spS().h.some(h=>h.id===id&&!h.del))return toast('Esa conversación se eliminó');await spLoad();SP.sid=id;SP.v='res';show('speak')}
  else if(ty==='we'){await spLoad();mnGo('writing','esq');weOpen(id)}
  else if(ty==='pa'){const [lv,p]=id.split(':');await spLoad();S.wpLv=lv;mnGo('writing','path');wtGo('pat');await new Promise(r=>setTimeout(r,200));paGo(p)}
  else if(ty==='wr'){const w=S.wrhist.find(x=>x.id===id);if(!w)return toast('Ese texto se borró');mnGo('writing','free');S.wr.text=w.text;S.wr.checked=w.analysis?w.text:'';S.wr.analysis=w.analysis||null;S.wr.view=!!w.analysis;S.wr.type=w.type;S.wr.task=w.task||'';S.wr.words=w.words||[];S.wr.path=null;save();renderWr()}
  else if(ty==='au'){const sv=S.exsaved[id];if(!sv)return toast('Ese audio se borró');mnGo('study','listening');exRestore(sv);show('listening')}}catch(e){console.warn(e);no()}}

/* ---- «Mi progreso»: solo cuentas sobre lo que de verdad hiciste ---- */
const mioAvg=a=>a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length):null;
const mioNotes=sk=>sgNotes(sk,true).map(x=>({d:x.d,p:Math.round(x.p),t:x.t||'',ok:x.ok}));
/* compara las últimas con las anteriores: hacen falta 4 notas */
function mioTrend(N){const k=Math.min(5,Math.floor(N.length/2));if(k<2)return{need:4-N.length};const b=mioAvg(N.slice(-k).map(x=>x.p)),a=mioAvg(N.slice(-2*k,-k).map(x=>x.p));return{k,a,b,d:b-a,st:b-a>=5?'up':a-b>=5?'dn':'eq'}}
const mioSec=(sk,from,to)=>{let s=0;for(let i=from;i<to;i++)s+=(((S.daily[dayKey(Date.now()-i*864e5)]||{}).sk||{})[sk]||0);return Math.round(s/60)};
/* antes → ahora de cualquier medida: primeras 3 contra últimas 3 */
function mioBA(L){const V=L.filter(v=>v!=null&&!isNaN(v));if(V.length<2)return null;const k=Math.min(3,Math.floor(V.length/2));return[mioAvg(V.slice(0,k)),mioAvg(V.slice(-k))]}
function mioRow(lab,ba,u,less){if(!ba)return'';const[a,b]=ba,good=less?b<a:b>a;return '<div class="mio-r"><span>'+lab+'</span><b>'+a+(u||'')+' → '+b+(u||'')+'</b><em class="'+(a===b?'':good?'up':'dn')+'">'+(a===b?'igual':good?'mejor':'peor')+'</em></div>'}
/* aciertos por tipo de pregunta y la trampa en la que más caes (lectura y listening) */
function mioQ(sk){const rd=sk==='reading',A=(rd?rmS():lmS()).at,get=rd?rmGet:lmGet,NM=rd?RM_SK:LM_SK,TY={};
  Object.keys(A).forEach(k=>{const at=A[k],t=at&&at.s===3&&get(k.split('|')[0]);if(!t)return;t.q.forEach(q=>{const o=q.o.find(o=>o.id===at.a[q.id]),z=TY[q.skill]=TY[q.skill]||[0,0];z[1]++;if(o&&o.ok)z[0]++})});
  const L=Object.entries(TY).filter(([k,z])=>z[1]>=3&&NM[k]).map(([k,z])=>({k,n:NM[k][0],tip:NM[k][1],ok:z[0],all:z[1],p:Math.round(100*z[0]/z[1])})).sort((a,b)=>a.p-b.p);
  const tr=Object.entries((rd?rmS():lmS()).tr).sort((a,b)=>b[1]-a[1])[0],TP=rd?RM_TP:LM_TP;let h='';
  if(L.length){h+='<h3 class="ue-h">Tus aciertos por tipo de pregunta</h3><div class="mio-c">'+L.map(x=>'<div class="mio-b"><span>'+esc(x.n)+'</span><i><u style="width:'+x.p+'%"></u></i><b>'+x.ok+' de '+x.all+'</b></div>').join('')+(L[0].p<80?'<p><b>Practica esto: '+esc(L[0].n)+'.</b> '+esc(L[0].tip)+'</p>':'')+'</div>'}
  if(tr&&TP[tr[0]]&&tr[1]>1)h+='<p class="mio-c">La trampa en la que más caes: <b>'+esc(TP[tr[0]][0])+'</b> ('+tr[1]+' veces).</p>';
  return h}
function mioWr(){const W=(S.wrhist||[]).filter(w=>w.text).slice().sort((a,b)=>a.d-b.d),wc=w=>(String(w.text).match(/\S+/g)||[]).length,IA=W.filter(w=>w.analysis&&!w.analysis.local&&wc(w)>=15);
  let h=mioRow('Palabras por texto',mioBA(W.map(wc)))+mioRow('Errores por cada 100 palabras',mioBA(IA.map(w=>100*(w.analysis.errors||[]).length/wc(w))),'',1);
  h=h?'<h3 class="ue-h">Antes y ahora en tus textos</h3><div class="mio-c">'+h+'</div>':'';
  return h+mioRep(IA.slice(-10).flatMap(w=>(w.analysis.errors||[]).map(e=>[e.text,e.fix])))}
function mioSp(){const H=spH().filter(r=>r.st&&!r.few).sort((a,b)=>a.ts-b.ts);
  let h=mioRow('Palabras por minuto',mioBA(H.map(r=>r.st.wpm||null)))+mioRow('Palabras por respuesta',mioBA(H.map(r=>r.st.n?r.st.w/r.st.n:null)))+mioRow('Palabras distintas por conversación',mioBA(H.map(r=>r.st.u||null)));
  h=h?'<h3 class="ue-h">Antes y ahora al hablar</h3><div class="mio-c">'+h+'</div>':'';
  return h+mioRep(H.slice(-10).flatMap(r=>(r.tr||[]).flatMap(t=>(t.fx||[]).map(f=>[f.s,f.b])).concat(((r.ev||{}).fix||[]).map(f=>[f.s,f.b]))))}
function mioRep(E){const m={};E.forEach(([s,b])=>{if(!s||!b)return;const k=clN(s);(m[k]=m[k]||{s,b,n:0}).n++});const L=Object.values(m).filter(x=>x.n>1).sort((a,b)=>b.n-a.n).slice(0,3);
  return L.length?'<h3 class="ue-h">Errores que repites</h3><div class="mio-c">'+L.map(x=>'<p><s>'+esc(x.s)+'</s> → <b>'+esc(x.b)+'</b> <small>'+x.n+' veces</small></p>').join('')+'</div>':''}
const MIO_GO={reading:['Hacer una lectura','reading','path'],listening:['Hacer un audio','study','path'],speaking:['Empezar a hablar','speak','esq'],writing:['Escribir un texto','writing','path']};
function mioProg(sk){const N=mioNotes(sk),T=mioTrend(N),nm=MIO_M[sk][1],go=MIO_GO[sk];let h='';
  if(T.need!=null)h+='<div class="mio-v"><h3>Todavía no se puede saber</h3><p>'+(N.length?'Tienes '+N.length+' con nota. ':'Aún no tienes ninguna actividad con nota en '+nm+'. ')+'Con '+T.need+' más te digo si estás mejorando.</p><button class="on" onclick="mnGo(\''+go[1]+'\',\''+go[2]+'\')">'+go[0]+'</button></div>';
  else h+='<div class="mio-v '+T.st+'"><h3>'+{up:'Estás mejorando',eq:'Sigues igual',dn:'Has bajado'}[T.st]+'</h3><p>Tus últimas '+T.k+' notas promedian <b>'+n20(T.b)+'</b>. Las '+T.k+' anteriores, <b>'+T.a+' %</b> ('+(T.d>0?'+':'')+T.d+').</p>'+(T.st==='dn'?'<p>Si acabas de subir de nivel, es normal al principio.</p>':T.st==='eq'?'<p>Un cambio menor de 5 puntos no cuenta como avance.</p>':'')+'</div>';
  if(N.length>1){const L=N.slice(-10);h+='<h3 class="ue-h">Tus últimas notas</h3><div class="mio-g" role="img" aria-label="Notas de la más antigua a la más reciente: '+L.map(x=>x.p).join(', ')+'">'+L.map(x=>'<div><b>'+x.p+'</b><i style="height:'+Math.max(3,x.p)+'px"></i><small>'+esc(clDate(x.d,{day:'numeric',month:'numeric'}))+'</small></div>').join('')+'</div>'}
  if(TL()==='en'){const r=lvSkill(sk);h+='<h3 class="ue-h">Tu nivel comprobado</h3><div class="mio-c"><p class="mio-lv"><b>'+(r.lv||'Sin medir')+'</b>'+(r.next&&r.pct?'<span>'+r.pct+' % de '+r.next+'</span>':'')+'</p><p>'+esc(r.why)+'</p>'+(r.go?'<button onclick="lvSkill(\''+sk+'\').go[1]();save()">'+esc(r.go[0])+'</button>':'')+'</div>'}
  h+=sk==='writing'?mioWr():sk==='speaking'?mioSp():mioQ(sk);
  const a=mioSec(sk,0,7),b=mioSec(sk,7,14),wk=N.filter(x=>Date.now()-x.d<7*864e5),ok=wk.filter(x=>x.ok||x.ok===undefined&&x.p>=70).length;
  h+='<h3 class="ue-h">Esta semana</h3><div class="mio-c"><div class="mio-r"><span>Tiempo en '+nm+'</span><b>'+a+' min</b><em>antes '+b+' min</em></div><div class="mio-r"><span>Actividades con nota</span><b>'+wk.length+'</b><em>'+(wk.length?ok+' aprobadas':'')+'</em></div>'+(N.length?'<div class="mio-r"><span>Tu mejor nota</span><b>'+Math.round(Math.max(...N.map(x=>x.p))/5)+'/20</b><em></em></div>':'')+'</div>';
  if(sk==='speaking'&&spH().length)h+='<button class="mio-l" onclick="SP.v=\'home\';spS().tab=\'pro\';show(\'speak\')">Ver conversación por conversación →</button>';
  return h}
function mioSaved(sk){const L=kList(sk);let h=L.length?'<div class="mio-s">'+L.map(([k,v])=>'<div><button class="mio-o" onclick="kOpen(this.dataset.k)" data-k="'+esc(k)+'"><b>'+esc(v.t)+'</b><small>'+esc(v.s||'')+'</small></button><button class="mio-x" data-k="'+esc(k)+'" aria-label="Quitar de Guardados" title="Quitar" onclick="kTog(this.dataset.k);mioDraw()">✕</button></div>').join('')+'</div>':'<div class="mio-v"><h3>Aún no guardaste nada</h3><p>Dentro de una actividad toca <b>☆ Guardar</b> y aparecerá aquí.</p></div>';
  const lk=(t,f)=>'<button class="mio-l" onclick="'+f+'">'+t+' →</button>';
  if(sk==='writing'&&(S.wrhist||[]).length)h+=lk('Todos tus textos corregidos ('+S.wrhist.length+')',"mnGo('writing','saved0')");
  if(sk==='reading'&&(S.rdsaved||[]).length)h+=lk('Textos guardados del lector ('+S.rdsaved.length+')',"S.rdview='saved';show('reading');rdView('saved')");
  if(sk==='listening'&&(S.favs||[]).length)h+=lk('Videos guardados ('+S.favs.length+')',"show('favs')");
  if(sk==='speaking'&&spH().length)h+=lk('Todas tus conversaciones ('+spH().length+')',"SP.v='home';spS().tab='pro';show('speak')");
  return h}
const mioN=sk=>kList(sk).length;
function mioOpen(sk,tab){MIO.sk=sk;MIO.tab=tab;window._mg=MIO_M[sk][0];show('mio')}
function mioTab(t){MIO.tab=t;mioDraw()}
async function mioDraw(){const el=$('mio');if(!el)return;const sk=MIO.sk,g=MIO_M[sk][0];el.dataset.sk=sk;document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('on',b.dataset.v===g));
  const head='<h2>'+MIO_M[sk][1]+'</h2><div class="row seg mio-t">'+[['prog','Mi progreso'],['saved','Guardados']].map(x=>'<button class="'+(MIO.tab===x[0]?'on':'')+'" aria-pressed="'+(MIO.tab===x[0])+'" onclick="mioTab(\''+x[0]+'\')">'+x[1]+'</button>').join('')+'</div>';
  el.innerHTML=head+skl(3);
  try{if(sk==='reading')await rmLoad();else if(sk==='listening')await lmLoad();else await spLoad();await lvReady()}catch(e){}
  if(MIO.sk!==sk)return;try{el.innerHTML=head+(MIO.tab==='saved'?mioSaved(sk):mioProg(sk))}catch(e){console.warn(e);el.innerHTML=head+'<p class="msg">No se pudo calcular. Vuelve a intentarlo.</p>'}}

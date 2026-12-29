/* ===================== 41c. APRENDER v30: niveles, pizarra, progreso y Premium ===================== */
const LX_ALL=['A1','A2','B1','B2','C1','C2'],LX_FREE_LV=['A1','A2','B1'];
const LVF={A1:'Te presentas, pides cosas y entiendes frases básicas.',A2:'Hablas de tu rutina, tu pasado y tus planes.',B1:'Te defiendes viajando, cuentas experiencias y opinas.',B2:'Debates, entiendes series sin subtítulos y escribes con claridad.',C1:'Te expresas con fluidez y precisión en el trabajo y la universidad.',C2:'Dominas matices, registro formal y expresiones idiomáticas.',Habla:'Reducciones y sonidos reales para entender canciones y series.'};
function lxNext(){const lv=LX_ALL.includes(S.level)?S.level:'B1';const ix=LX_ALL.indexOf(lv);
  const order=[...GRAM.filter(t=>t.lv===lv),...GRAM.filter(t=>LX_ALL.indexOf(t.lv)>-1&&LX_ALL.indexOf(t.lv)<ix),...GRAM.filter(t=>LX_ALL.indexOf(t.lv)>ix)];
  return order.find(t=>lxFree(t)&&(lxP(t.id).stars||0)<2)||order.find(t=>lxFree(t))||GRAM[0]}
function lxCls(t){return GRAM.filter(x=>x.lv===t.lv).indexOf(t)+1}
function lxLvStat(l){const ts=GRAM.filter(t=>t.lv===l),m=ts.filter(t=>(lxP(t.id).stars||0)>=2).length;return {n:ts.length,m,pct:ts.length?Math.round(ts.reduce((a,t)=>{const p=lxP(t.id);return a+Math.max(p.test||0,(p.prac||0)*0.6,p.seen?8:0)},0)/ts.length):0}}
function lxLog(o){const g=lxS();g.log=(g.log||[]).concat(Object.assign({d:dayKey(),t:Date.now()},o)).slice(-800)}

/* ---------- Premium (vista previa: los pagos llegan después) ---------- */
function pwPick(b){b.parentNode.querySelectorAll('.pw-plan').forEach(x=>x.classList.toggle('on',x===b))}
function pwHide(){const el=$('pw');if(el)el.classList.remove('on');document.body.classList.remove('obopen')}

/* ---------- navegación de Aprender ---------- */
function renderLearn(){
  const g=lxS(),nav=$('lnav');
  if(['gram','habla','exam','vocab'].includes(g.tab)){g.fold=g.tab==='habla'?'Habla':g.fold||null;if(g.tab==='vocab'){g.fold=g.fold||cLv();g.sub='voc'}if(g.tab==='exam'){g.fold=g.fold||(LX_ALL.includes(S.level)?S.level:'B1');g.sub=NO_EXAM?'cls':'exam'}g.tab='lv'}
  const due=lxDue();
  if(nav){    let h='';
    if(g.tab==='lv'&&g.fold&&!LX){const f=g.fold,lk=lxLvLocked(f),subs=f==='Habla'?[['cls','Clases']]:[['cls','Clases'],['voc','Vocabulario']].concat(NO_EXAM?[]:[['exam','Examen']]);
      h+='<div class="lf-bar"><button class="og-ico" onclick="lxFold(null)" aria-label="Volver">'+ic('back')+'</button><span class="lf-lv">'+(f==='Habla'?'🗣':f)+'</span><div class="grow"><b>'+(f==='Habla'?'Habla nativa':f+' · '+(LVINFO[f]||[''])[0])+'</b>'+(lk?' <span class="pw-badge sm">PREMIUM</span>':'')+'</div><div class="seg lf-seg">'+subs.map(s=>'<button class="'+((g.sub||'cls')===s[0]?'on':'')+'" onclick="lxSub(\''+s[0]+'\')">'+s[1]+'</button>').join('')+'</div></div>'}
    nav.innerHTML=h;nav.classList.toggle('hide',!!LX)}
  if(LX)return lxRender();
  const el=$('learn');
  if(g.tab==='lv'&&g.fold&&g.sub==='voc'&&g.fold!=='Habla'){S.course.lv=g.fold;return renderCourse()}
  if(g.tab==='home')el.innerHTML=lxHome2();
  else if(g.tab==='lv')el.innerHTML=g.fold?(g.sub==='exam'&&g.fold!=='Habla'?lxFoldExam(g.fold):lxFoldCls(g.fold)):lxFolders();
  else if(g.tab==='rev')el.innerHTML=lxRevHome();
  else if(g.tab==='cal')el.innerHTML=lxCal();
}
function lxFold(f){const g=lxS();g.fold=f;g.sub='cls';LX=null;save();renderLearn();window.scrollTo({top:0,behavior:'smooth'})}
function lxSub(s){const g=lxS();g.sub=s;save();renderLearn()}
function lxFolders(){
  const cur=LX_ALL.includes(S.level)?S.level:'B1';
  let h='<div class="lf-head"><h2>Tu curso de inglés</h2><p class="msg">De A1 a C2 según el MCER. Cada nivel tiene sus clases, su vocabulario y su examen final.</p></div><div class="lf-grid">';
  LX_ALL.concat(['Habla']).forEach((l,i)=>{if(window._tlx&&!GRAM.some(t=>t.lv===l))return;const st=lxLvStat(l),lk=lxLvLocked(l),me=l===cur,C=2*Math.PI*22,free=!isPrem()&&FREE_N[l];
    h+='<button class="lf-card'+(me?' me':'')+(lk?' lk':'')+'" style="--i:'+i+'" onclick="lxFold(\''+l+'\')"><div class="lf-tab"></div><div class="lf-row"><span class="lf-code">'+(l==='Habla'?'🗣':l)+'</span><svg class="lf-ring" width="54" height="54"><circle cx="27" cy="27" r="22" class="b"/><circle cx="27" cy="27" r="22" class="f" stroke-dasharray="'+C.toFixed(1)+'" stroke-dashoffset="'+(C*(1-st.pct/100)).toFixed(1)+'"/></svg><span class="lf-pct">'+st.pct+'%</span></div>'
     +'<b class="lf-name">'+(l==='Habla'?'Habla nativa':(LVINFO[l]||[''])[0])+'</b><small>'+LVF[l]+'</small><div class="lf-meta"><span>'+st.n+' clases</span><span>'+st.m+' dominadas</span>'+(me?'<span class="lf-me">Tu nivel</span>':'')+(lk?'<span class="pw-badge sm">PREMIUM</span>':free?'<span class="lf-free">'+FREE_N[l]+' gratis</span>':'')+'</div></button>'});
  return h+'</div>'}
function lxFoldCls(l){
  const ts=GRAM.filter(t=>t.lv===l),st=lxLvStat(l),nx=ts.find(t=>lxFree(t)&&(lxP(t.id).stars||0)<2);
  let h='<div class="lf-hero"><div class="grow"><div class="hm-k">'+(l==='Habla'?'Pronunciación real':'Nivel '+l+' · MCER')+'</div><h2>'+(l==='Habla'?'Habla nativa':(LVINFO[l]||[''])[0])+'</h2><p class="msg">'+LVF[l]+'</p><div class="lf-pbar"><i style="width:'+st.pct+'%"></i></div><small class="msg">'+st.m+' de '+st.n+' clases dominadas · '+st.pct+'% del nivel</small></div>'+(nx?'<button class="og-cta hm-go" onclick="lxOpen(\''+nx.id+'\')">'+ic('play',18)+' '+(lxP(nx.id).seen?'Continuar':'Empezar')+' clase '+lxCls(nx)+'</button>':'')+'</div>';
  h+='<div class="lf-path">';
  ts.forEach((t,i)=>{const p=lxP(t.id),fr=lxFree(t),stt=(p.stars||0)>=2?'done':p.seen?'go':'new',stars=p.stars||0;
    h+='<button class="lf-cls '+stt+(fr?'':' lk')+(nx===t?' nx':'')+'" style="--i:'+i+'" onclick="lxOpen(\''+t.id+'\')"><span class="lf-num">'+(fr?(stt==='done'?ic('check',18):i+1):'🔒')+'</span><span class="lf-ic">'+t.ic+'</span><div class="grow"><small>Clase '+(i+1)+'</small><b>'+esc(t.t)+'</b><span class="lf-f">'+esc(t.f)+'</span>'+(t.gen===1&&fr?'<span class="lf-gen">✨ Se prepara al abrirla</span>':'')+'</div><span class="lf-st">'+(fr?'<i class="lx-stars">'+[1,2,3].map(k=>'<em class="'+(k<=stars?'on':'')+'">★</em>').join('')+'</i>'+(stt==='new'?'<span class="lf-pill">Nueva</span>':stt==='go'?'<span class="lf-pill go">En curso</span>':''):'<span class="pw-badge sm">PREMIUM</span>')+'</span></button>'});
  h+='</div>';
  if(l!=='Habla')h+='<button class="lf-exam" onclick="lxSub(\'exam\')"><span class="hm-ti" style="--c:#fbbf24">'+ic('spark',20)+'</span><div class="grow"><b>Examen final '+l+'</b><small>≈40 preguntas · '+EX_MIN+' minutos · tipo Cambridge</small></div>'+ic('back',18).replace('class="ic"','class="ic flip"')+'</button>';
  return h}
/* ---------- Hoy ---------- */
function lxHome2(){
  const nx=lxNext(),np=lxP(nx.id),due=lxDue(),g=lxS(),today=new Date();
  const dstr=today.toLocaleDateString('es',{weekday:'long',day:'numeric',month:'long'});
  const days=[];for(let i=-3;i<=3;i++){const t=Date.now()+i*864e5,k=dayKey(t),dd=S.daily[k];days.push({d:new Date(t),k,on:!!(dd&&((dd.sec||0)>=60||(dd.xp||0)>0)),i})}
  const todayLog=(g.log||[]).filter(x=>x.d===dayKey());
  let h='<div class="lh-date"><span>'+ic('spark',16)+' Hoy</span><b>'+dstr.charAt(0).toUpperCase()+dstr.slice(1)+'</b></div>';
  h+='<div class="lh-week">'+days.map(x=>'<div class="'+(x.i===0?'t ':'')+(x.on?'on ':'')+(x.i>0?'fut':'')+'"><small>'+['D','L','M','X','J','V','S'][x.d.getDay()]+'</small><b>'+x.d.getDate()+'</b><i></i></div>').join('')+'</div>';
  h+='<div class="lx-hero lh-next"><div class="lx-hi">'+nx.ic+'</div><div class="grow"><div class="hm-k">Tu clase de hoy · '+nx.lv+' · Clase '+lxCls(nx)+'</div><h2>'+esc(nx.t)+'</h2><div class="lx-f">'+esc(nx.f)+'</div><div class="msg">'+esc(nx.why)+'</div></div><button class="og-cta hm-go" onclick="lxOpen(\''+nx.id+'\')">'+ic('play',18)+' '+(np.seen?'Continuar':'Empezar')+'</button></div>';
  h+='<div class="lx-how"><div><b>🧑‍🏫 Clase en pizarra</b><span>La regla paso a paso, ejemplos con audio y retos rápidos con tiempo.</span></div><div><b>✍ Practica</b><span>6 tipos de ejercicio. Lo que fallas se repite hasta que lo dominas.</span></div><div><b>🏁 Prueba</b><span>Sin pistas, como en el examen. Consigue ★★★.</span></div><div><b>🔁 Repasa</b><span>Tus errores vuelven a los 1, 3, 7 y 16 días.</span></div></div>';
  return h}

/* ---------- Progreso: calendario y estadísticas ---------- */
function lxAct(k){const d=S.daily[k];return !!(d&&((d.sec||0)>=60||(d.xp||0)>0))}
function lxCal(){
  const g=lxS(),now=new Date(),off=g.calM||0,base=new Date(now.getFullYear(),now.getMonth()+off,1),y=base.getFullYear(),m=base.getMonth();
  const keys=Object.keys(S.daily).filter(lxAct).sort();
  let best=0,run=0,prev=null;keys.forEach(k=>{const t=new Date(k+'T12:00:00').getTime();run=prev&&Math.round((t-prev)/864e5)===1?run+1:1;best=Math.max(best,run);prev=t});
  const mk=y+'-'+String(m+1).padStart(2,'0'),mon=Object.keys(S.daily).filter(k=>k.startsWith(mk)),secM=mon.reduce((a,k)=>a+(S.daily[k].sec||0),0),xpM=mon.reduce((a,k)=>a+(S.daily[k].xp||0),0);
  const log=g.log||[],clsDone=Object.values(g.p).filter(p=>(p.stars||0)>=2).length,tests=Object.values(g.p).filter(p=>p.test),avg=tests.length?Math.round(tests.reduce((a,p)=>a+p.test,0)/tests.length):0;
  const totMin=Math.round(Object.values(S.daily).reduce((a,d)=>a+(d.sec||0),0)/60);
  let h='<div class="lc-head"><div><div class="hm-k">Hoy es</div><h2>'+now.toLocaleDateString('es',{weekday:'long',day:'numeric',month:'long',year:'numeric'})+'</h2></div></div>';
  h+='<div class="lc-kpi">'+[['🔥',S.stats.streak,'racha actual'],['🏆',best,'mejor racha'],['📅',keys.length,'días activos'],['⏱',totMin,'minutos en total'],['🎓',clsDone,'clases dominadas'],['🎯',avg?avg+'%':'—','nota media en pruebas']].map(x=>'<div><span>'+x[0]+'</span><b>'+x[1]+'</b><small>'+x[2]+'</small></div>').join('')+'</div>';
  // calendario
  const first=(base.getDay()+6)%7,dim=new Date(y,m+1,0).getDate(),tk=dayKey(),mx=Math.max(1,...mon.map(k=>S.daily[k].sec||0));
  h+='<div class="lc-cal"><div class="lc-mh"><button class="og-ico" onclick="lxS().calM=(lxS().calM||0)-1;renderLearn()">'+ic('back')+'</button><b>'+base.toLocaleDateString('es',{month:'long',year:'numeric'})+'</b><button class="og-ico" '+(off>=0?'disabled':'')+' onclick="lxS().calM=(lxS().calM||0)+1;renderLearn()">'+ic('back').replace('class="ic"','class="ic flip"')+'</button></div><div class="lc-sum"><span>⏱ <b>'+Math.round(secM/60)+'</b> min</span><span>⚡ <b>'+xpM+'</b> XP</span><span>📅 <b>'+mon.filter(lxAct).length+'</b> días</span></div>';
  h+='<div class="lc-grid">'+['L','M','X','J','V','S','D'].map(d=>'<small>'+d+'</small>').join('')+'<i></i>'.repeat(first);
  for(let d=1;d<=dim;d++){const k=mk+'-'+String(d).padStart(2,'0'),dd=S.daily[k],a=lxAct(k),lvl=a?Math.min(4,1+Math.floor((dd.sec||0)/mx*3.99)):0,fut=k>tk;
    h+='<button class="lc-d l'+lvl+(k===tk?' t':'')+(fut?' fut':'')+(g.calD===k?' sel':'')+'" '+(fut?'disabled':'')+' onclick="lxS().calD=\''+k+'\';renderLearn()">'+d+(a?'<i></i>':'')+'</button>'}
  h+='</div><div class="lc-leg"><span>Menos</span>'+[0,1,2,3,4].map(l=>'<i class="l'+l+'"></i>').join('')+'<span>Más</span></div></div>';
  // detalle del día
  const sd=g.calD||tk,dd=S.daily[sd]||{},dl=log.filter(x=>x.d===sd),de=g.ex.filter(e=>dayKey(e.d)===sd);
  h+='<div class="lc-day"><div class="hm-k">'+new Date(sd+'T12:00:00').toLocaleDateString('es',{weekday:'long',day:'numeric',month:'long'})+(sd===tk?' · hoy':'')+'</div><div class="lc-dk"><span>⏱ <b>'+Math.round((dd.sec||0)/60)+'</b> min</span><span>⚡ <b>'+(dd.xp||0)+'</b> XP</span><span>✏ <b>'+(dd.n||0)+'</b> actividades</span></div>'
   +(dl.length||de.length?'<div class="lc-list">'+dl.map(x=>{const t=lxT(x.id);return t?'<div><span>'+t.ic+'</span><div class="grow"><b>'+esc(t.t)+'</b><small>'+(x.st==='test'?'Prueba':x.st==='prac'?'Práctica':'Clase')+' · '+t.lv+'</small></div><b class="'+(x.s>=80?'g':x.s>=60?'y':'r')+'">'+x.s+'%</b></div>':''}).join('')+de.map(e=>'<div><span>🎯</span><div class="grow"><b>Examen '+e.lv+'</b><small>Simulacro</small></div><b class="'+(e.score>=80?'g':e.score>=60?'y':'r')+'">'+e.score+'%</b></div>').join('')+'</div>':'<p class="msg">'+(lxAct(sd)?'Practicaste en otras secciones (videos, lectura, juegos).':'Sin práctica registrada este día.')+'</p>')+'</div>';
  h+='<div class="lc-two" style="grid-template-columns:1fr"><div class="lc-box"><div class="hm-sec in">Avance por nivel</div>'+LX_ALL.concat(['Habla']).map(l=>{const s=lxLvStat(l);return '<div class="lc-lv"><b>'+(l==='Habla'?'🗣':l)+'</b><div class="lx-bar"><i style="width:'+s.pct+'%"></i></div><span>'+s.m+'/'+s.n+'</span></div>'}).join('')+'</div></div>';
  if(g.ex.length)h+='<div class="lc-box"><div class="hm-sec in">Exámenes</div><div class="lf-hist">'+g.ex.slice(-8).reverse().map(e=>'<div><b class="'+(e.score>=80?'g':e.score>=60?'y':'r')+'">'+e.score+'%</b><span>Examen '+e.lv+'</span><small>'+new Date(e.d).toLocaleDateString('es',{day:'numeric',month:'short'})+'</small></div>').join('')+'</div></div>';
  return h}


/* ---------- v31: opciones de clase, guardar progreso, casos reales y secuencia ---------- */
function wbSeq(f){const alts=String(f).split(/\s+·\s+/);if(!alts.some(a=>/\s\+\s/.test(a)))return '<div class="wb-formula">'+lxChips(f)+'</div>';
  return '<div class="wb-seqh">Cómo se arma, paso a paso</div>'+alts.map(a=>'<div class="wb-seq">'+a.split(/\s+\+\s+/).map((p,i,arr)=>'<span class="wb-step">'+(arr.length>1?'<i>'+(i+1)+'</i>':'')+esc(p)+'</span>').join('<span class="wb-arr">→</span>')+'</div>').join('')}
function lxReal(t){const out=(t.r||[]).map(x=>({c:x[0],en:x[1],es:x[2]})),has=e=>out.some(o=>o.en.replace(/[.?!]$/,'').toLowerCase()===e.replace(/[.?!]$/,'').toLowerCase());
  t.q.forEach(q=>{if(q[0]==='ord'&&out.length<6&&!has(q[1]))out.push({c:'💬 Frase útil',en:q[1]+(/^(what|where|when|who|why|how|is|are|do|does|did|can|could|would|have|has|will)\b/i.test(q[1])?'?':'.'),es:q[2]})});
  t.q.forEach(q=>{if(out.length>=6)return;let en='';if(q[0]==='mc')en=q[1].replace(/_{2,}/,q[2][q[3]]);else if(q[0]==='gap')en=q[1].replace(/_{2,}/,q[2][0]).replace(/\s*\([^)]*\)/,'');else if(q[0]==='lis'&&/\?$|\.$/.test(q[1])&&q[3][q[4]]===q[1])en=q[1];
    if(en&&!/[—]/.test(en)&&!/^(In|Which|Where is the stress|When is|To make|A flat|“)/.test(en)&&!has(en))out.push({c:'🎯 En contexto',en:en.charAt(0).toUpperCase()+en.slice(1),es:''})});return out}
function lxSlideIx(id,k){return lxSlides(lxT(id)).findIndex(s=>s.k===k)}
function lxSvGet(id){const g=lxS();g.sv=g.sv||{};return g.sv[id]}
function lxSave(){try{if(LX&&LX.kind==='ex2'&&!LX.res2){const g=lxS();g.svx=g.svx||{};const c=JSON.parse(JSON.stringify(LX));c.el=Date.now()-LX.t0;c.conf=0;g.svx[LX.lv]=c;save();clearTimeout(_st);persistNow();return}if(!LX||LX.kind!=='lesson'||LX.res)return;const g=lxS();g.sv=g.sv||{};const c=JSON.parse(JSON.stringify(LX));if(c.kq)c.kq=null;g.sv[LX.id]={lx:c,t:Date.now()};save();clearTimeout(_st);persistNow()}catch(e){}}
function lxSvDrop(id){const g=lxS();if(g.sv&&g.sv[id]){delete g.sv[id];save()}}
function lxSvDesc(sv){const x=sv.lx,t=lxT(x.id);if(x.step==='learn'){const n=lxSlides(t).length;return 'Pizarra · paso '+(Math.min(x.ci,n-1)+1)+' de '+n}return (x.step==='prac'?'Práctica':'Prueba')+' · pregunta '+((x.k||0)+1)+' de '+((x.q||[]).length||'?')}
function lxResume(id){const sv=lxSvGet(id);if(!sv)return lxBoard(id);LX=JSON.parse(JSON.stringify(sv.lx));renderLearn();window.scrollTo({top:0});const s=LX.sl&&LX.sl[LX.ci];if(LX.step==='learn'&&s&&s.k==='quiz')lxKStart()}
function lxBoard(id,ci){const t=lxT(id);if(!t)return;if(!lxFree(t))return pwShow(t.lv);const p=lxP(id);p.seen=p.seen||1;lxSvDrop(id);save();LX={kind:'lesson',id,step:'learn',ci:Math.max(0,ci||0)};renderLearn();window.scrollTo({top:0});const s=lxSlides(t)[LX.ci];if(s&&s.k==='quiz')lxKStart()}
function lxDirect(id,step){const t=lxT(id);if(!t)return;if(!lxFree(t))return pwShow(t.lv);const p=lxP(id);p.seen=p.seen||1;lxSvDrop(id);save();LX={kind:'lesson',id,step:'learn',ci:0};lxStart(step)}
function lxOpen(id){const t=lxT(id);if(!t)return;if(!lxFree(t))return pwShow(t.lv);LX={kind:'hub',id};renderLearn();window.scrollTo({top:0})}
function lxClose(){lxSave();clearInterval(KT);LX=null;renderLearn()}
function lxQuit(){lxSave();clearInterval(KT);try{clearInterval(lxTimer)}catch(e){}LX=null;renderLearn()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)lxSave()});window.addEventListener('pagehide',lxSave);
function lxNb(t,d){const ts=GRAM.filter(x=>x.lv===t.lv);return ts[ts.indexOf(t)+d]||null}
function lxHubHtml(){
  const t=lxT(LX.id),p=lxP(t.id),sv=lxSvGet(t.id),ts=GRAM.filter(x=>x.lv===t.lv),n=lxCls(t),prv=lxNb(t,-1),nxt=lxNb(t,1),stars=p.stars||0,nr=lxReal(t).length;
  let h='<div class="lx-wrap hub"><div class="lx-top"><button onclick="lxClose()" title="Volver"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="grow"><b>'+(t.lv==='Habla'?'Habla nativa':'Nivel '+t.lv)+'</b> <span class="msg">· Clase '+n+' de '+ts.length+'</span></div></div>';
  h+='<div class="hub-seq">'+ts.map((x,i)=>'<i class="'+(x===t?'me':(lxP(x.id).stars||0)>=2?'ok':lxP(x.id).seen?'go':'')+'" title="Clase '+(i+1)+': '+esc(x.t)+'"></i>').join('')+'</div>';
  h+='<div class="hub-head"><div class="wb-kick">Clase '+n+' · '+t.lv+'</div><h2>'+t.ic+' '+esc(t.t)+'</h2><p class="msg">'+esc(t.why||'')+'</p><div class="hub-stats"><span><i class="lx-stars">'+[1,2,3].map(k=>'<em class="'+(k<=stars?'on':'')+'">★</em>').join('')+'</i></span><span>Práctica <b>'+(p.prac?p.prac+'%':'—')+'</b></span>'+(NO_EXAM?'':'<span>Prueba <b>'+(p.test?p.test+'%':'—')+'</b></span>')+'</div></div>';
  if(sv)h+='<button class="hub-resume" onclick="lxResume(\''+t.id+'\')"><span class="hm-ti" style="--c:var(--a)">'+ic('play',22)+'</span><div class="grow"><b>Continuar donde te quedaste</b><small>'+esc(lxSvDesc(sv))+' · guardado '+new Date(sv.t).toLocaleString('es',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})+'</small></div><span class="og-cta hub-go">Continuar</span></button>';
  const O=[['cap','var(--a)',p.seen?'Ver la clase de nuevo':'Empezar la clase','La pizarra completa: reglas, ejemplos y retos',"lxBoard('"+t.id+"')",!sv&&!p.seen],
    ['pen','#d79aa8','Practicar este tema',t.q.length+' ejercicios · lo que falles se repite',"lxDirect('"+t.id+"','prac')",!sv&&p.seen&&!(p.prac>=70)],
    ['check','#4ade80','Hacer la prueba','8 preguntas sin pistas · consigue ★★★',"lxDirect('"+t.id+"','test')",!sv&&p.prac>=70&&stars<3],
    ['spark','#fbbf24','Ver solo el resumen','Las fórmulas de la clase en un vistazo',"lxBoard('"+t.id+"',lxSlideIx('"+t.id+"','sum'))",false],
    ['head','var(--a)','Casos reales','Ejemplos de uso en la vida real ('+nr+')',"lxBoard('"+t.id+"',lxSlideIx('"+t.id+"','real'))",false]];
  h+='<div class="hub-opts">'+O.filter(o=>!(NO_EXAM&&o[4].indexOf("'test'")>=0)).map(o=>'<button class="hub-o'+(o[5]?' rec':'')+'" style="--c:'+o[1]+'" onclick="'+o[4]+'"><span class="hm-ti">'+ic(o[0],20)+'</span><div class="grow"><b>'+o[2]+(o[5]?' <span class="hub-rec">Recomendado</span>':'')+'</b><small>'+o[3]+'</small></div>'+ic('back',16).replace('class="ic"','class="ic flip"')+'</button>').join('')+'</div>';
  h+='<div class="hub-nav">'+(prv?'<button onclick="lxOpen(\''+prv.id+'\')">'+ic('back',16)+'<div><small>Clase anterior</small><b>'+esc(prv.t)+'</b></div></button>':'<span></span>')+(nxt?'<button class="r" onclick="lxOpen(\''+nxt.id+'\')"><div><small>Siguiente clase</small><b>'+esc(nxt.t)+'</b></div>'+ic('back',16).replace('class="ic"','class="ic flip"')+'</button>':'')+'</div>';
  return h+'</div>'}

/* ---------- La clase en pizarra ---------- */
const KSH=[['▲','#e5484d'],['◆','#3e7bfa'],['●','#e8a600'],['■','#30a46c']];
let KT=null;
function lxSlides(t){const mcs=t.q.map((q,i)=>[q,i]).filter(x=>x[0][0]==='mc'&&x[0][2].length<=4),sl=[{k:'intro'}];let qi=0;
  t.c.forEach((c,i)=>{if(c[4]&&c[4].length)sl.push({k:'voc',c,i});sl.push({k:'rule',c,i});if(mcs[qi]&&(i<t.c.length-1||qi<2))sl.push({k:'quiz',q:mcs[qi][0],qi:mcs[qi++][1]})});
  sl.push({k:'real'});sl.push({k:'err'});if(t.k&&t.k.length)sl.push({k:'tip'});if(mcs[qi])sl.push({k:'quiz',q:mcs[qi][0],qi:mcs[qi][1]});sl.push({k:'sum'});return sl}
function lxLearnHtml(){
  const t=lxT(LX.id);LX.sl=LX.sl||lxSlides(t);LX.rv=LX.rv||0;LX.pts=LX.pts||0;const sl=LX.sl,n=sl.length,i=Math.min(LX.ci,n-1),s=sl[i],nr=t.c.length;
  let h='<div class="lx-wrap wb-wrap"><div class="lx-top"><button onclick="lxClose()" title="Salir de la clase"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="grow"><b>'+t.ic+' '+esc(t.t)+'</b> <span class="msg">'+t.lv+' · Clase '+lxCls(t)+'</span></div>'+(LX.pts?'<span class="wb-pts">⚡ '+LX.pts+'</span>':'')+'</div>'+lxSteps('learn')+'<div class="lx-bar big"><i style="width:'+Math.round(i/(n-1)*100)+'%"></i></div>';
  let body='',more=false;
  if(s.k==='intro'){const nq=sl.filter(x=>x.k==='quiz').length;
    body='<div class="wb-kick">Clase '+lxCls(t)+' · Nivel '+t.lv+'</div><h3 class="wb-h">'+esc(t.t)+'</h3><p class="wb-p">'+esc(t.why)+'</p>'+wbSeq(t.f)+'<div class="wb-agenda">'+(lxVoc(t).length?'<div><b>'+lxVoc(t).length+'</b><span>palabras nuevas</span></div>':'')+'<div><b>'+nr+'</b><span>reglas en la pizarra</span></div><div><b>'+nq+'</b><span>retos rápidos</span></div><div><b>'+lxReal(t).length+'</b><span>casos reales</span></div><div><b>'+t.q.length+'</b><span>ejercicios</span></div><div><b>~'+Math.max(5,Math.round((nr*1.5+nq*.5+t.q.length*.4)))+'</b><span>minutos</span></div></div>'}
  else if(s.k==='rule'){const [ti,fo,ex,no]=s.c,steps=1+ex.length+(no?1:0),rv=Math.min(LX.rv,steps-1);more=rv<steps-1;
    body='<div class="wb-kick">Regla '+(s.i+1)+' de '+nr+'</div><h3 class="wb-h">'+esc(ti)+'</h3>'+wbSeq(fo)+'<div class="wb-exs">'+ex.map((e,k)=>k+1<=rv?'<div class="wb-ex"><button class="lx-say" data-say="'+esc(e[0].replace(/\s*→.*$/,''))+'" title="Escuchar">🔊</button><div><div class="wb-en">'+lxHi(e[0])+'</div>'+(e[2]?'<div class="wb-pr">🗣 '+esc(e[2])+'</div>':'')+'<div class="wb-es">'+esc(e[1])+'</div></div></div>':'<div class="wb-ex ghost"><span>Ejemplo '+(k+1)+'</span></div>').join('')+'</div>'+(no&&rv>=steps-1?'<div class="wb-note">💡 '+esc(no)+'</div>':'');
    if(rv>0&&rv<=ex.length&&LX._said!==i+':'+rv){LX._said=i+':'+rv;setTimeout(()=>{try{say(ex[rv-1][0].replace(/\s*→.*$/,''))}catch(e){}},250)}}
  else if(s.k==='voc')body='<div class="wb-kick">Palabras nuevas · antes de la regla '+(s.i+1)+'</div><h3 class="wb-h">Vocabulario base</h3><p class="wb-p">Toca 🔊, escucha y repite en voz alta. La regla que sigue solo usa estas palabras y las que ya viste.</p><div class="wb-voc">'+s.c[4].map((w,k)=>'<div class="wb-vc" style="animation-delay:'+(k*.06)+'s"><button class="lx-say" data-say="'+esc(w[0].replace(/…/g,''))+'" title="Escuchar">🔊</button><div><div class="wb-en">'+esc(w[0])+'</div><div class="wb-pr">🗣 '+esc(w[1])+'</div><div class="wb-es">'+esc(w[2])+'</div></div></div>').join('')+'</div>';
  else if(s.k==='quiz')body=lxQuizHtml(s);
  else if(s.k==='real'){const R=lxReal(t);body='<div class="wb-kick">Casos reales</div><h3 class="wb-h">Así se usa en la vida real</h3><div class="wb-real">'+R.map((x,k)=>'<div class="wb-rc" style="animation-delay:'+(k*.08)+'s"><span class="ctx">'+esc(x.c)+'</span><button class="lx-say" data-say="'+esc(x.en)+'">🔊</button><div><div class="wb-en">'+esc(x.en)+'</div><div class="wb-es">'+esc(x.es)+'</div></div></div>').join('')+'</div>'}
  else if(s.k==='err')body='<div class="wb-kick">Errores típicos del hispanohablante</div><h3 class="wb-h">Lo que NO se dice</h3>'+t.e.map(e=>'<div class="wb-err"><div class="wb-bad">✗ '+esc(e[0])+'</div><div class="wb-good">✓ '+esc(e[1])+' <button class="lx-say sm" data-say="'+esc(e[1])+'">🔊</button></div><small>'+esc(e[2])+'</small></div>').join('');
  else if(s.k==='tip')body='<div class="wb-kick">Para recordarlo</div><h3 class="wb-h">Truco de la clase</h3>'+t.k.map(k=>'<div class="wb-note big">🧠 '+esc(k)+'</div>').join('');
  else body='<div class="wb-kick">Resumen de la clase</div><h3 class="wb-h">Lo que aprendiste hoy</h3><div class="wb-sum">'+t.c.map((c,k)=>'<div><span>'+(k+1)+'</span><div><b>'+esc(c[0])+'</b><div class="wb-formula sm">'+lxChips(c[1])+'</div></div></div>').join('')+'</div>'+(lxVoc(t).length?'<div class="wb-seqh">Palabras de hoy</div><div class="wb-formula sm">'+lxChips(lxVoc(t).join(' · '))+'</div>':'')+(LX.pts?'<div class="wb-score">⚡ '+LX.pts+' puntos en los retos rápidos</div>':'')+'<p class="wb-p">Ahora a practicar: '+t.q.length+' ejercicios. Lo que falles se repetirá al final.</p>'+(lxNb(t,1)?'<button class="wb-next" onclick="lxOpen(\''+lxNb(t,1).id+'\')"><div class="grow"><small>Después: clase '+(lxCls(t)+1)+'</small><b>'+esc(lxNb(t,1).t)+'</b></div>→</button>':'');
  h+='<div class="wb'+(s.k==='quiz'?' quiz':'')+'" data-k="'+s.k+'"><div class="wb-in" key="'+i+'-'+LX.rv+'">'+body+'</div></div>';
  if(s.k!=='quiz'||(LX.kq&&LX.kq.done))h+='<div class="row lx-nav"><button onclick="lxWb(-1)"'+(i?'':' disabled')+'>◀ Atrás</button><span class="grow"></span>'+(s.k==='sum'?'<button class="og-cta hm-go" onclick="lxStart(\'prac\')">✍ Practicar ahora</button>':'<button class="og-cta hm-go" onclick="lxWb(1)">'+(s.k==='intro'?'Empezar la clase':more?'Siguiente ejemplo':'Continuar')+' ▶</button>')+'</div>';
  if(s.k==='intro'&&!NO_EXAM)h+='<div class="row" style="justify-content:center;margin-top:6px"><button class="lx-link" onclick="lxStart(\'test\')">¿Ya lo sabes? Ir directo a la prueba</button></div>';
  return h+'</div>'}
function lxWb(d){const t=lxT(LX.id),s=LX.sl[LX.ci];clearInterval(KT);
  if(d>0&&s.k==='rule'){const steps=1+s.c[2].length+(s.c[3]?1:0);if(LX.rv<steps-1){LX.rv++;return lxRender()}}
  if(d<0&&s.k==='rule'&&LX.rv>0){LX.rv--;return lxRender()}
  LX.ci=Math.max(0,Math.min(LX.sl.length-1,LX.ci+d));LX.kq=null;const ns=LX.sl[LX.ci];LX.rv=d<0&&ns.k==='rule'?1+ns.c[2].length+(ns.c[3]?1:0)-1:0;
  try{sfx('tap')}catch(e){}lxRender();window.scrollTo({top:0,behavior:'smooth'});if(ns.k==='quiz')lxKStart()}
function lxVoc(t){return (t.c||[]).flatMap(c=>(c[4]||[]).map(w=>w[0]))}
function lxKT(){const t=LX&&lxT(LX.id);return t&&t.lv==='A1'?30:20}
function lxQuizHtml(s){const q=s.q,K=LX.kq||{},T=lxKT();
  let h='<div class="kq-top"><span class="kq-tag">⚡ Reto rápido</span><span class="kq-time" id="kq-time">'+(K.done?'':T)+'</span></div><h3 class="kq-q">'+lxBlank(q[1])+'</h3><div class="kq-bar"><i id="kq-bar" style="width:'+(K.done?0:100)+'%"></i></div><div class="kq-opts">'
   +q[2].map((o,k)=>{let c='kq-o';if(K.done){c+=k===q[3]?' ok':k===K.pick?' bad':' dim'}return '<button class="'+c+'" style="--kc:'+KSH[k][1]+'" '+(K.done?'disabled':'')+' onclick="lxKPick('+k+')"><span class="kq-sh">'+KSH[k][0]+'</span><b>'+esc(o)+'</b></button>'}).join('')+'</div>';
  if(K.done)h+='<div class="kq-fb '+(K.ok?'ok':'bad')+'"><b>'+(K.ok?'¡Correcto! +'+K.gain+' puntos':K.pick<0?'¡Se acabó el tiempo!':'Casi…')+'</b><small>'+esc(q[4]||'')+'</small></div>';
  return h}
function lxKStart(){LX.kq={t0:Date.now(),done:false};clearInterval(KT);KT=setInterval(()=>{if(!LX||!LX.kq||LX.kq.done)return clearInterval(KT);const TT=lxKT(),left=Math.max(0,TT-(Date.now()-LX.kq.t0)/1000),b=$('kq-bar'),tx=$('kq-time');if(b)b.style.width=(left/TT*100)+'%';if(tx)tx.textContent=Math.ceil(left);if(left<=0){clearInterval(KT);if(tx)tx.textContent=''}},100)}
function lxKPick(k){const s=LX.sl[LX.ci],K=LX.kq||(LX.kq={t0:Date.now()});if(K.done)return;clearInterval(KT);const TT=lxKT(),left=Math.max(0,TT-(Date.now()-K.t0)/1000);K.done=true;K.pick=k;K.ok=k===s.q[3];K.gain=K.ok?500+Math.round(left/TT*500):0;LX.pts=(LX.pts||0)+K.gain;
  if(!K.ok&&k>=0)try{lxAddRev(LX.id,s.qi)}catch(e){}try{sfx(K.ok?'ok':'bad')}catch(e){}lxRender()}
document.addEventListener('keydown',e=>{if(!LX||LX.kind!=='lesson'||LX.step!=='learn'||$('v-learn').classList.contains('hide'))return;if(/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||''))return;const s=LX.sl&&LX.sl[LX.ci];if(!s)return;
  if(s.k==='quiz'&&LX.kq&&!LX.kq.done&&/^[1-4]$/.test(e.key)){const k=+e.key-1;if(k<s.q[2].length)lxKPick(k);return}
  if(e.key==='ArrowRight'||e.key==='Enter'){if(s.k==='sum'||s.k==='end')lxStart('prac');else if(s.k!=='quiz'||LX.kq&&LX.kq.done)lxWb(1);e.preventDefault()}else if(e.key==='ArrowLeft'){lxWb(-1)}});


/* ===================== APRENDER 2.0: gramática, habla nativa, exámenes y repaso ===================== */
const LX_LV=['A1','A2','B1','B2','C1','C2'],LX_IV=[1,3,7,16,35];
function lxS(){S.gram=S.gram||{};const g=S.gram;g.p=g.p||{};g.rev=g.rev||{};g.ex=g.ex||[];g.tab=g.tab||'home';return g}
const lxT=id=>GRAM.find(t=>t.id===id);
const lxP=id=>{const g=lxS();return g.p[id]||(g.p[id]={seen:0,prac:0,test:0,stars:0})};
const lxNorm=s=>String(s||'').toLowerCase().replace(/[’‘]/g,"'").replace(/[.!?,;:。！？、]+$/,'').replace(/\s+/g,' ').trim();
const lxTok=s=>String(s).replace(/[.!?]+$/,'').split(/\s+/).filter(Boolean);
const lxClean=w=>String(w).toLowerCase().replace(/[’]/g,"'").replace(/^[^a-z0-9']+|[^a-z0-9']+$/g,'');
let LX=null; // lección/examen/repaso en curso
function lxStars(p){return '<span class="lx-st">'+'★'.repeat(p.stars||0)+'<i>'+'★'.repeat(3-(p.stars||0))+'</i></span>'}
function lxDue(){const n=Date.now();return Object.values(lxS().rev).filter(r=>r.due<=n).length}
function lxReady(lv){const ts=GRAM.filter(t=>t.lv===lv);if(!ts.length)return 0;return Math.round(ts.reduce((a,t)=>{const p=lxP(t.id);return a+Math.max(p.test||0,(p.prac||0)*0.6)},0)/ts.length)}
function lxTab(t){lxS().tab=t;LX=null;save();renderLearn();window.scrollTo({top:0,behavior:'smooth'})}
function lxHome(){
  const g=lxS(),nx=lxNext(),np=lxP(nx.id),due=lxDue(),all=GRAM.filter(t=>t.lv!=='Habla');
  const mast=GRAM.filter(t=>(lxP(t.id).stars||0)>=2).length,seen=GRAM.filter(t=>lxP(t.id).seen).length;
  const lv=LX_LV.includes(S.level)?S.level:'B1',last=g.ex.slice(-1)[0];
  let h='<div class="lx-hero"><div class="lx-hi">'+nx.ic+'</div><div class="grow"><div class="msg">Tu siguiente paso · '+nx.lv+'</div><h2>'+esc(nx.t)+'</h2><div class="lx-f">'+esc(nx.f)+'</div><div class="msg">'+esc(nx.why)+'</div></div><button class="on lx-go" onclick="lxOpen(\''+nx.id+'\')">'+(np.seen?'▶ Continuar':'▶ Empezar')+'</button></div>';
  h+='<div class="lx-tiles"><div class="lx-tile"><b>'+mast+'<small>/'+GRAM.length+'</small></b><span>temas dominados</span></div><div class="lx-tile"><b>'+seen+'</b><span>temas empezados</span></div><div class="lx-tile'+(due?' hot':'')+'" onclick="lxTab(\'rev\')"><b>'+due+'</b><span>repasos para hoy</span></div><div class="lx-tile" onclick="lxTab(\'exam\')"><b>'+(last?last.score+'%':'—')+'</b><span>último examen'+(last?' '+last.lv:'')+'</span></div></div>';
  h+='<div class="sheet lx-ready"><div class="sh">🎯 Preparación para examen</div>'+LX_LV.map(l=>{const r=lxReady(l);return '<div class="lx-rrow'+(l===lv?' me':'')+'"><b>'+l+'</b><div class="lx-bar"><i style="width:'+r+'%"></i></div><span>'+r+'%</span></div>'}).join('')+'<p class="msg" style="margin:8px 0 0">Sube al completar las lecciones y aprobar las pruebas de cada tema. Con 70 % o más, prueba el examen de ese nivel.</p></div>';
  h+='<div class="lx-how"><div><b>🧠 Entiende</b><span>Regla visual, ejemplos con audio y el error típico.</span></div><div><b>✍ Practica</b><span>Ejercicios variados con explicación al instante. Lo que fallas se repite hasta que lo dominas.</span></div><div><b>🏁 Prueba</b><span>Sin pistas, como en el examen. Consigue ★★★.</span></div><div><b>🔁 Repasa</b><span>Tus errores vuelven a los 1, 3, 7 y 16 días para que no se olviden.</span></div></div>';
  return h;
}
function lxMap(track){
  const lvs=track==='habla'?['Habla']:LX_LV;
  let h='<div class="lhead"><div class="grow"><h2>'+(track==='habla'?'🗣 Habla nativa':'🧠 Gramática de A1 a C1')+'</h2><p class="msg">'+(track==='habla'?'Reducciones, sonidos que se funden y ritmo: para entender canciones, series y podcasts.':'Cada tema: entiende → practica → prueba. Toca uno para empezar; tu progreso se guarda.')+'</p></div></div>';
  lvs.forEach(l=>{const ts=GRAM.filter(t=>t.lv===l);if(!ts.length)return;
    const done=ts.filter(t=>(lxP(t.id).stars||0)>=2).length;
    h+='<div class="lx-lvh"><b>'+(l==='Habla'?'Pronunciación real':l+' · '+(LVINFO[l]||[''])[0])+'</b><span class="msg">'+done+'/'+ts.length+' dominados</span>'+(l!=='Habla'?'<button onclick="lxExamStart(\''+l+'\')">🎯 Examen '+l+'</button>':'')+'</div><div class="lx-grid">';
    ts.forEach(t=>{const p=lxP(t.id),pr=Math.max(p.test||0,p.prac?Math.round(p.prac*0.6):0,p.seen?10:0);
      h+='<div class="lx-card'+((p.stars||0)>=2?' done':p.seen?' cur':'')+'" onclick="lxOpen(\''+t.id+'\')"><div class="lx-ci">'+t.ic+'</div><div class="grow"><b>'+esc(t.t)+'</b><small>'+esc(t.f)+'</small><div class="lx-bar sm"><i style="width:'+pr+'%"></i></div></div>'+lxStars(p)+'</div>'});
    h+='</div>'});
  return h;
}
/* ---------- lección ---------- */
function lxSteps(cur){const st=[['learn','Entiende'],['prac','Practica']].concat(NO_EXAM?[]:[['test','Prueba']]);const k=st.findIndex(x=>x[0]===cur);return '<div class="lx-steps">'+st.map((x,i)=>'<span class="'+(i<k?'ok':i===k?'on':'')+'">'+(i<k?'✓':i+1)+' '+x[1]+'</span>').join('<i></i>')+'</div>'}
function lxChips(f){return String(f).split(/\s+·\s+|\s+\+\s+/).map((x,i,a)=>'<span class="lx-chip">'+esc(x)+'</span>').join('<span class="lx-plus">·</span>')}
function lxRender(){
  const el=$('learn');if(!LX)return;
  if(LX.kind==='ex2')return el.innerHTML=LX.res2?exResHtml():exHtml();
  if(LX.kind==='hub')return el.innerHTML=lxHubHtml();
  if(LX.kind==='lesson'&&LX.step==='learn')return el.innerHTML=lxLearnHtml();
  if(LX.q)return el.innerHTML=lxQHtml();
  if(LX.res)return el.innerHTML=lxResHtml();
}
function lxHi(s){return esc(s).replace(/→/g,'<b class="lx-arr">→</b>')}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.lx-say,.lw-say');if(!b)return;e.stopPropagation();try{say(b.dataset.say)}catch(x){}});
/* ---------- motor de preguntas ---------- */
function lxItem(tid,i){const t=lxT(tid);return {tid,i,q:t.q[i]}}
function lxStart(step){
  const t=lxT(LX.id);let items=t.q.map((_,i)=>lxItem(t.id,i));
  if(step==='test'){items=shuffle(items).slice(0,Math.min(8,items.length))}else items=shuffle(items);
  LX={kind:'lesson',id:t.id,step,q:items,k:0,first:{},ok:0,tries:0,ans:null,fb:null,wrong:[]};lxRender();window.scrollTo({top:0});
}
function lxCur(){return LX&&LX.q&&LX.q[LX.k]}
function lxQHtml(){
  const it=lxCur();if(!it)return '';const q=it.q,ty=q[0],t=lxT(it.tid),tot=LX.q.length,pct=Math.round(LX.k/tot*100);
  const exam=LX.kind==='exam',title=exam?'🎯 Examen '+LX.lv:LX.kind==='rev'?'🔁 Repaso':t.ic+' '+esc(t.t);
  let h='<div class="lx-wrap"><div class="lx-top"><button onclick="lxQuit()" title="Salir"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="grow"><b>'+title+'</b>'+(exam?' <span class="msg">'+lxPart(ty)+'</span>':'')+'</div>'+(exam?'<span class="lx-timer" id="lx-timer"></span>':'')+'<span class="msg">'+(LX.k+1)+'/'+tot+'</span></div>';
  if(LX.kind==='lesson')h+=lxSteps(LX.step);
  h+='<div class="lx-bar big"><i style="width:'+pct+'%"></i></div><div class="lx-q">';
  const lab={mc:'Elige la opción correcta',lis:'Escucha y elige',gap:'Escribe la palabra que falta',ord:'Ordena la oración',fix:'Toca la palabra incorrecta',tr:'Completa con la palabra clave (sin cambiarla)'}[ty];
  h+='<div class="lx-kick">'+lab+(LX.kind!=='lesson'?' · '+esc(t.t):'')+'</div>';
  const done=!!LX.fb;
  if(ty==='mc'){h+='<div class="lx-stem">'+lxBlank(q[1])+'</div><div class="lx-opts">'+q[2].map((o,k)=>'<button class="'+lxOptCls(k,q[3])+'" onclick="lxPick('+k+')"'+(done?' disabled':'')+'>'+esc(o)+'</button>').join('')+'</div>'}
  else if(ty==='lis'){h+='<div class="lx-lis"><button class="lx-bigsay" data-say="'+esc(q[1])+'" onclick="try{say(this.dataset.say)}catch(e){}">🔊</button><button class="lx-slow" onclick="try{say('+JSON.stringify(q[1]).replace(/"/g,'&quot;')+',0.7)}catch(e){}">🐢</button></div><div class="lx-stem">'+esc(q[2])+'</div>'+(done?'<div class="lx-heard">“'+esc(q[1])+'”</div>':'')+'<div class="lx-opts">'+q[3].map((o,k)=>'<button class="'+lxOptCls(k,q[4])+'" onclick="lxPick('+k+')"'+(done?' disabled':'')+'>'+esc(o)+'</button>').join('')+'</div>'}
  else if(ty==='gap'){h+='<div class="lx-stem">'+lxBlank(q[1],true)+'</div>'}
  else if(ty==='tr'){h+='<div class="lx-orig">'+esc(q[1])+'</div><div class="lx-key">'+esc(q[2])+'</div><div class="lx-stem">'+lxBlank(q[3],true)+'</div>'}
  else if(ty==='ord'){const A=LX.ans||(LX.ans={pool:shuffle(lxTok(q[1]).map((w,k)=>({w,k}))),pick:[]});
    h+='<div class="msg" style="margin-bottom:8px">“'+esc(q[2])+'”</div><div class="lx-line">'+(A.pick.length?A.pick.map((x,k)=>'<button class="lx-tile2" onclick="lxOrd(1,'+k+')"'+(done?' disabled':'')+'>'+esc(x.w)+'</button>').join(''):'<span class="msg">Toca las palabras en orden…</span>')+'</div><div class="lx-pool">'+A.pool.map((x,k)=>'<button class="lx-tile2" onclick="lxOrd(0,'+k+')"'+(done?' disabled':'')+'>'+esc(x.w)+'</button>').join('')+'</div>'}
  else if(ty==='fix'){const toks=q[1].split(/\s+/);h+='<div class="lx-fix">'+toks.map((w,k)=>'<button class="'+lxFixCls(k)+'" onclick="lxFix('+k+')"'+(done?' disabled':'')+'>'+esc(w)+'</button>').join('')+'</div>'}
  h+='</div>';
  if(done){const ok=LX.fb.ok;h+='<div class="lx-fb '+(ok?'ok':'no')+'"><b>'+(ok?['¡Correcto! 🎉','¡Bien! ✨','¡Exacto! 💪','¡Perfecto! ⭐'][LX.k%4]:'Casi… 💡')+'</b>'+(!ok?'<div>Respuesta: <b>'+esc(lxAnsText(q))+'</b></div>':'')+'<div class="msg">'+esc(lxWhy(q))+'</div>'+(!ok&&LX.kind==='lesson'&&LX.step==='prac'?'<div class="msg">↻ Lo repetirás al final.</div>':'')+'<button class="on" id="lx-cont" onclick="lxNextQ()">Continuar ▶</button></div>'}
  else if(ty==='gap'||ty==='tr'||ty==='ord'){h+='<div class="row lx-nav"><span class="grow"></span>'+(ty!=='ord'?'<button onclick="lxSkip()">No sé</button>':'<button onclick="LX.ans=null;lxRender()">↺</button>')+'<button class="on" onclick="lxCheck()">✔ Comprobar</button></div>'}
  h+='</div>';
  setTimeout(()=>{const i=$('lx-in');if(i&&!LX.fb){i.focus();i.onkeydown=e=>{if(e.key==='Enter')lxCheck()}}const c=$('lx-cont');if(c)c.focus();lxTick()},30);
  return h;
}
function lxPart(ty){return {mc:'Parte 1 · Opción múltiple',lis:'Parte 1 · Opción múltiple',gap:'Parte 2 · Huecos abiertos',fix:'Parte 3 · Corrige el error',tr:'Parte 4 · Transformación',ord:'Parte 4 · Construcción'}[ty]||''}
function lxBlank(s,input){const parts=String(s).split('___');if(parts.length<2)return esc(s);return esc(parts[0])+(input?'<input id="lx-in" class="lx-in" autocomplete="off" autocapitalize="off" spellcheck="false"'+(LX.fb?' disabled value="'+esc(LX.typed||'')+'"':'')+'>':'<span class="lx-gap">'+(LX.fb&&LX.pick!=null?esc(lxCur().q[2][LX.pick]):'_____')+'</span>')+esc(parts.slice(1).join('___'))}
function lxOptCls(k,ans){if(!LX.fb)return '';if(k===ans)return 'ok';if(k===LX.pick)return 'no';return 'dim'}
function lxFixSpan(q){const toks=q[1].split(/\s+/).map(lxClean),wt=String(q[2]).split(/\s+/).map(lxClean);for(let i=0;i<=toks.length-wt.length;i++){if(wt.every((w,k)=>toks[i+k]===w))return [i,i+wt.length-1]}return [-1,-1]}
function lxFixCls(k){const sp=lxFixSpan(lxCur().q);if(!LX.fb)return LX.pick===k?'sel':'';if(k>=sp[0]&&k<=sp[1])return 'ok';if(k===LX.pick)return 'no';return 'dim'}
function lxAnsText(q){const ty=q[0];if(ty==='mc')return q[2][q[3]];if(ty==='lis')return q[3][q[4]];if(ty==='gap')return q[2][0];if(ty==='tr')return q[4][0];if(ty==='ord')return q[1];if(ty==='fix')return q[2]+' → '+q[3];return ''}
function lxWhy(q){const ty=q[0];return ty==='mc'?q[4]:ty==='lis'?q[5]:ty==='gap'?q[3]:ty==='tr'?q[5]:ty==='fix'?q[4]:ty==='ord'?'Orden correcto: '+q[1]:''}
function lxPick(k){if(LX.fb)return;LX.pick=k;const q=lxCur().q;lxMark(k===(q[0]==='mc'?q[3]:q[4]))}
function lxFix(k){if(LX.fb)return;LX.pick=k;const sp=lxFixSpan(lxCur().q);lxMark(k>=sp[0]&&k<=sp[1])}
function lxOrd(from,k){const A=LX.ans;if(from===0){A.pick.push(A.pool.splice(k,1)[0])}else{A.pool.push(A.pick.splice(k,1)[0])}lxRender()}
function lxSkip(){LX.typed='';lxMark(false)}
function lxCheck(){if(LX.fb)return;const q=lxCur().q,ty=q[0];
  if(ty==='ord'){const A=LX.ans;if(A.pick.length<lxTok(q[1]).length){toast('Usa todas las palabras');return}lxMark(lxNorm(A.pick.map(x=>x.w).join(' '))===lxNorm(q[1]));return}
  const v=($('lx-in')&&$('lx-in').value)||'';if(!v.trim()){toast('Escribe tu respuesta');return}LX.typed=v;
  const acc=(ty==='gap'?q[2]:q[4]).map(lxNorm),n=lxNorm(v);lxMark(acc.includes(n)||acc.includes(n.replace(/^(i|we|you|they|he|she|it) /,'')))}
function lxMark(ok){
  const it=lxCur(),key=it.tid+':'+it.i;LX.fb={ok};LX.tries++;
  if(LX.first[key]==null){LX.first[key]=ok;if(ok)LX.ok++}
  if(!ok){LX.wrong.push(it);lxAddRev(it.tid,it.i);if(LX.kind==='lesson'&&LX.step==='prac'&&!NO_EXAM)LX.q.push(it)}
  else if(LX.kind==='rev')lxRevOk(it.tid,it.i);
  if(LX.kind==='exam'||(LX.kind==='lesson'&&LX.step==='prac'&&NO_EXAM)){LX.fb=null;LX.ans=null;LX.pick=null;LX.typed='';LX.k++;if(LX.k>=LX.q.length)return lxFinish();return lxRender()}
  try{sfx(ok?'ok':'bad')}catch(e){}
  lxRender();
}
function lxNextQ(){LX.fb=null;LX.ans=null;LX.pick=null;LX.typed='';LX.k++;if(LX.k>=LX.q.length)return lxFinish();lxRender();window.scrollTo({top:0,behavior:'smooth'})}
/* ---------- repaso espaciado ---------- */
function lxAddRev(tid,i){const r=lxS().rev,k=tid+':'+i;r[k]={t:tid,i,box:0,due:Date.now()+864e5};save()}
function lxRevOk(tid,i){const r=lxS().rev,k=tid+':'+i,x=r[k];if(!x)return;x.box=(x.box||0)+1;if(x.box>=LX_IV.length){delete r[k]}else x.due=Date.now()+LX_IV[x.box]*864e5;save()}
function lxRevHome(){
  const g=lxS(),n=Date.now(),all=Object.values(g.rev),due=all.filter(r=>r.due<=n),later=all.length-due.length;
  let h='<div class="lhead"><div class="grow"><h2>Repaso inteligente</h2><p class="msg">Cada error vuelve a los 1, 3, 7 y 16 días. Si lo aciertas, se espacia más; cuando lo dominas, desaparece. Los temas se mezclan, como en el examen.</p></div></div>';
  h+='<div class="lx-tiles"><div class="lx-tile hot"><b>'+due.length+'</b><span>para hoy</span></div><div class="lx-tile"><b>'+later+'</b><span>programados</span></div></div>';
  h+=due.length?'<button class="on lx-go" onclick="lxRevStart()">▶ Repasar ahora ('+Math.min(15,due.length)+')</button>':'<div class="sheet"><p>🎉 No tienes repasos pendientes hoy.</p>'+(GRAM.some(t=>lxP(t.id).seen)?'<button class="on" onclick="lxMix()">🎲 Práctica mixta de lo que ya viste</button>':'<button class="on" onclick="lxTab(\'home\')">Empezar un tema</button>')+'</div>';
  return h;
}
function lxRevStart(){const n=Date.now(),due=shuffle(Object.values(lxS().rev).filter(r=>r.due<=n)).slice(0,15).filter(r=>lxT(r.t)&&lxT(r.t).q[r.i]);if(!due.length)return renderLearn();LX={kind:'rev',q:due.map(r=>lxItem(r.t,r.i)),k:0,first:{},ok:0,tries:0,wrong:[]};renderLearn()}
function lxMix(){const its=[];GRAM.filter(t=>lxP(t.id).seen).forEach(t=>t.q.forEach((_,i)=>its.push(lxItem(t.id,i))));LX={kind:'rev',q:shuffle(its).slice(0,12),k:0,first:{},ok:0,tries:0,wrong:[]};renderLearn()}
/* ---------- examen ---------- */
let lxTimer=null;
function lxExamHome(){
  const g=lxS(),lv=LX_LV.includes(S.level)?S.level:'B1';
  let h='<div class="lhead"><div class="grow"><h2>Simulacro de examen</h2><p class="msg">Formato tipo Cambridge “Use of English”: opción múltiple, huecos, corregir errores y transformación con palabra clave. 20 preguntas, 15 minutos, sin pistas. Corrección al final.</p></div></div><div class="lx-grid">';
  LX_LV.forEach(l=>{const best=Math.max(0,...g.ex.filter(x=>x.lv===l).map(x=>x.score)),r=lxReady(l);
    h+='<div class="lx-card'+(l===lv?' cur':'')+(best>=60?' done':'')+'" onclick="lxExamStart(\''+l+'\')"><div class="lx-ci">'+l+'</div><div class="grow"><b>Examen '+l+' · '+(LVINFO[l]||[''])[0]+'</b><small>Preparación: '+r+'% · mejor nota: '+(best?best+'%':'—')+'</small><div class="lx-bar sm"><i style="width:'+best+'%"></i></div></div><span class="lx-st">'+(best>=80?'🏆':best>=60?'✅':'')+'</span></div>'});
  h+='</div>';
  if(g.ex.length)h+='<div class="sheet" style="margin-top:12px"><div class="sh">Historial</div>'+g.ex.slice(-8).reverse().map(x=>'<div class="lx-rrow"><b>'+x.lv+'</b><div class="lx-bar"><i style="width:'+x.score+'%"></i></div><span>'+x.score+'%</span><small class="msg">'+new Date(x.d).toLocaleDateString()+'</small></div>').join('')+'</div>';
  return h;
}
function lxTick(){const e=$('lx-timer');if(!LX||LX.kind!=='exam'){clearInterval(lxTimer);return}const s=Math.max(0,Math.round((LX.end-Date.now())/1000));if(e){e.textContent='⏱ '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0');e.classList.toggle('low',s<120)}if(!s){toast('⏱ Se acabó el tiempo');lxFinish()}}
/* ---------- resultados ---------- */
function lxFinish(){
  clearInterval(lxTimer);
  const firstN=Object.keys(LX.first).length,base=LX.kind==='lesson'&&LX.step==='prac'?firstN:LX.q.length,score=Math.round(LX.ok/Math.max(1,base)*100);
  LX.res={score};LX.q=null;
  if(LX.kind==='lesson')lxSvDrop(LX.id);
  try{lxLog(LX.kind==='lesson'?{id:LX.id,st:LX.step,s:score}:{k:LX.kind,lv:LX.lv,s:score})}catch(e){}
  if(LX.kind==='lesson'){const p=lxP(LX.id);
    if(LX.step==='prac'){p.prac=Math.max(p.prac||0,score);p.stars=Math.max(p.stars||0,1)}
    else{p.test=Math.max(p.test||0,score);p.stars=Math.max(p.stars||0,score>=90?3:score>=70?2:1)}
    save();try{bumpStats(score)}catch(e){}
    if(LX.step==='prac'&&!NO_EXAM){toast('✅ Práctica completada: ahora la prueba');setTimeout(()=>{if(LX&&LX.res&&LX.step==='prac')lxStart('test')},1600)}
  }else if(LX.kind==='exam'){const g=lxS();g.ex.push({lv:LX.lv,score,d:Date.now()});g.ex=g.ex.slice(-40);save();try{bumpStats(score)}catch(e){}}
  else{save();try{bumpStats(score,true)}catch(e){}}
  lxRender();window.scrollTo({top:0});
}
function lxResHtml(){
  const s=LX.res.score,t=LX.id&&lxT(LX.id),wr=LX.wrong.filter((x,i,a)=>a.findIndex(y=>y.tid===x.tid&&y.i===x.i)===i);
  let ttl,sub,emo;
  if(LX.kind==='exam'){emo=s>=80?'🏆':s>=60?'✅':'📚';ttl='Examen '+LX.lv+': '+s+'%';sub=s>=80?'¡Distinción! Estás listo para este nivel.':s>=60?'Aprobado. Repasa tus errores para asegurar el nivel.':'Aún no. Practica los temas marcados y vuelve a intentarlo.'}
  else if(LX.kind==='rev'){emo='🔁';ttl='Repaso: '+s+'%';sub='Los aciertos se espaciarán más; los errores volverán pronto.'}
  else if(LX.step==='prac'){const base=Object.keys(LX.first).length||LX.q&&LX.q.length||1,okn=LX.ok,mo=monOf(LX.id),nm=mo?'M'+(mo.m+1)+' · Clase '+(mo.k+1):'Clase',pa=s>=70;emo=pa?'✅':'📚';ttl=nm+(pa?' aprobada':' no aprobada')+' con '+okn+'/'+base;sub=pa?'Puedes revisar tus errores o seguir con la siguiente clase.':'Necesitas 70 % para aprobar. Revisa tus errores y vuelve a intentarlo.'}
  else{const st=s>=90?3:s>=70?2:1;emo='★'.repeat(st)+'☆'.repeat(3-st);ttl='Prueba: '+s+'%';sub=s>=90?'¡Dominado!':s>=70?'¡Muy bien! Con 90 % consigues ★★★.':'Repasa la regla y vuelve a intentarlo.'}
  let h='<div class="lx-wrap"><div class="lx-res"><div class="lx-emo">'+emo+'</div><h2>'+ttl+'</h2><p class="msg">'+sub+'</p>';
  if(LX.kind==='exam'){const parts={};LX.qAll=LX.qAll||[];}
  h+='<div class="row" style="justify-content:center">';
  if(NO_EXAM&&LX.kind==='lesson'&&LX.step==='prac'){const nx=lxNextT(LX.id),mo=monOf(LX.id);if(!LX.showFix&&wr.length)h+='<button onclick="LX.showFix=1;lxRender()">🔍 Ver correcciones ('+wr.length+')</button>';h+=(nx?'<button class="on" onclick="lxGo(\''+nx.id+'\')">Seguir: '+esc(nx.t)+' ▶</button>':mo?'<button class="on" onclick="LX=null;lxMon('+mo.m+')">Volver a M'+(mo.m+1)+' · examen del mes ▶</button>':'<button class="on" onclick="lxClose()">Seguir ▶</button>')}
  if(LX.kind==='lesson'&&LX.step==='test'){const i=GRAM.findIndex(x=>x.id===LX.id),nx=GRAM[i+1];h+=(nx?'<button class="on" onclick="lxOpen(\''+nx.id+'\')">Siguiente tema: '+esc(nx.t)+' ▶</button>':'')+'<button onclick="lxOpen(\''+LX.id+'\')">↺ Repetir lección</button>'}
  if(LX.kind==='exam')h+='<button class="on" onclick="lxExamStart(\''+LX.lv+'\')">↺ Otro simulacro '+LX.lv+'</button>';
  if(LX.kind==='rev')h+='<button class="on" onclick="LX=null;lxTab(\'rev\')">Volver al repaso</button>';
  h+=(LX.kind==='lesson'&&LX.step==='prac'&&LX.res.score<70?'<button class="on" onclick="lxStart(\'prac\')">↺ Reintentar</button>':'')+'<button onclick="lxClose()">Volver</button></div></div>';
  if(wr.length&&(LX.showFix||LX.kind!=='lesson'||LX.step!=='prac'))h+='<div class="sheet"><div class="sh">Tus errores ('+wr.length+') · ya están en tu repaso</div>'+wr.map(x=>{const tt=lxT(x.tid);return '<div class="lx-err"><div class="msg">'+tt.ic+' '+esc(tt.t)+'</div><div>'+esc(x.q[0]==='lis'?x.q[2]+' — “'+x.q[1]+'”':x.q[0]==='tr'?x.q[1]+' ('+x.q[2]+') → '+x.q[3]:x.q[0]==='ord'?x.q[2]:x.q[1])+'</div><div class="good">✅ '+esc(lxAnsText(x.q))+'</div><div class="msg">'+esc(lxWhy(x.q))+'</div></div>'}).join('')+'</div>';
  return h+'</div>';
}


/* ===================== 30. ALMACENAMIENTO ===================== */
async function storeInfo(){
  const el=$('s-store');if(!el)return;
  let ls=0;try{ls=(localStorage.getItem(KEY)||'').length*2}catch(e){}
  let t='localStorage: '+(ls/1024).toFixed(0)+' KB';
  try{if(navigator.storage&&navigator.storage.estimate){const e=await navigator.storage.estimate();t+=' · total usado: '+(e.usage/1048576).toFixed(1)+' MB de ~'+(e.quota/1048576/1024).toFixed(1)+' GB disponibles'}}catch(e){}
  try{if(navigator.storage&&navigator.storage.persisted)t+=(await navigator.storage.persisted())?' · 🛡 datos protegidos':' · ⚠ el navegador podría borrar los datos si le falta espacio'}catch(e){}
  t+=IDB.ok?' · IndexedDB activo':' · IndexedDB no disponible (se usa solo localStorage)';
  el.textContent=t;
}
async function askPersist(){try{const ok=navigator.storage&&navigator.storage.persist&&await navigator.storage.persist();toast(ok?'🛡 Datos protegidos: el navegador no los borrará automáticamente':'El navegador no concedió el permiso (en Chrome suele concederse al instalar la app o usarla a menudo)')}catch(e){toast('Tu navegador no permite esta opción')}storeInfo()}

/* ===================== 31. PROGRESO ===================== */
const dayKey=(t)=>{const d=t?new Date(t):new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
/* el tiempo de práctica lo cuenta sgTick (módulo:seguimiento) */
function renderProgress(){
  try{renderPlan()}catch(e){}
  const el=$('pg'),days=[];
  for(let i=13;i>=0;i--){const t=Date.now()-i*864e5,k=dayKey(t),d=S.daily[k]||{sec:0,xp:0};days.push({k,d:new Date(t),min:Math.round((d.sec||0)/60),xp:d.xp||0})}
  const today=days[days.length-1],week=days.slice(-7).reduce((a,x)=>a+x.min,0),mx=Math.max(1,...days.map(x=>x.min));
  const voc=Object.values(S.vocab),learned=voc.filter(v=>(v.box||0)>=3).length;
  const byLv={};LEVELS.forEach(l=>byLv[l]=0);let nolv=0;voc.forEach(v=>{const l=wLevel(v.w);if(byLv[l]!==undefined)byLv[l]++;else nolv++});
  const lvMax=Math.max(1,...Object.values(byLv));
  const wd=['D','L','M','X','J','V','S'];
  let h='';
  h+='<div class="sheet" style="margin-bottom:12px"><div class="sh">⏱ Minutos de práctica · últimos 14 días <span class="msg">('+week+' min en 7 días)</span></div><div class="bars">'+days.map(x=>{const hh=Math.round(x.min/mx*100);return'<div class="bc" title="'+x.d.toLocaleDateString()+': '+x.min+' min · '+x.xp+' XP">'+((x.min===mx&&x.min>0)||x===today?'<span class="bv" style="bottom:calc('+hh+'% + 2px)">'+x.min+'</span>':'')+'<div class="b" style="height:'+hh+'%"></div></div>'}).join('')+'</div><div class="bx">'+days.map(x=>'<span>'+wd[x.d.getDay()]+'</span>').join('')+'</div><p class="msg">Cuenta el tiempo en que de verdad practicas: hablar, escribir, leer, escuchar, clases, ejercicios y juegos. Los menús y las pausas largas no suman.</p></div>';
  h+='<div class="sheets"><div class="sheet"><div class="sh">Vocabulario por nivel</div>'+LEVELS.map(l=>'<div class="hrow"><span>'+lvTag(l)+'</span><div class="tr2"><i style="width:'+Math.round(byLv[l]/lvMax*100)+'%"></i></div><b>'+byLv[l]+'</b></div>').join('')+(nolv?'<p class="msg">'+nolv+' sin nivel (clasifícalas en 📚 Palabras).</p>':'')+'</div>';
  h+=sgScores()+'</div>';
  el.innerHTML=h;
}

/* ===================== 32. WRITING · HISTORIAL ===================== */
function wrSaveDraft(){const t=($('w-text').value||'').trim();if(!t){toast('Escribe algo primero');return}const x=S.wrhist.find(w=>!w.analysis&&w.text===t);if(x){toast('Este texto ya está en ⭐ Guardados');return}S.wrhist.unshift({id:'w'+Date.now(),d:Date.now(),level:S.level,type:S.wr.type,task:S.wr.task||'',words:(S.wr.words||[]).slice(),text:t,analysis:null});S.wrhist=S.wrhist.slice(0,60);save();const hn=$('w-hn');if(hn)hn.textContent=S.wrhist.length;toast('⭐ Texto guardado (sin revisar)')}
function wrHistToggle(){const e=$('w-hist');e.classList.toggle('hide');$('w-hbtn').classList.toggle('on',!e.classList.contains('hide'));if(!e.classList.contains('hide'))renderWrHist()}
function renderWrHist(){
  const el=$('w-hist');$('w-hn').textContent=S.wrhist.length;
  if(!S.wrhist.length){el.innerHTML='<h2>Guardados</h2><p class="msg">Aún no tienes textos guardados. Se guardan solos al pulsar ✔ Revisar, o con ⭐ Guardar.</p>';return}
  const types={},fixes={};
  S.wrhist.forEach(w=>((w.analysis&&w.analysis.errors)||[]).forEach(e=>{const t=String(e.type||'otro').toLowerCase();types[t]=(types[t]||0)+1;const k=String(e.text||'').toLowerCase().trim();if(k)(fixes[k]=fixes[k]||{n:0,fix:e.fix,why:e.why}).n++}));
  const topT=Object.entries(types).sort((a,b)=>b[1]-a[1]).slice(0,5),rep=Object.entries(fixes).filter(x=>x[1].n>1).sort((a,b)=>b[1].n-a[1].n).slice(0,6);
  let h='<h2>Guardados</h2><div class="sh">Errores más frecuentes</div><div class="row">'+(topT.map(([t,n])=>'<span class="badge" style="background:#2a0b0b;color:var(--r)">'+esc(t)+' ×'+n+'</span>').join('')||'<span class="msg">Sin errores registrados.</span>')+'</div>';
  if(rep.length)h+='<div class="msg" style="margin-top:4px">Errores que repites:</div>'+rep.map(([k,v])=>'<div class="ef"><span class="bad">'+esc(k)+'</span> → <span class="good">'+esc(v.fix||'')+'</span> <span class="msg">×'+v.n+' · '+esc(v.why||'')+'</span></div>').join('');
  h+='<div class="sh" style="margin-top:10px">Tus textos</div>'+S.wrhist.map(w=>'<div class="doc"><div class="grow"><b>'+esc(w.type)+' · '+esc(w.level)+'</b> <span class="badge">'+(w.analysis?w.analysis.total+'/20':'sin revisar')+'</span><div class="msg">'+esc(new Date(w.d).toLocaleString())+' · '+(String(w.text).match(/\S+/g)||[]).length+' palabras · '+esc(String(w.text).slice(0,70))+'…</div></div><button class="on" data-a="open" data-id="'+w.id+'">▶ Abrir</button><button data-a="del" data-id="'+w.id+'">🗑</button></div>').join('');
  el.innerHTML=h;
}
$('w-hist').addEventListener('click',e=>{
  const b=e.target.closest('button[data-a]');if(!b)return;const w=S.wrhist.find(x=>x.id===b.dataset.id);if(!w)return;
  if(b.dataset.a==='del'){if(!confirm('¿Borrar este texto del historial?'))return;S.wrhist=S.wrhist.filter(x=>x.id!==w.id);save();renderWrHist();return}
  S.wr.text=w.text;S.wr.checked=w.analysis?w.text:'';S.wr.analysis=w.analysis||null;S.wr.view=!!w.analysis;S.wr.type=w.type;S.wr.task=w.task||S.wr.task;S.wr.words=w.words||[];
  if(['A1','A2','B1','B2','C1','C2'].includes(w.level))setLevel(w.level);save();S.wr.path=null;wrView('free');renderWr();window.scrollTo&&window.scrollTo(0,0);
});


/* ===================== 9. VOCABULARIO, FRASES Y REPASO ===================== */
const DAYS=[0,1,3,7,14,30,60];
function dueIn(box){const d=DAYS[Math.min(box,DAYS.length-1)];return Date.now()+(d?d*864e5:6e5)}
function addWordFromPop(){
  if(!PW)return;
  S.vocab[PW.k]={w:PW.k,lv:wLevel(PW.k)||'',ipa:PW.ipa,es:PW.es,def:PW.def,ex:PW.ex,ctx:PW.ctx,vid:PW.src?null:(cur&&cur.id),vtitle:PW.src?({read:'Reading',listen:'Listening · Examen',learn:'Aprender',vocab:'Tutor',write:'Writing (boceto)'}[PW.src]||'Lectura'):(cur&&cur.title),time:PW.time,added:Date.now(),box:0,due:Date.now()};
  save();toast('Palabra guardada 📚');if(window.refreshSaved)refreshSaved();
}
function addPhrase(t,time){
  if(!t)return;
  if(S.phrases.some(p=>p.t===t&&p.vid===(cur&&cur.id)))return toast('Ya está guardada');
  S.phrases.unshift({t,lv:(cur&&S.vlv[cur.id]&&S.vlv[cur.id].lv)||'',es:S.trmap[trK(t)]||'',vid:cur&&cur.id,vtitle:cur&&cur.title,time:time||0,added:Date.now(),box:0,due:Date.now()});save();toast('Frase guardada 📚');
  gtc(t).then(x=>{const p=S.phrases.find(p=>p.t===t);if(p){p.es=x;save()}}).catch(()=>{});
}
function saveLine(){if(act>=0&&subs[act])addPhrase(subs[act].t,subs[act].s);else if(mode!=='read'&&chunks[P.k])saveChunk();else toast('Reproduce una frase primero')}
function saveChunk(){const c=chunks[P.k];if(c)addPhrase(c.t,cs(P.k))}
let vtab=null,RV={list:[],i:0,show:false,mode:'due',done:0,ok:0};
const isToday=t=>new Date(t||0).toDateString()===new Date().toDateString();
function dueItems(){const n=Date.now(),a=[];Object.values(S.vocab).forEach(v=>{if((v.due||0)<=n)a.push({k:'w',r:v})});S.phrases.forEach(p=>{if((p.due||0)<=n)a.push({k:'p',r:p})});return a}
function todayItems(){const a=[];Object.values(S.vocab).forEach(v=>{if(isToday(v.added))a.push({k:'w',r:v})});S.phrases.forEach(p=>{if(isToday(p.added))a.push({k:'p',r:p})});return a}
const itLv=it=>(it.k==='w'?wLevel(it.r.w):phLv(it.r))||'';
function clsItems(){const f=clF(RV.cid);if(!f)return [];const seen=new Set();return clW(f).filter(w=>w.en&&w.es).map(w=>{clVoc(w,f);const r=clVocOf(w.en);return r&&!seen.has(r)&&(seen.add(r),1)?{k:r.w?'w':'p',r}:null}).filter(Boolean)}
function rvPool(){if(RV.mode==='cls')return clsItems();return (RV.mode==='today'?todayItems():dueItems()).filter(it=>S.rvlv==='all'||itLv(it)===S.rvlv)}
function rvStart(mode){
  if(mode)RV.mode=mode;
  const seen=RV.seen||new Set();
  let pool=rvPool();if(RV.mode!=='due')pool=pool.filter(it=>!seen.has(it.r));
  RV.list=shuffle(pool).slice(0,+S.rvsize||5);RV.i=0;RV.show=false;RV.done=0;RV.ok=0;RV.seen=seen;
}
function setVtab(t,mode){if(t!=='games'&&G&&G.host==='vocab'){gStopAudio();G=null}vtab=t;if(t==='review'){RV.seen=new Set();rvStart(mode||'due')}renderVocab()}
function filBar(items,getLv){
  const c={all:items.length};LEVELS.forEach(l=>c[l]=0);let none=0;items.forEach(x=>{const l=getLv(x);if(c[l]!==undefined)c[l]++;else none++});
  return '<div class="fil">'+[['all','Todos']].concat(LEVELS.map(l=>[l,l])).map(([k,l])=>'<button class="'+(S.vfil===k?'on':'')+'" data-a="fil" data-f="'+k+'">'+l+' ('+c[k]+')</button>').join('')+(none?'<span class="msg">'+none+' sin nivel</span>':'')+'</div>';
}
function renderVocab(){
  if(vtab===null)vtab=TL()==='en'?'cls':'words';if((vtab==='cls'||vtab==='pv')&&TL()!=='en')vtab='words';
  const nW=Object.keys(S.vocab).length,nP=S.phrases.length,nD=dueItems().length,nT=todayItems().length;
  {const vh=$('vhead');if(vh)vh.innerHTML='<div class="vh-l"><h2>'+(({cls:'Mis clases',pv:'Phrasal verbs',words:'Palabras',phrases:'Frases',review:'Repasar',games:'Juegos',tutor:'Tutor'})[vtab]||'Vocabulario')+'</h2></div>'}
  $('vtabs').innerHTML=(TL()==='en'?[['cls','📒 Mis clases']]:[]).concat([['words','Palabras ('+nW+')'],['phrases','Frases ('+nP+')'],['review','Repasar ('+nD+')'],['games','🎮 Juegos'],['tutor','🤖 Tutor']]).map(([k,l])=>'<button class="'+(vtab===k?'on':'')+'" onclick="'+'setVtab(\''+k+'\')'+'">'+l+'</button>').join('')+'';
  clVw();if(clHeadOnly)return;
  const el=$('vbody');
  if(vtab==='cls')renderCls();
  else if(vtab==='pv')pvDraw();
  else if(vtab==='words'){
    const all=Object.values(S.vocab).sort((a,b)=>b.added-a.added),list=all.filter(v=>S.vfil==='all'||wLevel(v.w)===S.vfil),miss=all.filter(v=>!wLevel(v.w)).length;
    el.innerHTML=filBar(all,v=>wLevel(v.w))+(miss&&hasG()?'<div class="row"><button data-a="classify">🏷 Clasificar con IA las '+miss+' palabras sin nivel</button><span id="cls-msg" class="msg"></span></div>':'')+(list.map(v=>
    '<details class="vi"><summary>'+wiH(v.w,'s')+lvTag(wLevel(v.w))+' <b>'+esc(v.w)+'</b> '+(v.ipa?'<span class="pi" style="display:inline">/'+esc(v.ipa)+'/</span> ':'')+'· '+esc(v.es||'')+'</summary>'+
    (v.def?'<div>'+esc(v.def)+'</div>':'')+(v.ex?'<div class="ex">“'+esc(v.ex)+'”</div>':'')+(v.ctx?'<div class="msg">Contexto: “'+esc(v.ctx)+'”</div>':'')+'<div class="msg">📅 '+(v.added?'Agregada el '+esc(clDate(v.added)):'')+(v.vtitle?' · '+esc(v.vtitle):'')+'</div>'+
    (S.wmeta[v.w]&&S.wmeta[v.w].syn&&S.wmeta[v.w].syn.length?'<div class="msg">Sinónimos: '+S.wmeta[v.w].syn.map(x=>esc(x.w)).join(', ')+'</div>':'')+
    '<div class="row">Nivel '+lvSelect('',wLevel(v.w),true,'data-a="lvw" data-k="'+esc(v.w)+'"')+'<button data-a="say" data-k="'+esc(v.w)+'">🔊</button><button data-a="card" data-k="'+esc(v.w)+'">📇 Tarjeta</button>'+(v.vid&&!String(v.vid).startsWith('file:')?'<button data-a="go" data-k="'+esc(v.w)+'">▶ Ver en video</button>':'')+'<button data-a="exw" data-k="'+esc(v.w)+'">💬 Explicar</button><button data-a="delw" data-k="'+esc(v.w)+'">🗑</button></div><div class="xout"></div></details>').join('')||'<p class="msg">'+(all.length?'No hay palabras en este nivel.':'Guarda palabras con ⭐ desde la ventana de una palabra (toca una palabra en el video).')+'</p>');
  }
  else if(vtab==='phrases'){
    el.innerHTML=filBar(S.phrases,phLv)+(S.phrases.map((p,i)=>(S.vfil!=='all'&&phLv(p)!==S.vfil)?'':
    '<details class="vi"><summary>'+lvTag(phLv(p))+' '+esc(p.t)+'</summary><div class="es">'+esc(p.es||'')+'</div><div class="msg">'+(p.added?'📅 Agregada el '+esc(clDate(p.added))+' · ':'')+esc(p.vtitle||'')+(p.vid?' · '+fmt(p.time||0):'')+'</div>'+
    '<div class="row">Nivel '+lvSelect('',phLv(p),true,'data-a="lvp" data-i="'+i+'"')+'<button data-a="sayp" data-i="'+i+'">🔊</button>'+(p.vid&&!String(p.vid).startsWith('file:')?'<button data-a="gop" data-i="'+i+'">▶ Ver en video</button>':'')+'<button data-a="exp" data-i="'+i+'">💬 Explicar</button><button data-a="delp" data-i="'+i+'">🗑</button></div><div class="xout"></div></details>').join('')||'<p class="msg">Guarda frases con el botón 💾 Frase mientras ves un video.</p>');
  }
  else if(vtab==='games')renderGamesMenu();
  else if(vtab==='tutor')renderVTutor();
  else renderReview();
}
$('vbody').addEventListener('change',e=>{
  const t=e.target,a=t.dataset&&t.dataset.a;if(!a)return;
  lvColor(t);
  if(a==='lvw')setWordLv(t.dataset.k,t.value,true);
  else if(a==='lvp'){const p=S.phrases[+t.dataset.i];if(p){p.lv=t.value;save()}}
  else if(a==='rvsize'){S.rvsize=+t.value;save();rvStart();renderReview()}
  else if(a==='rvlv'){S.rvlv=t.value;save();rvStart();renderReview()}
});
$('vbody').addEventListener('click',async e=>{
  const b=e.target.closest('[data-a]');if(!b)return;
  const a=b.dataset.a,k=b.dataset.k,i=+b.dataset.i,out=b.closest('details')&&b.closest('details').querySelector('.xout');
  if(a==='fil'){S.vfil=b.dataset.f;save();renderVocab();return}
  if(a==='classify'){classifyMissing();return}
  if(a==='card'){openWord(k,S.vocab[k]&&S.vocab[k].ctx||'',0,'vocab');return}
  if(a==='next'){rvStart();renderReview();return}
  if(a==='stop'){RV.list=[];RV.i=0;RV.stopped=true;renderReview();return}
  if(a==='say')say(k);
  else if(a==='sayp')say(S.phrases[i].t);
  else if(a==='go'){const v=S.vocab[k];openYT({id:v.vid,title:v.vtitle||'',thumb:''},Math.max(0,(v.time||0)-1))}
  else if(a==='gop'){const p=S.phrases[i];openYT({id:p.vid,title:p.vtitle||'',thumb:''},Math.max(0,(p.time||0)-1))}
  else if(a==='delw'){delete S.vocab[k];save();renderVocab()}
  else if(a==='delp'){S.phrases.splice(i,1);save();renderVocab()}
  else if(a==='exw'){out.textContent='...';out.textContent=await explainText('word',k,S.vocab[k].ctx)}
  else if(a==='exp'){out.textContent='...';out.innerHTML=await explainPhrase(S.phrases[i].t)}
  else if(a==='show'){RV.show=true;renderReview()}
  else if(a==='rate'){const it=RV.list[RV.i];it.r.box=b.dataset.r==='0'?0:(it.r.box||0)+(+b.dataset.r);it.r.due=dueIn(it.r.box);if(RV.seen)RV.seen.add(it.r);RV.done++;if(b.dataset.r!=='0')RV.ok++;save();RV.i++;RV.show=false;renderReview();bumpStats(100,true)}
  else if(a==='rsay'){say(RV.list[RV.i].k==='w'?RV.list[RV.i].r.w:RV.list[RV.i].r.t)}
  else if(a==='tsend')vSend();
  else if(a==='tclear')chatClear('vocab');
  else if(a==='tq')vQuick(b.dataset.q);
});
function renderReview(){
  const el=$('vbody'),it=RV.list[RV.i],cls=RV.mode==='cls',today=RV.mode==='today'||cls,cf=cls&&clF(RV.cid);
  const lvOpts='<option value="all"'+(S.rvlv==='all'?' selected':'')+'>Todos los niveles</option>'+LEVELS.map(l=>'<option'+(S.rvlv===l?' selected':'')+'>'+l+'</option>').join('');
  let h=(cls?'<div class="row"><button onclick="setVtab(\'cls\')">← Volver a la clase</button></div>':'<div class="row seg"><button class="'+(today?'':'on')+'" onclick="setVtab(\'review\',\'due\')">Pendientes ('+dueItems().length+')</button><button class="'+(today?'on':'')+'" onclick="setVtab(\'review\',\'today\')">Guardadas hoy ('+todayItems().length+')</button></div>')+'<div class="row"><b>'+(cls?'🔁 '+esc(cf?cf.name+' · '+clDate(cf.date):'Clase'):today?'⚡ Práctica exprés · guardado hoy':'🔁 Repaso por tandas')+'</b><span class="grow"></span><label class="msg">Tanda <select data-a="rvsize">'+[5,10].map(n=>'<option'+(+S.rvsize===n?' selected':'')+'>'+n+'</option>').join('')+'</select></label>'+(cls?'':'<select data-a="rvlv">'+lvOpts+'</select>')+'</div>';
  if(!it){
    let rest=rvPool();if(today&&RV.seen)rest=rest.filter(x=>!RV.seen.has(x.r));
    if(RV.stopped){RV.stopped=false;el.innerHTML=h+'<p class="msg">⏹ Repaso detenido. Te quedan '+rest.length+' tarjeta(s).</p>'+(rest.length?'<button class="on" data-a="next">▶ Continuar</button>':'');return}
    if(RV.done)h+='<div class="sheet"><div class="sh">Tanda terminada</div><div class="row"><span class="big">'+RV.ok+'<small>/'+RV.done+'</small></span><span class="msg">recordadas</span></div></div>';
    el.innerHTML=h+(rest.length?'<p class="msg">Quedan '+rest.length+' tarjeta(s)'+(S.rvlv!=='all'?' de nivel '+S.rvlv:'')+'.</p><div class="row"><button class="on" data-a="next">▶ Siguiente tanda ('+Math.min(rest.length,+S.rvsize||5)+')</button>'+(RV.done?'<button data-a="stop">⏹ Detenerme aquí</button>':'')+'</div>':'<p class="msg">🎉 '+(cls?'Terminaste de repasar esta clase.':today?'No quedan palabras guardadas hoy por practicar.':'No tienes nada pendiente por repasar.')+(S.rvlv!=='all'&&!cls?' (nivel '+S.rvlv+')':'')+'</p>');
    return;
  }
  const r=it.r,front=it.k==='w'?r.w:r.t;
  h+='<div class="msg">Tarjeta '+(RV.i+1)+'/'+RV.list.length+' de esta tanda</div><div class="tgt">'+lvTag(itLv(it))+' '+esc(front)+' <button data-a="rsay">🔊</button></div>';
  if(!RV.show)h+='<div class="row"><button class="on" data-a="show">Mostrar respuesta</button><button data-a="stop">⏹ Detener</button></div>';
  else{
    h+=(it.k==='w'?wiH(r.w,'m'):'')+'<div class="es">'+esc(r.es||'')+'</div>'+(r.ipa?'<div class="pi">/'+esc(r.ipa)+'/</div>':'')+(r.def?'<div>'+esc(r.def)+'</div>':'')+(r.ex?'<div class="ex">“'+esc(r.ex)+'”</div>':'');
    if(it.k==='w'&&S.wmeta[r.w]&&S.wmeta[r.w].syn&&S.wmeta[r.w].syn.length)h+='<div class="msg">Sinónimos: '+S.wmeta[r.w].syn.map(x=>esc(x.w)).join(', ')+'</div>';
    h+='<div class="row" style="margin-top:10px"><button data-a="rate" data-r="0">↻ Otra vez</button><button class="on" data-a="rate" data-r="1">Bien</button><button data-a="rate" data-r="2">Fácil</button></div>';
  }
  el.innerHTML=h;
}

/* ===================== 19. EXAMEN · LISTENING (estilo Navigate) ===================== */
let exFile=null,exBusy=false;
function exSub(t){
  S.extab=t;save();if(t!=='read')ttsStop();if(t!=='listen')ltPause();
  $('ex-read').classList.toggle('hide',t!=='read');$('ex-listen').classList.toggle('hide',t!=='listen');
  $('ex-tabR').classList.toggle('on',t==='read');$('ex-tabL').classList.toggle('on',t==='listen');
  if(t==='listen')renderExL();
}
function exMsg(t,err){const e=$('l-msg');e.className='msg'+(err?' err':'');t=String(t||'');if(/^[⏳🤖✨🎙]/u.test(t)&&!err){try{alProg(t.replace(/^[⏳🤖✨🎙]\uFE0F?\s*/u,''),null)}catch(x){}e.textContent='';return}try{if(ALP.on&&!alAutoBusy&&!ALW.busy)alProgOff()}catch(x){}e.textContent=t}
function exArr(){const k=S.ex.name&&('file:'+S.ex.name);return k&&Array.isArray(S.cache[k])&&S.cache[k].length?S.cache[k]:null}
function exMountFile(f){exFile=f;$('l-media').src=URL.createObjectURL(f)}
function exRestore(sv){
  S.ex={name:sv.name,ai:sv.ai||null,level:sv.level,dur:sv.dur||0,qtype:sv.qtype||'',qs:sv.qs||[],ans:(sv.ans||[]).slice(),checked:!!sv.checked,sol:false,trans:false};
  const k='file:'+sv.name;
  if(sv.arr&&sv.arr.length&&!(Array.isArray(S.cache[k])&&S.cache[k].length)){S.cache[k]=sv.arr.map(x=>({s:x.s,e:x.e,t:x.t}));S.src[k]=S.src[k]||'Guardado (Examen)'}
  if(['A1','A2','B1','B2','C1','C2'].includes(sv.level)&&sv.level!==S.level)setLevel(sv.level);
  if(QTYPE_L[sv.qtype])S.extype=sv.qtype;
  if(sv.qs&&sv.qs.length)S.exn=Math.min(10,sv.qs.length);
}
function exLoad(f){
  if(!f)return;f=lfMatch(f);
  try{addVHist({type:'file',id:'file:'+f.name,title:f.name,size:f.size});if(f.size<=150e6&&IDB.ok)idbPut('blob','lf:file:'+f.name,f).catch(()=>{})}catch(e){}
  ltStop();aiMounted='';
  const name=f.name;
  if(S.ex.name===name){
    exMountFile(f);
    exMsg(S.ex.qs.length?'Archivo montado. Tus preguntas y respuestas siguen ahí.':'Archivo cargado. Pulsa 🤖 Transcribir con IA [MM:SS] y luego ✨ Generar preguntas.');
    renderExL();return;
  }
  if(S.ex.name)exSave(true);
  const sv=S.exsaved[name];
  if(sv)exRestore(sv);
  else{const q=S.exq[name];S.ex={name,level:S.level,dur:0,qs:q?q.qs:[],ans:[],checked:false,sol:false,trans:!!S.ltrans}}
  exMountFile(f);save();
  const a=exArr();
  exMsg(sv?'Audio guardado reabierto: se restauró tu avance.':(a?'Transcripción guardada ('+a.length+' líneas).':'Archivo cargado.'));
  renderExL();if(!sv)setTimeout(alAutoRun,300);
}
function exMount(f){
  if(!f)return;
  if(!S.ex.name){exLoad(f);return}
  exMountFile(f);exMsg('Archivo montado para «'+S.ex.name+'». Tus preguntas y respuestas no se tocaron.');renderExL();
}
$('l-media').addEventListener('loadedmetadata',()=>{const d=$('l-media').duration;if(isFinite(d)&&d>0){S.ex.dur=d;exAuto()}});
function exDur(){const m=$('l-media');if(exFile&&m&&isFinite(m.duration)&&m.duration>0)return m.duration;if(S.ex.dur)return S.ex.dur;const a=exArr();return a&&a.length?a[a.length-1].e:0}
function updExN(){const e=$('exs-n');if(e)e.textContent=Object.keys(S.exsaved).length}
function exSave(silent){
  if(!S.ex.name){if(!silent)toast('Primero carga un audio');return false}
  const arr=exArr();
  if(!arr&&!S.ex.qs.length){if(!silent)toast('Aún no hay nada que guardar');return false}
  S.ex.dur=exDur();
  const ok=S.ex.checked?S.ex.qs.filter((q,i)=>exOk(q,S.ex.ans[i])).length:null;
  S.exsaved[S.ex.name]={id:S.ex.name,name:S.ex.name,ai:S.ex.ai||null,dur:S.ex.dur,level:S.ex.level||S.level,arr:arr?arr.map(x=>({s:x.s,e:x.e,t:x.t})):[],qs:S.ex.qs,qtype:S.ex.qtype||'',ans:S.ex.ans.slice(),checked:!!S.ex.checked,score:ok,updated:Date.now()};
  save();updExN();
  if(!silent)toast('Avance guardado 💾');
  if(!$('exl-sav').classList.contains('hide'))renderExSaved();
  return true;
}
function exAuto(){if(S.ex.name&&S.exsaved[S.ex.name])exSave(true)}
function exlSub(t){
  S.exsub=t;
  $('exl-cur').classList.toggle('hide',t!=='cur');$('exl-sav').classList.toggle('hide',t!=='sav');$('exl-files').classList.toggle('hide',t!=='files');
  $('exs-cur').classList.toggle('on',t==='cur');$('exs-sav').classList.toggle('on',t==='sav');$('exs-files').classList.toggle('on',t==='files');
  if(t==='files'){t='cur'}
  if(t==='sav')renderExSaved();else renderExL();
}
function renderExSaved(){
  updExN();
  const items=Object.values(S.exsaved).sort((a,b)=>b.updated-a.updated);
  $('exl-sav').innerHTML=items.length?items.map(it=>'<div class="doc"><div class="grow"><b>🎵 '+esc(it.name)+'</b> <span class="badge">'+esc(it.level)+'</span><div class="msg">'+(it.dur?'Duración '+fmt(it.dur)+' · ':'')+(it.arr&&it.arr.length?it.arr.length+' líneas [MM:SS] · ':'sin transcripción · ')+(it.qs&&it.qs.length?it.qs.length+' preguntas'+(QTYPE_L[it.qtype]?' ('+QTYPE_L[it.qtype]+')':'')+' · ':'sin preguntas · ')+(it.checked?'Check: '+it.score+'/'+it.qs.length:'sin corregir')+' · '+esc(new Date(it.updated).toLocaleString())+'</div></div><button class="on" data-a="open" data-id="'+esc(it.id)+'">▶ Abrir</button><button data-a="del" data-id="'+esc(it.id)+'">🗑 Borrar</button></div>').join(''):'<p class="msg">Aún no hay audios guardados. Se guardan solos al generar las preguntas o al pulsar Check, o con 💾 Guardar avance.</p>';
}
$('exl-sav').addEventListener('click',e=>{
  const b=e.target.closest('button[data-a]');if(!b)return;
  const id=b.dataset.id;
  if(b.dataset.a==='open')exOpenSaved(id);
  else if(b.dataset.a==='del'){
    if(!confirm('¿Borrar «'+id+'» de Guardados? Se pierde su avance guardado.'))return;
    if(S.exsaved[id]&&S.exsaved[id].ai&&IDB.ok)idbDel('blob','aud:'+id).catch(()=>{});
    delete S.exsaved[id];save();renderExSaved();
  }
});
function exOpenSaved(id){
  const sv=S.exsaved[id];if(!sv)return;
  if(S.ex.name&&S.ex.name!==id)exSave(true);
  const same=exFile&&exFile.name===id;
  ltStop();aiMounted='';
  if(!same){exFile=null;const m=$('l-media');try{m.pause()}catch(e){}m.removeAttribute('src');try{m.load()}catch(e){}}
  exRestore(sv);save();
  exlSub('cur');
  if(sv.ai){exMsg('🎙 Audio IA restaurado ('+(sv.qs||[]).length+' preguntas'+(sv.checked?', ya corregido':'')+'). Pulsa ▶ Play para escucharlo.');renderExL();return}
  exMsg(same?'Avance restaurado.':'Avance restaurado ('+sv.qs.length+' preguntas'+(sv.checked?', ya corregido':'')+'). Para reproducir el audio, elige el archivo «'+sv.name+'» con 📎.');
}
async function exPickGo(i){if(i==='')return;const x=S.vhist[+i];if(!x)return;const f=await vhFile(x);if(f)exLoad(f);else toast('Ese archivo no está guardado en este dispositivo: súbelo con 📁')}
function exPickFill(){const e=$('ex-pick');if(!e)return;const L=(S.vhist||[]).map((x,i)=>[x,i]).filter(([x])=>x.type==='file');e.classList.toggle('hide',!L.length);e.innerHTML='<option value="">🎵 Mis audios ('+L.length+')…</option>'+L.map(([x,i])=>'<option value="'+i+'">'+esc(x.title.slice(0,40))+'</option>').join('')}
function renderExL(){
  alLbls();
  exPickFill();
  $('l-level').value=S.level;$('l-n').value=String(Math.max(1,Math.min(10,Math.round(+S.exn||5))));$('l-type').value=QTYPE_L[S.extype]?S.extype:'mcq';
  const isAI=!!S.ex.ai,un=!!S.ex.name&&!exFile&&!isAI;
  $('l-media').classList.toggle('hide',isAI&&!(S.ex.ai&&S.ex.ai.audio));$('l-ai').classList.toggle('hide',!isAI);if(isAI&&S.ex.ai.audio)aiAudioMount(S.ex.name);$('l-fmt').value=S.lfmt||'dialogue';if(document.activeElement!==$('l-topic'))$('l-topic').value=S.ltopic||'';ltUpd();
  $('l-name').innerHTML=isAI?'<span class="al-chip">🎙 '+esc(S.ex.name)+'</span>':exFile?'<span class="al-chip">🎵 '+esc(exFile.name)+'</span>':(S.ex.name?'<span class="al-chip warn">'+esc(S.ex.name)+'</span> <span class="msg">Elige el archivo en ⋯ para escucharlo</span>':'<span class="msg">Elige un audio para empezar 👆</span>');
  $('l-mount').classList.toggle('hide',!un);
  $('l-tbtn').textContent=S.ex.trans?'📜 Ocultar transcripción':'📜 Mostrar transcripción';
  $('l-sbtn').textContent=S.ex.sol?'💡 Ocultar solución':'💡 Mostrar solución';
  updExN();renderExTrans();renderExQs();{const lb=$('l-loop');if(lb)lb.classList.toggle('on',!!S.exLoop)}
  try{const ck=document.querySelector('.al-check');if(ck)ck.classList.toggle('hide',!(S.ex.qs&&S.ex.qs.length));alCfgLbl();const m=$('l-media');if(m._sfpName)m._sfpName(isAI?S.ex.name:exFile?exFile.name:'')}catch(e){}
}
function renderExTrans(){
  const el=$('l-trans');
  if(!S.ex.trans){el.classList.add('hide');return}
  el.classList.remove('hide');
  const a=exArr();
  el.innerHTML=a?'<p class="fine" style="margin:0 0 6px">👆 Toca una línea para escucharla desde ahí · toca una palabra de la línea resaltada para ver su significado</p>'+a.map((x,i)=>'<div class="tl" data-i="'+i+'" data-t="'+x.s+'"><a data-seek="'+x.s+'">'+mmss(x.s)+'</a><span class="tlx">'+wordify(x.t)+'</span></div>').join(''):'<p class="msg">Aún no hay transcripción. Usa 🤖 Transcribir con IA [MM:SS].</p>';
  exAct=-1;refreshSaved();
}
let exAct=-1;
function exPlayLine(i){
  const a=exArr();if(!a||!a[i])return;
  if(S.ex.ai&&!S.ex.ai.audio){ltSpeak(i);return}
  const m=$('l-media');if(!m.src){exMsg(S.ex.name?'Elige el archivo «'+S.ex.name+'» con 📎 para escucharlo.':'Primero carga un audio.',true);return}
  if(S.exLoop)exLoopIdx=i;
  m.currentTime=Math.max(0,a[i].s-0.05);m.play().catch(()=>{});exMarkLine(i,true);
}
$('l-trans').addEventListener('click',e=>{
  const row=e.target.closest('.tl');if(!row)return;
  const i=+row.dataset.i,onWord=e.target.closest('.rw');
  if(onWord&&row.classList.contains('act')&&!e.target.closest('a[data-seek]'))return;
  e.stopPropagation();exPlayLine(i);
},true);
function exMarkLine(i,scroll){
  const el=$('l-trans');
  if(i!==exAct){
    const o=el.querySelector('.tl.act');if(o){o.classList.remove('act');o.querySelectorAll('.rw.said').forEach(w=>w.classList.remove('said'))}
    exAct=i;const n=el.querySelector('.tl[data-i="'+i+'"]');
    if(n){n.classList.add('act');if(scroll!==false)el.scrollTo({top:Math.max(0,n.offsetTop-el.clientHeight*.18),behavior:'smooth'})}
  }
}
setInterval(()=>{
  if(!S.ex.trans||$('v-reading').classList.contains('hide')||$('ex-listen').classList.contains('hide'))return;
  if(S.ex.ai&&!S.ex.ai.audio)return;
  const m=$('l-media'),a=exArr();if(!a||!m.src||m.readyState<1)return;
  const t=m.currentTime;let i=-1;for(let k=0;k<a.length;k++){if(a[k].s<=t+0.05)i=k;else break}
  if(S.exLoop&&exLoopIdx>=0&&a[exLoopIdx]){const L=a[exLoopIdx],le=Math.max(L.s+0.3,L.e||(a[exLoopIdx+1]?a[exLoopIdx+1].s:L.s+4));if(!m.paused&&(t>=le-0.12||t<L.s-0.5)){m.currentTime=L.s;return}i=exLoopIdx}
  if(i<0)return;
  exMarkLine(i,!m.paused);
  const x=a[i],row=$('l-trans').querySelector('.tl[data-i="'+i+'"]');if(!row)return;
  const ws=row.querySelectorAll('.rw'),end=Math.max(x.s+0.3,x.e||(a[i+1]?a[i+1].s:x.s+4));let n=0;
  if(x.a&&x.a.length===ws.length){for(const v of x.a){if(v<=t+0.05)n++;else break}}
  else{const off=wordTimes({t:x.t,s:x.s,e:end});const c=off.filter(o=>x.s+o<=t+0.05).length;n=off.length?Math.round(c*ws.length/off.length):0}
  ws.forEach((w,k)=>w.classList.toggle('said',k<n));
},100);
let exLoopIdx=-1;
function exLoopToggle(){S.exLoop=!S.exLoop;exLoopIdx=S.exLoop?Math.max(0,exAct):-1;save();$('l-loop').classList.toggle('on',S.exLoop);toast(S.exLoop?'🔂 La línea actual se repetirá sin parar':'Bucle desactivado')}
function exToggleTrans(){S.ex.trans=!S.ex.trans;S.ltrans=S.ex.trans;save();renderExL()}
function exToggleSol(){S.ex.sol=!S.ex.sol;save();renderExL()}
function exReset(){S.ex.ans=[];S.ex.checked=false;S.ex.sol=false;save();renderExL();exAuto()}
async function exTranscribe(){
  if(exBusy){toast('Ya hay una tarea en curso');return null}
  if(S.ex.ai){exMsg('Este audio fue generado con IA: ya tiene su transcripción.');return exArr()}
  if(!exFile){exMsg(S.ex.name?'Elige el archivo «'+S.ex.name+'» con 📎 para transcribirlo.':'Primero carga un archivo de audio o video (mp3, mp4, webm, mov, m4a, wav).',true);return null}
  if(!hasG()){exMsg('Agrega tu API Key de Google Gemini en ⚙.',true);return null}
  exBusy=true;
  try{
    const nm=exFile.name,arr=await transcribeFile(exFile,t=>exMsg(t),p=>{try{if(p&&p.length&&S.ex&&S.ex.name===nm){S.cache['file:'+nm]=p.map(x=>({s:x.s,e:x.e,t:x.t}));renderExTrans();alProgOff()}}catch(e){}});
    saveTranscript('file:'+exFile.name,arr,'IA Gemini [MM:SS] · '+exFile.name);
    exMsg('✔ Transcripción lista ('+arr.length+' líneas) y guardada.');renderExTrans();exAuto();exBusy=false;return arr;
  }catch(e){exMsg(e.message==='CANCEL'?'Cancelado.':errText(e),true);exBusy=false;return null}
}
function exApplyRaw(){
  if(!S.ex.name){exMsg('Primero carga un audio.',true);return}
  const arr=parseRaw($('l-raw').value);
  if(!arr.length){exMsg('No encontré texto.',true);return}
  arr.forEach((x,i)=>{if(x.s==null){x.s=i*5;x.e=i*5+5}});
  saveTranscript('file:'+S.ex.name,arr,'Manual');exMsg('Transcripción aplicada ('+arr.length+' líneas).');renderExL();exAuto();
}
const QTYPE_L={mcq:'Opción múltiple / Inferencia',gap:'Completar / Rellenar',mix:'Mixto'};
const EX_LV={A1:'A1: very slow, simple and explicit information (names, numbers, times, places); questions use the same words as the audio; gaps are very common single words.',A2:'A2: simple everyday information said clearly; small paraphrases; gaps are common words or numbers; distractors are clearly wrong on careful listening.',C2:'C2: fast idiomatic native speech, implicit attitude, irony and inference across the whole recording; gaps target low-frequency vocabulary or idioms; very subtle distractors.',B1:'B1: clear, explicitly stated information; everyday vocabulary; gaps are concrete words (nouns, numbers, places, simple verbs) heard clearly; distractors are clearly wrong on careful listening.',B2:'B2: paraphrase between the audio and the questions; opinions and attitudes; gaps can be collocations or short phrases; distractors mention things that are said but with a different meaning.',C1:'C1: implicit attitude and purpose, fine distinctions between options; gaps target less common vocabulary, collocations or phrasal verbs; distractors are subtle and partially true.'};
const EXQ_MCQ='{"kind":"mcq","q":"","options":["","","",""],"answer":0,"why":["","","",""]}';
const EXQ_GAP='{"kind":"gap","sentence":"She was _____ in her house.","answer":"reading","alt":["reading a book"],"why":"Spanish note with the [MM:SS] time"}';
function normExQs(arr,n,kind){
  n=n||5;const out=[];
  (arr||[]).forEach(q=>{
    if(out.length>=n||!q)return;
    const k=q.kind==='gap'?'gap':'mcq';
    if(kind&&kind!=='mix'&&k!==kind)return;
    if(k==='gap'){
      const t=String(q.sentence||'');if(!/_{3,}/.test(t)||!q.answer)return;
      out.push({kind:'gap',sentence:t.replace(/_{3,}/,'_____'),answer:String(q.answer),alt:(Array.isArray(q.alt)?q.alt:[]).map(String),why:String(q.why||'')});
    }else{
      if(!Array.isArray(q.options)||q.options.length!==4||!q.q)return;
      const ans=+q.answer;if(!(ans>=0&&ans<4))return;
      const idx=shuffle([0,1,2,3]);
      out.push({kind:'mcq',q:String(q.q),options:idx.map(i=>String(q.options[i])),why:idx.map(i=>String(Array.isArray(q.why)&&q.why[i]||'')),answer:idx.indexOf(ans)});
    }
  });
  if(!out.length)throw new Error('La IA no devolvió preguntas válidas. Pulsa de nuevo.');
  return out;
}
async function exGen(){
  if(exBusy){toast('Ya hay una tarea en curso');return}
  if(!hasG()){exMsg('Agrega tu API Key de Google Gemini en ⚙.',true);return}
  let arr=exArr();
  if(!arr){
    if(!exFile){exMsg(S.ex.name?'Esta práctica no tiene transcripción: elige el archivo «'+S.ex.name+'» con 📎 y transcríbelo.':'Primero carga un archivo de audio o video (mp3, mp4, webm, mov, m4a, wav).',true);return}
    arr=await exTranscribe();if(!arr)return;
  }
  const n=Math.max(1,Math.min(10,Math.round(+S.exn||5))),kind=QTYPE_L[S.extype]?S.extype:'mcq';
  exBusy=true;exMsg('⏳ Creando '+n+' pregunta'+(n>1?'s':'')+' · '+QTYPE_L[kind]+' · nivel '+S.level+'...');
  const {spec,ex}=exQSpec(n,kind);
  return exGenRun(arr,n,kind,spec,ex);
}
function exQSpec(n,kind){
  let spec;
  if(kind==='mcq')spec='Write EXACTLY '+n+' multiple-choice question'+(n>1?'s':'')+' (kind "mcq") with 4 options A-D of balanced length. Vary the focus: gist/main idea, specific detail, speaker attitude or opinion, inference (what is implied) and purpose. Distractors must be plausible exam traps: words actually heard but with a changed meaning, partially true options, extreme words (always/never), ideas not mentioned. For EACH option write in "why" a Spanish explanation (max 20 words) of why it is correct or which trap it is. "answer" is the 0-based index of the correct option.';
  else if(kind==='gap')spec='Write EXACTLY '+n+' sentence-completion item'+(n>1?'s':'')+' (kind "gap") in the order the information appears in the recording. Each sentence paraphrases information from the recording and has ONE blank written as _____ (five underscores). The missing word(s) (1-3 words) must be exactly what is heard in the audio. Put acceptable alternatives (spelling variants, with or without article) in "alt". "why" is a short Spanish note saying where and how it is said (include the [MM:SS] time).';
  else spec='Write EXACTLY '+n+' question'+(n>1?'s':'')+' alternating kinds, starting with "gap", then "mcq", and so on. "gap": ONE blank _____ whose answer (1-3 words) is heard exactly in the audio, alternatives in "alt", a Spanish "why" note with the [MM:SS] time. "mcq": 4 balanced options with plausible traps and a Spanish "why" for EACH option; "answer" is the 0-based index.';
  const ex=kind==='mcq'?EXQ_MCQ:kind==='gap'?EXQ_GAP:EXQ_GAP+','+EXQ_MCQ;
  return {spec,ex};
}
async function exGenRun(arr,n,kind,spec,ex){
  const text=arr.map(x=>'['+mmss(x.s)+'] '+x.t).join('\n').slice(0,14000);
  const u='Below is the transcript of an audio recording (lines start with [MM:SS]). Create a listening exam in the style of Navigate (Oxford) / Cambridge for CEFR level '+S.level+'.\nCalibration: '+EX_LV[S.level]+'\n'+spec+'\nReturn JSON: {"title":"short title","questions":['+ex+']}\n\nTranscript:\n"""\n'+text+'\n"""';
  try{
    const j=await aiJSON(TEACHER,u,2500+n*450,120000);
    const qs=normExQs(j.questions,n,kind);
    S.ex.qs=qs;S.ex.qtype=kind;S.ex.ans=[];S.ex.checked=false;S.ex.sol=false;S.ex.level=S.level;
    if(S.ex.name)S.exq[S.ex.name]={level:S.level,qs:S.ex.qs};
    save();exMsg((qs.length<n?'⚠ La IA devolvió '+qs.length+' de '+n+' preguntas válidas. ':'✔ Listo. ')+'Escucha el audio y responde (avance guardado en Guardados).');renderExQs();exSave(true);
  }catch(e){exMsg(errText(e),true)}
  exBusy=false;
}
const normGap=t=>String(t||'').toLowerCase().replace(/[^a-z0-9' ]/g,'').replace(/\s+/g,' ').trim();
function gapOk(q,a){const x=normGap(a);return !!x&&[q.answer].concat(q.alt||[]).some(r=>normGap(r)===x)}
const exOk=(q,a)=>q.kind==='gap'?gapOk(q,a):a===q.answer;
function renderExQs(){
  const el=$('l-qs'),qs=S.ex.qs;
  if(!qs.length){el.innerHTML='<p class="msg">Aún no hay preguntas. Sube o elige un audio: la transcripción y las preguntas se crean solas'+(TL()==='en'?'. También puedes pulsar «Dame un audio nuevo»':' (o crea uno con ✨ IA)')+'.</p>';return}
  const chk=S.ex.checked,sol=chk||S.ex.sol,L='ABCD';
  let h='<div class="sh">Questions · '+qs.length+' · '+esc(QTYPE_L[S.ex.qtype]||'Mixto')+' · '+esc(S.ex.level||S.level)+'</div>';
  qs.forEach((q,i)=>{
    const a=S.ex.ans[i],ok=chk&&exOk(q,a),mark=chk?'<b style="margin-left:auto;color:'+(ok?'var(--g)':'var(--r)')+'">'+(ok?'✔':'✘')+'</b>':'';
    h+='<div class="qcard">';
    if(q.kind==='gap'){
      const parts=q.sentence.split('_____');
      h+='<div class="row"><b>'+(i+1)+')</b> <span>'+esc(parts[0])+'</span><input class="gap" data-q="'+i+'" value="'+esc(a||'')+'" size="12" autocomplete="off" autocapitalize="off"'+(chk?' disabled':'')+'><span>'+esc(parts[1]||'')+'</span>'+mark+'</div>';
      if(sol)h+='<div class="why">Respuesta: <b>'+esc(q.answer)+'</b>'+(q.alt&&q.alt.length?' (también: '+esc(q.alt.join(', '))+')':'')+(q.why?' · '+esc(q.why):'')+'</div>';
    }else{
      h+='<div class="row"><b>'+(i+1)+')</b> <span>'+esc(q.q)+'</span>'+mark+'</div>';
      q.options.forEach((o,k)=>{
        let c='opt';if(sol&&k===q.answer)c+=' ok';else if(chk&&k===a)c+=' no';else if(k===a)c+=' sel';
        h+='<button class="'+c+'" data-q="'+i+'" data-o="'+k+'">'+L[k]+') '+esc(o)+(sol&&k===q.answer?' ✔':(chk&&k===a?' ✘':''))+'</button>'+(sol&&q.why[k]?'<div class="why">'+(k===q.answer?'Correcta: ':'Incorrecta: ')+esc(q.why[k])+'</div>':'');
      });
    }
    h+='</div>';
  });
  if(chk){
    const n=qs.length,ok=qs.filter((q,i)=>exOk(q,S.ex.ans[i])).length,pct=Math.round(ok/n*100);
    h+='<div class="sheet"><div class="sh">Resultado</div><div class="row"><span class="big">'+ok+'<small>/'+n+'</small></span><span class="badge" style="font-size:1rem">'+(pct===100?'Excelente':pct>=80?'Muy bien':pct>=60?'Aceptable':'Necesitas repasar')+'</span><span class="msg">'+n20(pct)+'</span></div><p class="msg">Activa "Mostrar transcripción" para ver dónde se dice cada respuesta y toca cualquier palabra para guardarla.</p></div>';
  }
  el.innerHTML=h;
}
$('l-qs').addEventListener('click',e=>{
  const b=e.target.closest('.opt');if(!b||S.ex.checked)return;
  S.ex.ans[+b.dataset.q]=+b.dataset.o;save();renderExQs();exAuto();
});
$('l-qs').addEventListener('input',e=>{
  if(e.target.classList.contains('gap')&&e.target.dataset.q!==undefined){S.ex.ans[+e.target.dataset.q]=e.target.value;save();exAuto()}
});
function exCheck(){
  const qs=S.ex.qs;if(!qs.length){toast('Primero genera las preguntas');return}
  if(S.ex.checked){toast('Ya corregido. Usa ↻ Reiniciar para intentarlo de nuevo');return}
  S.ex.checked=true;
  const ok=qs.filter((q,i)=>exOk(q,S.ex.ans[i])).length;
  S.hist.rd.push({d:Date.now(),level:S.level,ok,kind:'listening'});S.hist.rd=S.hist.rd.slice(-30);
  save();bumpStats(Math.round(ok/qs.length*100));renderExQs();exSave(true);
}


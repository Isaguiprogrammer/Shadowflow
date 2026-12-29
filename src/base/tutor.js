/* ===================== 20. TUTOR IA (Aprender + Vocabulario) ===================== */
const TUTOR_SYS='Eres un tutor de inglés amable y riguroso para hispanohablantes. Responde en español salvo que te pidan otra cosa; usa ejemplos en inglés con su traducción. Sé claro, ve paso a paso y sé conciso; usa listas cortas. Si hay apuntes del estudiante en el contexto, básate en ellos; si lo que preguntan no está en los apuntes, dilo y responde con conocimiento general. No inventes datos.';
const chatBusy={learn:false,vocab:false};
function chatCtx(kind){
  if(kind==='learn'){
    const docs=S.docs.filter(d=>S.learn.sel.includes(d.id));
    if(!docs.length)return '';
    let left=20000,out='';
    docs.forEach(d=>{const t=d.text.slice(0,Math.max(0,Math.min(8000,left)));left-=t.length;out+='\n--- APUNTE: '+d.title+' ---\n'+t});
    return '\n\nAPUNTES DEL ESTUDIANTE (contexto):'+out;
  }
  const ws=Object.values(S.vocab).sort((a,b)=>b.added-a.added).slice(0,80);
  return ws.length?'\n\nPALABRAS GUARDADAS DEL ESTUDIANTE (contexto):\n'+ws.map(v=>v.w+(v.es?' = '+v.es:'')+(v.def?' ('+v.def+')':'')).join('\n'):'';
}
async function tutorAsk(kind,text){
  text=String(text||'').trim();
  if(chatBusy[kind]||!text)return;
  S.chat[kind].push({r:'user',t:text});chatBusy[kind]=true;renderChat(kind);
  let reply;
  try{
    const hist=[];
    S.chat[kind].filter(m=>!m.err).slice(-14).forEach(m=>{const r=m.r==='user'?'user':'model';if(hist.length&&hist[hist.length-1].role===r)hist[hist.length-1].parts[0].text+='\n'+m.t;else hist.push({role:r,parts:[{text:m.t}]})});
    while(hist.length&&hist[0].role!=='user')hist.shift();
    reply={r:'model',t:await gemText(TUTOR_SYS+chatCtx(kind),hist,{maxTok:2000,ms:90000})};
  }catch(e){reply={r:'model',t:'⚠ '+errText(e),err:true}}
  S.chat[kind].push(reply);S.chat[kind]=S.chat[kind].slice(-40);chatBusy[kind]=false;save();renderChat(kind);
}
function renderChat(kind){
  const el=$(kind==='learn'?'ln-log':'v-log');if(!el)return;
  const msgs=S.chat[kind];
  let h=msgs.length?'':'<p class="msg">'+(kind==='learn'?'Selecciona apuntes a la izquierda y usa un atajo o escribe tu pregunta.':'Pide ejemplos, explicaciones o un quiz con tus palabras guardadas.')+'</p>';
  h+=msgs.map(m=>m.r==='user'?'<div class="cm u">'+esc(m.t)+'</div>':'<div class="cm m'+(m.err?' er':'')+'">'+(m.err?esc(m.t):mdLite(m.t))+'</div>').join('');
  if(chatBusy[kind])h+='<div class="cm m">⏳ Pensando...</div>';
  el.innerHTML=h;el.scrollTop=el.scrollHeight;refreshSaved();
}
function chatClear(kind){S.chat[kind]=[];save();renderChat(kind)}
/* Vocabulario · Tutor */
const VQ={ex:'Dame 2 ejemplos con traducción para cada una de 8 de mis palabras guardadas (elige las que parezcan más difíciles).',story:'Escribe una mini historia en inglés (unas 120 palabras) usando 6 de mis palabras guardadas en negrita, y luego dame la traducción al español.',quiz:'Hazme un quiz con mis palabras guardadas: UNA pregunta a la vez (significado o completar la frase), espera mi respuesta y corrígeme.',syn:'Para 5 de mis palabras guardadas, dame sinónimos, diferencias de uso con palabras parecidas y un error común de hispanohablantes.'};
function renderVTutor(){
  const n=Object.keys(S.vocab).length;
  $('vbody').innerHTML='<div class="msg">'+(n?'Contexto: tus '+Math.min(n,80)+' palabras guardadas más recientes.':'Aún no tienes palabras guardadas; puedes hacer preguntas generales.')+'</div><div class="row">'+[['ex','💡 Ejemplos con mis palabras'],['story','📖 Mini historia'],['quiz','❓ Pregúntame'],['syn','🔁 Sinónimos y diferencias']].map(x=>'<button data-a="tq" data-q="'+x[0]+'">'+x[1]+'</button>').join('')+'</div><div id="v-log" class="chatlog" data-src="vocab"></div><div class="row"><input id="v-in" class="grow" placeholder="Pide ejemplos, explicaciones o resuelve una duda..."><button class="on" data-a="tsend">Enviar</button><button data-a="tclear" title="Borrar conversación">🗑</button></div>';
  renderChat('vocab');
}
function vQuick(k){if(VQ[k])return tutorAsk('vocab',VQ[k])}
function vSend(){const e=$('v-in');if(!e)return;const t=e.value.trim();if(!t)return;e.value='';tutorAsk('vocab',t)}
document.addEventListener('keydown',e=>{
  if(e.key!=='Enter'||e.shiftKey)return;
  if(e.target.id==='v-in'){e.preventDefault();vSend()}
});


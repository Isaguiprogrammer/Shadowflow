/* ===================== 21. LECTURA EN VOZ ALTA (Examen → Reading) ===================== */
const TTS={idx:0,word:0,playing:false,tok:0,base:0,starts:[],t0:0,hasB:false,rate:.9,pr:1};
const ttsSt=()=>window._rmst||S.rd.story;
const ttsOK=()=>'speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined';
function ttsWords(i){const st=ttsSt();return st?String(st.paragraphs[i]||'').split(/\s+/).filter(Boolean):[]}
function ttsUpdBtn(){
  const b=$('rd-tts');if(b){b.textContent=TTS.playing?'⏸':'🔊';b.title=TTS.playing?'Pausar':'Escuchar el texto'}
  document.querySelectorAll('#r-text .rdp').forEach(p=>p.classList.toggle('speaking',TTS.playing&&+p.dataset.p===TTS.idx));
  const st=$('r-ttsst'),n=ttsSt()?ttsSt().paragraphs.length:0;
  if(st)st.textContent=n?(TTS.playing?'▶ Leyendo párrafo '+(TTS.idx+1)+'/'+n:((TTS.idx||TTS.word)?'⏸ En pausa · párrafo '+(TTS.idx+1)+'/'+n:'')):'';
}
function ttsCur(){
  const ws=ttsWords(TTS.idx);if(!ws.length)return 0;
  if(TTS.fau&&TTS.fileOn&&TTS.fm){const M=TTS.fm,a=M.t[TTS.idx]||0,b=(M.t[TTS.idx+1]!=null?M.t[TTS.idx+1]-.5:M.d),f=(TTS.fau.currentTime-a)/Math.max(.5,b-a);return Math.max(0,Math.min(ws.length-1,Math.floor(f*ws.length)))}
  if(!TTS.playing||TTS.hasB)return Math.max(0,Math.min(ws.length-1,TTS.word));
  return Math.max(0,Math.min(ws.length-1,TTS.base+Math.floor((Date.now()-TTS.t0)/1000*TTS.rate*2.4)));
}
const ttsCan=()=>ttsOK()||!!rdaHas(ttsSt());
function ttsDev(idx,word){
  const st=ttsSt();if(!st)return;if(!ttsOK()){TTS.playing=false;ttsUpdBtn();toast('Tu navegador no tiene lectura en voz alta');return}
  TTS.tok++;const tok=TTS.tok;
  try{speechSynthesis.cancel()}catch(e){}
  idx=Math.max(0,idx);
  if(idx>=st.paragraphs.length){TTS.playing=false;TTS.eng='';TTS.idx=0;TTS.word=0;ttsUpdBtn();return}
  const ws=ttsWords(idx);word=Math.max(0,Math.min(word||0,Math.max(0,ws.length-1)));
  let end=word;while(end<ws.length){const w=ws[end++];if(/[.!?]['")”’]*$/.test(w)&&end-word>5||end-word>=34)break}
  const part=ws.slice(word,end);
  if(!part.length){ttsDev(idx+1,0);return}
  const starts=[];let c=0;part.forEach(w=>{starts.push(c);c+=w.length+1});
  Object.assign(TTS,{idx,word,base:word,starts,t0:Date.now(),hasB:false,playing:true});
  const u=new SpeechSynthesisUtterance(part.join(' '));u.lang=tlTTS();u.rate=TTS.rate;
  u.volume=vol();if(TTS.vx){u.voice=TTS.vx;u.lang=TTS.vx.lang}
  u.onboundary=e=>{if(tok!==TTS.tok||(e.name&&e.name!=='word'))return;TTS.hasB=true;let k=0;for(let i=0;i<starts.length;i++){if(starts[i]<=e.charIndex)k=i;else break}TTS.word=TTS.base+k};
  u.onend=()=>{if(tok!==TTS.tok)return;ttsDev(end<ws.length?idx:idx+1,end<ws.length?end:0)};
  u.onerror=e=>{if(tok!==TTS.tok||e.error==='interrupted'||e.error==='canceled')return;TTS.playing=false;ttsUpdBtn();toast('No se pudo reproducir la voz en este navegador')};
  speechSynthesis.speak(u);ttsUpdBtn();
}
function ttsToggle(){
  if(!ttsCan()){toast('Tu navegador no tiene lectura en voz alta (speechSynthesis)');return}
  if(!ttsSt())return;
  if(TTS.playing)ttsPause();else ttsSpeak(TTS.idx,TTS.word);
}
function ttsPause(){
  if(!TTS.playing)return;
  const w=ttsCur();TTS.tok++;try{speechSynthesis.cancel()}catch(e){}try{if(TTS.fau)TTS.fau.pause()}catch(e){}TTS.fileOn=false;
  TTS.playing=false;TTS.word=w;ttsUpdBtn();
}
function ttsStop(){TTS.tok++;try{if(ttsOK())speechSynthesis.cancel()}catch(e){}try{if(TTS.fau)TTS.fau.pause()}catch(e){}TTS.fileOn=false;TTS.playing=false;TTS.eng='';TTS.idx=0;TTS.word=0;ttsUpdBtn()}
function ttsBackPara(){if(!ttsSt())return;if(!ttsCan()){toast('Tu navegador no tiene lectura en voz alta');return}ttsSpeak(Math.max(0,TTS.idx-1),0)}
function ttsBackWords(){
  if(!ttsSt())return;if(!ttsCan()){toast('Tu navegador no tiene lectura en voz alta');return}
  let idx=TTS.idx,w=ttsCur()-3;
  if(w<0){if(idx>0){idx--;w=Math.max(0,ttsWords(idx).length+w)}else w=0}
  ttsSpeak(idx,w);
}
const TTS_PR=[0.5,0.6,0.75,0.9,1,1.1,1.25,1.5];
function ttsSlow(){ttsRate(TTS.pr>0.75?0.75:1)}
function ttsStep(d){let i=TTS_PR.findIndex(x=>Math.abs(x-TTS.pr)<.01);if(i<0)i=4;ttsRate(TTS_PR[Math.max(0,Math.min(TTS_PR.length-1,i+d))])}
function ttsSlowUi(){const b=$('r-slow');if(b)b.classList.toggle('on',TTS.pr<=0.75);const r=$('r-rate');if(r)r.value=String(TTS.pr)}
function ttsRate(v){TTS.pr=Math.max(.3,Math.min(2,parseFloat(v)||1));TTS.rate=Math.max(.3,Math.min(2,.9*TTS.pr));try{ttsSlowUi()}catch(e){}
  if(TTS.fau&&TTS.fileOn){TTS.fau.playbackRate=TTS.pr;return}
  if(TTS.playing)ttsSpeak(TTS.idx,ttsCur())}
/* ---- audio ya grabado de cada lectura de la ruta (sin IA, voz natural a velocidad normal) ---- */
const RDA={};
/* huella del texto: si un párrafo cambió y no se volvió a grabar, no se usa la grabación */
const rdaH=P=>{let h=7;for(const c of P.join('\n'))h=(Math.imul(h,31)+c.codePointAt(0))>>>0;return h};
const rdaKey=st=>{if(st&&st.rm)return /^ai/.test(st.rm)?'':'rm/'+st.rm;const P=st&&st.path;return P?TL()+'/'+(P.exam?P.lv+'_X':P.lv+'_'+P.i):''};
const rdaHas=st=>{const k=rdaKey(st);return !!(k&&RDA[k])};
async function rdaLoad(st){const k=rdaKey(st);if(!k)return null;if(k in RDA)return RDA[k];
  const u='content/audio/'+(st.rm?k:'rd/'+k);
  try{const r=await fetch(u+'.json?'+LIBCV);if(!r.ok){if(r.status===404)RDA[k]=null;return null}const j=await r.json();if(j.h!=null&&j.h!==rdaH(st.paragraphs)){RDA[k]=null;return null}j.src=u+'.m4a?'+LIBCV;RDA[k]=j;try{ttsUpdBtn()}catch(e){}return j}catch(e){return null}}
function ttsFile(M,idx,word){
  const st=ttsSt();if(!st)return;
  TTS.tok++;const tok=TTS.tok;try{speechSynthesis.cancel()}catch(e){}
  idx=Math.max(0,idx);
  if(idx>=st.paragraphs.length){TTS.playing=false;TTS.eng='';TTS.fileOn=false;TTS.idx=0;TTS.word=0;try{if(TTS.fau)TTS.fau.pause()}catch(e){}ttsUpdBtn();return}
  const ws=ttsWords(idx);word=Math.max(0,Math.min(word||0,Math.max(0,ws.length-1)));
  const a=M.t[idx]||0,b=(M.t[idx+1]!=null?M.t[idx+1]-.5:M.d);
  if(!TTS.fau){TTS.fau=new Audio();TTS.fau.preservesPitch=true;TTS.fau.preload='auto'}
  const au=TTS.fau;if(!au.src||au.dataset.k!==M.src){au.src=M.src;au.dataset.k=M.src}
  Object.assign(TTS,{idx,word,playing:true,fileOn:true,fm:M});
  au.playbackRate=TTS.pr||1;au.volume=vol();
  const go=()=>{if(tok!==TTS.tok)return;try{au.currentTime=a+(word/Math.max(1,ws.length))*Math.max(0,b-a)}catch(e){}au.play().then(()=>{if(tok===TTS.tok)TTS.heard=1;ttsUpdBtn()}).catch(()=>{if(tok===TTS.tok){TTS.playing=false;TTS.fileOn=false;ttsUpdBtn();toast('No se pudo reproducir el audio')}})};
  au.ontimeupdate=()=>{if(tok!==TTS.tok)return;let k=0;for(let i=0;i<M.t.length;i++){if(M.t[i]<=au.currentTime+.05)k=i;else break}if(k!==TTS.idx){TTS.idx=k;TTS.word=0;ttsUpdBtn()}};
  au.onended=()=>{if(tok!==TTS.tok)return;TTS.eng='';TTS.playing=false;TTS.fileOn=false;TTS.idx=0;TTS.word=0;ttsUpdBtn()};
  au.onerror=()=>{if(tok!==TTS.tok)return;au.dataset.k='';TTS.fileOn=false;
    /* si ya se estaba oyendo, se espera: nunca se sigue con otra voz a mitad de lectura */
    if(TTS.heard||!ttsOK()){TTS.tok++;TTS.playing=false;ttsUpdBtn();toast('Se cortó la conexión. Toca Escuchar para seguir donde ibas.');return}
    TTS.eng='dev';ttsSpeak(idx,word)};
  ttsUpdBtn();if(au.readyState>=1)go();else{au.onloadedmetadata=go;try{au.load()}catch(e){}}
}
/* La voz se elige UNA vez por lectura (grabación o voz del aparato) y no cambia hasta terminarla o cerrarla. */
async function ttsSpeak(idx,word){const st=ttsSt();if(!st)return;
  if(TTS.sid!==st.paragraphs){TTS.sid=st.paragraphs;TTS.eng=''}
  if(!TTS.eng){TTS.tok++;const tok=TTS.tok;TTS.heard=0;TTS.idx=Math.max(0,idx);TTS.word=word||0;TTS.playing=true;TTS.hasB=true;ttsUpdBtn();
    const M=await rdaLoad(st);if(tok!==TTS.tok)return;
    if(!M){await voicesReady();if(tok!==TTS.tok)return;TTS.vx=pickVoice()}
    TTS.eng=M?'file':'dev';TTS.fmx=M}
  return TTS.eng==='file'?ttsFile(TTS.fmx,idx,word):ttsDev(idx,word)}
{const _rr=renderReading;renderReading=function(){try{rdaLoad(ttsSt())}catch(e){}return _rr.apply(this,arguments)}}
/* tocar una palabra o una frase pone la lectura en pausa: nunca suenan dos voces a la vez */
{const _s=say;say=function(){if(TTS.playing)ttsPause();return _s.apply(this,arguments)}}
{const _s=show;show=function(v){if(v!=='reading'&&(TTS.playing||TTS.idx||TTS.word))ttsStop();return _s.apply(this,arguments)}}

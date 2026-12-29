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
  if(TTS.au&&TTS.gemOn){const d=TTS.au.duration;if(isFinite(d)&&d>0)return Math.max(0,Math.min(ws.length-1,Math.floor(TTS.au.currentTime/d*ws.length)));return TTS.word||0}
  if(!TTS.playing||TTS.hasB)return Math.max(0,Math.min(ws.length-1,TTS.word));
  return Math.max(0,Math.min(ws.length-1,TTS.base+Math.floor((Date.now()-TTS.t0)/1000*TTS.rate*2.4)));
}
const ttsGem=()=>S.ttsEng==='gemini'&&!!hasG()&&!TTS.noGem;
const ttsCan=()=>ttsGem()||ttsOK()||!!rdaHas(ttsSt());
const RD_STYLE='Read this paragraph aloud naturally, like a native English narrator recording an audiobook, at a calm and unhurried but natural pace (never drawn out, never slow-motion), with clear word separation and natural intonation:';
function ttsSpeak(idx,word){
  if(ttsGem())return ttsSpeakGem(idx,word);
  const st=ttsSt();if(!st||!ttsOK())return;
  TTS.tok++;const tok=TTS.tok;
  try{speechSynthesis.cancel()}catch(e){}
  idx=Math.max(0,idx);
  if(idx>=st.paragraphs.length){TTS.playing=false;TTS.idx=0;TTS.word=0;ttsUpdBtn();return}
  const ws=ttsWords(idx);word=Math.max(0,Math.min(word||0,Math.max(0,ws.length-1)));
  const part=ws.slice(word);
  if(!part.length){ttsSpeak(idx+1,0);return}
  const starts=[];let c=0;part.forEach(w=>{starts.push(c);c+=w.length+1});
  Object.assign(TTS,{idx,word,base:word,starts,t0:Date.now(),hasB:false,playing:true});
  const u=new SpeechSynthesisUtterance(part.join(' '));u.lang=tlTTS();u.rate=TTS.rate;
  {const v=pickVoice();if(v)u.voice=v}
  u.onboundary=e=>{if(tok!==TTS.tok||(e.name&&e.name!=='word'))return;TTS.hasB=true;let k=0;for(let i=0;i<starts.length;i++){if(starts[i]<=e.charIndex)k=i;else break}TTS.word=TTS.base+k};
  u.onend=()=>{if(tok!==TTS.tok)return;ttsSpeak(idx+1,0)};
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
  const w=ttsCur();TTS.tok++;try{speechSynthesis.cancel()}catch(e){}try{if(TTS.au)TTS.au.pause()}catch(e){}try{if(TTS.fau)TTS.fau.pause()}catch(e){}TTS.fileOn=false;
  TTS.playing=false;TTS.word=w;ttsUpdBtn();
}
function ttsStop(){TTS.tok++;try{if(ttsOK())speechSynthesis.cancel()}catch(e){}try{if(TTS.au)TTS.au.pause()}catch(e){}try{if(TTS.fau)TTS.fau.pause()}catch(e){}TTS.fileOn=false;TTS.gemOn=false;TTS.playing=false;TTS.idx=0;TTS.word=0;ttsUpdBtn()}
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
  if(TTS.au&&TTS.gemOn){TTS.au.playbackRate=TTS.pr;return}
  if(TTS.playing)ttsSpeak(TTS.idx,ttsCur())}
/* ---- audio ya grabado de cada lectura de la ruta (sin IA, voz natural a velocidad normal) ---- */
const RDA={};
const rdaKey=st=>{const P=st&&st.path;return P?TL()+'/'+(P.exam?P.lv+'_X':P.lv+'_'+P.i):''};
const rdaHas=st=>{const k=rdaKey(st);return !!(k&&RDA[k])};
async function rdaLoad(st){const k=rdaKey(st);if(!k)return null;if(k in RDA)return RDA[k];
  try{const r=await fetch('content/audio/rd/'+k+'.json?'+LIBCV);if(!r.ok){RDA[k]=null;return null}const j=await r.json();j.src='content/audio/rd/'+k+'.m4a?'+LIBCV;RDA[k]=j;try{ttsUpdBtn()}catch(e){}return j}catch(e){return null}}
function ttsFile(M,idx,word){
  const st=ttsSt();if(!st)return;
  TTS.tok++;const tok=TTS.tok;try{speechSynthesis.cancel()}catch(e){}try{if(TTS.au)TTS.au.pause()}catch(e){}
  idx=Math.max(0,idx);
  if(idx>=st.paragraphs.length){TTS.playing=false;TTS.fileOn=false;TTS.idx=0;TTS.word=0;try{if(TTS.fau)TTS.fau.pause()}catch(e){}ttsUpdBtn();return}
  const ws=ttsWords(idx);word=Math.max(0,Math.min(word||0,Math.max(0,ws.length-1)));
  const a=M.t[idx]||0,b=(M.t[idx+1]!=null?M.t[idx+1]-.5:M.d);
  if(!TTS.fau){TTS.fau=new Audio();TTS.fau.preservesPitch=true;TTS.fau.preload='auto'}
  const au=TTS.fau;if(!au.src||au.dataset.k!==M.src){au.src=M.src;au.dataset.k=M.src}
  Object.assign(TTS,{idx,word,playing:true,fileOn:true,gemOn:false,fm:M});
  au.playbackRate=TTS.pr||1;au.volume=vol();
  const go=()=>{if(tok!==TTS.tok)return;try{au.currentTime=a+(word/Math.max(1,ws.length))*Math.max(0,b-a)}catch(e){}au.play().then(()=>ttsUpdBtn()).catch(()=>{if(tok===TTS.tok){TTS.playing=false;TTS.fileOn=false;ttsUpdBtn();toast('No se pudo reproducir el audio')}})};
  au.ontimeupdate=()=>{if(tok!==TTS.tok)return;let k=0;for(let i=0;i<M.t.length;i++){if(M.t[i]<=au.currentTime+.05)k=i;else break}if(k!==TTS.idx){TTS.idx=k;TTS.word=0;ttsUpdBtn()}};
  au.onended=()=>{if(tok!==TTS.tok)return;TTS.playing=false;TTS.fileOn=false;TTS.idx=0;TTS.word=0;ttsUpdBtn()};
  au.onerror=()=>{if(tok!==TTS.tok)return;TTS.playing=false;TTS.fileOn=false;RDA[rdaKey(st)]=null;ttsUpdBtn();toast('Audio no disponible; uso la voz del dispositivo');ttsSpeak(idx,word)};
  ttsUpdBtn();if(au.readyState>=1)go();else{au.onloadedmetadata=go;try{au.load()}catch(e){}}
}
{const _ts=ttsSpeak;ttsSpeak=function(idx,word){const st=ttsSt(),k=rdaKey(st);
  if(k&&RDA[k])return ttsFile(RDA[k],idx,word);
  if(k&&!(k in RDA)){TTS.playing=true;ttsUpdBtn();rdaLoad(st).then(()=>{if(TTS.playing)ttsSpeak(idx,word)});return}
  return _ts.apply(this,arguments)}}
{const _rr=renderReading;renderReading=function(){try{rdaLoad(ttsSt())}catch(e){}return _rr.apply(this,arguments)}}
async function ttsSpeakGem(idx,word){
  const st=ttsSt();if(!st)return;
  TTS.tok++;const tok=TTS.tok;try{speechSynthesis.cancel()}catch(e){}try{if(TTS.au)TTS.au.pause()}catch(e){}
  idx=Math.max(0,idx);
  if(idx>=st.paragraphs.length){TTS.playing=false;TTS.gemOn=false;TTS.idx=0;TTS.word=0;ttsUpdBtn();return}
  const ws=ttsWords(idx);word=Math.max(0,Math.min(word||0,Math.max(0,ws.length-1)));
  Object.assign(TTS,{idx,word,playing:true,gemOn:true});ttsUpdBtn();
  const stEl=$(window._rmst?'rm-ttst':'r-ttsst');if(stEl)stEl.textContent='⏳ Generando voz natural del párrafo '+(idx+1)+'...';
  try{
    const url=await gemAudioUrl(st.paragraphs[idx],RD_STYLE);
    if(tok!==TTS.tok)return;
    if(!TTS.au){TTS.au=new Audio();TTS.au.preservesPitch=true}
    const au=TTS.au;au.src=url;au.playbackRate=TTS.pr||1;
    au.onended=()=>{if(tok===TTS.tok)ttsSpeakGem(idx+1,0)};
    await new Promise((r,rj)=>{if(au.readyState>=1)return r();au.onloadedmetadata=()=>r();au.onerror=()=>rj(new Error('no se pudo cargar el audio'));setTimeout(()=>rj(new Error('tiempo agotado')),15000)});
    if(tok!==TTS.tok)return;
    if(word&&isFinite(au.duration))au.currentTime=word/ws.length*au.duration;
    await au.play();ttsUpdBtn();
    if(st.paragraphs[idx+1])gemPrefetch(st.paragraphs[idx+1],RD_STYLE);
  }catch(e){
    if(tok!==TTS.tok)return;
    TTS.noGem=true;TTS.gemOn=false;toast('Voz natural no disponible ('+errText(e)+'). Uso la voz del navegador.');ttsSpeak(idx,word);
  }
}


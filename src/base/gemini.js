/* ===================== v45.48: recordar la pestaña, seguir sonando en segundo plano ===================== */
(function(){const o=show,OKV=['home','search','vocab','reading','writing','learn','progress','listening','settings','favs','test','use','speak'];
  const T0=Date.now();window.show=function(v){const r=o.apply(this,arguments);try{if(OKV.includes(v)&&Date.now()-T0>2500)localStorage.setItem('sf_view',JSON.stringify({v,t:Date.now()}))}catch(e){}return r}})();
setTimeout(()=>{try{if(!S.onboarded)return;const j=JSON.parse(localStorage.getItem('sf_view')||'null');if(!j||Date.now()-j.t>8*3600e3||j.v==='home')return;
  const cur0=document.querySelector('section[id^="v-"]:not(.hide)');if(cur0&&cur0.id!=='v-home')return;show(j.v)}catch(e){}},900);
(function(){let was=null;
  function med(){const l=$('locvid');if(l&&!l.classList.contains('hide')&&l.src)return {p:()=>!l.paused,play:()=>l.play(),pause:()=>l.pause()};
    try{if(typeof ytp!=='undefined'&&ytp&&ytp.getPlayerState)return {p:()=>ytp.getPlayerState()===1,play:()=>ytp.playVideo(),pause:()=>ytp.pauseVideo()}}catch(e){}return null}
  document.addEventListener('visibilitychange',()=>{try{const m=med();if(!m)return;
    if(document.hidden){was=m.p()?Date.now():null;if(was)[300,1200,3000].forEach(t=>setTimeout(()=>{if(document.hidden&&was&&!m.p())try{m.play()}catch(e){}},t))}
    else{was=null}}catch(e){}});
  try{if('mediaSession' in navigator){const m=()=>med();navigator.mediaSession.setActionHandler('play',()=>{const x=m();x&&x.play()});navigator.mediaSession.setActionHandler('pause',()=>{const x=m();x&&x.pause()});
    setInterval(()=>{try{const x=m();if(x&&x.p()&&cur&&cur.title){navigator.mediaSession.metadata=new MediaMetadata({title:cleanTitle?cleanTitle(cur.title):cur.title,artist:'ShadowFlow'});navigator.mediaSession.playbackState='playing'}}catch(e){}},4000)}}catch(e){}
})();

setTimeout(()=>{try{if(!S.gkey)wPing()}catch(e){}},1200);
setInterval(()=>{try{if(!S.gkey&&!document.hidden)wPing()}catch(e){}},30*60000);
/* ===================== 16. NIVEL GLOBAL (B1/B2/C1) ===================== */
function lvPickSync(){document.querySelectorAll('.lvpick button').forEach(b=>{const on=b.textContent===S.level;b.classList.toggle('sel',on);b.setAttribute('aria-pressed',on)})}
function syncLevels(){lvPickSync();['w-level','r-level','l-level','p-level','h-level'].forEach(id=>{const e=$(id);if(e){e.value=S.level;if(e.classList.contains('lvsel'))lvColor(e)}})}
function setLevel(l){
  if(['A1','A2','B1','B2','C1','C2'].includes(l)&&TL()==='en'&&SP.d&&!NV.lk&&!lvIs(l,tyCy())){const s=spS(),b=GL_B[l][0],id=(s.cyb||{})[b]||pfCy()[GL_B[l][1]].id;s.tcy=s.cy0=id;s.lv=l;delete s.xs;SP.xs=null;SP.pfs=null;setTimeout(()=>{if(NV.v==='speak'&&SP.v==='home')renderSpeak()},0)}
  if(!['A1','A2','B1','B2','C1','C2'].includes(l))return;
  S.level=l;S.wr.level=l;S.rd.level=l;save();syncLevels();try{wrLvFix()}catch(e){}
  if(typeof wrCount==='function')wrCount();
  buildChunks();
  if(cur&&mode!=='read'&&chunks.length)setMode(mode);
  if($('l-qs')&&!$('ex-listen').classList.contains('hide'))renderExL();
}

/* ===================== 17. GEMINI GENÉRICO (texto / audio / chat) ===================== */
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const nwords=t=>(String(t).trim().match(/\S+/g)||[]).length;
const mmss=s=>{s=Math.max(0,Math.floor(s));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
function errText(e){if(e instanceof SyntaxError)return 'la IA respondió incompleto, vuelve a intentarlo';return e&&e.message==='NOKEY'?'Agrega tu API Key de Google Gemini en ⚙.':(e&&e.message)||String(e)}
async function gemText(system,contents,o){
  o=o||{};
  if(!hasG())throw new Error('NOKEY');
  const model=S.gmodel||'gemini-3.5-flash-lite';
  const gc={maxOutputTokens:(o.maxTok||2000)+(/gemini-2\.5-flash/.test(model)?0:3000),temperature:o.temp===undefined?0.5:o.temp};
  if(/gemini-2\.5-flash/.test(model))gc.thinkingConfig={thinkingBudget:0};
  const j=await gemRequest(model,{systemInstruction:{parts:[{text:system}]},contents,generationConfig:gc},o.ms||90000);
  const c=j.candidates&&j.candidates[0];
  if(!c)throw new Error(j.promptFeedback&&j.promptFeedback.blockReason?'Gemini bloqueó la petición ('+j.promptFeedback.blockReason+').':'Gemini no devolvió respuesta. Pulsa de nuevo.');
  const t=((c.content&&c.content.parts)||[]).map(x=>x.text||'').join('');
  if(c.finishReason==='MAX_TOKENS'&&!t.trim())throw new Error('La respuesta de la IA se cortó. Pulsa de nuevo.');
  return t;
}
function mdLite(t){
  return String(t).split('\n').map(l=>{
    if(!l.trim())return '<div style="height:6px"></div>';
    let pre='',head=false,m;
    if(m=l.match(/^\s*#{1,4}\s+(.*)$/)){l=m[1];head=true}
    else if(m=l.match(/^\s*[*\-•]\s+(.*)$/)){l=m[1];pre='• '}
    else if(m=l.match(/^\s*(\d+)[.)]\s+(.*)$/)){pre=m[1]+'. ';l=m[2]}
    const seg=l.split('**').map((x,i)=>{const w=wordify(x.replace(/[*`]/g,''));return i%2?'<b>'+w+'</b>':w}).join('');
    return '<div'+(head?' class="mdh"':'')+'>'+pre+(head?'<b>'+seg+'</b>':seg)+'</div>';
  }).join('');
}


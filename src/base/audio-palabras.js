/* ===== Audio integrado: ~30.000 palabras + todo el curso, en audio/*.bin (se guarda en el dispositivo) ===== */
const PKV='v23',PKBASE='audio/',PACK={},PKU=new Map();
const pkLetter=w=>{const c=(w||'')[0]||'';return /[a-z]/.test(c)?c:'_'};
const pkNorm=t=>String(t||'').toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim();
function pkParse(buf){const n=new DataView(buf).getUint32(0,true);return {idx:JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,n))),buf,off:4+n}}
function pkLoad(l){
  if(PACK[l])return PACK[l];
  PACK[l]=(async()=>{
    let buf=null;
    try{await idbReady;if(IDB.ok){const b=await idbGet('blob','pk:'+PKV+':'+l);if(b)buf=b instanceof ArrayBuffer?b:await new Response(b).arrayBuffer()}}catch(e){}
    if(!buf||buf.byteLength<8){const r=await fetch(PKBASE+l+'.bin?'+PKV);if(!r.ok)throw new Error('pack '+r.status);buf=await r.arrayBuffer();try{if(IDB.ok)idbPut('blob','pk:'+PKV+':'+l,new Blob([buf])).catch(()=>{})}catch(e){}}
    return pkParse(buf);
  })();
  PACK[l].catch(()=>{setTimeout(()=>{delete PACK[l]},15000)});
  return PACK[l];
}
async function pkUrl(t){
  const k=pkNorm(t);if(!k)return '';const l=isWord(k)?pkLetter(k):'frases';const key=l+'|'+k;
  if(PKU.has(key))return PKU.get(key);
  try{const P=await pkLoad(l);let e=P.idx[k];if(!e&&l==='frases')e=P.idx[k.replace(/[.!?]+$/,'')];if(!e)return '';
    const u=URL.createObjectURL(new Blob([new Uint8Array(P.buf,P.off+e[0],e[1])],{type:'audio/mpeg'}));PKU.set(key,u);return u}catch(e){return ''}
}
function pkHas(t){const k=pkNorm(t),l=isWord(k)?pkLetter(k):'frases';return PACK[l]&&PACK[l].then?PACK[l].then(P=>!!P.idx[k]).catch(()=>false):Promise.resolve(false)}
const hasVoices=()=>{try{return (speechSynthesis.getVoices()||[]).some(v=>/^en/i.test(v.lang))}catch(e){return false}};
function pkWarm(texts){const ls=new Set();(texts||[]).forEach(t=>{const k=pkNorm(t);if(!k)return;if(isWord(k))ls.add(pkLetter(k));else{ls.add('frases');uniqWords(k).forEach(w=>ls.add(pkLetter(w)))}});ls.forEach(l=>pkLoad(l).catch(()=>{}))}
let pkAllDone=false;
async function pkAll(){if(pkAllDone)return;pkAllDone=true;for(const l of ['frases'].concat('abcdefghijklmnopqrstuvwxyz'.split(''))){try{await pkLoad(l)}catch(e){}await sleep(300)}}
async function sayChain(t,rate,tok){
  const ws=uniqWords(t).length?String(t).toLowerCase().match(/[a-z][a-z'’-]*/g):[];
  for(const w of ws){if(tok!==sayTok)return;const u=await pkUrl(clean(w));if(!u)continue;await new Promise(res=>{const a=auEl('say',u);sayAudio=a;a.playbackRate=sayR(rate);a.volume=vol();a.onended=res;a.onerror=res;a.play().catch(res);setTimeout(res,2500)});await sleep(40)}
}
function prefetchSay(t){t=String(t||'').trim();if(!t)return;pkWarm([t]);if(isWord(t))libQueue([t],true);else gemPrefetch(t)}
/* v40: voz gratis de Google Translate para los demás idiomas. Suena al instante si ya se precargó; si falla, voz del dispositivo. */
const GT={fail:0,mem:new Map()};
function gtLang(){const c=tlCode();return c==='zh'?'zh-CN':c}
function gtChunks(t){const out=[];let s=String(t).replace(/\s+/g,' ').trim();while(s.length>180){let i=Math.max(s.lastIndexOf('. ',180),s.lastIndexOf('? ',180),s.lastIndexOf('! ',180),s.lastIndexOf('。',180));if(i<60)i=s.lastIndexOf(', ',180);if(i<60)i=s.lastIndexOf(' ',180);if(i<20)i=180;out.push(s.slice(0,i+1).trim());s=s.slice(i+1).trim()}if(s)out.push(s);return out}
function gtUrl(q,l){return 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl='+encodeURIComponent(l||gtLang())+'&q='+encodeURIComponent(q)}
function gtAudio(q,l){l=l||gtLang();const k=l+'|'+q.toLowerCase();let a=GT.mem.get(k);if(a&&!a.error)return a;
  a=new Audio();try{a.referrerPolicy='no-referrer'}catch(e){}a.preload='auto';a.src=gtUrl(q,l);
  idbReady.then(()=>IDB.ok&&idbGet('blob','gt:'+k)).then(b=>{if(b&&a.readyState<3){const u=URL.createObjectURL(b);a.src=u;a.load()}}).catch(()=>{});
  GT.mem.set(k,a);if(GT.mem.size>300)GT.mem.delete(GT.mem.keys().next().value);
  if(workerBase())setTimeout(()=>{idbReady.then(()=>IDB.ok&&idbGet('blob','gt:'+k)).then(b=>{if(b)return;return fetch(W(gtUrl(q,l))).then(r=>r.ok&&/audio/.test(r.headers.get('content-type')||'')?r.blob():null).then(b2=>{if(b2&&b2.size>200)idbPut('blob','gt:'+k,b2).catch(()=>{})})}).catch(()=>{})},400);
  return a}
function gtWarm(t){if(window._tlx)tpUrl(t).catch(()=>{});if(!window._tlx||GT.fail>=3)return;t=String(t||'').trim();if(t&&t.length<=180)gtAudio(t)}
/* v40.1: paquetes de audio propios por idioma (Piper), como el inglés: suenan al instante sin internet. */
const TPK={man:{},pk:{},u:new Map()};
function tpBucket(w){let h=0;for(const ch of w)h=(Math.imul(h,31)+ch.codePointAt(0))>>>0;return h%32}
function tpMan(c){if(TPK.man[c]!==undefined)return TPK.man[c];TPK.man[c]=fetch('audio/'+c+'/manifest.json?'+Date.now()).then(r=>r.ok?r.json():null).catch(()=>null);return TPK.man[c]}
function tpLoad(c,b){const key=c+':'+b;if(TPK.pk[key])return TPK.pk[key];
  TPK.pk[key]=(async()=>{const m=await tpMan(c);if(!m)return null;const id='tp:'+c+':'+m.v+':'+b;let buf=null;
    try{await idbReady;if(IDB.ok){const x=await idbGet('blob',id);if(x)buf=x instanceof ArrayBuffer?x:await new Response(x).arrayBuffer()}}catch(e){}
    if(!buf||buf.byteLength<8){const r=await fetch('audio/'+c+'/'+String(b).padStart(2,'0')+'.bin?'+m.v);if(!r.ok)return null;buf=await r.arrayBuffer();try{if(IDB.ok)idbPut('blob',id,new Blob([buf])).catch(()=>{})}catch(e){}}
    return pkParse(buf)})();
  TPK.pk[key].catch(()=>{delete TPK.pk[key]});return TPK.pk[key]}
async function tpUrl(t){const c=tlCode(),k=clean(t);if(!k||k.length>24||/\s/.test(k))return '';const key=c+'|'+k;if(TPK.u.has(key))return TPK.u.get(key);
  const P=await tpLoad(c,tpBucket(k)).catch(()=>null);if(!P)return '';const e=P.idx[k];if(!e)return '';
  const u=URL.createObjectURL(new Blob([new Uint8Array(P.buf,P.off+e[0],e[1])],{type:'audio/mpeg'}));TPK.u.set(key,u);return u}
let tpRun='';
function tpAll(){if(!window._tlx)return;const c=tlCode();if(tpRun===c)return;tpRun=c;tpMan(c).then(async m=>{if(!m){tpRun='';return}for(let b=0;b<32;b++){if(tlCode()!==c){tpRun='';return}await tpLoad(c,b).catch(()=>{});await sleep(200)}})}
setTimeout(tpAll,9000);
async function gtSay(t,rate,tok){
  if(GT.fail>=3){sayBrowser(t,rate);return}
  if(!/\s/.test(t)){const u=await Promise.race([tpUrl(t),sleep(700).then(()=>'')]);if(u&&tok===sayTok){const a=auEl('say',u);sayAudio=a;a.playbackRate=sayR(rate);a.volume=vol();a.play().catch(()=>{if(tok===sayTok)sayBrowser(t,rate)});return}if(tok!==sayTok)return}
  const parts=gtChunks(t);
  for(let i=0;i<parts.length;i++){
    if(tok!==sayTok)return;const a=gtAudio(parts[i]);if(i+1<parts.length)gtAudio(parts[i+1]);
    try{a.currentTime=0}catch(e){}a.playbackRate=sayR(rate);a.volume=vol();sayAudio=a;
    const ok=await Promise.race([a.play().then(()=>true).catch(()=>false),sleep(a.readyState>=3?800:2500).then(()=>false)]);
    if(!ok){try{a.pause()}catch(e){}GT.mem.delete(gtLang()+'|'+parts[i].toLowerCase());GT.fail++;if(tok===sayTok&&!i)sayBrowser(t,rate);return}
    GT.fail=0;await new Promise(res=>{a.onended=res;a.onerror=res;a.onpause=()=>{if(tok!==sayTok)res()};setTimeout(res,30000)});
  }
}
/* ---- una sola voz: lo de las clases está grabado por el mismo narrador (tools/aula_audio.py) ---- */
const AUV='8',AUN=512,AULA={},AUU=new Map();
function auB(w){let h=0;for(const ch of w)h=(Math.imul(h,31)+ch.codePointAt(0))>>>0;return h%AUN}   /* 512 paquetes de unos 300 KB: el primer toque suena rápido */
const inAula=()=>{const e=$('v-learn');return !!e&&!e.classList.contains('hide')};
function auLoad(b){if(AULA[b])return AULA[b];
  AULA[b]=(async()=>{const id='au:'+AUV+':'+b;let buf=null;
    try{await idbReady;if(IDB.ok){const x=await idbGet('blob',id);if(x)buf=x instanceof ArrayBuffer?x:await new Response(x).arrayBuffer()}}catch(e){}
    if(!buf||buf.byteLength<8){const r=await fetch('audio/aula/'+String(b).padStart(3,'0')+'.bin?'+AUV);if(!r.ok)throw new Error('aula '+r.status);buf=await r.arrayBuffer();try{if(IDB.ok)idbPut('blob',id,new Blob([buf])).catch(()=>{})}catch(e){}}
    return pkParse(buf)})();
  AULA[b].catch(()=>{setTimeout(()=>{delete AULA[b]},15000)});return AULA[b]}
/* al subir AUV se borran una vez los paquetes viejos guardados en el aparato */
setTimeout(()=>{try{if(localStorage.getItem('sf_auv')===AUV)return;idbReady.then(()=>IDB.ok&&idbReq('blob','readwrite',st=>{const r=st.openKeyCursor(IDBKeyRange.bound('au:','au:\uffff'));r.onsuccess=()=>{const c=r.result;if(!c)return;if(!String(c.key).startsWith('au:'+AUV+':'))st.delete(c.key);c.continue()}})).then(()=>localStorage.setItem('sf_auv',AUV)).catch(()=>{})}catch(e){}},12000);
async function auUrl(t){const k=pkNorm(String(t).replace(/…/g,''));if(!k)return '';if(AUU.has(k))return AUU.get(k);
  try{const P=await auLoad(auB(k)),e=P.idx[k];if(!e)return '';const u=URL.createObjectURL(new Blob([new Uint8Array(P.buf,P.off+e[0],e[1])],{type:'audio/mpeg'}));AUU.set(k,u);return u}catch(e){return ''}}
/* Cada texto suena SIEMPRE con la misma voz: la grabación incluida o, si no la hay, la del aparato. Nada que se descargue después la reemplaza. */
async function fixedUrl(t){
  if(inAula()){const u=await auUrl(t);if(u)return u}
  const w=String(t).trim().replace(/[.!?,]+$/,''),u=await pkUrl(isWord(w)?clean(w):t);if(u)return u;
  return auUrl(t)}
async function say(t,rate){
  t=String(t||'').trim();if(!t)return;
  stopSay();const tok=sayTok,r=sayR(rate);if(window._tlx){gtSay(t,rate,tok);return}
  try{
    const url=await fixedUrl(t);
    if(tok!==sayTok)return;
    if(!url){
      if(!hasVoices())await voicesReady();if(tok!==sayTok)return;
      if(!hasVoices()){/* aparato sin voz en inglés: lo que haya */if(!isWord(t))return sayChain(t,rate,tok);const k=clean(t);await Promise.race([libFetchAudio(k),sleep(3000)]);const u2=await libAudio(k)||dictAudio(k);if(u2&&tok===sayTok){sayAudio=auEl('say',u2);sayAudio.volume=vol();sayAudio.play().catch(()=>{});return}}
      sayBrowser(t,rate);return}
    sayAudio=auEl('say',url);sayAudio.playbackRate=r;sayAudio.volume=vol();
    await sayAudio.play();
  }catch(e){if(tok===sayTok&&(!e||e.name!=='AbortError'&&e.name!=='NotAllowedError'))sayBrowser(t,rate)}
}
/* lo que se ve en una clase se descarga antes de tocarlo */
{const e=$('v-learn');let h;if(e)new MutationObserver(()=>{clearTimeout(h);h=setTimeout(()=>e.querySelectorAll('[data-say],[data-s]').forEach(x=>{const k=pkNorm((x.dataset.say||x.dataset.s||'').replace(/…/g,''));if(k)auLoad(auB(k)).catch(()=>{})}),60)}).observe(e,{childList:true,subtree:true})}
/* las voces del aparato tardan en cargar: se esperan, y la elegida queda fija mientras la app está abierta */
let VWAIT=null;
function voicesReady(){try{if(speechSynthesis.getVoices().length)return Promise.resolve()}catch(e){return Promise.resolve()}
  /* se espera una sola vez (hasta 4 s): hay aparatos que nunca dan la lista */
  return VWAIT=VWAIT||new Promise(ok=>{const t0=Date.now(),f=()=>{let n=0;try{n=speechSynthesis.getVoices().length}catch(e){}if(n||Date.now()-t0>4000)return ok();setTimeout(f,150)};f()})}
try{speechSynthesis.getVoices()}catch(e){}
const VFIX={};
function sayBrowser(t,rate){try{try{if(sayAudio)sayAudio.pause()}catch(e){}const u=new SpeechSynthesisUtterance(t);u.lang=tlTTS();u.volume=vol();u.rate=.85*(rate||+S.vrate||1);const v=pickVoice();if(v){u.voice=v;u.lang=v.lang}speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
function pickVoice(){const c=tlCode(),k='sf_voz_'+c;if(!S.voice&&VFIX[c])return VFIX[c];let v=null;
  if(!S.voice)try{const n=localStorage.getItem(k);if(n)v=(speechSynthesis.getVoices()||[]).find(x=>x.name===n&&x.lang.toLowerCase().startsWith(c))||null}catch(e){}
  if(!v)v=pickVoice0();if(v){VFIX[c]=v;if(!S.voice)try{localStorage.setItem(k,v.name)}catch(e){}}return v}
function pickVoice0(){try{const vs=speechSynthesis.getVoices()||[],en=vs.filter(v=>v.lang&&v.lang.toLowerCase().startsWith(tlCode())),good=/natural|neural|online|premium|enhanced|google/i;return (S.voice&&vs.find(v=>v.name===S.voice))||en.find(v=>/^en[-_]US/i.test(v.lang)&&good.test(v.name))||en.find(v=>good.test(v.name))||en.find(v=>/^en[-_]US/i.test(v.lang))||en[0]||null}catch(e){return null}}


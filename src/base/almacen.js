/* puntos de unión entre módulos: tareas para «Para hoy», aviso de actividad terminada y unión de datos entre equipos */
window.HOY_SRC=[];window.SF_MERGE=[];
function sfDone(d){try{document.dispatchEvent(new CustomEvent('sf:done',{detail:d}))}catch(e){}}
var NO_EXAM=true;
/* ===================== 1. ALMACÉN ===================== */
const KEY='shadowflow_v5';
const DEF={apikey:'',worker:'',aikey:'',aimodel:'claude-haiku-5-5',chunkMin:5,level:'B2',docs:[],learn:{sel:[]},chat:{learn:[],vocab:[]},ex:{name:'',qs:[],ans:[],checked:false,sol:false,trans:false},exq:{},exsaved:{},ghist:[],vhist:[],books:[],libn:0,nat:'es',vol:1,fs:1,wcap:{},gstats:{},pname:'',pav:'🦊',onboarded:false,folders:[],favFolder:'all',resume:{},course:{lv:'',units:{},prog:{},done:{},saved:[],learned:{},view:'map'},sdur:'all',newWords:[],gbest:{},gdeck:'mine',exLoop:false,ttsChosen:false,goal:10,sfx:true,lastVid:null,goalDay:'',wrhist:[],daily:{},tscale:{},ttsEng:'browser',voice:'',vrate:1,ttsModel:'gemini-3.8-flash-lite-tts',gvoiceF:'Kore',gvoiceM:'Puck',rdsaved:[],rdview:'main',lfmt:'dialogue',ltopic:'',wmeta:{},vlv:{},vfil:'all',rvsize:5,rvlv:'all',clozeKey:false,exn:5,extype:'mcq',extab:'read',gkey:'',gmodel:'gemini-3.5-flash-lite',wr:{level:'B2',type:'Essay',words:[],task:'',points:[],useful:[],sample:'',showSample:true,text:'',checked:'',view:false,analysis:null},rd:{level:'B2',topic:'',useSaved:true,story:null,answers:[],graded:false},hist:{wr:[],rd:[]},blocked:{},qd:{day:'',n:0},favs:[],trans:{},cache:{},src:{},off:{},trmap:{},dict:{},vocab:{},phrases:[],cls:[],clTr:{},stats:{xp:0,done:0,day:'',streak:0}};
let S=JSON.parse(JSON.stringify(DEF));
// Rellena lo que falte en los datos (datos viejos, de la nube o de otro idioma) sin tocar lo que ya existe
function sNormFill(t,d){Object.keys(d).forEach(k=>{const dv=d[k],tv=t[k];
  if(Array.isArray(dv)){if(!Array.isArray(tv))t[k]=JSON.parse(JSON.stringify(dv))}
  else if(dv&&typeof dv==='object'){if(!tv||typeof tv!=='object'||Array.isArray(tv))t[k]=JSON.parse(JSON.stringify(dv));else sNormFill(tv,dv)}
  else if(tv==null&&dv!=null)t[k]=dv});return t}
function sNorm(){try{sNormFill(S,DEF);['xp','done','streak'].forEach(k=>{if(typeof S.stats[k]!=='number'||isNaN(S.stats[k]))S.stats[k]=+S.stats[k]||0});if(S.rd.story&&!Array.isArray(S.rd.story.questions))S.rd.story.questions=[];if(S.rd.story&&!Array.isArray(S.rd.story.paragraphs))S.rd.story=null}catch(e){console.warn('sNorm',e)}}
const IS_LOCAL=/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
const DEFAULT_WORKER='https://bold-rice-8d93.xlassd.workers.dev';
try{const o=JSON.parse(localStorage.getItem(KEY)||localStorage.getItem('shadowflow_v2')||'{}');Object.assign(S,o);if(o.level===undefined&&o.wr&&o.wr.level)S.level=o.wr.level;if(o.worker===undefined&&!IS_LOCAL)S.worker=DEFAULT_WORKER}catch(e){}
sNorm();
if(S.gmodel==='gemini-2.5-flash')S.gmodel='gemini-3.5-flash-lite';
if(!S.ttsChosen){S.ttsEng='gemini';if(!S.ttsModel||S.ttsModel==='gemini-3.8-flash-lite-tts')S.ttsModel='gemini-3.8-flash-tts'}
let _st;
const HEAVY=['L','gcls','gexam','gx','gvoc','gexl','cache','dict','wmeta','trmap','exsaved','rdsaved','chat','docs','exq','wrhist','course','ghist'];
const IDB={db:null,ok:false,loaded:false,failed:false,last:{}};
function idbOpen(){return new Promise((res,rej)=>{try{const r=indexedDB.open('shadowflow',1);r.onupgradeneeded=()=>{r.result.createObjectStore('kv');r.result.createObjectStore('blob')};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}catch(e){rej(e)}})}
function idbReq(store,mode,fn){return new Promise((res,rej)=>{const tx=IDB.db.transaction(store,mode),st=tx.objectStore(store);let out;const q=fn(st);if(q)q.onsuccess=()=>{out=q.result};tx.oncomplete=()=>res(out);tx.onerror=tx.onabort=()=>rej(tx.error)})}
const idbGet=(store,k)=>idbReq(store,'readonly',st=>st.get(k));
const idbPut=(store,k,v)=>idbReq(store,'readwrite',st=>st.put(v,k));
const idbDel=(store,k)=>idbReq(store,'readwrite',st=>st.delete(k));
function lightS(){const o={};Object.keys(S).forEach(k=>{if(!HEAVY.includes(k))o[k]=S[k]});return o}
async function persistNow(force){
  clearTimeout(_st);
  if(IDB.ok&&IDB.loaded){
    try{
      for(const k of HEAVY){const js=JSON.stringify(S[k]===undefined?null:S[k]);if(force||IDB.last[k]!==js){await idbPut('kv',k,js);IDB.last[k]=js}}
      localStorage.setItem(KEY,JSON.stringify(lightS()));return true;
    }catch(e){}
  }
  try{localStorage.setItem(KEY,JSON.stringify(S));return true}catch(e){toast('Almacenamiento lleno: limpia caché en ⚙ o exporta tus datos');return false}
}
function save(){clearTimeout(_st);S._mt=Date.now();_st=setTimeout(()=>persistNow(),400);if(typeof acSched==='function')acSched()}
const idbReady=(async()=>{
  if(!('indexedDB' in window)){IDB.failed=true;return}
  try{
    IDB.db=await idbOpen();IDB.ok=true;
    for(const k of HEAVY){
      const js=await idbGet('kv',k);if(js==null)continue;
      let v;try{v=JSON.parse(js)}catch(e){continue}
      if(v==null)continue;
      const mem=S[k];
      if(Array.isArray(v))S[k]=(Array.isArray(mem)&&mem.length)?mem:v;
      else if(typeof v==='object'){const o=Object.assign({},v);if(mem&&typeof mem==='object')Object.keys(mem).forEach(sk=>{const m=mem[sk];if(!(Array.isArray(m)&&!m.length))o[sk]=m});S[k]=o}
    }
    sNorm();IDB.loaded=true;await persistNow(true);
  }catch(e){IDB.failed=true;IDB.ok=false}
})();

/* ===================== 2. UTILIDADES ===================== */
const $=id=>document.getElementById(id);
/* notas siempre sobre 20 */
const n20=p=>Math.round((+p||0)/5)+'/20';
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function decode(s){const t=document.createElement('textarea');t.innerHTML=s;return t.value}
const fmt=s=>{s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function toSec(s){const p=s.replace(',','.').split(':').map(parseFloat);return p.length===3?p[0]*3600+p[1]*60+p[2]:p.length===2?p[0]*60+p[1]:p[0]}
const clean=w=>window._tlx?String(w).toLowerCase().replace(/[’‘]/g,"'").replace(/^[^\p{L}\p{M}\p{N}']+|[^\p{L}\p{M}\p{N}']+$/gu,''):w.toLowerCase().replace(/[’‘]/g,"'").replace(/^[^a-z0-9']+|[^a-z0-9']+$/g,'').replace(/^'+|'+$/g,'');
const nw=w=>w.toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9']/g,'');
function tfetch(url,ms=9000,opt={}){const c=new AbortController();const t=setTimeout(()=>c.abort(),ms);return fetch(url,{...opt,signal:c.signal}).finally(()=>clearTimeout(t))}
async function okText(url,ms){const r=await tfetch(url,ms);if(!r.ok)throw new Error('http '+r.status);return r.text()}
window.SFERR=[];function sfErr(msg,src){try{const m=String(msg||'').slice(0,200);if(/ResizeObserver|Script error|NetworkError|Failed to fetch|Load failed|AbortError|The play\(\) request|NotAllowedError|interrupted by|youtube|gsi|firebase/i.test(m+(src||'')))return;SFERR.push({t:Date.now(),m,src:String(src||'').slice(0,160),v:document.title});SFERR=SFERR.slice(-20);try{localStorage.setItem('sf_errlog',JSON.stringify(SFERR))}catch(e){}
  if(Date.now()-(window._errT||0)>4000){window._errT=Date.now();toast('⚠ Algo falló. Vuelve a intentarlo; si se repite, recarga la app.')}}catch(e){}}
window.addEventListener('error',e=>sfErr(e.message,(e.filename||'')+':'+(e.lineno||'')));
window.addEventListener('unhandledrejection',e=>{const r=e.reason;sfErr(r&&r.message||r,r&&r.stack&&r.stack.split('\n')[1])});
let _tt;function toast(m){const e=$('toast');e.textContent=m;e.classList.remove('hide');clearTimeout(_tt);_tt=setTimeout(()=>e.classList.add('hide'),2200)}
function shuffle(a){a=a.slice();for(let n=0;n<5;n++){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}if(a.length<2||a.some((x,i)=>x!==i))break}return a}
let sayTok=0;
const isWord=t=>/^[A-Za-z][A-Za-z'’-]*$/.test(String(t).trim());
const dictAudio=k=>{const d=S.dict[k];if(!d||!d.audio)return '';return d.audio.startsWith('//')?'https:'+d.audio:d.audio};
/* iPhone solo deja sonar sin toque a un reproductor que ya sonó con un toque: se usa siempre el mismo por función y se desbloquea en el primer toque */
const AUEL={},AU_SIL='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
function auEl(k,src){let a=AUEL[k];if(!a)a=AUEL[k]=new Audio();else{['onended','onerror','onpause','onplay','ontimeupdate','onloadedmetadata'].forEach(p=>a[p]=null);a.pause()}a._s=a._hi=undefined;a.preservesPitch=true;a.src=src;a.playbackRate=1;return a}
{const f=()=>{['click','touchend'].forEach(e=>document.removeEventListener(e,f,true));['say','ej'].forEach(k=>{if(AUEL[k])return;const a=auEl(k,AU_SIL),p=a.play();if(p)p.then(()=>{if(a.src===AU_SIL)a.pause()}).catch(()=>{})})};['click','touchend'].forEach(e=>document.addEventListener(e,f,true))}
function stopSay(){sayTok++;try{if(sayAudio){sayAudio.pause();sayAudio.onended=null}}catch(e){}try{speechSynthesis.cancel()}catch(e){}}
const vol=()=>S.vol==null?1:Math.max(0,Math.min(1,+S.vol));
const sayR=r=>(r||+S.vrate||1)*0.85; /* voz clara y natural, sin correr: 15 % más pausada que la grabación */
const AWARM=new Map();
function warmAudio(a){if(!a||AWARM.has(a))return;try{const x=new Audio();x.preload='auto';x.src=a;AWARM.set(a,x);if(AWARM.size>60)AWARM.delete(AWARM.keys().next().value)}catch(e){}}
const gemKey=(t,style)=>'v2|'+(S.ttsModel||'')+'|'+(S.gvoiceF||'Kore')+'|'+(style||'')+'|'+t;
async function gemCachedUrl(t){const key=gemKey(t);if(sayCache.has(key))return sayCache.get(key);try{await idbReady;if(IDB.ok){const b=await Promise.race([idbGet('blob','tts:'+key),sleep(350).then(()=>null)]);if(b){const u=URL.createObjectURL(b);sayCache.set(key,u);return u}}}catch(e){}return ''}
/* Biblioteca de pronunciación: cada palabra se descarga UNA vez (grabación humana) y queda guardada en el dispositivo. */
const WAU=new Map(),libSeen=new Set(),LIBQ=[];let libRun=0;
const uniqWords=t=>[...new Set((String(t||'').toLowerCase().match(/[a-z][a-z'’-]*/g)||[]).map(clean).filter(w=>w.length>1))];
async function libAudio(k){if(WAU.has(k))return WAU.get(k);try{await idbReady;if(IDB.ok){const b=await Promise.race([idbGet('blob','wa:'+k),sleep(350).then(()=>null)]);if(b&&b.size>300){const u=URL.createObjectURL(b);WAU.set(k,u);return u}}}catch(e){}return ''}
async function libFetchAudio(k){
  if(WAU.has(k))return true;
  if(S.dict[k]===undefined){try{await fetchWord(k)}catch(e){}}
  const a=dictAudio(k);if(!a)return false;
  let b=null;for(const u of [a].concat(workerBase()?[W(a)]:[])){try{const r=await tfetch(u,9000);if(r.ok){const x=await r.blob();if(x.size>300&&!/text|json|html/.test(x.type)){b=x;break}}}catch(e){}}
  if(!b){warmAudio(a);return false}
  try{if(IDB.ok)await idbPut('blob','wa:'+k,b)}catch(e){}
  WAU.set(k,URL.createObjectURL(b));S.libn=(S.libn||0)+1;return true;
}
function libQueue(list,front){let add=0;(list||[]).forEach(w=>{const k=clean(String(w||''));if(!k||k.length<2||!isWord(k)||libSeen.has(k)||WAU.has(k))return;libSeen.add(k);front?LIBQ.unshift(k):LIBQ.push(k);add++});if(add)libKick()}
async function libKick(){if(libRun>=2)return;libRun++;try{while(LIBQ.length){const k=LIBQ.shift();if(await libAudio(k))continue;await libFetchAudio(k);await sleep(120)}}catch(e){}finally{libRun--}}
function libAll(){const ws=Object.keys(S.vocab).concat(S.course.saved.map(x=>x.w),S.phrases.flatMap(p=>uniqWords(p.t)));libSeen.clear();libQueue(ws);toast('⬇ Guardando la pronunciación de '+LIBQ.length+' palabras en segundo plano...')}

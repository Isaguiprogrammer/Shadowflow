/* ===================== 5. FUENTES DE SUBTÍTULOS ===================== */
const PROXIES=[u=>'https://corsproxy.io/?url='+encodeURIComponent(u),u=>'https://api.allorigins.win/raw?url='+encodeURIComponent(u),u=>'https://api.codetabs.com/v1/proxy?quest='+encodeURIComponent(u)];
const INV=['https://inv.nadeko.net','https://yewtu.be','https://invidious.nerdvpn.net','https://invidious.f5.si','https://iv.melmac.space'];
const PIPED=['https://pipedapi.kavin.rocks','https://pipedapi.adminforge.de','https://api.piped.private.coffee'];
const isEn=c=>String(c||'').toLowerCase().startsWith(tlCode());
const TS=/^\s*(?:\d+:)?\d{1,2}:\d{2}(?:[.,]\d{1,3})?\s*$/;
function parseCues(raw){
  raw=raw.replace(/\r/g,'');
  const re=/((?:\d+:)?\d{1,2}:\d{2}[.,]\d{1,3})\s*-->\s*((?:\d+:)?\d{1,2}:\d{2}[.,]\d{1,3})[^\n]*\n([\s\S]*?)(?=\n\s*\n|$)/g;
  const out=[];let prev=[],m;
  while((m=re.exec(raw))){
    const lines=m[3].split('\n').map(l=>decode(l.replace(/<[^>]+>/g,'')).trim()).filter(Boolean);
    const nl=lines.filter(l=>!prev.includes(l));prev=lines;
    const t=nl.join(' ').trim(),st=toSec(m[1]),e=toSec(m[2]);
    if(t&&e-st>0.05)out.push({s:st,e,t});
  }
  out.forEach((x,i)=>{if(out[i+1]&&x.e>out[i+1].s)x.e=out[i+1].s});
  return out;
}
function parseLRC(txt){
  const out=[];
  txt.split(/\r?\n/).forEach(l=>{
    const ts=[...l.matchAll(/\[(\d+):(\d{2}(?:\.\d+)?)\]/g)];
    const t=l.replace(/\[[^\]]*\]/g,'').trim();
    if(!ts.length||!t)return;
    ts.forEach(m=>out.push({s:+m[1]*60+parseFloat(m[2]),t}));
  });
  out.sort((a,b)=>a.s-b.s);out.forEach((x,i)=>{x.e=out[i+1]?out[i+1].s:x.s+5});
  return out;
}
function parseRaw(raw){
  raw=raw.replace(/\r/g,'').replace(/^\uFEFF/,'').trim();if(!raw)return[];
  if(/\[\d+:\d{2}(\.\d+)?\]/.test(raw)){const a=parseLRC(raw);if(a.length)return a}
  const c=parseCues(raw);if(c.length)return c;
  const L=raw.split('\n').map(x=>x.trim()).filter(Boolean);const a=[];let tmp=null;
  for(const l of L){
    if(TS.test(l)){tmp={s:toSec(l.trim()),t:''};a.push(tmp);continue}
    const mm=l.match(/^((?:\d+:)?\d{1,2}:\d{2})\s+(.+)$/);
    if(mm){tmp={s:toSec(mm[1]),t:mm[2]};a.push(tmp);continue}
    if(tmp)tmp.t+=(tmp.t?' ':'')+l;
  }
  const b=a.filter(x=>x.t);
  if(b.length){b.forEach((x,i)=>{x.e=b[i+1]?b[i+1].s:x.s+4});return b}
  return L.map(t=>({s:null,e:null,t,est:true}));
}
function normEv(ev){
  const a=ev.filter(e=>e.segs).map(e=>{const o={s:e.tStartMs/1000,e:(e.tStartMs+(e.dDurationMs||2000))/1000,t:e.segs.map(g=>g.utf8).join('').replace(/\s+/g,' ').trim()};
    if(e.segs.length>1&&e.segs.some(g=>g.tOffsetMs))o.w=e.segs.map(g=>[Math.round((g.tOffsetMs||0))/1000,g.utf8||'']);return o}).filter(x=>x.t);
  a.forEach((x,i)=>{if(a[i+1]&&x.e>a[i+1].s)x.e=a[i+1].s});
  return a;
}
const OWNER_W='https://bold-rice-8d93.xlassd.workers.dev';
const workerBase=()=>(S.worker||(/^(localhost|127\.0\.0\.1)$/.test(location.hostname)?location.origin:OWNER_W)).replace(/\/+$/,'');
function hasG(){if(!S.gkey&&!(S.wcap&&S.wcap.ts&&Date.now()-S.wcap.ts<36e5)&&!hasG._p){hasG._p=1;setTimeout(()=>{hasG._p=0},30000);try{wPing().then(()=>{try{updChips()}catch(e){}})}catch(e){}}return !!(S.gkey||(S.wcap&&S.wcap.gem))}
function ytOn(){return !!(S.apikey||(S.wcap&&S.wcap.yt))}
const ytU=u=>S.apikey?u+'&key='+encodeURIComponent(S.apikey):W(u);
async function wPing(){const b=workerBase();if(!b)return;try{const r=await tfetch(b+'/?ping=1',5000);const j=await r.json();S.wcap={gem:!!j.gem,yt:!!j.yt,v:j.v||0,ts:Date.now()}}catch(e){if(!(S.wcap&&S.wcap.ts>Date.now()-864e5))S.wcap={}}save()}
function isOwner(){if(/admin/.test(location.hash)){if(S.owner!==true){S.owner=true;save()}try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}return S.owner===true||(S.owner!==false&&!!(S.gkey||S.apikey))}
const W=u=>workerBase()+'/?url='+encodeURIComponent(u);
async function viaWorker(id){
  const body=JSON.stringify({context:{client:{clientName:'ANDROID',clientVersion:'20.10.38',androidSdkVersion:34,hl:'en'}},videoId:id});
  let tr=null,wst=0;
  try{
    const r=await tfetch(W('https://www.youtube.com/youtubei/v1/player?prettyPrint=false'),12000,{method:'POST',headers:{'content-type':'application/json','x-ua':'com.google.android.youtube/20.10.38 (Linux; U; Android 14) gzip'},body});
    if(r.ok){const j=await r.json();tr=j.captions&&j.captions.playerCaptionsTracklistRenderer&&j.captions.playerCaptionsTracklistRenderer.captionTracks}else wst=r.status
  }catch(e){}
  if(!tr){const html=await okText(W('https://www.youtube.com/watch?v='+id),12000);const m=html.match(/"captionTracks":(\[.*?\])/);if(m)tr=JSON.parse(m[1])}
  if(!tr)throw new Error('worker: '+(wst?'HTTP '+wst:'sin pistas'));
  const en=tr.filter(t=>isEn(t.languageCode));const t=en.find(x=>x.kind!=='asr')||en[0];if(!t)throw new Error('worker: sin inglés');
  const j2=JSON.parse(await okText(W(t.baseUrl.replace(/&fmt=[^&]*/,'')+'&fmt=json3'),12000));
  return normEv(j2.events||[]);
}
async function viaInv(inst,id){
  const j=JSON.parse(await okText(inst+'/api/v1/captions/'+id));
  const caps=(j.captions||[]).filter(c=>isEn(c.language_code)||/english/i.test(c.label||''));
  const c=caps.find(x=>!/auto/i.test(x.label||''))||caps[0];if(!c)throw new Error('invidious: sin inglés');
  return parseCues(await okText(c.url.startsWith('http')?c.url:inst+c.url));
}
async function viaPiped(inst,id){
  const j=JSON.parse(await okText(inst+'/streams/'+id));
  const caps=(j.subtitles||[]).filter(c=>isEn(c.code));
  const c=caps.find(x=>!x.autoGenerated)||caps[0];if(!c)throw new Error('piped: sin inglés');
  return parseCues(await okText(c.url));
}
function viaProxy(id){
  const yt='https://www.youtube.com/watch?v='+id;
  return Promise.any(PROXIES.map(async px=>{
    const html=await okText(px(yt),12000);
    const m=html.match(/"captionTracks":(\[.*?\])/);if(!m)throw new Error('proxy: sin pistas');
    const tr=JSON.parse(m[1]).filter(t=>isEn(t.languageCode));
    const t=tr.find(x=>x.kind!=='asr')||tr[0];if(!t)throw new Error('proxy: sin inglés');
    const j=JSON.parse(await okText(px(t.baseUrl.replace(/&fmt=[^&]*/,'')+'&fmt=json3'),12000));
    return normEv(j.events||[]);
  }));
}
const chk=async f=>{const a=await f();if(!a||a.length<2)throw new Error('vacío');return a};
function fetchAuto(id){
  const jobs=[];
  if(workerBase())jobs.push(chk(()=>viaWorker(id)));
  INV.forEach(i=>jobs.push(chk(()=>viaInv(i,id))));
  PIPED.forEach(i=>jobs.push(chk(()=>viaPiped(i,id))));
  jobs.push(chk(()=>viaProxy(id)));
  return Promise.any(jobs);
}
/* estado visible mientras no hay subtítulos: {w:texto,c:se puede cancelar} o {f:motivo} */
const STV={};
function stMsg(id,o){STV[id]=o;if(cur&&cur.id===id&&!subs.length)$('subs').innerHTML=noSubsHtml()}
const isSong=(t,ch)=>/\bofficial\b|lyrics?\b|music video|\bm\/?v\b|karaoke|\bcover\b|remix|\b(ft|feat)\b\.?|slowed|sped up|nightcore|\(audio\)/i.test(t||'')||/vevo$| - topic$/i.test(ch||'')||/^[^-–—|:?]{2,45}\s[-–—]\s[^-–—|:?]{2,50}$/.test(t||'')&&!/english|podcast|learn|lesson|episode|\bted\b|\bbbc\b|news|story|interview|grammar|vocabulary|how to|\bday\b/i.test((t||'')+' '+(ch||''));
/* YouTube y, si es canción, la letra. Si en 4 s no hay nada, la IA empieza sola mientras se sigue buscando: se queda lo primero que llegue. */
const AUT=new Set(),AI_WAIT=4000,hasSrc=id=>!!(S.trans[id]||(S.cache[id]&&S.cache[id].length));
async function autoYT(){
  if(!cur||cur.type!=='yt')return;
  const id=cur.id,here=()=>!!cur&&cur.id===id,live=()=>here()&&!hasSrc(id);
  /* lo guardado puede tardar un instante en cargar al abrir la app */
  if(!IDB.loaded&&!IDB.failed)await Promise.race([idbReady,sleep(3000)]).catch(()=>{});
  if(!here())return;
  if(hasSrc(id)){if(!subs.length)srcShow();return}
  if(AUT.has(id))return;AUT.add(id);
  stMsg(id,{w:'Buscando los subtítulos'});
  try{
    const yt=Promise.race([fetchAuto(id),sleep(12000).then(()=>{throw new Error('tiempo agotado')})]).then(a=>{
      if(hasSrc(id))return;
      if(here()){setSource(a,'los de YouTube');$('srcmsg').textContent=''}
      else{S.cache[id]=a.map(x=>x.w?{s:x.s,e:x.e,t:x.t,w:x.w}:{s:x.s,e:x.e,t:x.t});S.src[id]='los de YouTube';save()} /* ya se fue a otra pantalla: queda guardado igual */
    }).catch(()=>{});
    const ly=(async()=>{await Promise.race([yt,sleep(1200)]);if(!live()||!isSong(cur.title,cur.ch))return;
      if(!TRB.has(id))stMsg(id,{w:'Buscando la letra de la canción'});await waitDur(3500);if(live())await lyricsSearch(true)})().catch(()=>{});
    const all=Promise.all([yt,ly]);
    await Promise.race([all,sleep(AI_WAIT)]);if(!live())return;
    if(!hasG()){await wPing().catch(()=>{});if(!live())return}
    if(!hasG()){await all;if(!live())return}
    await aiTranscribeStudy(true);
  }finally{AUT.delete(id)}
}
async function waitDur(ms){const t0=Date.now();while(!getDur()&&Date.now()-t0<ms)await new Promise(r=>setTimeout(r,250))}
/* letras de canciones (LRCLIB → lyrics.ovh) */
function cleanTitle(t){
  return String(t||'').replace(/[–—]/g,'-').replace(/\(.*?\)|\[.*?\]|【.*?】/g,' ')
    .replace(/\s(?:ft|feat|featuring)\.?\s[^-]*/ig,' ')
    .replace(/official|lyric video|lyrics?|music video|audio|visuali[sz]er|\bvideo\b|\bhd\b|\b4k\b|\bmv\b|slowed|reverb|sped\s*up|speed\s*up|nightcore|daycore|\b8d\b|\+/ig,' ')
    .replace(/[|·•].*$/,' ').replace(/\s+/g,' ').replace(/\s-\s*$/,'').trim();
}
const normWords=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim().split(' ').filter(Boolean);
let LR=[];
const lrcGet=async u=>{const r=await tfetch(u,10000);if(!r.ok)throw new Error('LRCLIB '+r.status);return r.json()};
async function lyricsSearch(auto){
  const q=$('lq').value.trim();if(!q||!cur)return false;const vid=cur.id,gone=()=>!cur||cur.id!==vid||(auto&&hasSrc(vid));
  $('lres').innerHTML='<p class="msg">Buscando letras...</p>';
  const urls=['https://lrclib.net/api/search?q='+encodeURIComponent(q)];
  const m=q.match(/^(.+?)\s+-\s+(.+)$/);
  if(m){
    urls.push('https://lrclib.net/api/search?artist_name='+encodeURIComponent(m[1])+'&track_name='+encodeURIComponent(m[2]));
    urls.push('https://lrclib.net/api/search?artist_name='+encodeURIComponent(m[2])+'&track_name='+encodeURIComponent(m[1]));
  }
  const rs=await Promise.allSettled(urls.map(lrcGet));if(gone())return false;
  const seen=new Set(),all=[];
  rs.forEach(r=>{if(r.status==='fulfilled'&&Array.isArray(r.value))r.value.forEach(x=>{if(!seen.has(x.id)&&(x.syncedLyrics||x.plainLyrics)){seen.add(x.id);all.push(x)}})});
  const d=getDur(),vt=' '+normWords(q+' '+cleanTitle(cur&&cur.title)+' '+(cur&&cur.ch||'')).join(' ')+' ';
  const tOk=x=>{const tw=normWords(cleanTitle(x.trackName));return tw.length>0&&tw.every(w=>vt.includes(w))?1:0};
  all.sort((x,y)=>((!!y.syncedLyrics)-(!!x.syncedLyrics))||(tOk(y)-tOk(x))||(d?Math.abs(x.duration-d)-Math.abs(y.duration-d):0));
  LR=all.slice(0,10);
  if(LR.length){
    $('lres').innerHTML=LR.map((x,i)=>{const dl=d?Math.round(x.duration-d):null;return'<button class="lbtn" data-i="'+i+'">Opción '+(i+1)+' · '+esc(x.artistName)+' – '+esc(x.trackName)+' · '+fmt(x.duration)+(dl===null?'':' · Δ'+(dl>0?'+':'')+dl+'s')+(x.syncedLyrics?' 🕒':' (sin tiempos)')+'</button>'}).join('');
    const b=LR[0];
    if(b.syncedLyrics&&tOk(b)&&(!d||Math.abs(b.duration-d)<=3||(isAltSpeed(cur&&cur.title)&&Math.abs(d/b.duration-1)<0.45))){useLyric(0);return true}
    if(!auto)$('srcmsg').textContent='Elige la opción que suene igual (Δ = diferencia de duración con el video).';
    return false;
  }
  if(m){
    try{
      const r=await tfetch('https://api.lyrics.ovh/v1/'+encodeURIComponent(m[1])+'/'+encodeURIComponent(m[2]),10000);
      const j=await r.json();if(gone())return false;
      if(j.lyrics){
        const ls=j.lyrics.split(/\n+/).map(t=>t.trim()).filter(t=>t&&!/^paroles de la chanson/i.test(t));
        setSource(ls.map(t=>({s:null,e:null,t,est:true})),'Letra sin tiempos (lyrics.ovh): '+m[1]+' – '+m[2]);
        $('lres').innerHTML='';$('srcmsg').textContent='Letra sin tiempos: se repartió según la duración. Calibra con Sincronía.';
        return true;
      }
    }catch(e){}
  }
  $('lres').innerHTML='<p class="msg err">Sin resultados. Prueba "artista - canción" o pega la letra.</p>';
  return false;
}
$('lres').addEventListener('click',e=>{const b=e.target.closest('.lbtn');if(b)useLyric(+b.dataset.i)});
function useLyric(i){
  const x=LR[i];if(!x)return;
  const arr=x.syncedLyrics?parseLRC(x.syncedLyrics):x.plainLyrics.split(/\n+/).map(t=>t.trim()).filter(Boolean).map(t=>({s:null,e:null,t,est:true}));
  setSource(arr,'Letra: '+x.artistName+' – '+x.trackName+' ('+fmt(x.duration)+')');
  document.querySelectorAll('.lbtn').forEach(b=>b.classList.toggle('on',+b.dataset.i===i));
  const d=getDur();
  if(d&&x.syncedLyrics&&isAltSpeed(cur&&cur.title)&&Math.abs(d/x.duration-1)>0.02){setScale(d/x.duration);$('srcmsg').textContent='🐢 Versión '+altTag(cur.title)+': ajusté la letra a la duración del video (×'+(d/x.duration).toFixed(2)+'). Afina con ⏱ Sincronizar si hace falta.';return}
  $('srcmsg').innerHTML=d&&Math.abs(x.duration-d)>3?'⚠ La duración difiere '+Math.round(x.duration-d)+' s: puede ser otra versión. Prueba otra opción, o si es la misma canción más lenta/rápida pulsa <button onclick="autoScale()">⚖ Ajustar a la duración</button>.':'Letra cargada.';
}
/* archivo / pegado */
function loadSubFile(f){if(!f)return;const r=new FileReader();r.onload=()=>{$('raw').value=String(r.result);applyManual()};r.readAsText(f)}
function pasteClip(){
  if(!navigator.clipboard||!navigator.clipboard.readText){$('srcmsg').textContent='Mantén pulsado en el cuadro y elige Pegar.';return}
  navigator.clipboard.readText().then(t=>{$('raw').value=t;applyManual()}).catch(()=>{$('srcmsg').textContent='Permiso denegado: pega manualmente en el cuadro.'});
}
function applyManual(){
  const raw=$('raw').value,arr=parseRaw(raw);
  if(!arr.length){$('srcmsg').textContent='No encontré texto.';return}
  S.trans[cur.id]=raw;S.src[cur.id]='Manual';S.off[cur.id]=0;save();
  setSubs(arr);$('srclabel').textContent='Manual';$('srcmsg').textContent='Aplicado ('+arr.length+' líneas).';
}
function setSource(arr,label){
  const id=cur.id;
  S.cache[id]=arr.map(x=>x.w?{s:x.s,e:x.e,t:x.t,est:x.est,w:x.w}:{s:x.s,e:x.e,t:x.t,est:x.est});S.src[id]=label;delete S.trans[id];S.off[id]=0;delete S.tscale[id];save();
  setSubs(arr);$('srclabel').textContent=label;
  setTimeout(()=>vidLevelEnsure(id,true),500);
  if(S.preNo)delete S.preNo[id];setTimeout(()=>{if(cur&&cur.id===id&&cur.type==='yt')preAuto()},1500);
}


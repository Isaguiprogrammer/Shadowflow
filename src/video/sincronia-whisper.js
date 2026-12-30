/* ===================== Sincronía precisa (palabra por palabra) ===================== */
// YouTube: alinea tus subtítulos con el reconocimiento de voz de YouTube (tiempos reales por palabra).
// Archivos locales: Whisper en tu navegador (se descarga una vez, ~40 MB).
const PRE={busy:false,id:null,pct:0,msg:'',wk:null,ready:false};
const nrmW=w=>String(w).toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]/g,'');
function lev1(a,b){if(Math.abs(a.length-b.length)>1)return false;let i=0,j=0,d=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue}if(++d>1)return false;if(a.length>b.length)i++;else if(b.length>a.length)j++;else{i++;j++}}return d+(a.length-i)+(b.length-j)<=1}
const wEq=(a,b)=>a===b||(a.length>3&&b.length>3&&(a.startsWith(b)||b.startsWith(a)||lev1(a,b)));
function dpAlign(X,Y){ // alineación global con banda (Needleman–Wunsch): devuelve para cada X[i] el índice en Y o -1
  const N=X.length,M=Y.length,out=new Int32Array(N).fill(-1);if(!N||!M)return out;
  const ratio=M/N,B=Math.min(900,Math.max(80,Math.round(Math.max(N,M)*0.12)));
  const LO=new Int32Array(N+1),HI=new Int32Array(N+1);for(let i=0;i<=N;i++){const c=Math.round(i*ratio);LO[i]=Math.max(0,c-B);HI[i]=Math.min(M,c+B)}
  LO[0]=0;HI[N]=M;
  const dir=new Array(N+1);let prev=new Float32Array(HI[0]-LO[0]+1);for(let j=LO[0];j<=HI[0];j++)prev[j-LO[0]]=-j*0.5;dir[0]=new Uint8Array(prev.length).fill(3);
  const sc=(a,b)=>a===b?3:wEq(a,b)?2:-1;
  for(let i=1;i<=N;i++){
    const lo=LO[i],hi=HI[i],plo=LO[i-1],phi=HI[i-1],cur=new Float32Array(hi-lo+1),d=new Uint8Array(hi-lo+1),xi=X[i-1];
    for(let j=lo;j<=hi;j++){
      let best=-1e9,bd=0;
      if(j>0&&j-1>=plo&&j-1<=phi){const v=prev[j-1-plo]+sc(xi,Y[j-1]);if(v>best){best=v;bd=1}}
      if(j>=plo&&j<=phi){const v=prev[j-plo]-1;if(v>best){best=v;bd=2}}
      if(j>lo){const v=cur[j-1-lo]-0.5;if(v>best){best=v;bd=3}}
      if(bd===0){best=-1e9}
      cur[j-lo]=best;d[j-lo]=bd;
    }
    dir[i]=d;prev=cur;
  }
  let i=N,j=M;
  while(i>0&&j>=0){const d=dir[i][j-LO[i]];if(d===1){if(wEq(X[i-1],Y[j-1]))out[i-1]=j-1;i--;j--}else if(d===2)i--;else if(d===3)j--;else break}
  return out;
}
function preAlign(lines,aw,dur){
  // lines: [{t,s0,e0}], aw: [{t,w}] palabras con tiempo absoluto. Devuelve líneas nuevas con a[] o null.
  const A=[],AT=[];aw.forEach(x=>{const n=nrmW(x.w);if(n){A.push(n);AT.push(x.t)}});
  if(A.length<8)return null;
  const toks=[];lines.forEach((x,i)=>String(x.t).split(/\s+/).forEach((w,k)=>toks.push({i,k,n:nrmW(w)})));
  const tm=new Array(toks.length).fill(null);
  const qi=[],S1=[];toks.forEach((t,q)=>{if(t.n){qi.push(q);S1.push(t.n)}});
  const mp=dpAlign(S1,A);let ok=0;const tot=S1.length;
  mp.forEach((j,i)=>{if(j>=0){tm[qi[i]]=AT[j];ok++}});
  const ratio=tot?ok/tot:0;if(ratio<0.35)return {ratio};
  // interpolar entre anclas
  let last=-1;
  for(let q=0;q<toks.length;q++){if(tm[q]==null)continue;if(last>=0&&q-last>1){for(let r=last+1;r<q;r++)tm[r]=tm[last]+(tm[q]-tm[last])*(r-last)/(q-last)}last=q}
  const out=lines.map(x=>({t:x.t,a:null,s:x.s0,e:x.e0}));
  toks.forEach((tk,q)=>{const L=out[tk.i];(L.a=L.a||[])[tk.k]=tm[q]});
  out.forEach(L=>{if(L.a&&L.a.every(v=>v==null))L.a=null;if(L.a){let f=L.a.find(v=>v!=null);for(let k=0;k<L.a.length;k++){if(L.a[k]==null)L.a[k]=f;else f=L.a[k]}L.s=Math.max(0,L.a[0]-0.08)}});
  // líneas sin anclas: repartir entre vecinas
  const D=dur||Math.max(...AT)+3;
  for(let i=0;i<out.length;i++){if(out[i].a)continue;let p=i-1;while(p>=0&&!out[p].a)p--;let n=i+1;while(n<out.length&&!out[n].a)n++;
    const a0=p>=0?out[p].a[out[p].a.length-1]+0.6:0,b0=n<out.length?out[n].s:D;const cnt=n-p-1,k=i-p-1,st=a0+(b0-a0)*k/Math.max(1,cnt),en=a0+(b0-a0)*(k+1)/Math.max(1,cnt);out[i].s=st;out[i].e=en}
  for(let i=0;i<out.length;i++){const L=out[i];if(!L.a)continue;const nx=out[i+1];const lastW=L.a[L.a.length-1];L.e=nx?Math.max(lastW+0.3,Math.min(nx.s,lastW+2.5)):lastW+1.5;if(nx&&L.e>nx.s)L.e=Math.max(L.s+0.2,nx.s)}
  return {ratio,lines:out.map(L=>L.a?{s:L.s,e:L.e,t:L.t,a:L.a.map(v=>Math.round(v*100)/100)}:{s:L.s,e:L.e,t:L.t})};
}
function preApply(res,label){
  const id=cur.id;S.cache[id]=res.lines;S.src[id]=(String(S.src[id]||'Subtítulos').replace(/ · 🎯.*$/,''))+' · 🎯 '+label;delete S.trans[id];S.off[id]=0;delete S.tscale[id];save();
  setSubs(res.lines);$('srclabel').textContent=S.src[id];preUI();
}
const preOn=()=>subs.length&&subs.some(x=>x.a);
function preUI(){
  const b=$('prebtn');if(!b)return;b.classList.toggle('hide',!cur||cur.type==='yt');
  if(PRE.busy&&PRE.id===(cur&&cur.id)){b.textContent='⏳ '+(PRE.msg||'Sincronizando…');b.classList.remove('on');b.disabled=false;return}
  b.textContent=preOn()?'Palabras a tiempo ✓':'Marcar cada palabra a tiempo';b.classList.toggle('on',!!preOn());
}
function evWords(ev){const out=[];(ev||[]).forEach(e=>{if(!e.segs)return;e.segs.forEach(g=>{const t=(e.tStartMs+(g.tOffsetMs||0))/1000;String(g.utf8||'').split(/\s+/).filter(Boolean).forEach((w,k)=>out.push({t:t+k*0.12,w}))})});return out}
async function asrWords(id){
  const pick=tr=>{const t=(tr||[]).find(x=>x.kind==='asr'&&isEn(x.languageCode));if(!t)throw new Error('sin reconocimiento automático');return t.baseUrl.replace(/&fmt=[^&]*/,'')+'&fmt=json3'};
  const jobs=[];
  if(workerBase())jobs.push((async()=>{
    const body=JSON.stringify({context:{client:{clientName:'ANDROID',clientVersion:'20.10.38',androidSdkVersion:34,hl:'en'}},videoId:id});
    let tr=null;try{const r=await tfetch(W('https://www.youtube.com/youtubei/v1/player?prettyPrint=false'),12000,{method:'POST',headers:{'content-type':'application/json','x-ua':'com.google.android.youtube/20.10.38 (Linux; U; Android 14) gzip'},body});if(r.ok){const j=await r.json();tr=j.captions&&j.captions.playerCaptionsTracklistRenderer&&j.captions.playerCaptionsTracklistRenderer.captionTracks}}catch(e){}
    if(!tr){const html=await okText(W('https://www.youtube.com/watch?v='+id),12000);const m=html.match(/"captionTracks":(\[.*?\])/);if(m)tr=JSON.parse(m[1])}
    const j=JSON.parse(await okText(W(pick(tr)),15000));const w=evWords(j.events);if(w.length<8)throw new Error('vacío');return w})());
  jobs.push(Promise.any(PROXIES.map(async px=>{const html=await okText(px('https://www.youtube.com/watch?v='+id),12000);const m=html.match(/"captionTracks":(\[.*?\])/);if(!m)throw new Error('sin pistas');const j=JSON.parse(await okText(px(pick(JSON.parse(m[1]))),15000));const w=evWords(j.events);if(w.length<8)throw new Error('vacío');return w})));
  return Promise.any(jobs);
}
async function preStart(manual){
  if(!cur||!subs.length){if(manual)toast('Primero carga subtítulos o un texto');return}
  if(PRE.busy){if(manual)toast(PRE.msg||'Sincronizando…');return}
  if(cur.type==='yt')return preYT(manual);
  if(cur.type==='file')return preWhisper(manual);
}
async function preYT(manual){
  const id=cur.id;PRE.busy=true;PRE.id=id;PRE.msg='Sincronizando…';preUI();
  try{
    const aw=await asrWords(id);if(!cur||cur.id!==id)return;
    const res=preAlign(subs.map(x=>({t:x.t,s0:x.s0,e0:x.e0})),aw,getDur()||dur);
    if(!res||!res.lines){if(manual)toast('No pude alinear: el audio y los subtítulos no coinciden lo suficiente ('+Math.round(((res&&res.ratio)||0)*100)+'%)');S.preNo=S.preNo||{};S.preNo[id]=Date.now()+2592e6;return}
    preApply(res,'precisa');toast('🎯 Sincronía precisa activada ('+Math.round(res.ratio*100)+'% de palabras con tiempo real)');
  }catch(e){if(manual)toast(cur&&cur.type==='yt'?'Este video no tiene reconocimiento de voz de YouTube para alinear.':'No se pudo sincronizar');S.preNo=S.preNo||{};S.preNo[id]=Date.now()+(/sin reconocimiento/.test([e&&e.message].concat(((e&&e.errors)||[]).map(x=>x.message)).join())?6048e5:36e5)}
  finally{PRE.busy=false;PRE.msg='';preUI()}
}
function preAuto(){if(!cur||cur.type!=='yt'||!subs.length||preOn()||PRE.busy||(S.preNo&&S.preNo[cur.id]>Date.now()))return;preYT(false)}
/* ---- Whisper (archivos locales) ---- */
const WH_MODELS=['onnx-community/whisper-tiny_timestamped','onnx-community/whisper-base_timestamped'];
function whWorker(){
  if(PRE.wk)return PRE.wk;
  const code=`import {pipeline,env} from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.6.1';
env.allowLocalModels=false;let asr=null;
self.onmessage=async e=>{const m=e.data;try{
 if(m.type==='load'){let err=null;
  for(const dev of (m.webgpu?['webgpu','wasm']:['wasm'])){for(const model of m.models){try{
    asr=await pipeline('automatic-speech-recognition',model,{device:dev,dtype:dev==='webgpu'?{encoder_model:'fp32',decoder_model_merged:'q4'}:'q8',progress_callback:p=>{if(p.status==='progress'&&p.total)self.postMessage({type:'dl',file:p.file,loaded:p.loaded,total:p.total})}});
    const t=await asr(new Float32Array(16000),{return_timestamps:'word',language:'en'});
    self.postMessage({type:'ready',dev,model});return}catch(x){err=x;asr=null}}}
  throw err||new Error('no model')}
 if(m.type==='run'){const o=await asr(m.audio,{return_timestamps:'word',language:m.lang||'en'});
  self.postMessage({type:'res',seq:m.seq,off:m.off,ch:(o.chunks||[]).map(c=>[c.text,c.timestamp&&c.timestamp[0]])})}
}catch(x){self.postMessage({type:'err',stage:m.type,msg:String((x&&x.message)||x)})}};`;
  PRE.wk=new Worker(URL.createObjectURL(new Blob([code],{type:'text/javascript'})),{type:'module'});
  return PRE.wk;
}
function whCall(msg,wantType){return new Promise((res,rej)=>{const w=whWorker();const fail=ev=>{w.removeEventListener('message',h);w.removeEventListener('error',fail);try{w.terminate()}catch(e){}PRE.wk=null;PRE.ready=false;rej(new Error('no se pudo cargar Whisper (revisa tu conexión)'))};w.addEventListener('error',fail);const h=e=>{const d=e.data;if(d.type==='dl'){PRE.msg='Descargando Whisper '+Math.round(d.loaded/d.total*100)+'%';preUI();return}
  if(d.type==='err'){w.removeEventListener('message',h);w.removeEventListener('error',fail);rej(new Error(d.msg));return}
  if(d.type===wantType&&(d.seq==null||d.seq===msg.seq)){w.removeEventListener('message',h);w.removeEventListener('error',fail);res(d)}};w.addEventListener('message',h);w.postMessage(msg,msg.audio?[msg.audio.buffer]:[])})}
async function whAudio(){
  const f=curFile||(IDB.ok&&await idbGet('blob','lf:'+cur.id).catch(()=>null));if(!f)throw new Error('No encuentro el archivo: vuelve a abrirlo');
  const buf=await f.arrayBuffer();
  const ac=new (window.AudioContext||window.webkitAudioContext)({sampleRate:16000});
  let ab;try{ab=await ac.decodeAudioData(buf)}finally{try{ac.close()}catch(e){}}
  const n=ab.length,ch=ab.numberOfChannels,out=new Float32Array(n);
  for(let c=0;c<ch;c++){const d=ab.getChannelData(c);for(let i=0;i<n;i++)out[i]+=d[i]/ch}
  return {pcm:out,rate:ab.sampleRate};
}
async function preWhisper(manual){
  const id=cur.id;
  const cached=IDB.ok?await idbGet('blob','wh:'+id).catch(()=>null):null;
  if(cached&&cached.words&&cached.done){return whFinish(id,cached.words,true)}
  if(manual!==true)return;
  const mob=/Android|iPhone|iPad/i.test(navigator.userAgent),d=getDur()||dur||0;
  if(!confirm('🎯 Sincronía precisa con Whisper\n\n• La primera vez descarga el modelo (~40 MB) y queda guardado.\n• Analiza el audio en tu dispositivo: '+(d?'unos '+Math.max(1,Math.round(d/60*(mob?0.6:0.25)))+' min para este archivo':'tarda según la duración')+'.\n• Puedes seguir usando la app mientras tanto.'+(mob&&d>1800?'\n\n⚠ En el celular, archivos de más de 30 min pueden quedarse sin memoria: mejor hazlo en la PC.':'')+'\n\n¿Empezar?'))return;
  PRE.busy=true;PRE.id=id;PRE.msg='Preparando…';preUI();
  try{
    PRE.msg='Cargando Whisper…';preUI();
    if(!PRE.ready){const r=await whCall({type:'load',models:WH_MODELS,webgpu:!!navigator.gpu},'ready');PRE.ready=true;PRE.dev=r.dev}
    PRE.msg='Leyendo el audio…';preUI();
    const {pcm,rate}=await whAudio();const step=30*rate,N=Math.ceil(pcm.length/step);
    const words=(cached&&cached.words)||[];let startK=(cached&&cached.k)||0;
    for(let k=startK;k<N;k++){
      if(!cur||cur.id!==id){await idbPut('blob','wh:'+id,{words,k,done:false}).catch(()=>{});return}
      PRE.msg='Sincronizando '+Math.round(k/N*100)+'%';preUI();
      const a=pcm.slice(k*step,Math.min(pcm.length,(k+1)*step));
      const r=await whCall({type:'run',audio:a,seq:k,off:k*30},'res');
      r.ch.forEach(([txt,t])=>{if(t==null)return;const at=k*30+t;String(txt).trim().split(/\s+/).filter(Boolean).forEach(w=>words.push({t:at,w}))});
      if(k%4===3){await idbPut('blob','wh:'+id,{words,k:k+1,done:false}).catch(()=>{});whFinish(id,words,false,true)}
    }
    await idbPut('blob','wh:'+id,{words,k:N,done:true}).catch(()=>{});
    whFinish(id,words,false);
  }catch(e){toast('⚠ Whisper: '+(e.message||e));console.warn(e)}
  finally{PRE.busy=false;PRE.msg='';preUI()}
}
function whFinish(id,words,fromCache,partial){
  if(!cur||cur.id!==id||!words.length)return;
  const base=subs.length?subs.map(x=>({t:x.t,s0:x.s0,e0:x.e0})):null;
  let res=base&&preAlign(base,words,getDur()||dur);
  if(!res||!res.lines){
    if(partial)return;
    // sin texto o no coincide: usar lo que oyó Whisper como subtítulos
    const lines=[];let curL=null;words.forEach((x,i)=>{const gap=i?x.t-words[i-1].t:0;if(!curL||curL.a.length>=12||gap>1.2||(curL.a.length>=5&&/[.!?]$/.test(words[i-1].w))){curL={t:'',a:[],s:x.t};lines.push(curL)}curL.t+=(curL.t?' ':'')+x.w;curL.a.push(Math.round(x.t*100)/100)});
    lines.forEach((L,i)=>{L.s=Math.max(0,L.a[0]-0.08);const nx=lines[i+1];L.e=nx?nx.a[0]-0.05:L.a[L.a.length-1]+1.5});
    res={ratio:1,lines};
  }
  preApply(res,'Whisper');if(!partial)toast(fromCache?'🎯 Sincronía precisa (guardada)':'🎯 Sincronía precisa lista');
}


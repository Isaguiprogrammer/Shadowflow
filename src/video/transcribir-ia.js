/* ===================== 18. TRANSCRIPCIÓN IA [MM:SS] (audio/video local) ===================== */
let curFile=null,TRS=null,trCancel=false,trBusy=false;
const TR_SYS='You are a precise speech transcription engine.';
const TR_PROMPT='Transcribe this audio clip word for word in the language spoken (usually English). Output ONLY lines in the exact format [MM:SS] text, one line per sentence or short phrase (about 4-12 seconds each). MM:SS is the time since the START of THIS clip when the line begins (the clip starts at [00:00]). No speaker names, no notes, no markdown. If there is no speech, output nothing.';
function bufToB64(buf){const u=new Uint8Array(buf);let s='';const C=0x8000;for(let i=0;i<u.length;i+=C)s+=String.fromCharCode.apply(null,u.subarray(i,i+C));return btoa(s)}
function wavB64(f32,sr){
  const n=f32.length,buf=new ArrayBuffer(44+n*2),v=new DataView(buf);
  const wr=(o,t)=>{for(let i=0;i<t.length;i++)v.setUint8(o+i,t.charCodeAt(i))};
  wr(0,'RIFF');v.setUint32(4,36+n*2,true);wr(8,'WAVE');wr(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);wr(36,'data');v.setUint32(40,n*2,true);
  let o=44;for(let i=0;i<n;i++){const x=Math.max(-1,Math.min(1,f32[i]));v.setInt16(o,x<0?x*0x8000:x*0x7FFF,true);o+=2}
  return bufToB64(buf);
}
async function decodeMono16k(file){
  if(file.size>300*1024*1024)throw new Error('El archivo pesa más de 300 MB. Usa uno más corto o solo el audio.');
  const buf=await file.arrayBuffer();
  const AC=window.AudioContext||window.webkitAudioContext;
  if(!AC)throw new Error('Este navegador no puede decodificar audio.');
  let ac;try{ac=new AC({sampleRate:16000})}catch(e){ac=new AC()}
  let ab;
  try{ab=await new Promise((res,rej)=>{const p=ac.decodeAudioData(buf,res,rej);if(p&&p.catch)p.catch(rej)})}
  catch(e){try{ac.close()}catch(_){}throw new Error('No pude leer el audio de este archivo (.'+(file.name.split('.').pop())+'). Prueba convertirlo a mp3, m4a o wav.')}
  const sr0=ab.sampleRate,n=ab.length,ch=ab.numberOfChannels,mono=new Float32Array(n);
  for(let c=0;c<ch;c++){const d=ab.getChannelData(c);for(let i=0;i<n;i++)mono[i]+=d[i]/ch}
  try{ac.close()}catch(_){}
  if(sr0===16000)return{pcm:mono,sr:16000};
  const ratio=sr0/16000,m=Math.floor(n/ratio),out=new Float32Array(m);
  for(let i=0;i<m;i++){const a=Math.floor(i*ratio),b=Math.max(a+1,Math.min(n,Math.floor((i+1)*ratio)));let sum=0;for(let k=a;k<b;k++)sum+=mono[k];out[i]=sum/(b-a)}
  return{pcm:out,sr:16000};
}
function parseTS(txt,off,segLen){
  const out=[];
  String(txt).split('\n').forEach(l=>{
    const m=l.trim().match(/^[\[(]?(?:(\d{1,2}):)?(\d{1,2}):(\d{2})[\])]?\s*[-–:]?\s*(.+)$/);
    if(!m)return;
    const rel=(+m[1]||0)*3600+(+m[2])*60+(+m[3]),t=m[4].trim();
    if(t)out.push({s:off+Math.max(0,Math.min(segLen,rel)),t});
  });
  if(!out.length){
    const sents=String(txt).replace(/\[[^\]]*\]/g,'').match(/[^.!?]+[.!?]*/g)||[];
    const tot=sents.reduce((a,x)=>a+x.length,0)||1;let c=0;
    sents.forEach(x=>{const t=x.trim();if(t){out.push({s:off+c/tot*segLen,t})}c+=x.length});
  }
  return out;
}
function finalizeTS(arr,dur){
  const a=arr.slice().sort((x,y)=>x.s-y.s).filter((x,i,r)=>x.t&&!(i&&r[i-1].t===x.t&&Math.abs(r[i-1].s-x.s)<1));
  return a.map((x,i)=>({s:x.s,e:x.e>x.s?Math.max(x.s+.3,a[i+1]?Math.min(x.e,Math.max(a[i+1].s,x.s+.3)):x.e):a[i+1]?Math.max(x.s+0.5,Math.min(a[i+1].s,x.s+12)):Math.min(Math.max(x.s+1,dur||x.s+6),x.s+6),t:x.t}));
}
function tsText(arr){return arr.map(x=>'['+mmss(x.s)+'] '+x.t).join('\n')}
async function transcribeFile(file,onProg,onPart){
  if(!hasG())throw new Error('NOKEY');
  const key='file:'+file.name;
  if(!TRS||TRS.key!==key||TRS.size!==file.size){
    onProg('🔊 Preparando el audio...');
    const {pcm,sr}=await decodeMono16k(file);
    const dur=pcm.length/sr;
    if(dur>45*60)throw new Error('El audio dura '+fmt(dur)+' (máximo 45 min). Divídelo en partes más cortas.');
    const segSec=dur<=120?15:dur<=300?20:dur<=1200?45:dur<=2400?75:120;
    TRS={key,size:file.size,pcm,sr,dur,segSec,nseg:Math.max(1,Math.ceil(dur/segSec)),done:{}};
  }
  const T=TRS;trCancel=false;if(!T.done)T.done={};
  if(Object.keys(T.done).length>=T.nseg)T.done={};
  const all=()=>finalizeTS([].concat(...Object.keys(T.done).sort((a,b)=>a-b).map(k=>T.done[k])),T.dur);
  const prog=()=>onProg('🤖 Transcribiendo en paralelo · '+Object.keys(T.done).length+'/'+T.nseg+' partes listas...');
  let nx=0;prog();
  const one=async i=>{const t0=i*T.segSec,t1=Math.min(T.dur,(i+1)*T.segSec),b64=wavB64(T.pcm.subarray(Math.floor(t0*T.sr),Math.floor(t1*T.sr)),T.sr);
    for(let k=0;;k++){try{const txt=await gemText(TR_SYS,[{role:'user',parts:[{inlineData:{mimeType:'audio/wav',data:b64}},{text:TR_PROMPT}]}],{maxTok:4000,ms:120000,temp:0});T.done[i]=parseTS(txt,t0,t1-t0);return}
      catch(e){if(k>=2||e.message==='NOKEY')throw e;await sleep(1500*(k+1))}}};
  const worker=async()=>{while(!trCancel){const i=nx++;if(i>=T.nseg)return;if(T.done[i])continue;await one(i);prog();if(onPart)onPart(all())}};
  await Promise.all(Array.from({length:Math.min(6,T.nseg)},worker));
  if(trCancel)throw new Error('CANCEL');
  const arr=all();
  if(!arr.length)throw new Error('La IA no devolvió texto (¿el audio tiene voz?).');
  return arr;
}
function trStop(){trCancel=true}
function saveTranscript(key,arr,label){S.cache[key]=arr.map(x=>({s:x.s,e:x.e,t:x.t}));S.src[key]=label;delete S.trans[key];save()}
let TRY=null;
const YT_SYS='You are a precise speech transcription engine.';
function ytPrompt(id,title,a,b){
  return 'Video title: "'+title+'"\nvideoId: '+id+'\nURL: https://www.youtube.com/watch?v='+id+'\n\nTranscribe the SPOKEN audio of this video word for word, in English (or the language spoken). Output ONLY lines in the exact format [MM:SS.s-MM:SS.s] text, where the first time is when the first word of that line starts being spoken or sung and the second time is when its last word ends, in the video timeline, with tenths of a second. Do not include silence or instrumental parts inside a line. One line per sentence or short phrase (2-8 seconds each); in a song, one line per sung line, repeating every repetition. '+(b?'Only transcribe the part between '+mmss(a)+' and '+mmss(b)+'. ':'')+'No speaker names, no notes, no markdown. If you cannot access the audio of this video, reply exactly CANNOT_ACCESS. Never invent or guess the content from the title.';
}
function parseTSRaw(txt){
  const out=[];
  String(txt).split('\n').forEach(l=>{
    const m=l.trim().match(/^[\[(]?(?:(\d{1,2}):)?(\d{1,2}):(\d{2}(?:[.,]\d{1,3})?)(?:\s*(?:-|–|-->)\s*(?:(\d{1,2}):)?(\d{1,2}):(\d{2}(?:[.,]\d{1,3})?))?[\])]?\s*[-–:]?\s*(.+)$/);
    if(!m||!m[7].trim())return;const n=(h,a,b)=>(+h||0)*3600+(+a)*60+parseFloat(String(b).replace(',','.')),r={rel:n(m[1],m[2],m[3]),t:m[7].trim()};
    if(m[5]!=null){const e=n(m[4],m[5],m[6]);if(e>r.rel+.3&&e-r.rel<=20)r.end=e}out.push(r);
  });
  return out;
}
async function transcribeYT(id,title,onProg,onPart){
  if(!hasG())throw new Error('NOKEY');
  const uri='https://www.youtube.com/watch?v='+id;
  if(!TRY||TRY.id!==id){
    onProg('Creando los subtítulos con IA');
    await waitDur(4000);
    const dur=getDur()||0;
    if(dur>7200)throw new Error('YT_LONG');
    const segs=[];
    if(!dur||dur<=720)segs.push([0,0]);else for(let a=0;a<dur;a+=600)segs.push([a,Math.min(dur,a+600)]);
    TRY={id,dur,segs,next:0,arr:[]};
  }
  const T=TRY;trCancel=false;
  if(T.next>=T.segs.length){T.next=0;T.arr=[]}
  while(T.next<T.segs.length){
    if(trCancel)throw new Error('CANCEL');
    const i=T.next,a=T.segs[i][0],b=T.segs[i][1];
    onProg('Creando los subtítulos con IA'+(T.segs.length>1?', parte '+(i+1)+' de '+T.segs.length:''));
    const vp={fileData:{fileUri:uri}};
    if(b)vp.videoMetadata={startOffset:Math.floor(a)+'s',endOffset:Math.ceil(b)+'s'};
    const txt=await gemText(YT_SYS,[{role:'user',parts:[vp,{text:ytPrompt(id,title,a,b)}]}],{maxTok:8000,ms:300000,temp:0});
    const rows=parseTSRaw(txt);
    if(/CANNOT_ACCESS/.test(txt)&&rows.length<2)throw new Error('YT_NOACCESS');
    if(!rows.length)throw new Error('YT_EMPTY');
    const mn=Math.min.apply(null,rows.map(r=>r.rel));
    const off=b?((a>0&&mn>=a-15)?0:a):0;
    T.arr=T.arr.concat(rows.map(r=>r.end?{s:off+r.rel,e:off+r.end,t:r.t}:{s:off+r.rel,t:r.t}));
    T.next++;
    if(onPart)onPart(finalizeTS(T.arr,T.dur));
  }
  const arr=finalizeTS(T.arr,T.dur);
  if(!arr.length)throw new Error('YT_EMPTY');
  return arr;
}
const TRB=new Set();
async function aiTranscribeStudy(auto){
  if(!cur){toast('Abre primero un video o un archivo');return}
  const id=cur.id,isYT=cur.type==='yt',f=curFile,title=cur.title,had=subs.length;
  if(TRB.has(id)){if(!auto)toast('Ya se están creando los subtítulos');return}
  const late=()=>auto&&hasSrc(id); /* llegó antes la de YouTube o la letra */
  if(!hasG()){stMsg(id,{f:isYT?'YouTube no trae subtítulos para este video y ahora no hay conexión con la IA.':'Este archivo no tiene subtítulos y ahora no hay conexión con la IA.'});if(had)toast('Ahora no hay conexión con la IA');return}
  if(!isYT&&!f){stMsg(id,{f:'Vuelve a elegir el archivo para crear sus subtítulos.',file:1});if(had)toast('Vuelve a elegir el archivo «'+title+'»');return}
  TRB.add(id);trBusy=true;if(had)toast('Creando subtítulos nuevos con IA');
  stMsg(id,{w:'Creando los subtítulos con IA',c:1});
  let r;
  try{
    const arr=isYT?await transcribeYT(id,title,t=>stMsg(id,{w:t,c:1}),p=>{if(cur&&cur.id===id&&(!had||!isYT)&&!late())setSubs(p)}):await transcribeFile(f,t=>stMsg(id,{w:t.replace(/^[^\p{L}]+/u,''),c:1}),p=>{if(cur&&cur.id===id&&!had)setSubs(p)});
    if(late()){delete STV[id];TRB.delete(id);trBusy=TRB.size>0;return}
    saveTranscript(id,arr,'hechos con IA');S.off[id]=0;delete S.tscale[id];save();delete STV[id];
    if(cur&&cur.id===id){setSubs(arr);$('srclabel').textContent=S.src[id];$('raw').value=tsText(arr);vidLevelEnsure(id,true);toast('Subtítulos listos');if(isYT)setTimeout(()=>{if(cur&&cur.id===id)preAuto()},1500)}
  }catch(e){
    if(late()){delete STV[id];TRB.delete(id);trBusy=TRB.size>0;return}
    const m=e&&e.message;
    r=m==='CANCEL'?'Cancelaste la creación de los subtítulos. Lo que ya estaba hecho se conserva.':m==='YT_NOACCESS'?'YouTube no trae subtítulos y la IA no pudo escuchar este video. Suele pasar si es privado o tiene límite de edad o de país.':m==='YT_EMPTY'?'YouTube no trae subtítulos y la IA no encontró voz en este video.':m==='YT_LONG'?'El video dura más de 2 horas y es demasiado largo para la IA. Prueba con uno más corto.':'La IA no pudo crear los subtítulos. '+errText(e);
    if(cur&&cur.id===id&&subs.length&&!hasSource()&&!isYT)r='';
    stMsg(id,{f:r||'La IA no pudo terminar los subtítulos.'});if(cur&&cur.id===id&&subs.length)toast(r||'La IA no terminó todos los subtítulos');
  }
  TRB.delete(id);trBusy=TRB.size>0;
}
function stPaste(){openDrawer();$('dsrc').open=true;setTimeout(()=>{$('raw').focus();$('raw').scrollIntoView({block:'center'})},60)}
function noSubsHtml(){
  const o=cur&&STV[cur.id];
  if(o&&o.f)return '<div class="vs-w"><b>Todavía sin subtítulos</b><p>'+esc(o.f)+'</p><div class="row"><button class="on" onclick="'+(o.file?"document.getElementById('file2').click()":'aiTranscribeStudy()')+'">'+(o.file?'Elegir el archivo':'Intentar otra vez')+'</button><button onclick="stPaste()">Pegar el texto</button>'+(cur.type==='file'&&!o.file&&!hasG()?'<button onclick="preStart(1)">Hacerlos en este dispositivo</button>':'')+'</div></div>';
  if(o&&o.w)return '<div class="vs-w" role="status"><b>'+esc(o.w)+'…</b>'+(o.c?'<p>Puede tardar uno o dos minutos. Mientras tanto puedes ver el video.</p>':'')+skl(3)+(o.c?'<div class="row"><button onclick="trStop();this.disabled=true;this.textContent=\'Cancelando…\'">Cancelar</button></div>':'')+'</div>';
  if(cur&&cur.type==='file'&&!hasG())return '<div class="vs-w"><b>Este archivo no tiene subtítulos</b><div class="row"><button class="on" onclick="preStart(1)">Hacerlos en este dispositivo</button><button onclick="stPaste()">Pegar el texto</button></div></div>';
  return '<div class="vs-w">'+skl(3)+'</div>';
}


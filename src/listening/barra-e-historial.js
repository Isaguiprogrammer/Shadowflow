/* ===================== 3b. LISTENING: barra, archivos e historial ===================== */
function renderVbar(v){const h=v==='study'&&cur&&cur.type==='file'?'<div class="row"><button class="on" onclick="vhExamCur()">🎯 Preguntas con este audio</button></div>':'';document.querySelectorAll('.vbar').forEach(e=>e.innerHTML=h)}
function addVHist(e){e.ts=Date.now();S.vhist=[e].concat((S.vhist||[]).filter(x=>x.id!==e.id)).slice(0,80);save()}
const fsz=n=>n>1e6?(n/1e6).toFixed(1)+' MB':Math.round(n/1e3)+' KB';
let VHSEL=new Set(),VHFD='all';
function vhRow(x,i){const r=S.resume[x.id],tr=S.cache[x.id]||S.trans[x.id],n=Array.isArray(tr)?tr.length:0,sv=x.type==='file'&&S.exsaved[x.title],lv=S.vlv[x.id];
  return '<div class="bk vrow'+(VHSEL.has(i)?' sel':'')+'"><input type="checkbox" class="vchk" '+(VHSEL.has(i)?'checked':'')+' onclick="vhSel('+i+',this.checked)" title="Seleccionar">'+(x.type==='yt'?'<img src="'+esc(x.thumb)+'" alt="" style="width:96px;height:54px;object-fit:cover;border-radius:8px">':'<span class="bkic">'+(/\.(mp4|webm|mov)$/i.test(x.title)?'🎬':'🎵')+'</span>')+
  '<div class="grow" style="min-width:0"><b class="ell" style="display:block">'+(lv&&lv.lv?lvTag(lv.lv)+' ':'')+esc(x.title)+'</b><div class="msg">'+(x.fd?'<span class="vfdtag">'+esc(fdName(x.fd))+'</span> ':'')+(x.type==='yt'?'YouTube'+(x.ch?' · '+esc(x.ch):''):'Archivo'+(x.size?' · '+fsz(x.size):''))+' · '+new Date(x.ts).toLocaleDateString()+(r&&r.t>8?' · ⏯ '+fmt(r.t):'')+(n?' · 📝 '+n+' líneas':x.type==='file'?' · sin transcripción':'')+(sv?' · 🎯 examen'+(sv.checked?' corregido':' en curso'):'')+'</div></div>'+
  (x.type==='file'&&LFHAS&&!LFHAS.has('lf:'+x.id)?'<span class="msg" style="flex-basis:100%">☁ Transcripción y preguntas guardadas en tu cuenta. Falta el archivo en este dispositivo.</span><button class="on" onclick="vhRelink('+i+')" title="Elige el archivo para usarlo aquí">⬆ Cargar</button>':'<button class="on" onclick="vhOpen('+i+')" title="Escuchar con subtítulos">▶ Practicar</button>')+(x.type==='file'?'<button onclick="vhExam('+i+')" title="Preguntas tipo examen con este audio">🎯 Preguntas</button>'+(LFHAS&&LFHAS.has('lf:'+x.id)?'<button onclick="vhDown('+i+')" title="Descargar el archivo">⬇</button>':''):'')+'<button title="Mover a carpeta" onclick="vhFolderPick('+i+',this)">📂</button><button title="Borrar" onclick="vhDel('+i+')">🗑</button></div>'}
function vhSel(i,on){on?VHSEL.add(i):VHSEL.delete(i);vhRefresh()}
function vhRefresh(){if(!$('v-files').classList.contains('hide'))renderFiles();else if(!$('v-vhist').classList.contains('hide'))renderVHist()}
function vhBar(kind){
  const L=(S.vhist||[]).filter(x=>kind!=='files'||x.type==='file'),cnt=id=>L.filter(x=>(x.fd||'')===id).length;
  if(VHFD!=='all'&&VHFD!==''&&!S.folders.some(f=>f.id===VHFD))VHFD='all';
  let h='<div class="fdbar">'+'<button class="fd'+(VHFD==='all'?' on':'')+'" onclick="VHFD=\'all\';VHSEL.clear();vhRefresh()">📂 Todos <b>'+L.length+'</b></button>'+S.folders.filter(f=>cnt(f.id)).map(f=>'<button class="fd'+(VHFD===f.id?' on':'')+'" onclick="VHFD=\''+f.id+'\';VHSEL.clear();vhRefresh()">'+esc(f.ic)+' '+esc(f.name)+' <b>'+cnt(f.id)+'</b></button>').join('')+(cnt('')&&S.folders.length?'<button class="fd'+(VHFD===''?' on':'')+'" onclick="VHFD=\'\';VHSEL.clear();vhRefresh()">🗂 Sin carpeta <b>'+cnt('')+'</b></button>':'')+'<button class="fd" onclick="if(fdNew())vhRefresh()">＋ Carpeta</button></div>';
  const vis=vhVisible(kind);
  h+='<div class="row selbar">'+(VHSEL.size?'<b>'+VHSEL.size+' seleccionado'+(VHSEL.size>1?'s':'')+'</b><select onchange="vhMoveSel(this.value);this.value=\'\'"><option value="">📂 Mover a…</option>'+S.folders.map(f=>'<option value="'+f.id+'">'+esc(f.ic+' '+f.name)+'</option>').join('')+'<option value="-">Sin carpeta</option><option value="+">＋ Nueva carpeta…</option></select><button onclick="vhDelSel()">🗑 Borrar seleccionados</button><button onclick="VHSEL.clear();vhRefresh()">✕</button>':(vis.length?'<button onclick="vhVisible(\''+kind+'\').forEach(([x,i])=>VHSEL.add(i));vhRefresh()">☑ Seleccionar todo</button><button onclick="vhClean(\''+kind+'\')">🧹 Borrar los de más de 30 días</button>':''))+'</div>';
  return h;
}
function vhVisible(kind){return (S.vhist||[]).map((x,i)=>[x,i]).filter(([x])=>(kind!=='files'||x.type==='file')&&(VHFD==='all'||(x.fd||'')===VHFD))}
function vhRemove(idx){const ids=[...idx].sort((a,b)=>b-a);ids.forEach(i=>{const x=S.vhist[i];if(!x)return;S.vhist.splice(i,1);if(x.type==='file')idbDel('blob','lf:'+x.id).catch(()=>{})});VHSEL.clear();save();vhRefresh()}
function vhDelSel(){if(!VHSEL.size)return;if(confirm('¿Borrar '+VHSEL.size+' elemento(s)? Se quitan del historial y del dispositivo (las transcripciones se conservan).'))vhRemove(VHSEL)}
function vhClean(kind){const lim=Date.now()-30*864e5,idx=vhVisible(kind).filter(([x])=>x.ts<lim).map(([x,i])=>i);if(!idx.length){toast('No hay elementos de hace más de 30 días');return}if(confirm('¿Borrar '+idx.length+' elemento(s) de hace más de 30 días?'))vhRemove(new Set(idx))}
function vhMoveSel(v){if(!v)return;let id=v==='-'?'':v;if(v==='+'){const f=fdNew();if(!f)return;id=f.id}VHSEL.forEach(i=>{if(S.vhist[i])S.vhist[i].fd=id});const n=VHSEL.size;VHSEL.clear();save();vhRefresh();toast('📂 '+n+' movido(s)')}
function vhFolderPick(i,btn){VHSEL.clear();VHSEL.add(i);vhRefresh();setTimeout(()=>{const s=document.querySelector('.selbar select');if(s){s.focus();try{s.showPicker&&s.showPicker()}catch(e){}}},50)}
let LFHAS=null;
async function lfScan(){try{await idbReady;if(!IDB.ok)return;const k=await idbReq('blob','readonly',st=>st.getAllKeys());const n=new Set((k||[]).filter(x=>typeof x==='string'&&x.startsWith('lf:')));const ch=!LFHAS||LFHAS.size!==n.size||[...n].some(x=>!LFHAS.has(x));LFHAS=n;if(ch)vhRefresh()}catch(e){}}
function vhRelink(i,then){const x=(S.vhist||[])[i];if(!x)return;const inp=document.createElement('input');inp.type='file';inp.accept='.mp3,.mp4,.webm,.mov,.m4a,.wav,.ogg,audio/*,video/*';
  inp.onchange=()=>{const f=inp.files&&inp.files[0];if(!f)return;
    if(f.name!==x.title&&!confirm('Elegiste «'+f.name+'», pero el guardado es «'+x.title+'».\n\n¿Es el mismo audio? Se usará con su transcripción y sus preguntas guardadas.'))return;
    const F2=f.name===x.title?f:new File([f],x.title,{type:f.type,lastModified:f.lastModified});x.size=f.size;save();
    if(f.size<=150e6&&IDB.ok){idbPut('blob','lf:'+x.id,F2).then(()=>{LFHAS&&LFHAS.add('lf:'+x.id);vhRefresh()}).catch(()=>{})}
    toast('✅ Archivo cargado: '+x.title);
    if(then==='exam'){show('listening');exLoad(F2)}else if(then==='open')openLocal(F2);else vhRefresh()};
  inp.click()}
async function vhDown(i){const x=(S.vhist||[])[i];if(!x)return;const f=await vhFile(x);if(!f){vhRelink(i);return}const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=x.title;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)}
function lfMatch(f){try{if(!f||(S.vhist||[]).some(x=>x.type==='file'&&x.title===f.name))return f;const m=(S.vhist||[]).find(x=>x.type==='file'&&x.size===f.size&&x.title!==f.name);
  if(m&&confirm('Este archivo pesa lo mismo que «'+m.title+'», que ya tienes guardado.\n\n¿Es el mismo audio? Aceptar = usar su transcripción y sus preguntas.'))return new File([f],m.title,{type:f.type,lastModified:f.lastModified})}catch(e){}return f}
async function vhFile(x){let b=null;try{await idbReady;if(IDB.ok)b=await idbGet('blob','lf:'+x.id)}catch(e){}return b?(b instanceof File?b:new File([b],x.title,{type:b.type||''})):null}
async function vhExam(i){const x=(S.vhist||[])[i];if(!x)return;const f=await vhFile(x);if(!f){toast('Elige el archivo «'+x.title+'» para cargarlo en este dispositivo');vhRelink(i,'exam');return}show('listening');exLoad(f)}
function vhExamCur(){if(!cur||cur.type!=='file'||!curFile){toast('El examen funciona con audios o videos que subes');return}pauseP();show('listening');exLoad(curFile)}
function renderFiles(){
  const L=vhVisible('files');if(!LFHAS)lfScan();
  $('files').innerHTML='<div class="hero"><h2>Tus audios y videos</h2><p class="msg">Sube un audio o video: la IA lo transcribe sola. Luego elige <b>▶ Practicar</b> (subtítulos línea por línea) o <b>🎯 Preguntas</b> (preguntas tipo Cambridge con el mismo audio). Las transcripciones y preguntas se guardan en tu cuenta; si cambias de dispositivo, toca ⬆ Cargar y elige el mismo archivo.</p></div>'+
   '<label class="drop" id="fdrop"><input type="file" multiple accept=".mp3,.mp4,.webm,.mov,.m4a,.wav,.ogg,audio/*,video/*" class="hide" onchange="openLocalMany(this.files);this.value=\'\'"><span style="font-size:2.4rem">⬆</span><b>Toca para elegir uno o varios archivos</b><span class="msg">o arrástralo aquí · hasta 45 min</span></label>'+
   '<div style="margin-top:14px">'+vhBar('files')+'</div>'+(L.length?L.map(([x,i])=>vhRow(x,i)).join(''):'<p class="msg" style="margin-top:12px">'+((S.vhist||[]).some(x=>x.type==='file')?'Esta carpeta está vacía.':'Aún no has subido archivos.')+'</p>');
  const d=$('fdrop');d.ondragover=e=>{e.preventDefault();d.classList.add('over')};d.ondragleave=()=>d.classList.remove('over');d.ondrop=e=>{e.preventDefault();d.classList.remove('over');openLocalMany(e.dataTransfer.files)};
}

/* registro diario de videos practicados */
function vlogDay(ts){const d=new Date(ts);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function vlogMark(){if(!cur||!cur.id)return;S.vlog=S.vlog||[];const day=vlogDay(Date.now());
  if(S.vlog.some(x=>x.day===day&&x.id===cur.id))return;
  let title=cur.title||'';if(!title){const h=(S.vhist||[]).find(x=>x.id===cur.id);title=h?h.title:'Video'}
  S.vlog.push({day,id:cur.id,title:String(title).slice(0,120),type:cur.type||'',ts:Date.now()});if(S.vlog.length>2000)S.vlog=S.vlog.slice(-2000);save();
  try{toast('✅ Video registrado en tu historial de hoy')}catch(e){}}
function vlogHtml(){const L=(S.vlog||[]);if(!L.length)return '<div class="sheet" style="margin-bottom:12px"><div class="sh">📅 Lo que has practicado</div><p class="msg">Aquí verás, día por día, los videos que practicaste completos. Se registra solo al llegar al final de un video.</p></div>';
  const by={};L.forEach(x=>{(by[x.day]=by[x.day]||[]).push(x)});const days=Object.keys(by).sort().reverse(),today=vlogDay(Date.now()),yest=vlogDay(Date.now()-864e5);
  const fmt=d=>d===today?'Hoy':d===yest?'Ayer':new Date(d+'T12:00:00').toLocaleDateString('es',{weekday:'long',day:'numeric',month:'long'});
  return '<div class="sheet" style="margin-bottom:12px"><div class="sh">📅 Lo que has practicado · '+L.length+' video'+(L.length>1?'s':'')+' completos</div>'+days.slice(0,60).map((d,i)=>'<details'+(i<2?' open':'')+' style="margin:6px 0"><summary><b>'+esc(fmt(d))+'</b> · '+by[d].length+' video'+(by[d].length>1?'s':'')+'</summary>'+by[d].map(x=>'<div class="msg" style="padding:3px 0 3px 14px">✅ '+esc(x.title)+'</div>').join('')+'</details>').join('')+'</div>'}
function renderVHist(){const L=vhVisible('all');if(!LFHAS)lfScan();
  $('vhist').innerHTML=vlogHtml()+'<div class="lhead"><div class="grow"><h2>Historial</h2><p class="msg">Todo lo que abriste se guarda solo, con el punto donde te quedaste. Organízalo en carpetas o bórralo cuando quieras.</p></div></div>'+vhBar('all')+(L.length?L.map(([x,i])=>vhRow(x,i)).join(''):'<p class="msg">'+((S.vhist||[]).length?'Esta carpeta está vacía.':'Todavía no has abierto nada. Busca en 🔎 YouTube o sube un archivo en 📁.')+'</p>');}
async function vhOpen(i){const x=(S.vhist||[])[i];if(!x)return;
  if(x.type==='yt')return openYT({id:x.id,title:x.title,thumb:x.thumb,ch:x.ch});
  const b=await vhFile(x);
  if(b)openLocal(b);
  else{toast('Elige el archivo «'+x.title+'» para cargarlo en este dispositivo');vhRelink(i,'open')}}
function vhDel(i){vhRemove(new Set([i]))}


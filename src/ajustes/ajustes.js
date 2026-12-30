/* ===================== 12. AJUSTES Y COPIAS ===================== */
function workerCode(){
  const origins=['https://isaguiprogrammer.github.io','http://localhost:8790','http://127.0.0.1:8790'];
  if(/^https?:$/.test(location.protocol)&&!origins.includes(location.origin))origins.push(location.origin);
  return `// ShadowFlow Worker v3 · proxy + claves ocultas (acepta claves AIza… y AQ.…).
// En Cloudflare: Settings → Variables and Secrets → añade GEMINI_KEY y YT_KEY (tipo Secret).
const ORIGINS=${JSON.stringify(origins)};
const ALLOW=['www.youtube.com','youtube.com','translate.googleapis.com','translate.google.com','generativelanguage.googleapis.com','gutendex.com','www.gutenberg.org','gutenberg.org','aleph.gutenberg.org','gutenberg.pglaf.org','www.googleapis.com','openlibrary.org','archive.org','api.dictionaryapi.dev','api.mymemory.translated.net'];
export default{async fetch(req,env){
const origin=req.headers.get('Origin')||'';
const ok=ORIGINS.includes(origin);
const cors={'Access-Control-Allow-Origin':ok?origin:ORIGINS[0],'Access-Control-Allow-Headers':'*','Access-Control-Allow-Methods':'GET,POST,OPTIONS','Vary':'Origin'};
if(req.method==='OPTIONS')return new Response(null,{headers:cors});
const sp=new URL(req.url).searchParams;
if(sp.get('ping'))return new Response(JSON.stringify({v:2,gem:!!env.GEMINI_KEY,yt:!!env.YT_KEY}),{headers:{...cors,'Content-Type':'application/json'}});
if(!ok)return new Response('origin not allowed',{status:403,headers:cors});
let u;try{u=new URL(sp.get('url'))}catch(e){return new Response('bad url',{status:400,headers:cors})}
if(!ALLOW.includes(u.hostname)&&!u.hostname.endsWith('.archive.org'))return new Response('forbidden',{status:403,headers:cors});
const gk=u.hostname==='generativelanguage.googleapis.com'&&!u.searchParams.get('key')?(req.headers.get('x-goog-api-key')||env.GEMINI_KEY||''):'';
if(u.hostname==='www.googleapis.com'){if(!u.pathname.startsWith('/youtube/v3/'))return new Response('forbidden',{status:403,headers:cors});if(!u.searchParams.get('key')&&env.YT_KEY)u.searchParams.set('key',env.YT_KEY)}
const h=new Headers();
h.set('User-Agent',req.headers.get('x-ua')||'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120 Safari/537.36');
h.set('Content-Type',req.headers.get('content-type')||'text/plain');
h.set('Cookie','CONSENT=YES+1; SOCS=CAI');h.set('Accept-Language','en-US,en;q=0.9');if(gk)h.set('x-goog-api-key',gk);
const r=await fetch(u.toString(),{method:req.method,headers:h,body:req.method==='POST'?await req.text():undefined});
const o=new Headers(cors);o.set('Content-Type',r.headers.get('content-type')||'text/plain');
return new Response(await r.arrayBuffer(),{status:r.status,headers:o});
}}`;
}
const WORKER_CODE=workerCode();
function fillSettings(){
  fillLib();
  try{vwApply()}catch(e){document.body.classList.toggle('noown',!isOwner())}
  $('s-nat').innerHTML=LANGS.map(l=>'<option value="'+l[0]+'"'+(l[0]===NAT()?' selected':'')+'>'+l[2]+' '+l[1]+'</option>').join('');$('s-vol').value=Math.round(vol()*100);$('s-volv').textContent=Math.round(vol()*100)+'%';$('s-fs').value=String(S.fs||1);stFsSeg();stAcc();{const x=$('s-simfree');if(x)x.checked=!!S.simFree}
  try{$('s-intro').checked=localStorage.getItem('sf_intro')!=='off'}catch(e){}$('s-api').value=S.apikey;$('s-worker').value=S.worker;$('s-chunk').value=S.chunkMin;$('wcode').textContent=WORKER_CODE;$('s-gkey').value=S.gkey||'';$('s-gmodel').value=S.gmodel||'gemini-3.5-flash-lite';$('g-test').textContent='';updChips();fillVoice();storeInfo();$('s-sfx').checked=S.sfx!==false;
}
function fillLib(){const e=$('s-lib');if(e)e.textContent='🔊 Audio integrado: '+Object.keys(PACK).length+'/27 paquetes listos en este dispositivo · 📚 Biblioteca extra: '+Object.keys(S.dict).length+' palabras del diccionario · '+(S.libn||0)+' pronunciaciones guardadas · '+Object.values(S.wmeta).filter(m=>m&&m.syn).length+' listas de sinónimos'+(LIBQ.length?' · descargando '+LIBQ.length+'...':'')+'. Los niveles y sinónimos de ~26.000 palabras ya vienen incluidos.'}
function applyFs(){try{document.documentElement.style.fontSize=(100*(+S.fs||1))+'%'}catch(e){}}
function togglePw(id){const e=$(id);e.type=e.type==='password'?'text':'password'}
function chip(id,ok,t1,t2){const e=$(id);if(!e)return;e.className='chip'+(ok?' ok':'');e.textContent=ok?t1:t2}
function updChips(){
  chip('c-g',!!S.gkey,'✔ Configurada','Sin clave');chip('c-y',!!S.apikey,'✔ Configurada','Sin clave');
  chip('c-w',!!S.worker,'✔ Activo','Opcional');chip('c-wk',!!(S.wcap&&S.wcap.gem),'✔ IA compartida activa','Falta configurar');
}
async function testGemini(){
  saveSettings();const o=$('g-test');o.className='msg';o.textContent='⏳ Probando...';
  try{const j=await aiJSON('Reply with JSON only.','Return exactly {"ok":true}',100,30000);o.className='msg good';o.textContent=j&&j.ok?'✔ Conexión correcta con '+(S.gmodel||'gemini-3.5-flash-lite'):'Respondió, pero con un formato inesperado.'}
  catch(e){o.className='msg err';o.textContent=e.message==='NOKEY'?'Falta la API Key.':e.message}
}
function copyWorker(){try{navigator.clipboard.writeText(WORKER_CODE);toast('Código copiado')}catch(e){toast('Selecciónalo y cópialo manualmente')}}
function stFsSeg(){const e=$('s-fsseg');if(!e)return;const v=String(S.fs||1);e.innerHTML=[['0.9','A−'],['1','A'],['1.1','A+'],['1.2','A++']].map(x=>'<button class="'+(x[0]===v?'on':'')+'" onclick="$(\'s-fs\').value=\''+x[0]+'\';S.fs='+x[0]+';applyFs();saveSettings();stFsSeg()">'+x[1]+'</button>').join('')}
function stStep(d){const e=$('s-chunk');e.value=Math.max(3,Math.min(9,(+e.value||5)+d));saveSettings()}
function stAcc(){const e=$('s-acc');if(!e)return;const u=typeof ACC!=='undefined'&&ACC.user;e.className='st-accl'+(u?'':' no');e.innerHTML=u?'<span>☁</span><div class="grow"><b>Sincronizado con tu cuenta</b><br><small>'+esc(u.email||'')+' · todo se guarda solo en la nube</small></div>':'<span>⚠</span><div class="grow"><b>Tus datos solo están en este dispositivo</b><br><small>Inicia sesión en tu Perfil para no perderlos y usarlos en celular y PC.</small></div>'}
document.addEventListener('change',e=>{const t=e.target;if(t&&t.closest&&t.closest('#v-settings')&&t.type!=='file')saveSettings()});
function saveSettings(){
  S.apikey=$('s-api').value.trim();S.worker=$('s-worker').value.trim();S.gkey=$('s-gkey').value.trim();S.ttsEng=$('s-eng').value;S.ttsChosen=true;S.voice=$('s-voice').value;S.vrate=+$('s-vrate').value||1;S.ttsModel=$('s-tmodel').value.trim()||'gemini-3.8-flash-tts';S.gvoiceF=$('s-gvf').value;S.gvoiceM=$('s-gvm').value;S.gmodel=$('s-gmodel').value.trim()||'gemini-3.5-flash-lite';
  S.nat=NAT_PICK?($('s-nat').value||'es'):'es';S.vol=(+$('s-vol').value)/100;S.fs=+$('s-fs').value||1;applyFs();if(S.worker||S.gkey)wPing().then(updChips);
  S.chunkMin=Math.max(3,Math.min(9,+$('s-chunk').value||5));S.sfx=$('s-sfx').checked;save();buildChunks();const m=$('s-msg');m.textContent='✓ Guardado';m.classList.add('on');clearTimeout(m._t);m._t=setTimeout(()=>m.classList.remove('on'),1400);updChips();
}
async function exportData(){
  await idbReady;await persistNow();
  const d=new Date(),stamp=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  const clean=Object.assign({},S);['gkey','apikey','aikey','owner','wcap'].forEach(k=>delete clean[k]);const data={app:'ShadowFlow',version:13,exported:d.toISOString(),key:KEY,data:clean};
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));a.download='shadowflow-backup-'+stamp+'.json';document.body.appendChild(a);a.click();a.remove();
  toast('Respaldo exportado ('+Object.keys(S.vocab).length+' palabras)');
}
function importData(f){
  if(!f)return;const r=new FileReader();
  r.onload=()=>{
    try{
      const j=JSON.parse(r.result),d=j&&j.app==='ShadowFlow'&&j.data?j.data:j;
      if(!d||typeof d!=='object'||Array.isArray(d)||!('vocab' in d||'favs' in d||'cache' in d))throw new Error('bad');
      if(!confirm('¿Importar este respaldo? Reemplazará los datos actuales de Replay Me ('+Object.keys(d.vocab||{}).length+' palabras, '+(d.phrases||[]).length+' frases).'))return;
      ['gkey','apikey','aikey','owner','wcap'].forEach(k=>{try{delete d[k]}catch(e){}});Object.assign(S,d);sNorm();(async()=>{await idbReady;IDB.last={};await persistNow(true);toast('Respaldo importado');setTimeout(()=>location.reload(),400)})();
    }catch(e){toast('Archivo inválido: no es un respaldo de Replay Me')}
  };
  r.readAsText(f);
}
function clearCache(){const keep={},my=new Set([].concat(S.favs||[],S.vhist||[]).map(x=>x&&x.id));Object.values(S.valt||{}).forEach(b=>my.add(b.id));Object.keys(S.cache).forEach(k=>{if(k.startsWith('file:')||my.has(k))keep[k]=S.cache[k]});S.cache=keep;S.trmap={};S.dict={};save();toast('Caché limpiada (se conservan las letras de tus videos y archivos)')}


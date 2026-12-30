/* ===================== 11. BÚSQUEDA, FAVORITOS ===================== */
function extractId(s){const m=s.match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([\w-]{11})/)||s.match(/^([\w-]{11})$/);return m?m[1]:null}
const sugCache={};let sugT,sugSeq=0;
function qMatch(it,q){const w=q.toLowerCase().trim().split(/\s+/).filter(Boolean),h=(it.title+' '+(it.ch||'')).toLowerCase();return w.every(x=>h.includes(x))}
function rankFlex(list,q){return list.filter(x=>qMatch(x,q)).concat(list.filter(x=>!qMatch(x,q)))}
function quotaOk(max){const t=new Date().toDateString();if(S.qd.day!==t){S.qd={day:t,n:0}}return S.qd.n<max}
const MAXDUR=3600,MAXDUR_X=10800;
function isoDur(t){const m=/P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/.exec(t||'');return m?(+m[1]||0)*86400+(+m[2]||0)*3600+(+m[3]||0)*60+(+m[4]||0):0}
function durOk(d){if(d==null)return true;return !!d&&d<=MAXDUR_X}
const durTxt=d=>!d?'':d>=3600?Math.floor(d/3600)+':'+String(Math.floor(d%3600/60)).padStart(2,'0')+':'+String(d%60).padStart(2,'0'):Math.floor(d/60)+':'+String(d%60).padStart(2,'0');
async function viaApi(q,n){
  const t=new Date().toDateString();if(S.qd.day!==t)S.qd={day:t,n:0};S.qd.n++;save();
  const f='all',vd=f==='short'?'&videoDuration=short':f==='medium'?'&videoDuration=medium':f==='long'?'&videoDuration=long':'';
  const r=await tfetch(ytU('https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoEmbeddable=true&videoSyndicated=true&maxResults='+Math.min(50,Math.max(n,f==='long'?40:n+10))+vd+'&q='+encodeURIComponent(q)),10000);
  const j=await r.json();if(j.error)throw new Error(j.error.message);
  let list=j.items.filter(it=>it.id&&it.id.videoId&&it.snippet.liveBroadcastContent!=='live'&&it.snippet.liveBroadcastContent!=='upcoming').map(it=>({id:it.id.videoId,title:decode(it.snippet.title),thumb:it.snippet.thumbnails.medium.url,ch:it.snippet.channelTitle}));
  try{
    const r2=await tfetch(ytU('https://www.googleapis.com/youtube/v3/videos?part=contentDetails,status&id='+list.map(x=>x.id).join(',')),10000);
    const j2=await r2.json(),info={};(j2.items||[]).forEach(it=>{info[it.id]=it});
    list=list.filter(x=>{const it=info[x.id];if(!it)return false;if(it.status&&(it.status.embeddable===false||it.status.privacyStatus!=='public'))return false;x.dur=isoDur(it.contentDetails&&it.contentDetails.duration);return true});
  }catch(e){}
  return list.filter(x=>durOk(x.dur)).slice(0,n);
}
async function viaInvSearch(q,n,ms){
  const a=await Promise.any(INV.map(async i=>{const r=await tfetch(i+'/api/v1/search?type=video&q='+encodeURIComponent(q),ms||8000);if(!r.ok)throw new Error('http '+r.status);const j=await r.json();if(!Array.isArray(j)||!j.length)throw new Error('vacío');return j}));
  return a.filter(x=>x.videoId&&!x.liveNow).map(x=>({id:x.videoId,title:x.title,thumb:'https://i.ytimg.com/vi/'+x.videoId+'/mqdefault.jpg',ch:x.author,dur:+x.lengthSeconds||null})).filter(x=>durOk(x.dur)).slice(0,n);
}
/* freeFirst: sugerencias (prueba primero fuentes sin cuota; la API gasta 100 de las 10.000 unidades diarias por búsqueda) */
async function searchVideos(q,n,freeFirst){
  const inv=()=>viaInvSearch(q,n,freeFirst?4000:8000),api=()=>viaApi(q,n);
  const order=!ytOn()?[inv]:freeFirst?(quotaOk(40)?[inv,api]:[inv]):[api,inv];
  let last;
  for(const f of order){try{const a=await f();if(a.length)return a.filter(x=>!S.blocked[x.id])}catch(e){last=e}}
  throw last||new Error('sin resultados');
}
function hideSug(){$('sug').classList.add('hide')}
function renderSug(list){
  const el=$('sug');
  if(!list.length){hideSug();return}
  el._list=list;
  el.innerHTML=list.map((x,i)=>'<div class="sitem" data-i="'+i+'"><img src="'+esc(x.thumb)+'" alt=""><div><b>'+esc(x.title)+'</b><br><small>'+esc(x.ch||'')+'</small></div></div>').join('');
  el.classList.remove('hide');
}
$('sug').addEventListener('click',e=>{const it=e.target.closest('.sitem');if(!it)return;const v=$('sug')._list[+it.dataset.i];hideSug();openYT(v)});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.sbox'))hideSug()});
$('q').addEventListener('input',()=>{
  clearTimeout(sugT);const q=$('q').value.trim();
  if(q.length<3||extractId(q)){sugSeq++;hideSug();return}
  sugT=setTimeout(async()=>{
    const my=++sugSeq,k=q.toLowerCase();
    try{
      if(!sugCache[k])sugCache[k]=await searchVideos(q,8,true);
      if(my===sugSeq)renderSug(rankFlex(sugCache[k],q));
    }catch(e){if(my===sugSeq)hideSug()}
  },350);
});
async function doSearch(){
  const q=$('q').value.trim();if(!q)return;
  clearTimeout(sugT);sugSeq++;hideSug();
  const id=extractId(q);
  if(id){openYT({id,title:'Video '+id,thumb:'https://i.ytimg.com/vi/'+id+'/mqdefault.jpg'});return}
  $('smsg').textContent='Buscando...';$('results').innerHTML=Array(8).fill('<div class="card skel" style="height:250px"></div>').join('');
  try{
    const a=rankFlex(await searchVideos(q,24,false),q);
    $('smsg').textContent=a.length?'':'Sin resultados con ese filtro de duración. Prueba otra duración u otras palabras.';
    $('results').innerHTML='';a.forEach(v=>$('results').appendChild(card(v)));preLevels(a);
  }catch(e){$('smsg').innerHTML='<span class="err">No se pudo buscar ahora'+(isOwner()?' ('+esc(e.message)+')':'')+'. Revisa tu conexión o pega un enlace de YouTube.</span>'}
}
$('q').addEventListener('keydown',e=>{if(e.key==='Enter')doSearch()});
function vlvBadge(id){const v=S.vlv[id];return v&&v.lv?'<span class="vlvb" title="'+(v.src==='pre'?'Nivel estimado por el título y el tipo de contenido (se afina al abrirlo)':'Nivel estimado')+'">'+lvTag(v.lv)+'</span>':'<span class="vlvb pend" data-vid="'+esc(id)+'"><span class="lv">···</span></span>'}
function updVlvBadges(){document.querySelectorAll('.vlvb.pend').forEach(e=>{const v=S.vlv[e.dataset.vid];if(v&&v.lv)e.outerHTML=vlvBadge(e.dataset.vid)})}
function heurTitleLv(t){t=String(t||'').toLowerCase();return /nursery|kids|for children|abc|phonics|peppa|cocomelon|super simple/.test(t)?'A1':/slow english|easy english|for beginners|learn english|basic english/.test(t)?'A2':/lyrics|song|music/.test(t)?'B1':/podcast|interview|vlog|sitcom|friends|scene/.test(t)?'B2':/ted|lecture|documentary|debate|news|bbc|cnn/.test(t)?'C1':/stand.?up|comedy|rap/.test(t)?'C2':''}
async function preLevels(list){
  const miss=(list||[]).filter(v=>!S.vlv[v.id]).slice(0,30);if(!miss.length){updVlvBadges();return}
  if(hasG()){try{
    const j=await aiJSON('You are an expert CEFR assessor. Reply with ONE valid JSON object only.','Estimate the CEFR listening level (A1..C2) a learner needs to follow each YouTube video, from its title and channel (speech speed, vocabulary, genre: nursery rhymes/kids A1, slow English for learners A2, pop song lyrics B1, vlogs/sitcoms B2, podcasts/interviews B2-C1, TED/lectures/documentaries/news C1, fast comedy/rap C2).\nVideos:\n'+miss.map((v,i)=>(i+1)+'. "'+v.title+'" — '+(v.ch||'')).join('\n')+'\nReturn JSON {"levels":["B1", ...]} with exactly '+miss.length+' items in the same order.',800,30000);
    (j.levels||[]).forEach((l,i)=>{l=String(l||'').toUpperCase().trim();const v=miss[i];if(v&&LEVELS.includes(l)&&!S.vlv[v.id])S.vlv[v.id]={lv:l,src:'pre',ts:Date.now()}});save();
  }catch(e){}}
  miss.forEach(v=>{if(!S.vlv[v.id]){const h=heurTitleLv(v.title+' '+(v.ch||''));if(h)S.vlv[v.id]={lv:h,src:'pre',ts:Date.now()}}});
  updVlvBadges();document.querySelectorAll('.vlvb.pend').forEach(e=>e.remove());
}
function card(v){
  const c=document.createElement('div');c.className='card';
  c.innerHTML='<img src="'+esc(v.thumb)+'" alt="">'+(v.dur?'<span class="dur">'+durTxt(v.dur)+'</span>':'')+'<button class="star">'+(S.favs.some(f=>f.id===v.id)?'★':'☆')+'</button><div><span class="vt">'+esc(v.title)+'</span><span class="vm">'+vlvBadge(v.id)+'<small>'+esc(v.ch||'')+'</small></span></div>';
  c.onclick=()=>openYT(v);
  c.querySelector('.star').setAttribute('aria-label','Guardar video');c.querySelector('.star').onclick=e=>{e.stopPropagation();openFavPicker(v,()=>{e.target.textContent=S.favs.some(f=>f.id===v.id)?'★':'☆';if(!$('v-favs').classList.contains('hide'))renderFavs()})};
  {const r=S.resume[v.id];if(r&&r.d){const bar=document.createElement('div');bar.className='rbar';bar.innerHTML='<i style="width:'+Math.min(100,Math.round(r.t/r.d*100))+'%"></i>';c.appendChild(bar);const rt=document.createElement('span');rt.className='rtime';rt.textContent='▶ '+fmt(r.t);c.appendChild(rt)}}
  return c;
}
function favToggle(v){const i=S.favs.findIndex(f=>f.id===v.id);if(i>=0)S.favs.splice(i,1);else S.favs.unshift({id:v.id,title:v.title,thumb:v.thumb,ch:v.ch});save()}
function fdName(id){const f=S.folders.find(x=>x.id===id);return f?f.ic+' '+f.name:'Sin carpeta'}
function renderFavs(){
  const g=$('favgrid'),bar=$('fdbar');if(!g)return;
  if(S.favFolder!=='all'&&S.favFolder!==''&&!S.folders.some(f=>f.id===S.favFolder))S.favFolder='all';
  const cnt=id=>S.favs.filter(v=>(v.fd||'')===id).length;
  bar.innerHTML='<button class="fd'+(S.favFolder==='all'?' on':'')+'" data-f="all">📂 Todos <b>'+S.favs.length+'</b></button>'+S.folders.map(f=>'<button class="fd'+(S.favFolder===f.id?' on':'')+'" data-f="'+f.id+'">'+esc(f.ic)+' '+esc(f.name)+' <b>'+cnt(f.id)+'</b></button>').join('')+(cnt('')&&S.folders.length?'<button class="fd'+(S.favFolder===''?' on':'')+'" data-f="">🗂 Sin carpeta <b>'+cnt('')+'</b></button>':'')+(S.favFolder!=='all'&&S.favFolder!==''?'<button onclick="fdEdit(\''+S.favFolder+'\')" aria-label="Cambiar el nombre de esta carpeta">✏</button><button onclick="fdDel(\''+S.favFolder+'\')" aria-label="Borrar esta carpeta">🗑</button>':'');
  const list=S.favs.filter(v=>S.favFolder==='all'||(v.fd||'')===S.favFolder);
  g.innerHTML='';
  if(!list.length){g.innerHTML='<p class="msg">'+(S.favs.length?'Esta carpeta está vacía. Toca ⭐ en un video para moverlo aquí.':'Aún no guardas videos. Toca ☆ en cualquier video.')+'</p>';return}
  list.forEach(v=>{const c=card(v);if(S.favFolder==='all'&&v.fd){const t=document.createElement('span');t.className='fdtag';t.textContent=fdName(v.fd);c.appendChild(t)}g.appendChild(c)});
}
$('fdbar').addEventListener('click',e=>{const b=e.target.closest('button[data-f]');if(!b)return;S.favFolder=b.dataset.f;save();renderFavs()});
const FD_IC=['🎵','🎙','🎬','📺','🗣','📚','⭐','🔥','💼','🌍','😂','🎯'];
function fdMake(name){
  name=String(name||'').trim().slice(0,40);if(!name)return null;
  const ic=/music|músic|canci|song/i.test(name)?'🎵':/podcast/i.test(name)?'🎙':/serie|película|movie|film/i.test(name)?'🎬':/\b(a1|a2|b1|b2|c1|c2)\b/i.test(name)?'📚':FD_IC[S.folders.length%FD_IC.length];
  const f={id:'f'+Date.now(),name,ic};S.folders.push(f);save();return f}
function fdNew(after){
  const f=fdMake(prompt('Nombre de la carpeta (ej: Música, Podcasts B1, Series):'));if(!f)return null;
  if(after)after(f);else{S.favFolder=f.id;renderFavs()}
  return f;
}
function fdEdit(id){const f=S.folders.find(x=>x.id===id);if(!f)return;const n=(prompt('Nuevo nombre de la carpeta:',f.name)||'').trim().slice(0,40);if(!n)return;f.name=n;const ic=(prompt('Emoji de la carpeta (opcional):',f.ic)||'').trim();if(ic)f.ic=[...ic][0];save();renderFavs()}
function fdDel(id){const f=S.folders.find(x=>x.id===id);if(!f)return;if(!confirm('¿Borrar la carpeta «'+f.name+'»? Sus videos no se borran: pasan a "Sin carpeta".'))return;S.favs.forEach(v=>{if(v.fd===id)v.fd=''});S.folders=S.folders.filter(x=>x.id!==id);S.favFolder='all';save();renderFavs()}
function openFavPicker(v,done){
  const ex=S.favs.find(f=>f.id===v.id),pc=$('popc'),n=id=>S.favs.filter(f=>(f.fd||'')===id).length,row=(id,ic,nm)=>{const on=!!ex&&(ex.fd||'')===id;return '<button data-f="'+esc(id)+'" aria-pressed="'+on+'" class="'+(on?'on':'')+'"><span>'+esc(ic)+'</span><b class="grow ell">'+esc(nm)+'</b><small>'+(on?'✓ Aquí':n(id))+'</small></button>'};
  pc.innerHTML='<div class="row vs-dh"><h2 class="grow">'+(ex?'Guardado':'Guardar video')+'</h2><button onclick="closePop()" aria-label="Cerrar">✕</button></div><p class="msg ell">'+esc(v.title||'')+'</p><div class="fdl">'+row('','🗂','Guardados')+S.folders.map(f=>row(f.id,f.ic,f.name)).join('')+'</div><form class="row fdn"><input class="grow" maxlength="40" placeholder="Nueva carpeta" aria-label="Nombre de la carpeta nueva"><button type="submit">Crear y guardar</button></form>'+(ex?'<button class="fdx" data-del="1">Quitar de guardados</button>':'');
  $('pop').classList.remove('hide');
  const put=fd=>{let it=S.favs.find(f=>f.id===v.id);if(!it){it={id:v.id,title:v.title,thumb:v.thumb||('https://i.ytimg.com/vi/'+v.id+'/mqdefault.jpg'),ch:v.ch||'',dur:v.dur||null};S.favs.unshift(it)}it.fd=fd;save();closePop();toast('Guardado en '+(fd?fdName(fd):'Guardados'));done&&done()};
  pc.querySelector('.fdl').onclick=e=>{const b=e.target.closest('button');if(b)put(b.dataset.f)};
  pc.querySelector('.fdn').onsubmit=e=>{e.preventDefault();const f=fdMake(e.target.querySelector('input').value);if(f)put(f.id);else e.target.querySelector('input').focus()};
  const d=pc.querySelector('[data-del]');if(d)d.onclick=()=>{const old=S.favs.slice();S.favs=S.favs.filter(f=>f.id!==v.id);save();closePop();done&&done();toastUndo('Quitado de guardados',()=>{S.favs=old;save();done&&done()})};
}
const favCur=()=>cur&&S.favs.find(f=>f.id===cur.id||(cur.from&&f.id===cur.from));
function toggleFav(){if(!cur||cur.type!=='yt')return;const f=favCur();openFavPicker(f?Object.assign({},cur,{id:f.id}):cur,updFav)}
function updFav(){const on=!!favCur();$('favbtn').textContent=on?'★ Guardado':'☆ Guardar';$('favbtn').setAttribute('aria-pressed',!!on);$('favbtn').classList.toggle('hide',!cur||cur.type!=='yt')}


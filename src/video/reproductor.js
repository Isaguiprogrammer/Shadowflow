/* ===================== 4. REPRODUCTOR ===================== */
let cur=null,subs=[],act=-1,loop=false,ytp=null,dur=0,apLine=-1,autoPause=false;
let apiLoading=false;
function loadAPI(cb){
  if(window.YT&&YT.Player)return cb();
  window._cbs=window._cbs||[];window._cbs.push(cb);
  if(apiLoading)return;apiLoading=true;
  window.onYouTubeIframeAPIReady=()=>window._cbs.forEach(f=>f());
  const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';
  s.onerror=()=>{apiLoading=false;window._cbs=[];s.remove();ytFail()};
  document.head.appendChild(s);
}
function now(){try{if(cur.type==='yt')return(ytp&&ytp.getCurrentTime)?ytp.getCurrentTime():0;return $('locvid').currentTime||0}catch(e){return 0}}
function seek(t){try{if(cur.type==='yt'){ytp&&ytp.seekTo&&ytp.seekTo(Math.max(0,t),true);ytp&&ytp.playVideo&&ytp.playVideo()}else{$('locvid').currentTime=Math.max(0,t);$('locvid').play()}}catch(e){}}
function pauseP(){try{if(!cur)return;cur.type==='yt'?ytp&&ytp.pauseVideo&&ytp.pauseVideo():$('locvid').pause()}catch(e){}}
function getDur(){try{if(cur.type==='yt'&&ytp&&ytp.getDuration)return ytp.getDuration()||0}catch(e){}return cur&&cur.type==='file'?($('locvid').duration||0):0}
function setSpeed(v){v=parseFloat(v);try{cur.type==='yt'?ytp&&ytp.setPlaybackRate&&ytp.setPlaybackRate(v):($('locvid').playbackRate=v)}catch(e){}try{vsSw()}catch(e){}}

/* el reproductor avisa cuando está listo; si no lo hace, se prueba solo con la otra dirección de YouTube antes de molestar */
let ytRdy=false,ytTm=0;
function ytFail(){if(!cur||cur.type!=='yt')return;clearTimeout(ytTm);$('verr').innerHTML='<b>YouTube no cargó.</b> '+(navigator.onLine===false?'No hay internet en este dispositivo.':'Suele ser la conexión o un bloqueador de anuncios.')+' <button onclick="ytLoad(cur.id,0)">Cargar otra vez</button>'}
function ytLoad(id,at,alt){
  $('verr').innerHTML='';clearTimeout(ytTm);
  const wait=()=>{clearTimeout(ytTm);ytTm=setTimeout(()=>{if(ytRdy||!cur||cur.id!==id)return;if(alt||!(window.YT&&YT.Player))ytFail();else ytLoad(id,at,1)},alt?12000:9000)};
  wait();
  loadAPI(()=>{
    if(!cur||cur.id!==id)return;
    if(ytRdy&&ytp&&ytp.loadVideoById){clearTimeout(ytTm);ytp.loadVideoById({videoId:id,startSeconds:at});setTimeout(()=>{try{ytp.playVideo()}catch(e){}},400);vsSw();return}
    ytRdy=false;try{ytp&&ytp.destroy&&ytp.destroy()}catch(e){}$('ytbox').innerHTML='<div id="ytp"></div>';wait();
    const me=ytp=new YT.Player('ytp',{videoId:id,width:'100%',height:'100%',...(alt?{host:'https://www.youtube-nocookie.com'}:{}),
      playerVars:{rel:0,modestbranding:1,playsinline:1,autoplay:1,iv_load_policy:3,hl:'en',start:Math.floor(at),origin:location.protocol.startsWith('http')?location.origin:undefined},
      events:{
        onReady:()=>{if(ytp!==me)return;ytRdy=true;clearTimeout(ytTm);$('verr').innerHTML='';if(cur&&cur.type==='yt'&&cur.id!==id)ytp.loadVideoById(cur.id);fillMeta()},
        onStateChange:(ev)=>{fillMeta();try{dur=ytp.getDuration()}catch(e){}try{if(ev&&ev.data===0)vlogMark()}catch(e){}if(ev&&ev.data===5){try{ytp.playVideo()}catch(e){}}if(ev&&ev.data===0&&S.vidLoop){try{ytp.seekTo(0,true);ytp.playVideo()}catch(e){}}},
        onError:e=>{if(e.data===101||e.data===150){handleBlocked();return}const m={2:'ID inválido.',5:'Error del reproductor.',100:'Video no encontrado o privado.',101:'El dueño no permite reproducirlo fuera de YouTube.',150:'El dueño no permite reproducirlo fuera de YouTube.'};
          $('verr').innerHTML=(m[e.data]||'Error '+e.data)+' <a style="color:var(--a)" target="_blank" href="https://www.youtube.com/watch?v='+esc(cur.id)+'">Abrir en YouTube</a>'}
      }});
  });
}
/* video bloqueado → la otra subida que sí funcionó: al volver se abre esa directamente, con su letra */
SF_MERGE.push((m,cl,lo)=>{m.valt=Object.assign({},cl&&cl.valt,lo&&lo.valt)});
function openYT(v,at=0){
  if(!vidGate(v.id))return;
  let from='';{const b=S.valt&&S.valt[v.id];if(b&&b.id&&b.id!==v.id&&!S.blocked[b.id]){from=v.id;v={id:b.id,title:b.title||v.title,thumb:v.thumb||b.thumb,ch:v.ch}}}
  {const r=S.resume[v.id];if(!at&&r&&r.t>8&&(!r.d||r.t<r.d-15)){at=Math.max(0,r.t-2);setTimeout(()=>resumeBar(at),600)}else setTimeout(()=>{const b=$('resbar');if(b)b.classList.add('hide')},0)}
  cur={type:'yt',id:v.id,title:v.title,thumb:v.thumb,ch:v.ch,from};
  addVHist({type:'yt',id:v.id,title:v.title,thumb:v.thumb||('https://i.ytimg.com/vi/'+v.id+'/mqdefault.jpg'),ch:v.ch||''});
  S.lastVid={id:v.id,title:v.title,thumb:v.thumb||('https://i.ytimg.com/vi/'+v.id+'/mqdefault.jpg'),ch:v.ch||'',at:Date.now()};save();
  startStudy();
  $('locvid').pause();$('locvid').classList.add('hide');$('ytbox').classList.remove('hide');
  $('verr').textContent='';
  ytLoad(v.id,at);
  if(!hasSource())autoYT();
}
function fillMeta(){
  try{const vd=ytp.getVideoData();
    if(cur&&cur.type==='yt'&&vd&&vd.video_id===cur.id&&vd.title&&cur.title!==vd.title){
      cur.title=vd.title;$('vtitle').textContent=vd.title;if(S.lastVid&&S.lastVid.id===cur.id){S.lastVid.title=vd.title;save()}if(!$('lq').dataset.t)$('lq').value=cleanTitle(vd.title)}
  }catch(e){}
}
function migrate(a,b){['trans','cache','src','off'].forEach(k=>{if(S[k][a]!==undefined)S[k][b]=S[k][a]});save()}
let swaps=0;
const ALT_RE=/slowed|reverb|sped\s*up|speed\s*up|nightcore|daycore|8d audio|lo-?fi|remix|acoustic|live|cover|instrumental|karaoke/i;
function versionTags(t){return (String(t||'').match(new RegExp(ALT_RE.source,'ig'))||[]).map(x=>x.toLowerCase().replace(/\s+/g,' '))}
const isAltSpeed=t=>/slowed|sped\s*up|speed\s*up|nightcore|daycore/i.test(String(t||''));
function altTag(t){const m=String(t||'').match(/slowed(?:\s*\+?\s*reverb)?|sped\s*up|speed\s*up|nightcore|daycore/i);return m?m[0].toLowerCase():'alterada'}
async function handleBlocked(){
  const bad=cur.id;S.blocked[bad]=1;save();
  const base=cleanTitle(cur.title),tags=[...new Set(versionTags(cur.title))];
  if(swaps>=4||!base||/^video [\w-]{11}$/i.test(cur.title)){$('verr').innerHTML=blockedMsg();return}
  const vtxt=tags.length?' ('+tags.join(' + ')+')':'';
  $('verr').textContent='⛔ El autor de este video no permite verlo fuera de YouTube. Buscando otra subida de la misma versión'+vtxt+'...';
  const sufs=tags.length?[' '+tags.join(' '),' '+tags[0]]:[' lyrics',' audio',''];
  for(const suf of sufs){
    let list=[];try{list=await searchVideos(base+suf,10,false)}catch(e){}
    const alt=list.find(x=>x.id!==bad&&!S.blocked[x.id]&&tags.every(t=>new RegExp(t.replace(/\s+/g,'\\s*'),'i').test(x.title)));
    if(!cur||cur.id!==bad)return;
    if(alt){swaps++;migrate(bad,alt.id);if(!S.valt)S.valt={};[bad,cur.from].forEach(k=>{if(k)S.valt[k]={id:alt.id,title:alt.title,thumb:alt.thumb||''}});if(!cur.from)cur.from=bad;S.vhist=(S.vhist||[]).filter(x=>x.id!==alt.id);S.vhist.forEach(x=>{if(x.id===bad){x.id=alt.id;x.title=alt.title}});if(S.lastVid&&S.lastVid.id===bad){S.lastVid.id=alt.id;S.lastVid.title=alt.title}save();cur.id=alt.id;cur.title=alt.title;cur.thumb=alt.thumb;$('vtitle').textContent=alt.title;try{ytp.loadVideoById(alt.id)}catch(e){}
      $('verr').textContent='↪ Cambié a otra subida de la misma versión'+vtxt+': '+alt.title;updFav();if(!hasSrc(alt.id))autoYT();return}
  }
  $('verr').innerHTML=tags.length?'⛔ Ninguna subida de la versión'+esc(vtxt)+' permite reproducirse fuera de YouTube, así que no la cambié por la original. <a style="color:var(--a)" target="_blank" href="https://www.youtube.com/watch?v='+esc(bad)+'">Abrir en YouTube</a> · <button onclick="document.getElementById(\'q\').value='+esc(JSON.stringify(base+' '+tags.join(' ')))+';show(\'search\');doSearch()">🔎 Ver otras subidas</button> · <button onclick="document.getElementById(\'file2\').click()">📁 Usar archivo local</button>':blockedMsg();
}
const blockedMsg=()=>'⛔ Ninguna versión permite reproducirse aquí. <button onclick="document.getElementById(\'file2\').click()">📁 Cargar audio/video local</button> (la letra se conserva).';
function openLocal(f,keep){
  if(!f)return;if(!keep)f=lfMatch(f);if(!keep&&!vidGate('file:'+f.name+':'+f.size))return;
  curFile=f;
  const old=cur&&cur.id,had=keep&&cur&&cur.type==='yt'&&subs.length;
  cur={type:'file',id:'file:'+f.name,title:f.name};
  addVHist({type:'file',id:cur.id,title:f.name,size:f.size});try{if(f.size<=150e6&&IDB.ok)idbPut('blob','lf:'+cur.id,f).catch(()=>{})}catch(e){}
  if(had)migrate(old,cur.id);
  startStudy();
  if(ytp&&ytp.pauseVideo)try{ytp.pauseVideo()}catch(e){}
  $('ytbox').classList.add('hide');
  const v=$('locvid');v.classList.remove('hide');v.src=URL.createObjectURL(f);v.play().catch(()=>{});vsSw();v.onended=()=>{if(S.vidLoop){v.currentTime=0;v.play().catch(()=>{})}};
  v.onloadedmetadata=()=>{dur=v.duration;relayoutPlain();const r=S.resume[cur.id];if(r&&r.t>8&&r.t<v.duration-15){v.currentTime=Math.max(0,r.t-2);resumeBar(r.t-2)}else $('resbar').classList.add('hide')};
  if(!hasSource())setTimeout(async()=>{const id=cur&&cur.id;if(!hasG()){try{await wPing()}catch(e){}}if(cur&&cur.id===id&&!hasSource()&&hasG())aiTranscribeStudy()},150)
}
function openLocalMany(fl){
  const a=[...(fl||[])].filter(f=>/^(audio|video)\//.test(f.type)||/\.(mp3|mp4|webm|mov|m4a|wav|ogg)$/i.test(f.name));
  if(!a.length){if(fl&&fl.length)toast('Elige archivos de audio o video');return}
  if(a.length===1){openLocal(a[0]);return}
  let n=0,big=0;
  a.forEach(f=>{const id='file:'+f.name;addVHist({type:'file',id,title:f.name,size:f.size});n++;
    if(f.size<=150e6&&IDB.ok){idbPut('blob','lf:'+id,f).catch(()=>{})}else big++});
  save();toast('📁 '+n+' archivos agregados a tu lista'+(big?' ('+big+' pesan más de 150 MB: tendrás que volver a elegirlos para practicar)':'. Toca ▶ Practicar en el que quieras'));
  show('files');
}
function hasSource(){return hasSrc(cur.id)}
function srcShow(){const id=cur.id;if(S.trans[id]){setSubs(parseRaw(S.trans[id]));$('srclabel').textContent='Manual'}else if(S.cache[id]){setSubs(S.cache[id]);$('srclabel').textContent=S.src[id]||'Guardado'}}
function startStudy(){
  show('study');
  $('nostudy').classList.add('hide');$('studywrap').classList.remove('hide');
  $('vtitle').textContent=cur.title;$('lq').value=cleanTitle(cur.title);delete $('lq').dataset.t;
  $('lres').innerHTML='';$('srcmsg').textContent='';$('verr').textContent='';
  dur=0;act=-1;subs=[];chunks=[];pickSync=false;apLine=-1;swaps=0;
  const id=cur.id;
  if(hasSrc(id))srcShow();
  else{render();$('srclabel').textContent='—'}
  $('raw').value=S.trans[id]||'';
  setMode('read');updFav();renderVidLv();setTimeout(()=>vidLevelEnsure(id),3000);
  setTimeout(()=>{if(cur&&cur.id===id){preUI();if(cur.type==='yt')preAuto();else preWhisper(false)}},2500);
}
$('lq').addEventListener('input',e=>{e.target.dataset.t='1'});


/* ===================== 34. INICIO (dashboard) ===================== */
const LVINFO={A1:['Principiante','Te presentas, entiendes frases muy básicas y palabras del día a día.'],A2:['Elemental','Hablas de tu rutina, compras y tu entorno con frases sencillas.'],B1:['Intermedio','Te defiendes viajando, das opiniones y sigues series con subtítulos.'],B2:['Intermedio alto','Sigues noticias, podcasts y debates con hablantes nativos.'],C1:['Avanzado','Entiendes charlas TED, textos largos y matices implícitos.'],C2:['Maestría','Lo entiendes prácticamente todo: humor, ironía y jerga.']};
const LVQ={A1:['easy english for beginners','english stories for kids','slow english conversation','learn english colors numbers'],A2:['easy english podcast','english listening practice A2','simple english conversations daily life','disney songs lyrics'],B1:['english podcast intermediate','pop songs lyrics','friends sitcom scenes','english vlog subtitles'],B2:['TED-Ed','BBC 6 minute english','english podcast for learners B2','movie scenes english'],C1:['TED talk','Lex Fridman clip','BBC news report','stand up comedy clean'],C2:['BBC documentary','Oxford union debate','Joe Rogan clip','Shakespeare monologue']};
/* esqueleto de carga: n renglones; con t, además un título */
function skl(n,t){return '<div class="skl" role="status" aria-label="Cargando">'+(t?'<i class="skel k1"></i><i class="skel k2"></i>':'')+'<i class="skel"></i>'.repeat(n)+'</div>'}
function goSearch(q){show('search');$('q').value=q;doSearch()}
document.addEventListener('click',e=>{const b=e.target.closest('.qchip[data-q]');if(b)goSearch(b.dataset.q)});
function renderSChips(){const el=$('s-chips');if(el)el.innerHTML='<span class="msg">Ideas para '+S.level+':</span>'+tlLVQ(S.level).map(q=>'<button class="qchip" data-q="'+esc(q)+'">'+esc(q)+'</button>').join('')}

/* ===================== 37. CONTINUAR DONDE TE QUEDASTE ===================== */
function resumeBar(t){const b=$('resbar');if(!b)return;b.innerHTML='⏯ Continuando donde te quedaste: <b>'+fmt(t)+'</b><button onclick="seek(0);this.parentNode.classList.add(\'hide\')">↺ Desde el inicio</button><button onclick="this.parentNode.classList.add(\'hide\')">✕</button>';b.classList.remove('hide');clearTimeout(b._t);b._t=setTimeout(()=>b.classList.add('hide'),9000)}
setInterval(()=>{
  if(!cur||document.hidden)return;
  let playing=false;try{playing=cur.type==='yt'?!!(ytp&&ytp.getPlayerState&&ytp.getPlayerState()===1):!$('locvid').paused}catch(e){}
  if(!playing)return;
  const t=now(),d=getDur();if(!(t>0))return;
  if(d&&t>d-15){if(S.resume[cur.id]){delete S.resume[cur.id];save()}return}
  S.resume[cur.id]={t:Math.round(t),d:Math.round(d||0),ts:Date.now(),title:cur.title||'',thumb:cur.thumb||''};
  const ks=Object.keys(S.resume);if(ks.length>150){ks.sort((a,b)=>S.resume[a].ts-S.resume[b].ts).slice(0,ks.length-150).forEach(k=>delete S.resume[k])}
  save();
},4000);


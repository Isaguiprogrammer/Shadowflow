/* ===================== v33: Echo (mascota), reproductor propio y Audios locales ===================== */
try{const h=$('hlogo');if(h)h.innerHTML=SF_MARK(34)}catch(e){}

/* ---------- reproductor propio: botón central, pantalla negra y barra completa ---------- */
const SFP_I={play:'<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" fill="currentColor"/></svg>',pause:'<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="6" y="4.5" width="4.2" height="15" rx="1.4" fill="currentColor"/><rect x="13.8" y="4.5" width="4.2" height="15" rx="1.4" fill="currentColor"/></svg>'};
function sfpAttach(m,host,opt){if(!m||!host||m._sfp)return;m._sfp=1;opt=opt||{};m.controls=false;m.removeAttribute('controls');
  const ov=document.createElement('div');ov.className='sfp-ov empty';
  ov.innerHTML='<div class="sfp-vis"><div class="sfp-mk">'+SF_MARK(76)+'</div><div class="sfp-eq">'+'<i></i>'.repeat(11)+'</div><small class="sfp-nm"></small></div><button class="sfp-big" aria-label="Reproducir">'+SFP_I.play+'</button>'
   +'<div class="sfp-bar"><button data-a="b" title="Atrás 5 s">↺5</button><button data-a="p" class="sfp-pp" title="Reproducir / pausa">'+SFP_I.play+'</button><button data-a="f" title="Adelante 5 s">5↻</button><span class="sfp-t">0:00</span><input type="range" class="sfp-seek" min="0" max="1000" value="0" aria-label="Posición"><span class="sfp-d">0:00</span><button data-a="r" class="sfp-rate" title="Velocidad">1x</button>'+(opt.fs===false?'':'<button data-a="fs" title="Pantalla completa">⛶</button>')+'</div>';
  host.appendChild(ov);const $q=s=>ov.querySelector(s),big=$q('.sfp-big'),pp=$q('.sfp-pp'),seek=$q('.sfp-seek'),tt=$q('.sfp-t'),dd=$q('.sfp-d'),rt=$q('.sfp-rate');let drag=false,hideT=null;
  const tog=()=>{if(!m.currentSrc){toast('Primero elige un audio o video');return}if(m.paused)m.play().catch(()=>{});else m.pause()};
  big.onclick=e=>{e.stopPropagation();tog()};ov.addEventListener('click',e=>{if(e.target===ov||e.target.closest('.sfp-vis'))tog()});
  ov.querySelector('.sfp-bar').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();const a=b.dataset.a;
    if(a==='p')tog();else if(a==='b')m.currentTime=Math.max(0,m.currentTime-5);else if(a==='f')m.currentTime=Math.min(m.duration||1e9,m.currentTime+5);
    else if(a==='r'){const R=[0.75,0.9,1,1.15,1.25],i=(R.indexOf(m.playbackRate)+1)%R.length;m.preservesPitch=true;m.playbackRate=R[i];const s=$('l-speed');if(s&&m.id==='l-media')s.value=String(R[i])}
    else if(a==='fs'){const el=opt.fsEl||host;try{document.fullscreenElement?document.exitFullscreen():(el.requestFullscreen||el.webkitRequestFullscreen).call(el)}catch(x){}}});
  seek.oninput=()=>{drag=true;if(isFinite(m.duration))tt.textContent=fmt(seek.value/1000*m.duration)};seek.onchange=()=>{if(isFinite(m.duration))m.currentTime=seek.value/1000*m.duration;drag=false};
  const upd=()=>{const pl=!m.paused&&!m.ended;ov.classList.toggle('playing',pl);big.innerHTML=pl?SFP_I.pause:SFP_I.play;pp.innerHTML=big.innerHTML;
    const d=m.duration;if(!drag){tt.textContent=fmt(m.currentTime||0);if(isFinite(d)&&d>0)seek.value=Math.round(m.currentTime/d*1000)}dd.textContent=isFinite(d)&&d>0?fmt(d):'0:00';rt.textContent=(m.playbackRate||1)+'x';
    ov.classList.toggle('empty',!m.currentSrc);ov.classList.toggle('audio',!m.videoWidth);if(opt.hideHost)host.classList.toggle('aud',!m.videoWidth);if(pl){clearTimeout(hideT);hideT=setTimeout(()=>ov.classList.add('idle'),2200)}else ov.classList.remove('idle')};
  ['play','pause','timeupdate','loadedmetadata','emptied','ratechange','ended','loadeddata'].forEach(ev=>m.addEventListener(ev,upd));
  ov.addEventListener('mousemove',()=>{ov.classList.remove('idle');if(!m.paused){clearTimeout(hideT);hideT=setTimeout(()=>ov.classList.add('idle'),2200)}});
  const vis=()=>{const h=m.classList.contains('hide');ov.style.display=h?'none':'';if(opt.hideHost)host.style.display=h?'none':''};new MutationObserver(vis).observe(m,{attributes:true,attributeFilter:['class']});vis();
  m._sfpName=n=>{const e=$q('.sfp-nm');if(e)e.textContent=n||''};upd()}

/* ---------- Audios locales: menús agrupados y todo automático ---------- */
const AL_FMT=[['dialogue','👥','Diálogo','2 personas'],['trio','🗣','Conversación','3 personas'],['interview','🎤','Entrevista','Presentador e invitado'],['news','📻','Noticia / radio','1 presentador'],['story','📖','Historia','Relato personal'],['monologue','🎙','Charla / podcast','1 persona']];
const AL_TOP=['viajes','trabajo','tecnología','salud','cine y series','deportes','comida','medio ambiente','dinero','ciencia'];
const AL_FMT_EN={dialogue:'a DIALOGUE between 2 speakers (one female, one male) with natural turn-taking',trio:'a CONVERSATION between 3 speakers (A, B and C; mix of genders) with natural turn-taking, interruptions and agreement/disagreement',interview:'an INTERVIEW between a host (A) and a guest (B), with real questions and detailed answers',news:'a RADIO NEWS report or announcement by 1 presenter, clear and informative',story:'a personal STORY or anecdote told by 1 speaker, with a beginning, a problem and an ending',monologue:'a MONOLOGUE by 1 speaker (podcast, talk, voicemail or announcement)'};
function alAi(on){const p=$('al-ai');if(!p)return;const show=on!=null?on:p.classList.contains('hide');p.classList.toggle('hide',!show);if(show)alAiRender();$('al-aibtn').classList.toggle('on',show)}
function alAiRender(){const f=S.lfmt||'dialogue';$('al-fmts').innerHTML=AL_FMT.map(x=>'<button class="al-fmt'+(f===x[0]?' on':'')+'" onclick="S.lfmt=\''+x[0]+'\';save();alAiRender()"><span>'+x[1]+'</span><b>'+x[2]+'</b><small>'+x[3]+'</small></button>').join('');
  $('al-tops').innerHTML=AL_TOP.map(t=>'<button class="qchip" onclick="$(\'l-topic\').value=\''+t+'\';S.ltopic=\''+t+'\';save()">'+t+'</button>').join('');$('al-ailv').textContent=S.level;
  $('al-ainq').textContent=(Math.max(1,Math.min(10,+S.exn||5)))+' preguntas · '+(QTYPE_L[S.extype]||'Opción múltiple')}
function alMenu(e){if(e)e.stopPropagation();$('al-menu').classList.toggle('hide')}
document.addEventListener('click',e=>{const m=$('al-menu');if(m&&!m.classList.contains('hide')&&!e.target.closest('.al-more'))m.classList.add('hide');const c=$('al-cfg');if(c&&!c.classList.contains('hide')&&!e.target.closest('.al-qh')&&!e.target.closest('#al-cfg'))c.classList.add('hide')});
function alCfg(e){if(e)e.stopPropagation();$('al-cfg').classList.toggle('hide')}
function alCfgLbl(){const b=$('al-qcfg');if(b)b.innerHTML='⚙ '+(Math.max(1,Math.min(10,+S.exn||5)))+' · '+esc((QTYPE_L[S.extype]||'Opción múltiple').split(' /')[0])+' · '+S.level}
let alAutoBusy=false;
function alSaveBtn(){exSave();toast('💾 Guardado en tus audios guardados');updExN()}

try{sfpAttach($('l-media'),$('l-player'),{hideHost:true});const lv=$('locvid');if(lv)sfpAttach(lv,lv.parentNode)}catch(e){console.warn(e)}

/* ===================== v34: Mochi (tigre), intro animada, Whisper en Audios locales y progreso ===================== */
function pandaSVG(o){o=o||{};const u=o.uid||'pm',bg=o.bg!==false;
  return '<svg class="sfmark panda'+(o.talk?' talk':'')+(o.cls?' '+o.cls:'')+'" '+(o.size?'width="'+o.size+'" height="'+o.size+'" ':'')+'viewBox="0 0 512 512" aria-hidden="true">'
  +'<defs><linearGradient id="'+u+'bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--d4)"/><stop offset=".55" style="stop-color:var(--d3)"/><stop offset="1" style="stop-color:var(--d2)"/></linearGradient><radialGradient id="'+u+'gl" cx=".5" cy=".42" r=".6"><stop offset="0" style="stop-color:var(--a)" stop-opacity=".45"/><stop offset="1" style="stop-color:var(--a)" stop-opacity="0"/></radialGradient><linearGradient id="'+u+'hp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--a2)"/><stop offset="1" style="stop-color:var(--a3)"/></linearGradient><linearGradient id="'+u+'cp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--a)"/><stop offset="1" style="stop-color:var(--a3)"/></linearGradient><radialGradient id="'+u+'fc" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#c8944f"/><stop offset=".5" stop-color="#8a5a2b"/><stop offset="1" stop-color="#3f2711"/></radialGradient><radialGradient id="'+u+'mz" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#fff7e4"/><stop offset=".65" stop-color="#ecd7ac"/><stop offset="1" stop-color="#c39a61"/></radialGradient><radialGradient id="'+u+'ey" cx=".5" cy=".42" r=".6"><stop offset="0" stop-color="#fde68a"/><stop offset=".55" stop-color="#f59e0b"/><stop offset="1" stop-color="#92400e"/></radialGradient><linearGradient id="'+u+'bk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fcd34d"/><stop offset="1" stop-color="#c2670a"/></linearGradient><radialGradient id="'+u+'sh" cx=".5" cy=".5" r=".55"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#1c0e04" stop-opacity=".55"/></radialGradient></defs>'
  +(bg?'<rect width="512" height="512" rx="120" fill="url(#'+u+'bg)"/><rect width="512" height="512" rx="120" fill="url(#'+u+'gl)"/>':'')
  +'<g class="pd-head"><g class="pd-ears"><path class="dr" style="--d:.05s" d="M112 196 C92 150 96 108 112 84 C150 98 188 124 206 156 Z" fill="#5a3818" stroke="#1c0e04" stroke-width="7" stroke-linejoin="round"/><path class="dr" style="--d:.1s" d="M400 196 C420 150 416 108 400 84 C362 98 324 124 306 156 Z" fill="#5a3818" stroke="#1c0e04" stroke-width="7" stroke-linejoin="round"/><path class="fi" d="M118 176 C108 148 110 122 118 104 C146 118 168 134 182 152 Z" fill="#c8944f" opacity=".55"/><path class="fi" d="M394 176 C404 148 402 122 394 104 C366 118 344 134 330 152 Z" fill="#c8944f" opacity=".55"/></g><path class="dr" style="--d:.15s" d="M256 122 C350 122 432 190 432 292 C432 388 362 452 256 452 C150 452 80 388 80 292 C80 190 162 122 256 122 Z" fill="url(#'+u+'fc)" stroke="#1c0e04" stroke-width="4" stroke-linejoin="round"/><path class="fi" d="M256 122 C350 122 432 190 432 292 C432 388 362 452 256 452 C150 452 80 388 80 292 C80 190 162 122 256 122 Z" fill="url(#'+u+'sh)"/><g class="fi" stroke="#2a1608" stroke-width="3" stroke-linecap="round" fill="none" opacity=".5"><path d="M118 300 q10 -14 22 -2"/><path d="M104 336 q10 -14 22 -2"/><path d="M130 372 q10 -14 22 -2"/><path d="M394 300 q-10 -14 -22 -2"/><path d="M408 336 q-10 -14 -22 -2"/><path d="M382 372 q-10 -14 -22 -2"/><path d="M168 410 q10 -14 22 -2"/><path d="M344 410 q-10 -14 -22 -2"/><path d="M256 424 q10 -14 22 -2"/><path d="M226 424 q-10 -14 -22 -2"/></g><g class="fi" stroke="#e7c58d" stroke-width="2.6" stroke-linecap="round" fill="none" opacity=".35"><path d="M150 190 L168 214"/><path d="M178 160 L190 192"/><path d="M362 190 L344 214"/><path d="M334 160 L322 192"/><path d="M256 140 L256 172"/></g><path class="dr" style="--d:.35s" d="M256 246 C270 214 314 198 350 214 C392 232 410 290 386 336 C364 376 308 388 272 360 L256 346 L240 360 C204 388 148 376 126 336 C102 290 120 232 162 214 C198 198 242 214 256 246 Z" fill="url(#'+u+'mz)" stroke="#8a5f2b" stroke-width="4" stroke-linejoin="round"/><g class="fi" stroke="#b68a52" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".55"><path d="M256 250 L256 300"/><path d="M206 214 C190 232 176 252 170 276"/><path d="M306 214 C322 232 336 252 342 276"/><path d="M148 300 C160 330 184 350 212 356"/><path d="M364 300 C352 330 328 350 300 356"/></g><g class="pd-eyes"><circle cx="190" cy="274" r="56" fill="#1c0e04"/><circle cx="190" cy="274" r="50" fill="url(#'+u+'ey)"/><circle cx="190" cy="274" r="23" fill="#050201"/><circle cx="178" cy="262" r="8" fill="#fff" opacity=".9"/><circle cx="200" cy="288" r="3.5" fill="#fff" opacity=".6"/><circle cx="322" cy="274" r="56" fill="#1c0e04"/><circle cx="322" cy="274" r="50" fill="url(#'+u+'ey)"/><circle cx="322" cy="274" r="23" fill="#050201"/><circle cx="310" cy="262" r="8" fill="#fff" opacity=".9"/><circle cx="332" cy="288" r="3.5" fill="#fff" opacity=".6"/></g><path class="fi" d="M124 232 C150 206 206 202 244 236 C214 228 170 232 124 232 Z" fill="#2a1608"/><path class="fi" d="M388 232 C362 206 306 202 268 236 C298 228 342 232 388 232 Z" fill="#2a1608"/><path class="dr" style="--d:.5s" d="M256 262 C276 274 280 308 256 352 C232 308 236 274 256 262 Z" fill="url(#'+u+'bk)" stroke="#3a1c05" stroke-width="4" stroke-linejoin="round"/><path class="fi" d="M256 272 C264 282 266 300 256 322" stroke="#fff3c4" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/><g class="pd-mouth"><path class="ln" style="--d:.55s" d="M256 322 L256 352" stroke="#3a1c05" stroke-width="5" fill="none" stroke-linecap="round"/><path class="fi" d="M244 330 C246 344 250 352 256 356 C262 352 266 344 268 330 C262 336 250 336 244 330 Z" fill="#92400e" stroke="#3a1c05" stroke-width="3" stroke-linejoin="round"/></g></g><g class="pd-hp"><path class="ln" style="--d:.7s" d="M92 262 C92 92 420 92 420 262" stroke="url(#'+u+'hp)" stroke-width="26" fill="none" stroke-linecap="round"/><g class="pd-cup l"><rect x="58" y="222" width="62" height="112" rx="28" fill="url(#'+u+'cp)"/><rect x="72" y="244" width="20" height="68" rx="10" fill="#fff" opacity=".35"/></g><g class="pd-cup r"><rect x="392" y="222" width="62" height="112" rx="28" fill="url(#'+u+'cp)"/></g></g><path class="pd-w l" d="M36 250 q-16 28 0 56" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" opacity=".8"/><path class="pd-w r" d="M476 250 q16 28 0 56" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" opacity=".8"/></svg>'}
/* logo: la voz (amarillo) y su sombra (azul). El búho sigue solo en los rangos del Inicio. */
function SF_MARK(s,talk){const B=[[112,196,120],[184,116,208],[256,166,180],[328,188,208],[400,196,120]],r=(d,dy,c)=>B.map((b,i)=>'<rect class="b'+i+'" x="'+(b[0]+d-24)+'" y="'+(b[1]+dy)+'" width="48" height="'+b[2]+'" rx="24" fill="'+c+'"/>').join('');
  return '<svg class="sfmark sfwave'+(talk?' talk':'')+'" viewBox="0 0 512 512" width="'+s+'" height="'+s+'" aria-hidden="true"><rect x="8" y="8" width="496" height="496" rx="112" fill="#111528" stroke="#3b4574" stroke-width="16"/>'+r(18,18,'#5b6cff')+r(-8,-8,'#ffd23f')+'</svg>'}

try{const h=$('hlogo');if(h)h.innerHTML=SF_MARK(34)}catch(e){}

/* ---------- progreso bonito para tareas largas ---------- */
const AL_TIPS=['Escuchar con la transcripción oculta entrena más tu oído.','Repite cada frase en voz alta: eso es shadowing.','Toca una palabra de la transcripción para ver su significado.','Usa el bucle de línea para las frases difíciles.','Primero escucha completo, luego responde las preguntas.'];
let ALP={on:false,pct:null,label:'',t:0,tip:0};
function alProg(label,pct,step){const el=$('al-prog');if(!el)return;ALP.on=true;ALP.label=label;ALP.pct=pct==null?null:Math.max(0,Math.min(100,Math.round(pct)));if(step!=null)ALP.step=step;
  const st=[['Audio listo','📥'],['Transcribiendo','📝'],['Sincronizando palabra por palabra','🎯'],['Creando preguntas','✨']],cur=ALP.step==null?1:ALP.step;
  el.innerHTML='<div class="alp-top"><div class="alp-mk">'+SF_MARK(54,true)+'</div><div class="grow"><b>'+esc(label)+'</b><small>'+esc(AL_TIPS[ALP.tip%AL_TIPS.length])+'</small></div><span class="alp-pc">'+(ALP.pct==null?'':ALP.pct+'%')+'</span></div><div class="alp-bar'+(ALP.pct==null?' ind':'')+'"><i style="width:'+(ALP.pct==null?40:ALP.pct)+'%"></i></div>'
   +(ALP.step!=null&&ALP.step>=0?'<div class="alp-steps">'+st.map((s,i)=>'<span class="'+(i<cur?'ok':i===cur?'on':'')+'">'+(i<cur?'✓':s[1])+' '+s[0]+'</span>').join('')+'</div>':'');
  el.classList.remove('hide')}
function alProgOff(){ALP.on=false;ALP.step=null;const el=$('al-prog');if(el)el.classList.add('hide')}
setInterval(()=>{if(ALP.on){ALP.tip++;const s=$('al-prog')&&$('al-prog').querySelector('small');if(s)s.textContent=AL_TIPS[ALP.tip%AL_TIPS.length]}},4500);

/* ---------- Whisper en Audios locales: transcribe gratis y sincroniza palabra por palabra ---------- */
let ALW={busy:false};
async function alAudioPCM(f){const buf=await f.arrayBuffer();const ac=new (window.AudioContext||window.webkitAudioContext)({sampleRate:16000});let ab;try{ab=await ac.decodeAudioData(buf)}finally{try{ac.close()}catch(e){}}
  const n=ab.length,ch=ab.numberOfChannels,out=new Float32Array(n);for(let c=0;c<ch;c++){const d=ab.getChannelData(c);for(let i=0;i<n;i++)out[i]+=d[i]/ch}return {pcm:out,rate:ab.sampleRate}}
function alWhKey(f){return 'wh:ex:'+f.name+':'+f.size}
async function alWhisper(bg){if(ALW.busy||!exFile||S.ex.ai)return false;const alProg=bg?((t,p)=>alPill('🎯 Afinando la sincronía'+(p!=null?' · '+Math.round(p)+'%':'')+'…')):window.alProg;const alProgOff=bg?(()=>alPill('')):window.alProgOff;if(PRE.busy){toast('Whisper está ocupado con otro audio');return false}
  const f=exFile,name=S.ex.name,key=alWhKey(f);ALW.busy=true;
  try{let cached=IDB.ok?await idbGet('blob',key).catch(()=>null):null;let words=(cached&&cached.words)||[];
    if(!(cached&&cached.done)){
      alProg('Preparando el reconocimiento de voz…',null,exArr()?2:1);
      if(!PRE.ready){alProg('Descargando Whisper (solo la primera vez, ~40 MB)…',null);const r=await whCall({type:'load',models:WH_MODELS,webgpu:!!navigator.gpu},'ready');PRE.ready=true;PRE.dev=r.dev}
      const {pcm,rate}=await alAudioPCM(f);const step=30*rate,N=Math.ceil(pcm.length/step);let k0=(cached&&cached.k)||0;
      for(let k=k0;k<N;k++){if(!S.ex||S.ex.name!==name){await idbPut('blob',key,{words,k,done:false}).catch(()=>{});return false}
        alProg(exArr()?'Sincronizando palabra por palabra…':'Transcribiendo en tu dispositivo (gratis)…',k/N*100,exArr()?2:1);
        const r=await whCall({type:'run',audio:pcm.slice(k*step,Math.min(pcm.length,(k+1)*step)),seq:k,off:k*30,lang:tlWh()},'res');
        r.ch.forEach(([txt,t])=>{if(t==null)return;const at=k*30+t;String(txt).trim().split(/\s+/).filter(Boolean).forEach(w=>words.push({t:at,w}))});
        if(k%4===3)await idbPut('blob',key,{words,k:k+1,done:false}).catch(()=>{})}
      await idbPut('blob',key,{words,k:N,done:true}).catch(()=>{})}
    if(!words.length)return false;
    const a=exArr(),d=exDur()||0;let lines=null;
    if(a&&a.length){const res=preAlign(a.map(x=>({t:x.t,s0:x.s,e0:x.e})),words,d);
      if(res&&res.lines)lines=res.lines.map((L,i)=>{const aa=(L.a||[]).map(v=>v==null?null:Math.round(v*100)/100);const s0=aa.find(v=>v!=null);return {t:L.t,s:s0!=null?Math.max(0,s0-0.08):a[i].s,e:a[i].e,a:aa.some(v=>v==null)?null:aa}})}
    if(!lines&&!(a&&a.length)){lines=[];let L=null;words.forEach((x,i)=>{const gap=i?x.t-words[i-1].t:0;if(!L||L.a.length>=14||gap>1.2||(L.a.length>=5&&/[.!?]$/.test(words[i-1].w))){L={t:'',a:[],s:x.t};lines.push(L)}L.t+=(L.t?' ':'')+x.w;L.a.push(Math.round(x.t*100)/100)});
      lines.forEach((L,i)=>{L.s=Math.max(0,L.a[0]-0.08);const nx=lines[i+1];L.e=nx?nx.a[0]-0.05:L.a[L.a.length-1]+1.5})}
    if(!lines)return false;
    S.cache['file:'+name]=lines;S.ex.wsync=1;save();renderExTrans();toast('🎯 Sincronía palabra por palabra lista');return true}
  catch(e){console.warn(e);toast('⚠ No se pudo usar Whisper: '+(e.message||e));return false}
  finally{ALW.busy=false;alProgOff()}}
async function alAutoRun(){if(alAutoBusy||!S.ex||!S.ex.name||S.ex.ai)return;alAutoBusy=true;
  try{let a=exArr();
    if(!a&&exFile&&hasG()){alProg('Transcribiendo con IA…',null,1);a=await exTranscribe()}
    if(exFile&&!S.ex.wsync){const ok=await alWhisper();a=exArr()}
    if(a&&!(S.ex.qs&&S.ex.qs.length)){if(hasG()){alProg('Creando las preguntas…',null,3);await exGen()}else exMsg('✓ Transcripción lista. Para crear preguntas automáticas se necesita la IA (Gemini).')}}
  catch(e){}finally{alAutoBusy=false;alProgOff()}}
function alPractice(){if(!exFile){toast('Primero sube o elige un audio');return}openLocal(exFile,true)}


function rdPanel(w){const ai=$('rd-ai'),own=$('r-own');const showAi=w==='ai'&&ai.classList.contains('hide'),showOwn=w==='own'&&own.classList.contains('hide');ai.classList.toggle('hide',!showAi);own.classList.toggle('hide',!showOwn);$('rd-aib').classList.toggle('on',showAi);$('rd-ownb').classList.toggle('on',showOwn);document.querySelectorAll('.rd-lv').forEach(e=>e.textContent=S.level)}
setInterval(()=>{document.querySelectorAll('.rd-lv').forEach(e=>{if(e.textContent!==S.level)e.textContent=S.level});wrLvFix();lvPickSync()},1500);
/* el largo recomendado sale siempre del nivel que se muestra (antes podía quedarse el de una tarea anterior) */
function wrLvFix(){const e=$('w-level');if(!e||S.wr.path||(e.value===S.level&&S.wr.level===S.level&&wrLvFix.l===S.level))return;wrLvFix.l=S.wr.level=e.value=S.level;wrLenOpts();wrCount();renderWrGuide();save()}


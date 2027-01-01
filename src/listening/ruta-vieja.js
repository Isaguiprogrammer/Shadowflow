/* ===================== RUTA DE LISTENING ===================== */
const LSD={};
async function lsLoad(){const k=TL();if(LSD[k])return LSD[k];try{const r=await fetch('content/lp_'+(TL_ACTIVE.includes(k)?k:'en')+'.json?'+LIBCV,{cache:'no-cache'});if(r.ok)LSD[k]=await r.json();else if(r.status===404)LSD[k]={}}catch(e){}return LSD[k]||null}
const lsKey=lv=>TL()+'|'+lv;
function lsProg(lv){S.lsp=S.lsp||{};return S.lsp[lsKey(lv)]||(S.lsp[lsKey(lv)]={})}
function lsView(v){const el=$('v-search');el.classList.toggle('lsp',v==='path');S.lsview=v;if(!$('v-search').classList.contains('hide'))renderVbar('search');if(v==='path')lsHome();else{lsStop()}}
function lsStop(){try{if(LS.au){LS.au.onerror=LS.au.onplay=LS.au.onpause=LS.au.onended=LS.au.ontimeupdate=null;LS.au.pause();LS.au.removeAttribute('src');delete LS.au.dataset.k;LS.au.load()}}catch(e){}try{speechSynthesis.cancel()}catch(e){}LS.fb=null;LS.cur=null}
const LS={au:null,cur:null,lv:'A1',speed:1};
const LS_SP=[0.5,0.6,0.75,0.9,1,1.1,1.25,1.5];
async function lsHome(lv){
  lsStop();const el=$('ls-path'),D=await lsLoad();
  if(!D||!Object.keys(D).length){el.innerHTML='<div class="sheet"><p class="msg">La ruta de Listening de este idioma se está preparando. Mientras tanto puedes practicar con videos en "Buscar videos".</p></div>';return}
  const lvs=Object.keys(D);LS.lv=lv||(lvs.includes(LS.lv)?LS.lv:lvs[0]);lv=LS.lv;
  const OW=isOwner(),vis=(D[lv]||[]).map((t,i)=>[t,i]).filter(x=>OW||!x[0].real),arr=vis.map(x=>x[0]),pg=lsProg(lv),done=vis.filter(x=>pg['t'+x[1]]&&pg['t'+x[1]].best>=70).length;
  let h='<div class="al-head"><div class="grow"><h2>Ruta de Listening</h2><p class="msg">Escucha el audio, responde 5 preguntas y aprueba con 4 aciertos. '+(OW?'Los audios 🎙 reales (solo visibles para ti, dueño) llevan transcripción. ':'')+'Puedes bajar o subir la velocidad.</p></div></div>';
  h+='<div class="ls-lv">'+lvs.map(l=>'<button class="'+(l===lv?'on':'')+'" onclick="lsHome(\''+l+'\')">'+l+'</button>').join('')+'</div>';
  h+='<div class="sheet"><div class="row"><b class="grow">Nivel '+lv+' · '+done+' de '+arr.length+' audios aprobados</b></div><div style="height:8px;border-radius:6px;background:var(--p2);margin-top:8px;overflow:hidden"><div style="height:100%;width:'+Math.round(done/Math.max(1,arr.length)*100)+'%;background:var(--a)"></div></div></div>';
  let rec=false;
  vis.forEach(([t,i],n)=>{const x=pg['t'+i],ok=x&&x.best>=70,r=!ok&&!rec;if(r)rec=true;
    h+='<button class="sheet ls-card" onclick="lsOpen(\''+lv+'\','+i+')"><div class="row"><b class="grow">'+(n+1)+'. '+esc(t.title)+'<span class="ls-kind">'+esc({dialogue:'Diálogo',monologue:'Monólogo',announcement:'Anuncio',interview:'Entrevista',real:'🎙 Audio real'}[t.kind]||t.kind)+'</span></b>'+(ok?'<span class="badge" style="background:#4ade80;color:#000">✔ '+n20(x.best)+'</span>':x?'<span class="badge">Mejor '+n20(x.best)+'</span>':r?'<span class="badge" style="background:var(--a);color:var(--on)">Siguiente</span>':'')+'</div><span class="msg">'+esc(t.topic||'')+(x?' · '+x.tries+' intento'+(x.tries>1?'s':''):'')+'</span></button>'});
  el.innerHTML=h;
}
function lsHash(str){let h=0;for(let i=0;i<str.length;i++)h=(h*31+str.charCodeAt(i))|0;return Math.abs(h)}
function lsOrder(t,qi){const o=[0,1,2,3],r=lsHash(t.id+'|'+qi);for(let i=3;i>0;i--){const j=(r>>(i*3))%(i+1);[o[i],o[j]]=[o[j],o[i]]}return o}
async function lsOpen(lv,i){
  const D=await lsLoad(),t=D&&D[lv]&&D[lv][i];if(!t||(t.real&&!isOwner())){toast('No se pudo abrir el audio');return}
  lsStop();LS.lv=lv;
  const base='content/audio/ls/'+TL()+'/'+lv+'_'+i;let M=null;
  try{const r=await fetch(base+'.json?'+LIBCV);if(r.ok){M=await r.json();M.src=base+'.m4a?'+LIBCV}}catch(e){}
  LS.cur={lv,i,t,M,ans:[],done:false,tr:!!t.real&&!t.qs.length,ord:t.qs.map((_,qi)=>lsOrder(t,qi))};
  lsPlayer(true);window.scrollTo&&window.scrollTo(0,0);
}
function lsPlayer(init){
  const C=LS.cur;if(!C)return;const t=C.t,M=C.M,el=$('ls-path');
  let h='<div class="al-head"><div class="grow"><h2>'+esc(t.title)+'</h2><span class="msg">Nivel '+C.lv+' · '+esc(t.topic||'')+'</span></div><button onclick="lsHome(\''+C.lv+'\')">← Ruta</button></div>';
  if(M){h+='<div class="ls-pl"><div class="ctl"><button class="big on" id="ls-pp" onclick="lsToggle()" aria-label="Reproducir">▶</button><button onclick="lsSeek(-5)" title="Atrás 5 s">⏪ 5s</button><button onclick="lsSeek(5)" title="Adelante 5 s">5s ⏩</button><span class="grow"></span><span id="ls-tm" class="msg">0:00</span></div><input type="range" id="ls-rg" min="0" max="1000" value="0" oninput="lsRg(this.value)"><div class="ls-sp"><button onclick="lsStep(-1)" aria-label="Bajar velocidad">−</button>'+[0.5,0.75,1,1.25].map(v=>'<button data-v="'+v+'" onclick="lsRate('+v+')">'+v+'x</button>').join('')+'<button onclick="lsStep(1)" aria-label="Subir velocidad">+</button><span id="ls-sv" class="msg"></span></div></div>'}
  else if('speechSynthesis' in window)h+='<div class="ls-pl"><div class="ctl"><button class="big on" id="ls-pp" onclick="lsFbToggle()" aria-label="Reproducir">'+(LS.fb&&LS.fb.playing?'⏸':'▶')+'</button><button onclick="lsFbRestart()">↺ Desde el inicio</button><span class="grow"></span><span class="msg">Voz del dispositivo</span></div><div class="ls-sp"><button onclick="lsStep(-1)" aria-label="Bajar velocidad">−</button>'+[0.5,0.75,1,1.25].map(v=>'<button data-v="'+v+'" onclick="lsRate('+v+')">'+v+'x</button>').join('')+'<button onclick="lsStep(1)" aria-label="Subir velocidad">+</button><span id="ls-sv" class="msg"></span></div></div><p class="msg">Este audio todavía no tiene grabación guardada: lo lee la voz de tu dispositivo.</p>';
  else h+='<div class="sheet"><p class="msg">El audio de este texto se está preparando. Mientras tanto puedes leer la transcripción.</p></div>';
  h+='<div class="row"><button onclick="lsTr()">'+(C.tr?'🙈 Ocultar transcripción':'📄 Ver transcripción')+'</button></div>';
  if(C.tr)h+='<div class="ls-tr sheet'+(t.real?' rl':'')+'">'+t.segs.map((g,k)=>'<div class="ln" data-k="'+k+'" onclick="lsLine('+k+')">'+(t.real&&M&&M.t?'<small class="msg">'+lsFmt(M.t[k]||0)+'</small> ':'')+(t.kind==='dialogue'||t.kind==='interview'?'<b>'+({F:'A',W:'B',M:'B',N:''}[g[0]]||'')+'</b>':'')+esc(g[1])+'</div>').join('')+'</div>';
  if(!t.qs.length){const pg0=lsProg(C.lv),x0=pg0['t'+C.i];h+='<div class="row" style="margin-top:12px"><button class="'+(x0&&x0.best>=70?'':'on')+'" onclick="lsHeard()">'+(x0&&x0.best>=70?'✔ Escuchado':'✔ Marcar como escuchado')+'</button><button onclick="lsHome(\''+C.lv+'\')">🎯 Volver a la ruta</button></div>'}
  else h+=lsQHtml(C);
  if(!t.qs.length){}
  else if(!C.done)h+='<div class="row" style="margin-top:12px"><button class="on" onclick="lsCheck()">Comprobar respuestas</button></div>';
  else{const n=t.qs.filter((q,qi)=>lsOk(C,qi)).length,pc=Math.round(n/t.qs.length*100);
    h+='<div class="sheet" style="margin-top:12px;border:1px solid '+(pc>=70?'var(--g)':'var(--r)')+'"><b>'+(pc>=70?'✔ Audio aprobado':'Aún no aprobado')+' con '+n+'/'+t.qs.length+'</b><p class="msg">'+(pc>=70?'Revisa las explicaciones y la transcripción. Tu avance ya quedó guardado.':'Necesitas 4 de 5. Vuelve a escuchar (puedes bajar la velocidad) y reintenta.')+'</p><div class="row"><button onclick="lsHome(\''+C.lv+'\')">🎯 Volver a la ruta</button>'+(pc<70?'<button class="on" onclick="lsRetry()">↺ Reintentar</button>':'')+'</div></div>'}
  const keepT=LS.au?LS.au.currentTime:0,was=LS.au&&!LS.au.paused;
  el.innerHTML=h;lsBind(init,keepT,was);
}
function lsBind(init,keepT,was){
  const C=LS.cur;if(C&&!C.M){lsRateUi();return}
  if(!C||!C.M)return;
  if(!LS.au){LS.au=new Audio();LS.au.preservesPitch=true;LS.au.preload='auto'}
  const au=LS.au;
  if(init||au.dataset.k!==C.M.src){au.src=C.M.src;au.dataset.k=C.M.src;au.playbackRate=LS.speed}
  au.ontimeupdate=()=>{if(LS.stopAt!=null&&au.currentTime>=LS.stopAt){au.pause();LS.stopAt=null}const d=au.duration||C.M.d||1,rg=$('ls-rg'),tm=$('ls-tm');if(rg&&!LS.drag)rg.value=Math.round(au.currentTime/d*1000);if(tm)tm.textContent=lsFmt(au.currentTime)+' / '+lsFmt(d);
    if(C.tr){let k=0;for(let i=0;i<C.M.t.length;i++){if(C.M.t[i]<=au.currentTime+.05)k=i;else break}document.querySelectorAll('.ls-tr .ln').forEach(e=>{const on=+e.dataset.k===k&&!au.paused;if(on&&!e.classList.contains('now')){const bx=e.parentNode;if(bx&&bx.scrollHeight>bx.clientHeight)bx.scrollTop=e.offsetTop-bx.clientHeight/3}e.classList.toggle('now',on)})}};
  au.onplay=au.onpause=au.onended=()=>{const b=$('ls-pp');if(b)b.textContent=au.paused?'▶':'⏸'};
  au.onerror=()=>{if(au.getAttribute('src')&&au.error)toast('No se pudo cargar el audio')};
  if(!init){try{au.currentTime=keepT}catch(e){}if(was)au.play().catch(()=>{})}
  lsRateUi();const b=$('ls-pp');if(b)b.textContent=au.paused?'▶':'⏸';
}
const lsFmt=x=>{x=Math.max(0,Math.floor(x||0));return Math.floor(x/60)+':'+String(x%60).padStart(2,'0')};
function lsToggle(){const au=LS.au;if(!au)return;if(au.paused){au.playbackRate=LS.speed;au.play().catch(()=>toast('No se pudo reproducir'))}else au.pause()}
function lsSeek(d){const au=LS.au;if(!au)return;au.currentTime=Math.max(0,Math.min((au.duration||1e9)-.1,au.currentTime+d))}
function lsRg(v){const au=LS.au;if(au&&au.duration){LS.drag=1;au.currentTime=v/1000*au.duration;clearTimeout(LS._d);LS._d=setTimeout(()=>LS.drag=0,300)}}
function lsRate(v){LS.speed=v;if(LS.au)LS.au.playbackRate=v;lsRateUi();if(LS.fb&&LS.fb.playing)lsFbGo(LS.fb.k)}
function lsStep(d){let i=LS_SP.findIndex(x=>Math.abs(x-LS.speed)<.01);if(i<0)i=4;lsRate(LS_SP[Math.max(0,Math.min(LS_SP.length-1,i+d))])}
function lsRateUi(){document.querySelectorAll('.ls-sp button[data-v]').forEach(b=>b.classList.toggle('on',Math.abs(+b.dataset.v-LS.speed)<.01));const e=$('ls-sv');if(e)e.textContent=LS.speed===1?'1x · Normal':LS.speed+'x'}
function lsLine(k){const C=LS.cur;if(!C||!C.M||!LS.au)return;LS.stopAt=null;LS.au.currentTime=C.M.t[k]||0;LS.au.playbackRate=LS.speed;LS.au.play().catch(()=>{})}
function lsTr(){const C=LS.cur;if(!C)return;C.tr=!C.tr;lsPlayer(false)}
function lsAns(qi,oi){const C=LS.cur;if(!C||C.done)return;C.ans[qi]=oi;const lb=document.querySelectorAll('input[name="lsq'+qi+'"]');lb.forEach(i=>i.closest('label').classList.remove('sel'));const r=[...lb].find(i=>i.checked);if(r)r.closest('label').classList.add('sel')}
function lsCheck(){const C=LS.cur;if(!C)return;const miss=C.t.qs.findIndex((_,qi)=>C.ans[qi]==null||C.ans[qi]==='');if(miss>=0){toast('Responde la pregunta '+(miss+1)+' antes de comprobar');return}
  C.done=true;C.tr=true;const n=C.t.qs.filter((q,qi)=>lsOk(C,qi)).length,pc=Math.round(n/C.t.qs.length*100),pg=lsProg(C.lv),o=pg['t'+C.i]||{best:0,tries:0};
  pg['t'+C.i]={best:Math.max(o.best||0,pc),last:pc,tries:(o.tries||0)+1,d:Date.now()};save();
  try{if(pc>=70&&typeof confetti==='function')confetti(60)}catch(e){}
  lsPlayer(false);window.scrollTo&&window.scrollTo(0,0)}

/* preguntas de escritura: palabra, 2-3 palabras, frase completa y texto con huecos */
function lsNorm(x){return String(x||'').normalize('NFKC').toLowerCase().replace(/[’‘`]/g,"'").replace(/[^\p{L}\p{N}' ]+/gu,' ').replace(/\s+/g,' ').trim()}
function lsLev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=[...Array(n+1).keys()];for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
function lsTokEq(a,b){if(a===b)return true;const L=Math.max(a.length,b.length),t=L>=9?2:L>=5?1:0;return t>0&&lsLev(a,b)<=t}
function lsTyped(q,v){const u=lsNorm(v);if(!u)return false;const cj=/[\u3040-\u30ff\u3400-\u9fff]/.test(q.a[0]);
  return q.a.some(ans=>{const g=lsNorm(ans);if(cj){const A=g.replace(/ /g,''),B=u.replace(/ /g,'');return A.length?1-lsLev(A,B)/Math.max(A.length,B.length)>=(q.mode==='line'?.8:.99):false}
    const G=g.split(' '),U=u.split(' ');if(q.mode!=='line')return G.length===U.length&&G.every((w,i)=>lsTokEq(w,U[i]));
    const d=[...Array(G.length+1)].map(()=>Array(U.length+1).fill(0));for(let i=1;i<=G.length;i++)for(let j=1;j<=U.length;j++)d[i][j]=lsTokEq(G[i-1],U[j-1])?d[i-1][j-1]+1:Math.max(d[i-1][j],d[i][j-1]);
    return d[G.length][U.length]/Math.max(G.length,U.length)>=.8&&U.length<=G.length+2})}
function lsOk(C,qi){const q=C.t.qs[qi],v=C.ans[qi];return q.kind==='type'?lsTyped(q,v):v===q.answer}
function lsTy(qi,v){const C=LS.cur;if(!C||C.done)return;C.ans[qi]=v}
function lsHear(k){const C=LS.cur;if(!C||!C.M||!LS.au)return;LS.au.currentTime=C.M.t[k]||0;LS.au.playbackRate=LS.speed;const nx=C.M.t[k+1];LS.stopAt=nx!=null?nx+.05:null;LS.au.play().catch(()=>{})}
function lsQHtml(C){const t=C.t;let h='<div class="sheet ls-q"><b>Preguntas</b>';
  const hear=q=>(q.k!=null&&C.M&&C.M.t)?' <button class="mini" onclick="lsHear('+q.k+')">▶ Escuchar esta parte</button>':'';
  const inp=(q,qi,w)=>{const ok=C.done&&lsTyped(q,C.ans[qi]);return '<input type="text" class="ls-in'+(C.done?(ok?' ok':' no'):'')+'" style="width:'+w+'" autocomplete="off" autocapitalize="off" spellcheck="false" value="'+esc(C.ans[qi]||'')+'" '+(C.done?'disabled ':'')+'oninput="lsTy('+qi+',this.value)" placeholder="…">'};
  if(t.cl){h+='<p class="msg" style="margin-top:8px">Escucha el audio y completa los '+t.qs.length+' huecos con lo que oyes (puedes usar «▶ Escuchar esta parte»).</p><div class="ls-cl">';
    t.cl.forEach((ln,k)=>{h+='<div class="ln">'+esc(ln).replace(/\{(\d+)\}/g,(m,n)=>{n=+n;const q=t.qs[n];if(!q)return '___';return '<span class="nb">'+(n+1)+'</span>'+inp(q,n,Math.max(7,Math.min(22,(q.a[0].length+3)*.62))+'em')+(C.done&&!lsTyped(q,C.ans[n])?'<span class="why">→ '+esc(q.a[0])+'</span>':'')})+(t.qs.some(q=>q.k===k)&&C.M&&C.M.t?' <button class="mini" onclick="lsHear('+k+')">▶</button>':'')+'</div>'});h+='</div>'}
  else h+=t.qs.map((q,qi)=>{let x='<div class="ls-q" style="margin-top:14px"><div class="qt">'+(qi+1)+'. '+esc(q.q).replace('_____','<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u>')+hear(q)+'</div>';
    if(q.kind==='type'){x+='<div style="margin-top:6px">'+inp(q,qi,q.mode==='line'?'100%':q.mode==='phrase'?'14em':'9em')+'</div>'+(C.done?'<div class="why">'+(lsTyped(q,C.ans[qi])?'✔ ':'✖ ')+'Respuesta: <b>'+esc(q.a[0])+'</b>'+(q.explain?'<br>💡 '+esc(q.explain):'')+'</div>':'')}
    else{x+=C.ord[qi].map(oi=>{const sel=C.ans[qi]===oi,ok=C.done&&oi===q.answer,no=C.done&&sel&&oi!==q.answer;return '<label class="'+(ok?'ok':no?'no':sel?'sel':'')+'"><input type="radio" name="lsq'+qi+'" '+(sel?'checked ':'')+(C.done?'disabled ':'')+'onchange="lsAns('+qi+','+oi+')">'+esc(q.options[oi])+'</label>'}).join('')+(C.done&&q.explain?'<div class="why">💡 '+esc(q.explain)+'</div>':'')}
    return x+'</div>'}).join('');
  return h+'</div>'}
function lsHeard(){const C=LS.cur;if(!C)return;const pg=lsProg(C.lv),o=pg['t'+C.i]||{tries:0};pg['t'+C.i]={best:100,last:100,tries:(o.tries||0)+1,d:Date.now()};save();toast('✔ Guardado');lsPlayer(false)}
function lsRetry(){const C=LS.cur;if(!C)return;C.ans=[];C.done=false;C.tr=!!(C.t.real&&!C.t.qs.length);lsPlayer(false);window.scrollTo&&window.scrollTo(0,0)}

/* respaldo: si un audio aún no tiene grabación, lo lee la voz del dispositivo, hablante por hablante */
function lsFbGo(k){const C=LS.cur;if(!C||!('speechSynthesis' in window))return;try{speechSynthesis.cancel()}catch(e){}
  const tok=((LS.fb&&LS.fb.tok)||0)+1;LS.fb={tok,k,playing:true};const b=$('ls-pp');if(b)b.textContent='⏸';
  if(k>=C.t.segs.length){LS.fb={tok,k:0,playing:false};if(b)b.textContent='▶';return}
  const g=C.t.segs[k],u=new SpeechSynthesisUtterance(g[1]);u.lang=tlTTS();u.rate=Math.max(.3,Math.min(2,.9*LS.speed));u.pitch={F:1.1,W:1.25,M:.8,N:1}[g[0]]||1;u.volume=vol();
  try{const v=pickVoice();if(v)u.voice=v}catch(e){}
  u.onend=()=>{if(LS.fb&&LS.fb.tok===tok)lsFbGo(k+1)};u.onerror=e=>{if(LS.fb&&LS.fb.tok===tok&&e.error!=='interrupted'&&e.error!=='canceled'){LS.fb.playing=false;toast('No se pudo reproducir la voz del dispositivo')}};
  speechSynthesis.speak(u)}
function lsFbToggle(){if(LS.fb&&LS.fb.playing){const k=LS.fb.k;try{speechSynthesis.cancel()}catch(e){}LS.fb={tok:LS.fb.tok+1,k,playing:false};const b=$('ls-pp');if(b)b.textContent='▶'}else lsFbGo(LS.fb?LS.fb.k:0)}
function lsFbRestart(){lsFbGo(0)}
{const _sh=show;show=function(v){const r=_sh.apply(this,arguments);try{if(v!=='search'&&v!=='listening')lsStop();else if(S.lsview==='path')lsView('path')}catch(e){}return r}}


/* ===================== 10. MODOS DE PRÁCTICA ===================== */
let mode='read';
const P={k:0,phase:'idle',t0:0};
function wc(t){return(t.match(/[A-Za-z0-9']+/g)||[]).length}
function buildChunks(){
  chunks=[];if(!subs.length||subs[0].s0==null)return;
  const mn=Math.max(3,Math.min(11,S.chunkMin+({A1:-2,A2:-1,B1:0,B2:2,C1:4,C2:5}[S.level]||0))),mx=Math.max(9,mn+3);
  let c=null;
  subs.forEach((x,i)=>{
    if(!/[A-Za-z]/.test(x.t))return;
    if(!c)c={i0:i,i1:i,t:x.t};else{c.i1=i;c.t+=' '+x.t}
    if(wc(c.t)>=mn||wc(c.t)>=mx){chunks.push(c);c=null}
  });
  if(c)chunks.push(c);
}
const cs=k=>subs[chunks[k].i0].s,ce=k=>subs[chunks[k].i1].e;
function chunkAt(t){for(let k=0;k<chunks.length;k++)if(ce(k)>t)return k;return Math.max(0,chunks.length-1)}
function setMode(m){
  mode=m;$('mode').value=m;stopSpeech();
  const pr=m!=='read';
  $('subs').classList.toggle('hide',pr);$('practice').classList.toggle('hide',!pr);$('studywrap').classList.toggle('pr',pr);
  P.phase='idle';
  if(!pr)return;
  pauseP();
  if(!chunks.length){$('practice').innerHTML='<p class="msg">Los subtítulos de este video todavía no están listos. Cuando aparezcan en «Leer», podrás practicar aquí.</p>';return}
  startChunk(Math.min(chunks.length-1,chunkAt(now())));
}
function head(){return'<div class="row"><b>Frase '+(P.k+1)+'/'+chunks.length+'</b> <span class="badge">'+S.level+'</span><span class="grow"></span><button onclick="listen()">▶ Escuchar</button><button onclick="saveChunk()" aria-label="Guardar esta frase">☆</button></div>'}
function foot(){return'<div id="score"></div><div id="es" class="msg"></div><div class="row"><button class="on" onclick="nextChunk(1)">Siguiente ▶</button></div>'}
function nextChunk(d){startChunk(Math.max(0,Math.min(chunks.length-1,P.k+d)))}
function startChunk(k){
  P.k=k;P.phase='play';P.t0=Date.now();stopSpeech();
  $('practice').innerHTML=head()+'<div class="msg">▶ Escucha la frase...</div>';
  seek(cs(k));
}
function listen(){P.phase='listen';P.t0=Date.now();seek(cs(P.k))}
function practiceTick(t){
  if(P.phase!=='play'&&P.phase!=='listen')return;
  if(Date.now()-P.t0<800||t<cs(P.k)-1)return;
  if(t>=ce(P.k)-0.1){pauseP();const was=P.phase;P.phase='ex';if(was==='play')renderEx()}
}
function renderEx(){
  try{if(chunks.length>=2&&P.k>=chunks.length-1)vlogMark()}catch(e){}
  const c=chunks[P.k],words=c.t.split(/\s+/);let h=head();
  if(mode==='speak'){
    h+='<div class="tgt" id="tgt">'+words.map(esc).join(' ')+'</div><div class="row"><button class="on" id="micbtn" onclick="micToggle()">🎤 Hablar</button><button id="recbtn" onclick="recToggle()">⏺ Grabar mi voz</button></div><div id="heard" class="msg"></div>'+(SR?'':'<div class="row"><button onclick="selfGrade(100)">✔ Lo dije bien</button><button onclick="selfGrade(40)">↻ Me costó</button></div>');
    gtc(c.t).then(t=>{const x=$('es');if(x)x.textContent='🇪🇸 '+t}).catch(()=>{});
  }else if(mode==='dict'){
    h+='<div class="msg">Escribe lo que oyes (pulsa Escuchar para oírlo otra vez)</div><textarea id="dict" rows="2" autocapitalize="off" autocomplete="off"></textarea><div class="row"><button class="on" onclick="checkDict()">Comprobar</button></div><div id="res" class="tgt"></div>';
  }else if(mode==='order'){
    P.words=words;P.bank=shuffle(words.map((_,i)=>i));P.ans=[];
    h+='<div class="msg">Ordena las palabras tal como las oyes</div><div id="ans" class="chips"></div><div id="bank" class="chips"></div><div class="row"><button class="on" onclick="checkOrder()">Comprobar</button></div><div id="res" class="tgt"></div>';
  }else if(mode==='cloze'){
    P.words=words;
    const pool=words.map((x,i)=>({i,n:nw(x)})).filter(o=>o.n.length>=(S.level==='C1'||S.level==='C2'?4:3)),pl=pool.length?pool:words.map((x,i)=>({i,n:nw(x)})).filter(o=>o.n);
    const nG=Math.min(pl.length,Math.max(1,Math.round(words.length*({A1:.15,A2:.2,B1:.25,B2:.33,C1:.45,C2:.55}[S.level]||.3))));
    if(S.clozeKey){
      const sc=o=>(S.vocab[clean(words[o.i])]?100:0)+(STOP.has(o.n)||FUNCW.has(o.n)?-50:0)+o.n.length+Math.random();
      P.gaps=new Set(pl.slice().sort((a,b)=>sc(b)-sc(a)).slice(0,nG).map(o=>o.i));
    }else P.gaps=new Set(shuffle(pl.map(o=>o.i)).slice(0,nG));
    h+='<div class="msg">Completa las palabras que faltan</div><div class="tgt">'+words.map((x,i)=>P.gaps.has(i)?'<input class="gap" data-i="'+i+'" size="'+Math.max(3,x.length)+'" autocapitalize="off" autocomplete="off">':esc(x)).join(' ')+'</div><div class="row"><button class="on" onclick="checkCloze()">Comprobar</button></div>';
  }
  $('practice').innerHTML=h+foot();
  if(mode==='order')drawOrder();
}
function lcsMatch(a,b){
  const n=a.length,m=b.length,d=Array.from({length:n+1},()=>new Array(m+1).fill(0));
  for(let i=1;i<=n;i++)for(let j=1;j<=m;j++)d[i][j]=a[i-1]===b[j-1]?d[i-1][j-1]+1:Math.max(d[i-1][j],d[i][j-1]);
  const ok=new Array(n).fill(false);let i=n,j=m;
  while(i>0&&j>0){if(a[i-1]===b[j-1]){ok[i-1]=true;i--;j--}else if(d[i-1][j]>=d[i][j-1])i--;else j--}
  return ok;
}
function cmp(tw,hw){
  const idx=[],a=[];tw.forEach((w,i)=>{const n=nw(w);if(n){idx.push(i);a.push(n)}});
  const ok=lcsMatch(a,hw.map(nw).filter(Boolean));const flag=new Array(tw.length).fill(null);idx.forEach((i,j)=>flag[i]=ok[j]);
  return{html:tw.map((w,i)=>flag[i]===null?esc(w):'<span class="'+(flag[i]?'good':'bad')+'">'+esc(w)+'</span>').join(' '),pct:a.length?Math.round(ok.filter(Boolean).length/a.length*100):0};
}
function bumpStats(pct,review){
  const s=S.stats,today=new Date().toDateString();
  const gain=review?2:Math.round(pct/10);s.xp+=gain;if(!review)s.done++;
  const dk=dayKey();(S.daily[dk]=S.daily[dk]||{sec:0,xp:0,n:0}).xp+=gain;S.daily[dk].n++;{const b=S.daily[dk].by=S.daily[dk].by||{},sk=window._sec||'x';b[sk]=(b[sk]||0)+1}
  if(s.day!==today){const y=new Date(Date.now()-864e5).toDateString();s.streak=s.day===y?s.streak+1:1;s.day=today}
  save();updHdr();fxReward(pct,review,gain);
}
function finish(pct){
  if(P.phase==='done')return;P.phase='done';bumpStats(pct);
  const e=$('score');if(e)e.innerHTML='<b style="color:'+(pct>=70?'var(--g)':'var(--r)')+'">'+pct+'%</b> '+(pct>=70?'¡Bien!':'Sigue practicando');
  gtc(chunks[P.k].t).then(t=>{const x=$('es');if(x)x.textContent='🇪🇸 '+t}).catch(()=>{});
}
function selfGrade(p){finish(p)}
function checkDict(){const r=cmp(chunks[P.k].t.split(/\s+/),($('dict').value||'').split(/\s+/));$('res').innerHTML=r.html;finish(r.pct)}
function drawOrder(){
  $('ans').innerHTML=P.ans.map((wi,n)=>'<button onclick="unpick('+n+')">'+esc(P.words[wi])+'</button>').join('')||'<span class="msg">(toca las palabras de abajo)</span>';
  $('bank').innerHTML=P.bank.map(i=>'<button onclick="pick('+i+')">'+esc(P.words[i])+'</button>').join('');
}
function pick(i){if(P.phase==='done')return;P.bank=P.bank.filter(x=>x!==i);P.ans.push(i);drawOrder()}
function unpick(n){if(P.phase==='done')return;P.bank.push(P.ans.splice(n,1)[0]);drawOrder()}
function checkOrder(){
  if(P.ans.length<P.words.length){toast('Faltan palabras');return}
  const ok=P.ans.map((wi,n)=>nw(P.words[wi])===nw(P.words[n]));
  $('res').innerHTML=P.ans.map((wi,n)=>'<span class="'+(ok[n]?'good':'bad')+'">'+esc(P.words[wi])+'</span>').join(' ')+'<div class="msg">Correcto: '+esc(P.words.join(' '))+'</div>';
  finish(Math.round(ok.filter(Boolean).length/P.words.length*100));
}
function checkCloze(){
  let good=0;
  document.querySelectorAll('.gap').forEach(inp=>{const i=+inp.dataset.i,ok=nw(inp.value)===nw(P.words[i]);inp.style.borderColor=ok?'var(--g)':'var(--r)';if(ok)good++;else inp.value=P.words[i]});
  finish(Math.round(good/P.gaps.size*100));
}
/* voz: reconocimiento y grabación */
let SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let rec=null,mr=null;
function stopSpeech(){try{if(rec)rec.abort()}catch(e){}rec=null;try{if(mr&&mr.state!=='inactive')mr.stop()}catch(e){}}
function micToggle(){
  if(!SR){$('heard').textContent='Este navegador no tiene reconocimiento de voz (Brave lo desactiva). Usa "Grabar mi voz" o Chrome.';return}
  if(rec){rec.stop();return}
  rec=vzSR(chunks[P.k].t);rec.lang=tlTTS();rec.interimResults=true;let fin='';
  $('micbtn').textContent='⏹ Escuchando...';
  rec.onresult=e=>{let t='';for(const r of e.results)t+=r[0].transcript+' ';fin=t.trim();$('heard').textContent='🗣 '+fin};
  rec.onerror=e=>{const h=$('heard');if(h)h.textContent='Micrófono: '+e.error+(e.error==='not-allowed'?' (da permiso al micrófono)':e.error==='network'||e.error==='service-not-allowed'?' (este navegador no tiene servicio de voz; usa Grabar mi voz)':'')};
  rec.onend=()=>{rec=null;const b=$('micbtn');if(b)b.textContent='🎤 Hablar';if(fin&&$('tgt')){const r=cmp(chunks[P.k].t.split(/\s+/),fin.split(/\s+/));$('tgt').innerHTML=r.html;finish(r.pct)}};
  try{rec.start()}catch(e){rec=null}
}
async function recToggle(){
  if(mr&&mr.state==='recording'){mr.stop();return}
  try{
    const st=await navigator.mediaDevices.getUserMedia({audio:true});const chunksRec=[];const m=new MediaRecorder(st);mr=m;
    m.ondataavailable=e=>chunksRec.push(e.data);
    m.onstop=()=>{st.getTracks().forEach(t=>t.stop());const blob=new Blob(chunksRec,{type:m.mimeType});P.recBlob=blob;const url=URL.createObjectURL(blob);const b=$('recbtn'),h=$('heard');if(b)b.textContent='⏺ Grabar mi voz';if(h)h.innerHTML='Tu voz: <audio controls src="'+url+'"></audio><div class="row" style="margin-top:6px"><button class="on" onclick="evalPron()">🎯 Evaluar mi pronunciación con IA</button><span class="msg">o compárala con el original (🔁 Escuchar) y autoevalúate.</span></div><div id="pron"></div>'};
    m.start();$('recbtn').textContent='⏹ Parar';
  }catch(e){$('heard').textContent='No se pudo usar el micrófono: '+e.message}
}


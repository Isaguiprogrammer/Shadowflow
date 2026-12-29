/* ===================== 36. APRENDER · MINIJUEGOS DE VOCABULARIO ===================== */
const GAMES=[
 {id:'listen',ic:'🎧',n:'Escucha y escribe',d:'Pulsa 🔊 (o 🐢 lento) y escribe lo que oyes',min:1},
 {id:'memory',ic:'🃏',n:'Doble (memoria)',d:'Voltea cartas y encuentra cada palabra con su traducción',min:6},
 {id:'match',ic:'🧩',n:'Emparejar',d:'Une cada palabra con su significado',min:6},
 {id:'fall',ic:'🌧',n:'Caída de palabras',d:'Elige el significado antes de que la palabra llegue abajo',min:3},
 {id:'tf',ic:'⚖',n:'Verdadero o falso',d:'¿La traducción es correcta?',min:4},
 {id:'fill',ic:'📝',n:'Rellenar la frase',d:'Lee la frase en español y completa el hueco en inglés',min:5},
 {id:'flash',ic:'🎴',n:'Flashcards',d:'Gira la tarjeta y di si la sabías',min:1},
 {id:'letters',ic:'🔡',n:'Completa la palabra',d:'Te damos algunas letras ( _ a _ _ ): escribe la palabra',min:1},
 {id:'hear',ic:'👂',n:'¿Qué oíste?',d:'Pulsa 🔊 y elige la palabra que suena',min:4},
 {id:'mcq',ic:'✅',n:'¿Qué significa?',d:'Elige la traducción correcta',min:4},
 {id:'scramble',ic:'🔤',n:'Letras revueltas',d:'Ordena las letras o las palabras de la frase',min:1},
 {id:'speak',ic:'🎤',n:'Dilo en voz alta',d:'Pronuncia la palabra y la app te escucha',min:1},
 {id:'rush',ic:'⏱',n:'Contrarreloj',d:'60 segundos de verdadero o falso',min:4}
];
let G=null;
function gT(){return (G&&G.types&&G.types[G.i])||(G&&G.id)}
function gEl(){return G&&G.host==='course'?$('learn'):$('vbody')}
const isPhr=x=>/\s/.test(String(x.w).trim());
function gNorm(t){return String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘]/g,"'").replace(/[^a-z0-9' ]/g,'').replace(/\s+/g,' ').trim()}
function deckOf(kind){
  let a=[];
  if(kind==='new')a=S.newWords.slice();
  else if(kind==='course')a=S.course.saved.map(x=>Object.assign({},x,{src:'cs'}));
  else{a=Object.values(S.vocab).filter(v=>v.es&&/[a-z]/i.test(v.w)).map(v=>({w:v.w,es:v.es,ipa:v.ipa||ipaOf(v.w)||'',ex:v.ex||v.ctx||'',exes:v.exes||'',src:'v',added:v.added}));
    a=a.concat(S.phrases.filter(p=>p.es&&p.t&&p.t.length<=80).map(p=>({w:p.t.replace(/[♪♫]/g,'').trim(),es:p.es,ipa:'',ex:'',src:'p',added:p.added})));
    if(kind==='today')a=a.filter(x=>isToday(x.added))}
  const seen=new Set();return a.filter(x=>x&&x.w&&x.es&&!seen.has(x.w.toLowerCase())&&seen.add(x.w.toLowerCase()));
}
function gStopAudio(){stopSay();if(G&&G.fallT){clearTimeout(G.fallT);G.fallT=null}if(G&&G.tmr){clearInterval(G.tmr);G.tmr=null}if(G&&G.rec){try{G.rec.abort&&G.rec.abort();G.rec.stop&&G.rec.stop()}catch(e){}G.rec=null}}
/* resultados e historial de juegos: dentro de Juegos */
function gStatsHtml(){const plays=Object.values(S.gstats).reduce((a,x)=>a+x.n,0);if(!plays)return '';
  const acc=(()=>{const o=Object.values(S.gstats).reduce((a,x)=>[a[0]+(x.ok||0),a[1]+(x.tot||0)],[0,0]);return o[1]?Math.round(o[0]/o[1]*100):null})(),tile=(v,k)=>'<div class="sheet"><div class="v">'+v+'</div><div class="k">'+k+'</div></div>';
  const played=GAMES.filter(g=>S.gstats[g.id]),un=GAMES.filter(g=>!S.gstats[g.id]);
  let h='<div class="pgt">'+tile(plays,'partidas jugadas')+tile(acc==null?'—':acc+'%','precisión')+tile(played.length+'/'+GAMES.length,'juegos probados')+'</div>';
  h+='<div class="sheet" style="margin-bottom:12px"><div class="sh">🎮 Tus juegos</div>'+(played.length?'<div class="pgames">'+played.map(g=>{const st=S.gstats[g.id];return'<div class="pgm"><span class="gi2">'+g.ic+'</span><b>'+g.n+'</b><div class="kbd">'+st.n+' partida'+(st.n>1?'s':'')+' · mejor '+st.best+(g.id==='rush'?' pts':'%')+' · media '+Math.round(st.sum/st.n)+'%<br>última: '+new Date(st.last).toLocaleDateString()+'</div><div class="bar2"><i style="width:'+Math.round(st.sum/st.n)+'%"></i></div></div>'}).join('')+'</div>':'<p class="msg">Aún no has jugado.</p>')+(un.length?'<p class="msg" style="margin-top:8px">Sin probar: '+un.map(g=>g.ic+' '+esc(g.n)).join(' · ')+'</p>':'')+'</div>';
  const GN=Object.fromEntries(GAMES.map(g=>[g.id,g]));
  h+='<div class="sheet" style="margin-bottom:12px"><div class="sh">🕘 Historial de partidas</div>'+(S.ghist.length?S.ghist.slice(0,25).map(r=>{const g=GN[r.id]||{ic:'🎮',n:r.id},er=(r.log||[]).filter(x=>!x.ok);return'<details class="vi"><summary>'+g.ic+' <b>'+esc(g.n)+'</b> <span class="badge">'+(r.id==='rush'?r.ok+' pts':r.pct+'%')+'</span> <span class="kbd">'+new Date(r.ts).toLocaleString()+' · '+r.ok+'/'+r.tot+(er.length?' · '+er.length+' errores':'')+'</span></summary>'+((r.log||[]).length?(r.log.map(x=>'<div class="rrow '+(x.ok?'ok':'no')+'"><span>'+(x.ok?'✔':'✘')+'</span><div class="grow"><b>'+esc(x.w)+'</b> <small>'+esc(x.es)+'</small>'+(x.ok?'':'<div class="kbd">Tu respuesta: <s>'+esc(x.y||'—')+'</s> · Correcta: <b>'+esc(x.c||x.w)+'</b></div>')+'</div></div>').join('')):'<p class="msg">Sin detalle.</p>')+'</details>'}).join(''):'<p class="msg">Aún no juegas.</p>')+'</div>';
  return '<details class="rx-d"><summary>Mis resultados ('+plays+' partida'+(plays>1?'s':'')+')</summary>'+h+'</details>'}
async function gNewWords(){
  const m=$('g-msg');if(!hasG()){toast('Agrega tu API Key de Gemini en ⚙');return}
  m.textContent='⏳ Gemini está eligiendo palabras para '+S.level+'...';
  const known=Object.keys(S.vocab).concat(S.newWords.map(x=>x.w)).slice(-200);
  const u='Give 10 useful English words or short expressions that a CEFR '+S.level+' learner should learn next (high-frequency for that level; for B1+ include a couple of phrasal verbs or collocations). Do NOT include any of these: '+known.join(', ')+'.\nReturn JSON: {"words":[{"w":"word","es":"traducción breve al español","ipa":"IPA without slashes","ex":"natural example sentence that contains the exact word","pos":"noun|verb|adjective|adverb|phrase"}]}';
  try{
    const j=await aiJSON('You are an expert English teacher and lexicographer. Reply with ONE valid JSON object only.',u,2000,60000);
    const ws=(j.words||[]).filter(x=>x&&x.w&&x.es).map(x=>({w:String(x.w).toLowerCase().trim(),es:String(x.es),ipa:String(x.ipa||'').replace(/^\/|\/$/g,''),ex:String(x.ex||''),pos:String(x.pos||''),lv:S.level,added:Date.now()}));
    if(!ws.length)throw new Error('La IA no devolvió palabras. Pulsa de nuevo.');
    S.newWords=ws.concat(S.newWords).slice(0,80);S.gdeck='new';save();renderGamesMenu();toast('✨ '+ws.length+' palabras nuevas listas para jugar');
    ws.slice(0,4).forEach(x=>gemPrefetch(x.w));
  }catch(e){m.textContent=errText(e)}
}
function gSaveOne(x){if(!x||S.vocab[x.w])return false;S.vocab[x.w]={w:x.w,lv:x.lv||S.level,ipa:x.ipa||'',es:x.es,def:'',ex:x.ex||'',ctx:x.ex||'',vid:null,vtitle:'Aprender',time:0,added:Date.now(),box:0,due:Date.now()};return true}
function gSaveAllNew(){let n=0;S.newWords.forEach(x=>{if(gSaveOne(x))n++});save();toast(n?'⭐ '+n+' palabras guardadas en Vocabulario':'Ya estaban todas guardadas');if(!G)renderGamesMenu()}
async function startGame(id){
  const g=GAMES.find(x=>x.id===id)||{id,ic:'✏',n:id==='cloze'?'Completa la frase':id,d:'',min:4},deck=deckOf(S.gdeck);
  if(deck.length<g.min){toast('Este juego necesita al menos '+g.min+' palabras en la lista. Genera palabras nuevas con ✨');return}
  gStopAudio();
  let items=shuffle(deck);
  if(id==='scramble')items=items.filter(x=>isPhr(x)?x.w.split(/\s+/).length<=10:(x.w.replace(/[^a-z]/gi,'').length>=3&&x.w.length<=14));
  if(id==='cloze'){
    const miss=items.filter(x=>!exHas(x)&&!isPhr(x));
    if(miss.length&&hasG()){
      $('vbody').innerHTML='<div class="gwrap"><div class="gcard"><div class="gword">📝</div><p class="msg">⏳ Creando frases de ejemplo...</p></div></div>';
      try{const j=await aiJSON('You are an English teacher. Reply with ONE valid JSON object only.','For each English word, write one natural example sentence (CEFR '+S.level+') that contains the exact word as written.\nWords: '+miss.slice(0,14).map(x=>x.w).join(', ')+'\nReturn JSON: {"ex":{"word":"sentence"}}',1800,60000);
        Object.entries(j.ex||{}).forEach(([w,sen])=>{const k=String(w).toLowerCase().trim();items.forEach(x=>{if(x.w.toLowerCase()===k&&sen){x.ex=String(sen);if(S.vocab[x.w]&&!S.vocab[x.w].ex)S.vocab[x.w].ex=x.ex;const n=S.newWords.find(y=>y.w===x.w);if(n&&!exHas(n))n.ex=x.ex}})});save();
      }catch(e){}
    }
    items=items.filter(x=>exHas(x)||(isPhr(x)&&x.w.split(/\s+/).length>=3));
    if(items.length<4){toast('No hay suficientes frases de ejemplo para este juego'+(hasG()?'':' (agrega tu clave de Gemini para crearlas)'));renderGamesMenu();return}
  }
  if(id==='fill'){
    await gEnsureSent(items.slice(0,14));
    items=items.filter(x=>isPhr(x)?x.w.split(/\s+/).length>=2:exHas(x));
    if(items.length<5){toast('No hay suficientes frases para este juego'+(hasG()?'':' (agrega tu clave de Gemini para crearlas)'));renderGamesMenu();return}
  }
  const n=id==='match'||id==='memory'?6:id==='rush'?999:10;
  G={on:true,host:'vocab',id,g,deck,items:items.slice(0,Math.min(n,items.length)),i:0,ok:0,miss:[],done:false,lock:false};
  if(id==='rush'){G.items=items;G.left=60;G.ans=0}
  if(id==='match'||id==='memory')G.items=items.slice(0,6);
  G.log=[];
  G.total=id==='rush'?0:G.items.length;
  gPreload(G.items);
  renderGame();
  if(id==='rush')G.tmr=setInterval(()=>{G.left--;const t=$('g-timer');if(t){t.textContent=G.left;t.classList.toggle('low',G.left<=10)}if(G.left<=0){clearInterval(G.tmr);G.tmr=null;gEnd()}},1000);
}
async function gEnsureSent(items){
  const miss=items.filter(x=>!isPhr(x)&&!(exHas(x)&&x.exes));
  if(!miss.length||!hasG())return;
  $('vbody').innerHTML='<div class="gwrap"><div class="gcard"><div class="gword">📝</div><p class="msg">⏳ Preparando frases...</p></div></div>';
  try{
    const j=await aiJSON('You are an English teacher. Reply with ONE valid JSON object only.','For each English word, write ONE natural example sentence (CEFR '+S.level+', 6-16 words) that contains the exact word as written, and its natural Spanish translation.\nWords: '+miss.map(x=>x.w).join(', ')+'\nReturn JSON: {"s":{"word":{"en":"sentence","es":"traducción"}}}',2500,60000);
    Object.entries(j.s||{}).forEach(([w,o])=>{const k=String(w).toLowerCase().trim();if(!o||!o.en)return;items.forEach(x=>{if(x.w.toLowerCase()!==k)return;x.ex=String(o.en);x.exes=String(o.es||'');
      const v=S.vocab[x.w];if(v){v.ex=x.ex;v.exes=x.exes}const nw2=S.newWords.find(y=>y.w===x.w);if(nw2){nw2.ex=x.ex;nw2.exes=x.exes}const cs=S.course.saved.find(y=>y.w===x.w);if(cs&&!cs.exes){cs.ex=x.ex;cs.exes=x.exes}})});save();
  }catch(e){}
}
function exHas(x){return !!x.ex&&new RegExp('\\b'+reEsc(x.w)+'\\b','i').test(x.ex)}
let _pl=0;
async function gPreload(items){pkWarm((items||[]).slice(0,30).map(x=>x.w).concat((items||[]).slice(0,30).map(x=>x.ex||'').filter(Boolean)));const ws=[],ph=[];(items||[]).slice(0,24).forEach(x=>isWord(x.w)?ws.push(x.w):ph.push(x.w));libQueue(ws,true);ph.slice(0,6).forEach(p=>gemPrefetch(p))}
function gExit(){gStopAudio();const h=G&&G.host;G=null;if(h==='course'){S.course.view='map';renderCourse()}else renderGamesMenu()}
function gCur(){return G.items[G.i]}
function gSayCur(rate){const x=gCur();if(x)say(x.w,rate);const nx=G.items[G.i+1];if(nx)prefetchSay(nx.w)}
function gHead(){
  const p=gT()==='rush'?0:Math.round(G.i/G.total*100);
  return '<div class="ghead"><button onclick="gExit()" title="Salir">✕</button>'+(gT()==='rush'?'<div class="grow"></div><div id="g-timer" class="timer">'+G.left+'</div><div class="grow"></div>':'<div class="gbar"><i style="width:'+p+'%"></i></div>')+'<span class="gscore">⭐ '+G.ok+'</span></div>';
}
function gDistract(x,field,n){const pool=shuffle(G.deck.filter(y=>y.w!==x.w&&y[field]&&gNorm(y[field])!==gNorm(x[field])));const out=[];const seen=new Set([gNorm(x[field])]);for(const y of pool){const k=gNorm(y[field]);if(!seen.has(k)){seen.add(k);out.push(y[field])}if(out.length>=n)break}return out}
function renderGame(){
  const el=gEl();if(!G)return renderGamesMenu();
  if(G.done)return;
  const x=gCur(),g=G.g;let h='<div class="gwrap">'+gHead();
  if(gT()==='match'){h+=matchHtml()+'</div>';el.innerHTML=h;return}
  if(gT()==='memory'){h+=memHtml()+'</div>';el.innerHTML=h;return}
  if(!x){gEnd();return}
  if(gT()==='listen'){
    h+='<div class="gcard"><p class="gsub">'+(isPhr(x)?'Escucha y escribe la frase':'Escucha y escribe la palabra')+'</p><button class="gbig" onclick="gSayCur()">🔊</button><button onclick="gSayCur(0.65)" title="Más lento">🐢 Lento</button><input id="g-in" class="gin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Escribe aquí..."><p class="kbd">Pista: '+x.w.replace(/[a-z]/gi,'_ ').trim()+' · '+esc(x.es)+'</p><div class="row" style="justify-content:center;margin-top:10px"><button class="on" onclick="gCheckType()">Comprobar ↵</button><button onclick="gReveal()">No sé</button></div><div id="g-fb" class="gfb"></div></div>';
  }else if(gT()==='speak'){
    h+='<div class="gcard"><p class="gsub">Dilo en voz alta</p><div class="gword">'+esc(x.w)+'</div>'+(x.ipa?'<div class="gipa">/'+esc(x.ipa)+'/</div>':'')+'<p class="gsub">'+esc(x.es)+'</p><div style="margin:12px 0"><button onclick="gSayCur()">🔊 Escuchar</button> <button onclick="gSayCur(0.65)">🐢</button></div><button id="g-rec" class="gbig" onclick="gSpeak()">🎤</button><p class="kbd" id="g-rhint">Pulsa el micrófono, habla y vuelve a pulsar para terminar</p><div id="g-heard" class="gsub" style="min-height:1.4em;margin-top:6px"></div><div id="g-fb" class="gfb"></div><div class="row" style="justify-content:center"><button onclick="gNext(true)">Saltar ⏭</button></div></div>';
  }else if(gT()==='mcq'){
    const opts=shuffle([x.es].concat(gDistract(x,'es',3)));G.opts=opts;G.target=x.es;
    h+='<div class="gcard"><p class="gsub">¿Qué significa?</p><div class="gword">'+esc(x.w)+' <button onclick="gSayCur()" title="Escuchar">🔊</button></div>'+(x.ipa?'<div class="gipa">/'+esc(x.ipa)+'/</div>':'')+'<div class="gopts">'+opts.map((o,k)=>'<button data-k="'+k+'" onclick="gPick('+k+')">'+esc(o)+'</button>').join('')+'</div><div id="g-fb" class="gfb"></div></div>';
  }else if(gT()==='hear'){
    const opts=shuffle([x.w].concat(gDistract(x,'w',3)));G.opts=opts;G.target=x.w;
    h+='<div class="gcard"><p class="gsub">'+(isPhr(x)?'¿Qué frase oíste?':'¿Qué palabra oíste?')+'</p><button class="gbig" onclick="gSayCur()">🔊</button><button onclick="gSayCur(0.65)">🐢 Lento</button><div class="gopts">'+opts.map((o,k)=>'<button data-k="'+k+'" onclick="gPick('+k+')">'+esc(o)+'</button>').join('')+'</div><div id="g-fb" class="gfb"></div></div>';
  }else if(gT()==='scramble'){
    const ph=isPhr(x);G.units=ph?x.w.split(/\s+/):x.w.split('');G.tiles=shuffle(G.units.map((c,k)=>k));let tries=0;while(G.tiles.map(k=>G.units[k]).join('|')===G.units.join('|')&&tries++<5)G.tiles=shuffle(G.tiles);G.pick=[];
    h+='<div class="gcard"><p class="gsub">'+(ph?'Ordena las palabras para formar la frase que significa':'Forma la palabra en inglés que significa')+'</p><div class="gword" style="font-size:1.6rem">'+esc(x.es)+'</div><button onclick="gSayCur()">🔊 Pista de audio</button><div id="g-slots" class="slots"></div><div id="g-tiles" class="tiles"></div><div class="row" style="justify-content:center"><button onclick="G.pick=[];gDrawTiles()">↺ Borrar</button><button onclick="gReveal()">No sé</button></div><div id="g-fb" class="gfb"></div></div>';
  }else if(gT()==='tf'){
    const right=Math.random()<.5,shown=right?x.es:(gDistract(x,'es',1)[0]||x.es);G.right=shown===x.es;G.shown=shown;
    h+='<div class="gcard"><p class="gsub">¿Es correcta la traducción?</p><div class="gword">'+esc(x.w)+' <button onclick="gSayCur()" title="Escuchar">🔊</button></div><div class="gsub" style="font-size:1.4rem;color:var(--t);margin:8px 0">= '+esc(shown)+'</div><div class="gopts"><button data-tf="1" onclick="gTF(true)">✔ Verdadero</button><button data-tf="0" onclick="gTF(false)">✘ Falso</button></div><div id="g-fb" class="gfb"></div></div>';
  }else if(gT()==='fall'){
    const opts=shuffle([x.es].concat(gDistract(x,'es',2)));G.opts=opts;G.target=x.es;
    const dur={A1:11,A2:10,B1:9,B2:8,C1:7,C2:6}[S.level]||9;G.fallDur=dur;
    h+='<div class="gcard" style="padding:16px"><p class="gsub">¿Qué significa? ¡Antes de que llegue abajo! <button onclick="gSayCur()" title="Escuchar">🔊</button></p><div class="farena"><div id="g-fw" class="fword" style="animation-duration:'+dur+'s">'+esc(x.w)+'</div><div class="fline"></div></div><div class="gopts o3">'+opts.map((o,k)=>'<button data-k="'+k+'" onclick="gPick('+k+')">'+esc(o)+'</button>').join('')+'</div><div id="g-fb" class="gfb"></div></div>';
  }else if(gT()==='fill'){
    let sen,tg,es;
    if(!isPhr(x)&&exHas(x)){sen=x.ex.replace(new RegExp('\\b'+reEsc(x.w)+'\\b','i'),'@@');tg=x.ex.match(new RegExp('\\b'+reEsc(x.w)+'\\b','i'))[0];es=x.exes||('('+x.es+')')}
    else{const ws=x.w.split(/\s+/),best=ws.map((w,k)=>[w.replace(/[^A-Za-z']/g,''),k]).filter(a=>a[0].length>1).sort((a,b)=>b[0].length-a[0].length)[0]||[ws[0],0];tg=best[0];sen=ws.map((w,k)=>k===best[1]?w.replace(/[A-Za-z']+/,'@@'):w).join(' ');es=x.es}
    const pool=shuffle(G.deck.flatMap(y=>isPhr(y)?y.w.split(/\s+/):[y.w]).map(w=>w.replace(/[^A-Za-z'-]/g,'')).filter(w=>w.length>1&&gNorm(w)!==gNorm(tg)));
    const opts=shuffle([tg].concat([...new Set(pool.map(w=>w.toLowerCase()))].slice(0,4)));G.opts=opts;G.target=tg;G.sel=null;G.fillSen=sen;
    h+='<div class="gcard"><p class="gsub">Completa la frase en inglés</p><div class="fes">🇪🇸 '+esc(es)+'</div><div class="gword fsen" id="g-sen">'+esc(sen).replace('@@','<span class="blank" id="g-blank">_____</span>')+'</div><div class="gopts o5">'+opts.map((o,k)=>'<button data-k="'+k+'" onclick="gFillSel('+k+')">'+esc(o)+'</button>').join('')+'</div><div class="row" style="justify-content:center;margin-top:12px"><button class="on" id="g-chk" onclick="gFillCheck()">Comprobar ↵</button><button onclick="gFillSkip()">No sé</button></div><div id="g-fb" class="gfb"></div></div>';
  }else if(gT()==='flash'){
    G.flipped=false;
    h+='<div class="flip" id="g-flip" onclick="gFlip()"><div class="fin"><div class="fc ff"><span class="ltype">'+(isPhr(x)?'FRASE':'PALABRA')+'</span><div class="gword">'+esc(x.w)+'</div>'+(x.ipa?'<div class="gipa">/'+esc(x.ipa)+'/</div>':'')+'<button onclick="event.stopPropagation();gSayCur()" style="margin-top:10px">🔊 Escuchar</button><p class="kbd" style="margin-top:12px">Toca la tarjeta para girarla</p></div><div class="fc fb"><div class="gword" style="font-size:1.7rem">'+esc(x.es)+'</div>'+(x.ex?'<div class="lex" style="margin-top:12px">“'+esc(x.ex)+'”'+(x.exes?'<div class="msg">'+esc(x.exes)+'</div>':'')+'</div>':'')+'</div></div></div><div class="row hide" id="g-fbtn" style="justify-content:center;margin-top:14px"><button onclick="gFlash(false)">😕 No la sabía</button><button class="on" onclick="gFlash(true)">😎 La sabía</button></div><div id="g-fb" class="gfb" style="text-align:center"></div>';
  }else if(gT()==='letters'){
    const ratio={A1:.6,A2:.5,B1:.4,B2:.32,C1:.25,C2:.15}[S.level]||.4,first=['A1','A2','B1'].includes(S.level);
    const pat=x.w.split(/(\s+)/).map(tok=>{if(/^\s+$/.test(tok))return '   ';const L=tok.split(''),idx=L.map((c,k)=>/[a-z]/i.test(c)?k:-1).filter(k=>k>=0),n=Math.max(first?1:0,Math.min(idx.length-1,Math.round(idx.length*ratio)));const show=new Set(first?[idx[0]]:[]);shuffle(idx).forEach(k=>{if(show.size<n)show.add(k)});return L.map((c,k)=>/[a-z]/i.test(c)?(show.has(k)?c:'_'):c).join(' ')}).join('');
    h+='<div class="gcard"><p class="gsub">Escribe la palabra en inglés que significa</p><div class="gword" style="font-size:1.5rem">'+esc(x.es)+'</div><div class="gpat">'+esc(pat)+'</div><button onclick="gSayCur()">🔊 Pista de audio</button><input id="g-in" class="gin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Escribe aquí..."><div class="row" style="justify-content:center;margin-top:10px"><button class="on" onclick="gCheckType()">Comprobar ↵</button><button onclick="gReveal()">No sé</button></div><div id="g-fb" class="gfb"></div></div>';
  }else if(gT()==='rush'){
    const right=Math.random()<.5,shown=right?x.es:(gDistract(x,'es',1)[0]||x.es);G.right=shown===x.es;
    h+='<div class="gcard"><p class="gsub">¿Es correcta la traducción?</p><div class="gword">'+esc(x.w)+'</div><div class="gsub" style="font-size:1.4rem;color:var(--t);margin:8px 0">= '+esc(shown)+'</div><div class="gopts"><button onclick="gRush(true)">✔ Sí <span class="kbd">→</span></button><button onclick="gRush(false)">✘ No <span class="kbd">←</span></button></div><div id="g-fb" class="gfb"></div></div>';
  }else if(gT()==='cloze'){
    let sen,tg;
    if(exHas(x)&&!isPhr(x)){sen=x.ex.replace(new RegExp('\\b'+reEsc(x.w)+'\\b','i'),'_____');tg=x.w}
    else{const ws=x.w.split(/\s+/),best=ws.map((w,k)=>[w.replace(/[^A-Za-z']/g,''),k]).filter(a=>a[0].length>2).sort((a,b)=>b[0].length-a[0].length)[0]||[ws[0],0];tg=best[0];sen=ws.map((w,k)=>k===best[1]?w.replace(/[A-Za-z']+/,'_____'):w).join(' ')}
    const pool=shuffle(G.deck.flatMap(y=>y.w.split(/\s+/)).map(w=>w.replace(/[^A-Za-z']/g,'')).filter(w=>w.length>2&&gNorm(w)!==gNorm(tg)));
    const opts=shuffle([tg].concat([...new Set(pool.map(w=>w.toLowerCase()))].slice(0,3)));G.opts=opts;G.target=tg;G.clozeSen=sen.replace('_____',tg);
    h+='<div class="gcard"><p class="gsub">Completa la frase</p><div class="gword" style="font-size:1.45rem;font-weight:700;line-height:1.45">'+esc(sen)+'</div><div class="gopts">'+opts.map((o,k)=>'<button data-k="'+k+'" onclick="gPick('+k+')">'+esc(o)+'</button>').join('')+'</div><div id="g-fb" class="gfb"></div></div>';
  }
  h+='</div>';el.innerHTML=h;
  {const nx=G.items[G.i+1];if(nx)prefetchSay(nx.w);prefetchSay(x.w)}
  if(gT()==='listen'||gT()==='letters')setTimeout(()=>{const i=$('g-in');if(i)i.focus()},300);
  if(gT()==='fall')gFallStart();
  if(gT()==='scramble')gDrawTiles();
}
function gFb(ok,html){const f=$('g-fb');if(f){f.className='gfb '+(ok?'ok':'no');f.innerHTML=html}sfx(ok?'ok':'bad')}
function gResult(ok){const x=gCur();if(ok)G.ok++;else G.miss.push(x.w);
  if(G.log&&G.log.length<80)G.log.push({w:x.w,es:x.es,ok,y:G._y||'',c:G._c||x.w});G._y=G._c='';
  if(G.host==='course')cOnResult(x,ok);
  if(x.src==='p'){const ph=S.phrases.find(p=>p.t.replace(/[♪♫]/g,'').trim()===x.w);if(ph){ph.box=ok?(ph.box||0)+1:0;ph.due=dueIn(ph.box);save()}}
  if(x.src==='v'&&S.vocab[x.w]){const v=S.vocab[x.w];v.box=ok?(v.box||0)+1:0;v.due=dueIn(v.box);save()}}
function gNext(skip){if(!G||G.done)return;stopSay();if(G.fallT){clearTimeout(G.fallT);G.fallT=null}G.lock=false;if(skip===true&&G.host==='course')G.total=Math.max(1,G.total-1);G.i++;if(G.host==='course')cSaveG();if(G.i>=G.items.length)return gEnd();renderGame()}
function gAfter(ok,html,auto){gResult(ok);G.lock=true;gFb(ok,html+(auto?'':' <button class="on" id="g-next" onclick="gNext()" style="margin-left:8px">Siguiente ↵</button>'));if(auto)setTimeout(gNext,auto);else setTimeout(()=>{const b=$('g-next');if(b)b.focus()},50)}
function gCheckType(){
  if(G.lock)return gNext();
  const x=gCur(),v=$('g-in').value;if(!v.trim()){toast('Escribe la palabra');return}
  const ok=gNorm(v)===gNorm(x.w);
  G._y=v;G._c=x.w;
  gAfter(ok,ok?'✔ ¡Correcto! <b>'+esc(x.w)+'</b>'+(x.ipa?' /'+esc(x.ipa)+'/':''):'✘ Era <b>'+esc(x.w)+'</b>'+(x.ipa?' /'+esc(x.ipa)+'/':'')+' · '+esc(x.es));
}
function gReveal(){if(G.lock)return gNext();const x=gCur();G._y='(no sé)';G._c=x.w;gAfter(false,'Era <b>'+esc(x.w)+'</b> · '+esc(x.es))}
function gPick(k){
  if(G.lock)return;if(G.fallT){clearTimeout(G.fallT);G.fallT=null;const fw=$('g-fw');if(fw)fw.classList.add('stop')}const x=gCur(),o=G.opts[k],target=G.target,ok=gNorm(o)===gNorm(target);G._y=o;G._c=target;
  document.querySelectorAll('.gopts button').forEach(b=>{const t=G.opts[+b.dataset.k];if(gNorm(t)===gNorm(target))b.classList.add('ok');else if(+b.dataset.k===k)b.classList.add('no')});
  gAfter(ok,ok?'✔ ¡Bien!':'✘ La respuesta era <b>'+esc(target)+'</b>',ok?(gT()==='cloze'?1800:900):0);
}
function gDrawTiles(){
  const L=G.units;
  $('g-slots').innerHTML=L.map((c,i)=>{const k=G.pick[i];return'<span class="slot'+(k!=null?' f':'')+'" onclick="gUnpick('+i+')">'+(k!=null?esc(L[k]===' '?'␣':L[k]):'')+'</span>'}).join('');
  $('g-tiles').innerHTML=G.tiles.map(k=>'<button class="tile'+(G.pick.includes(k)?' used':'')+'" onclick="gTile('+k+')">'+esc(L[k]===' '?'␣':L[k])+'</button>').join('');
}
function gTile(k){if(G.lock)return;const L=G.units;if(G.pick.includes(k)||G.pick.length>=L.length)return;G.pick.push(k);sfx('tap');gDrawTiles();if(G.pick.length===L.length){const x=gCur(),built=G.pick.map(i=>L[i]).join(isPhr(x)?' ':''),ok=gNorm(built)===gNorm(x.w);G._y=built;G._c=x.w;gAfter(ok,ok?'✔ ¡Perfecto! <b>'+esc(x.w)+'</b>':'✘ Era <b>'+esc(x.w)+'</b>',ok?1100:0)}}
function gUnpick(i){if(G.lock)return;G.pick.splice(i,1);gDrawTiles()}
function gRush(ans){
  if(G.lock||G.left<=0)return;const x=gCur(),ok=ans===G.right;G.ans++;
  if(ok)G.ok++;else G.miss.push(x.w);sfx(ok?'tap':'bad');
  if(G.log.length<80)G.log.push({w:x.w,es:x.es,ok,y:ans?'Verdadero':'Falso',c:(G.right?'Verdadero':'Falso')+' · significa '+x.es});
  const f=$('g-fb');if(f){f.className='gfb '+(ok?'ok':'no');f.textContent=ok?'✔':'✘ '+x.w+' = '+x.es}
  G.lock=true;setTimeout(()=>{if(!G||G.done)return;G.lock=false;G.i=(G.i+1)%G.items.length;if(G.i===0)G.items=shuffle(G.items);if(G.left>0)renderGame()},ok?250:900);
}
/* Verdadero o falso, Caída, Rellenar, Flashcards */
function gTF(ans){if(G.lock)return;const x=gCur(),ok=ans===G.right;document.querySelectorAll('.gopts button').forEach(b=>{const v=b.dataset.tf==='1';if(v===G.right)b.classList.add('ok');else b.classList.add('no')});G._y=ans?'Verdadero':'Falso';G._c=(G.right?'Verdadero':'Falso')+' · '+x.w+' = '+x.es;gAfter(ok,ok?'✔ ¡Correcto!':'✘ '+esc(x.w)+' significa <b>'+esc(x.es)+'</b>',ok?900:0)}
function gFallStart(){if(G.fallT)clearTimeout(G.fallT);const x=gCur();G.fallT=setTimeout(()=>{G.fallT=null;if(!G||G.lock||G.done)return;document.querySelectorAll('.gopts button').forEach(b=>{if(gNorm(G.opts[+b.dataset.k])===gNorm(G.target))b.classList.add('ok')});G._y='(se acabó el tiempo)';G._c=x.es;gAfter(false,'⏱ ¡Se acabó el tiempo! Era <b>'+esc(x.es)+'</b>',1600)},G.fallDur*1000)}
function gFillSel(k){if(G.lock)return;G.sel=k;sfx('tap');document.querySelectorAll('.gopts button').forEach(b=>b.classList.toggle('sel',+b.dataset.k===k));const bl=$('g-blank');if(bl){bl.textContent=G.opts[k];bl.classList.add('f')}}
function gFillCheck(){if(G.lock)return gNext();if(G.sel==null){toast('Elige una opción');return}const o=G.opts[G.sel],ok=gNorm(o)===gNorm(G.target);document.querySelectorAll('.gopts button').forEach(b=>{const t=G.opts[+b.dataset.k];if(gNorm(t)===gNorm(G.target))b.classList.add('ok');else if(+b.dataset.k===G.sel)b.classList.add('no')});const bl=$('g-blank');if(bl){bl.textContent=G.target;bl.classList.add(ok?'okb':'nob')}const c=$('g-chk');if(c)c.classList.add('hide');G._y=o;G._c=G.target;gAfter(ok,ok?'✔ ¡Correcto!':'✘ La palabra correcta era <b>'+esc(G.target)+'</b>')}
function gFillSkip(){if(G.lock)return gNext();const bl=$('g-blank');if(bl){bl.textContent=G.target;bl.classList.add('nob')}const c=$('g-chk');if(c)c.classList.add('hide');G._y='(no sé)';G._c=G.target;gAfter(false,'La palabra era <b>'+esc(G.target)+'</b>')}
function gFlip(){const f=$('g-flip');if(!f)return;f.classList.toggle('on');if(!G.flipped){G.flipped=true;const b=$('g-fbtn');if(b)b.classList.remove('hide')}}
function gFlash(ok){if(G.lock)return;const x=gCur();G._y=ok?'La sabía':'No la sabía';G._c=x.es;const b=$('g-fbtn');if(b)b.classList.add('hide');gAfter(ok,ok?'😎 ¡Genial!':'😕 La repasarás pronto',700)}
/* Doble (memoria) */
function memHtml(){
  if(!G.memT){G.memT=shuffle(G.items.flatMap((x,i)=>[{i,t:x.w,k:'en'},{i,t:x.es,k:'es'}]));G.memOpen=[];G.memFound=new Set();G.bad=0;G.moves=0}
  return '<div class="gcard" style="padding:18px"><p class="gsub" style="margin-bottom:12px">Encuentra las parejas: palabra en inglés ↔ significado · Movimientos: '+G.moves+' · Errores: '+G.bad+'</p><div class="mgrid">'+G.memT.map((m,j)=>{const op=G.memOpen.includes(j)||G.memFound.has(m.i);return'<button class="mc '+m.k+(op?' open':'')+(G.memFound.has(m.i)?' found':'')+'" onclick="gMem('+j+')">'+(op?esc(m.t):'<span class="mq">?</span>')+'</button>'}).join('')+'</div></div>';
}
function gMem(j){
  if(G.lock)return;const m=G.memT[j];if(G.memFound.has(m.i)||G.memOpen.includes(j))return;
  G.memOpen.push(j);sfx('tap');
  if(G.memOpen.length<2){renderGame();return}
  G.moves++;const a=G.memT[G.memOpen[0]],b=G.memT[G.memOpen[1]];
  if(a.i===b.i){G.memFound.add(a.i);G.memOpen=[];G.ok++;G.i=G.memFound.size;sfx('ok');renderGame();if(G.memFound.size===G.items.length)setTimeout(()=>{if(G&&!G.done)gEnd()},600);return}
  G.bad++;if(!G.miss.includes(G.items[a.i].w))G.miss.push(G.items[a.i].w);G.lock=true;renderGame();
  setTimeout(()=>{if(!G||G.done)return;G.memOpen=[];G.lock=false;renderGame()},900);
}
/* Parejas */
function matchHtml(){
  if(!G.tilesM){G.tilesM=shuffle(G.items.flatMap((x,i)=>[{i,t:x.w,k:'en'},{i,t:x.es,k:'es'}]));G.selM=null;G.doneM=new Set();G.t0=Date.now();G.bad=0}
  return '<div class="gcard" style="padding:18px"><p class="gsub" style="margin-bottom:12px">Toca una palabra en inglés y su significado</p><div class="mgrid">'+G.tilesM.map((m,j)=>'<button class="mt '+m.k+(G.doneM.has(m.i)?' done':'')+(G.selM===j?' sel':'')+'" data-j="'+j+'" onclick="gMatch('+j+')">'+esc(m.t)+'</button>').join('')+'</div><p class="kbd" style="margin-top:10px">Errores: '+G.bad+'</p></div>';
}
function gMatch(j){
  const m=G.tilesM[j];if(G.doneM.has(m.i)||G.lock)return;
  if(G.selM==null){G.selM=j;renderGame();return}
  if(G.selM===j){G.selM=null;renderGame();return}
  const a=G.tilesM[G.selM];
  if(a.i===m.i&&a.k!==m.k){G.doneM.add(m.i);G.ok++;G.i=G.doneM.size;G.selM=null;sfx('ok');renderGame();if(G.doneM.size===G.items.length)setTimeout(()=>{if(G&&!G.done)gEnd()},500)}
  else{G.bad++;G.miss.push(G.items[a.i].w);sfx('bad');G.lock=true;const s1=document.querySelector('.mt[data-j="'+G.selM+'"]'),s2=document.querySelector('.mt[data-j="'+j+'"]');[s1,s2].forEach(e=>e&&e.classList.add('bad'));setTimeout(()=>{if(!G||G.done)return;G.lock=false;G.selM=null;renderGame()},450)}
}
/* Dilo en voz alta */
async function gSpeak(){
  const x=gCur(),btn=$('g-rec'),hint=$('g-rhint'),heardEl=$('g-heard');if(G.lock)return gNext();
  if(G.rec){try{G.rec.stop()}catch(e){}return}
  const phrase=isPhr(x),setH=t=>{if(heardEl)heardEl.innerHTML=t};
  const canRec=!!(hasG()&&window.MediaRecorder&&navigator.mediaDevices),useSR=SR&&!SRbroken&&!navigator.brave;
  if(useSR||!canRec){
    if(!SR||SRbroken){toast('Tu navegador no reconoce voz. Agrega tu clave de Gemini en ⚙ para evaluar tu pronunciación');return}
    const r=new SR();G.rec=r;r.lang=tlTTS();r.maxAlternatives=5;r.interimResults=true;btn.classList.add('rec');btn.textContent='⏹';if(hint)hint.textContent='🎙 Escuchando... habla ahora';
    let heard=[],live='';
    r.onresult=e=>{live='';heard=[];for(const res of e.results){live+=res[0].transcript+' ';if(res.isFinal)for(const alt of res)heard.push(alt.transcript)}setH('🗣 '+esc(live.trim()))};
    r.onerror=e=>{r._err=e.error;if(e.error==='not-allowed'||e.error==='service-not-allowed'&&!canRec){setH('<span class="err">Permite el uso del micrófono en tu navegador (icono 🔒 junto a la dirección).</span>');return}if(['network','service-not-allowed','audio-capture','language-not-supported'].includes(e.error)){SRbroken=true;r._switch=canRec;setH(canRec?'🎙 Tu navegador no reconoce voz: grabando para que la IA te escuche...':'<span class="err">Tu navegador no tiene reconocimiento de voz. Agrega tu clave de Gemini en ⚙.</span>')}else if(e.error!=='no-speech'&&e.error!=='aborted')setH('<span class="err">Micrófono: '+esc(e.error)+'</span>')};
    r.onend=()=>{G.rec=null;btn.classList.remove('rec');btn.textContent='🎤';if(r._switch){setTimeout(()=>{if(G&&!G.done)gSpeak()},60);return}if(hint)hint.textContent='Pulsa el micrófono, habla y vuelve a pulsar para terminar';
      if(!heard.length&&live)heard=[live];if(!heard.length){if(!r._err||r._err==='no-speech')setH('No te escuché. Pulsa 🎤 y habla cerca del micrófono.');return}
      const t=gNorm(x.w),ok=heard.some(h=>gNorm(h).includes(t)||t.includes(gNorm(h))&&gNorm(h).length>t.length*.7);
      setH('🗣 Te escuché: “'+esc(heard[0])+'”');G._y=heard[0];G._c=x.w;gAfter(ok,ok?'✔ ¡Te entendí!':'✘ No coincide. Escucha el modelo e inténtalo otra vez.')};
    try{r.start()}catch(e){G.rec=null;btn.classList.remove('rec');btn.textContent='🎤';SRbroken=true;setH('No se pudo iniciar el micrófono'+(canRec?': vuelve a pulsar 🎤 para usar la IA.':'.'))}
    return;
  }
  try{
    const st=await navigator.mediaDevices.getUserMedia({audio:true}),ch=[],m=new MediaRecorder(st);G.rec=m;
    btn.classList.add('rec');btn.textContent='⏹';if(hint)hint.textContent='🎙 Grabando... habla y pulsa ⏹ al terminar';setH('');
    m.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data)};
    const auto=setTimeout(()=>{try{m.state==='recording'&&m.stop()}catch(e){}},phrase?9000:4500);
    m.onstop=async()=>{clearTimeout(auto);st.getTracks().forEach(t=>t.stop());G.rec=null;btn.classList.remove('rec');btn.textContent='⏳';if(hint)hint.textContent='⏳ Escuchando tu grabación...';
      try{
        const blob=new Blob(ch,{type:m.mimeType||'audio/webm'});
        if(blob.size<800)throw new Error('No se grabó sonido. Revisa el permiso del micrófono.');
        const {pcm,sr}=await decodeMono16k(new File([blob],'v.webm',{type:blob.type}));
        let peak=0;for(let k=0;k<pcm.length;k+=40)peak=Math.max(peak,Math.abs(pcm[k]));
        if(peak<0.015)throw new Error('La grabación está en silencio. Habla más cerca del micrófono.');
        const b64=wavB64(pcm.subarray(0,Math.min(pcm.length,sr*12)),sr);
        const j=await gemRequest(S.gmodel||'gemini-3.5-flash-lite',{systemInstruction:{parts:[{text:'You are an English pronunciation coach for Spanish speakers. Reply with ONE valid JSON object only.'}]},contents:[{role:'user',parts:[{inlineData:{mimeType:'audio/wav',data:b64}},{text:'The learner tried to say the English '+(phrase?'phrase':'word')+': "'+x.w+'".\nFirst transcribe EXACTLY what you hear (in "heard", even if it is wrong or another language). Then judge if it matches the target and is intelligibly pronounced.\nReturn JSON: {"heard":"...","ok":true,"score":0-100,"tip":"short Spanish tip about the sound to improve, or empty"}'}]}],generationConfig:{temperature:0.1,maxOutputTokens:3000,responseMimeType:'application/json'}},60000);
        const c=j.candidates&&j.candidates[0],r=parseLoose(((c&&c.content&&c.content.parts)||[]).map(p=>p.text||'').join(''));
        btn.textContent='🎤';if(hint)hint.textContent='Pulsa el micrófono para intentarlo otra vez';
        setH('🗣 Te escuché: “'+esc(r.heard||'(nada claro)')+'”');
        const ok=r.ok===true&&(+r.score||70)>=60;G._y=r.heard||'';G._c=x.w;
        gAfter(ok,(ok?'✔ ¡Bien dicho! ':'✘ Casi. ')+(r.score!=null?Math.round(+r.score)+'/100 ':'')+(r.tip?'· '+esc(r.tip):''));
      }catch(e){btn.textContent='🎤';if(hint)hint.textContent='Pulsa el micrófono para intentarlo otra vez';setH('<span class="err">'+esc(errText(e))+'</span>')}
    };
    m.start(250);
  }catch(e){setH('<span class="err">No se pudo usar el micrófono: '+esc(e.message)+'</span>')}
}
let SRbroken=false;
function gEnd(){
  if(!G||G.done)return;gStopAudio();G.done=true;
  const t0=gT(),tot=t0==='rush'?Math.max(1,G.ans):(t0==='match'||t0==='memory')?G.items.length+G.bad:G.total,pct=Math.min(100,Math.round(G.ok/Math.max(1,tot)*100));
  if(G.host==='course'){cStepDone(pct);return}
  if(t0==='match'||t0==='memory')G.log=G.items.map(x=>({w:x.w,es:x.es,ok:!G.miss.includes(x.w),y:G.miss.includes(x.w)?'(te equivocaste al emparejarla)':'',c:x.es}));
  const best=t0==='rush'?G.ok:pct;if(S.gbest[G.id]==null||best>S.gbest[G.id])S.gbest[G.id]=best;
  const st=S.gstats[G.id]||(S.gstats[G.id]={n:0,best:0,sum:0,last:0,ok:0,tot:0});st.n++;st.sum+=pct;st.best=Math.max(st.best,best);st.last=Date.now();st.ok+=G.ok;st.tot+=tot;
  const log=(G.log||[]).slice(0,80),errs=log.filter(r=>!r.ok);
  S.ghist.unshift({id:G.id,ts:Date.now(),pct,ok:G.ok,tot,deck:S.gdeck,lv:S.level,log});S.ghist=S.ghist.slice(0,60);
  save();
  const wq=w=>esc(w).replace(/'/g,"\\'");
  let h='<div class="gwrap"><div class="gcard gend"><div style="font-size:3rem">'+(pct>=80?'🏆':pct>=50?'👏':'💪')+'</div><div class="big">'+(t0==='rush'?G.ok+'<small> aciertos</small>':pct+'<small>%</small>')+'</div><p class="gsub">'+G.g.n+' · '+G.ok+' de '+tot+(errs.length?' · '+errs.length+' error'+(errs.length>1?'es':''):' · ¡sin errores!')+'</p>';
  h+='<div class="rlist">'+(errs.length?'<div class="sh" style="text-align:left;margin:12px 0 4px">❌ Tus errores</div>'+errs.map(r=>'<div class="rrow no"><span>✘</span><div class="grow"><b>'+esc(r.w)+'</b> <small>'+esc(r.es)+'</small><div class="kbd">Tu respuesta: <s>'+esc(r.y||'—')+'</s> · Correcta: <b>'+esc(r.c||r.w)+'</b></div></div><button onclick="say(\''+wq(r.w)+'\')" title="Escuchar">🔊</button></div>').join(''):'')+
    (log.some(r=>r.ok)?'<div class="sh" style="text-align:left;margin:12px 0 4px">✅ Aciertos</div>'+log.filter(r=>r.ok).map(r=>'<div class="rrow ok"><span>✔</span><div class="grow"><b>'+esc(r.w)+'</b> <small>'+esc(r.es)+'</small></div><button onclick="say(\''+wq(r.w)+'\')" title="Escuchar">🔊</button></div>').join(''):'')+'</div>';
  const unsaved=G.items.filter(x=>errs.some(r=>r.w===x.w)&&!S.vocab[x.w]);
  h+='<p class="fine" style="margin-top:10px">💾 Resultado guardado en tus resultados. '+(G.items.some(x=>x.src==='v'||x.src==='p')?'Tus aciertos y errores ya actualizaron el repaso de tus palabras.':'')+'</p>';
  h+='<div class="row" style="justify-content:center;margin-top:8px">'+(unsaved.length?'<button onclick="gSaveErr()">⭐ Guardar mis errores en Vocabulario ('+unsaved.length+')</button>':'')+(S.gdeck==='new'?'<button onclick="gSaveAllNew()">⭐ Guardar todas las nuevas</button>':'')+'</div>';
  h+='<div class="row" style="justify-content:center;margin-top:10px"><button class="on" onclick="startGame(\''+G.id+'\')">↻ Jugar otra vez</button><button onclick="gExit()">🎮 Otro juego</button></div></div></div>';
  G._unsaved=unsaved;
  gEl().innerHTML=h;
  bumpStats(pct);
}
function gSaveErr(){const u=(G&&G._unsaved)||[];let n=0;u.forEach(x=>{if(gSaveOne(x))n++});save();toast(n?'⭐ '+n+' palabras guardadas para repasar':'Ya estaban guardadas')}
document.addEventListener('keydown',e=>{
  if(!G||!G.on||G.done){return}{const ge=gEl();if(!ge||!ge.offsetParent)return}
  if(e.key==='Enter'){if(gT()==='listen'||gT()==='letters'){e.preventDefault();gCheckType()}else if(gT()==='fill'){e.preventDefault();gFillCheck()}else if(G.lock&&$('g-next')){e.preventDefault();gNext()}}
  if(gT()==='rush'){if(e.key==='ArrowRight'){e.preventDefault();gRush(true)}if(e.key==='ArrowLeft'){e.preventDefault();gRush(false)}}
});


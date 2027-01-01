/* ==== módulo:limpieza ==== */
/* ---- Práctica por temas: primero lo que toca y luego los grupos; cada grupo abre su lista ---- */
{const _m=mnGo;mnGo=function(m){if(m==='use')UE.g=null;if(m==='vocab')LZ.op=null;return _m.apply(this,arguments)}}
const LZ={op:null};
function ueGrp(k){UE.g=k||null;UE.v='home';UE.r=null;renderUse();try{window.scrollTo({top:0})}catch(e){}}
const lzPill=o=>o?'<span class="ue-p '+(o.b>=70?'ok':o.b>=50?'mid':'low')+'">'+n20(o.b)+'</span>':'<span class="ue-p">Nuevo</span>';
const lzIt=(go,ic,t,s,p,c)=>'<button class="ue-it'+(c?' '+c:'')+'" onclick="'+go+'"><span class="ue-ic">'+ic+'</span><span class="ue-tx"><b>'+t+'</b><small>'+s+'</small></span>'+(p||'')+'</button>';
/* grupos del nivel: {k, n, d, ic, L:[tarjetas], ok, of} */
function lzGrps(lv){const u=ueS(),D=UE.d[lv],IC={gr:'⏱',ss:'🔗',pv:'🧩',co:'🤝',wf:'🧬',kw:'🔀',cm:'💬'};
  const O=UE_CT.map(c=>{const A=D.a.filter(x=>ueCat(x.id)===c[0]),n=c[3]?D.a.reduce((a,x)=>a+x.q.filter(q=>q.t===c[3]).length,0):0,L=A.map(x=>lzIt('ueArea(\''+x.id+'\')',x.ic,esc(x.t),esc(x.s),lzPill(u.a[x.id])));
    if(n>=6)L.push(lzIt('ueDrill(\''+c[0]+'\')','🔀',c[4],Math.min(10,n)+' preguntas al azar de '+n+' de '+lv));return {k:c[0],n:c[1],d:c[2],ic:IC[c[0]],L,ok:A.filter(x=>(u.a[x.id]||{}).b>=70).length,of:A.length}}).filter(g=>g.L.length);
  const cam=lv==='B2'||lv==='C1'||lv==='C2',X=D.t.map((t,i)=>({t,i,o:u.x[lv+'_'+i]})).sort((a,b)=>(a.t.x?1:0)-(b.t.x?1:0));
  if(X.length)O.push({k:'ex',n:cam?'Exámenes completos':'Prácticas completas',d:cam?'Formato Cambridge '+(lv==='B2'?'B2 First':'C1 Advanced')+' y prueba de nivel':'Varias partes seguidas y prueba de nivel',ic:'📝',ok:X.filter(x=>x.o&&x.o.b>=60).length,of:X.length,
    L:X.map(({t,i,o})=>t.x?lzIt('ueTest(\''+lv+'\','+i+')','🏁',esc(t.t),ueTn(t)+' preguntas · se supera con 12/20',o&&o.b>=60?'<span class="ue-p ok">Superada · '+n20(o.b)+'</span>':lzPill(o)):lzIt('ueTest(\''+lv+'\','+i+')','📝',esc(t.t),t.p.length+' partes · '+ueTn(t)+' preguntas',lzPill(o)))});
  return O}
function ueHome(){const u=ueS(),lv=u.lv,D=UE.d[lv],GR=lzGrps(lv),g=UE.g&&GR.find(x=>x.k===UE.g);
  if(g)return '<div class="cl-head"><button onclick="ueGrp()" aria-label="Volver a los temas">←</button><div class="grow"><h3>'+g.n+'</h3><span class="msg">'+lv+' · '+g.d+'</span></div></div><div class="ue-list es-m">'+g.L.join('')+'</div>';
  UE.g=null;const ad=D.a.filter(x=>(u.a[x.id]||{}).b>=70).length,due=ueDue(lv).length,nx=D.a.find(x=>!u.a[x.id]||u.a[x.id].b<70);
  return '<div class="al-head"><div class="grow"><h2>Práctica por temas</h2></div></div><div class="row seg ue-seg">'+UE_LV.map(l=>'<button class="'+(l===lv?'on':'')+'" onclick="ueLv(\''+l+'\')">'+l+((u.x[l+'_'+(UE.d[l].t.length-1)]||{}).b>=60?' ✓':'')+'</button>').join('')+'</div>'+
   '<div class="ue-top"><div class="ue-bar"><i style="width:'+Math.round(100*ad/D.a.length)+'%"></i></div><p class="msg">'+ad+' de '+D.a.length+' temas dominados (14/20 o más)</p>'+(nx?'<button class="on ue-go" onclick="ueArea(\''+nx.id+'\')">▶ '+(u.a[nx.id]?'Repetir':'Seguir con')+': '+esc(nx.t)+'</button>':'')+(due?'<button class="ue-go2" onclick="ueReview()">🔁 Repasar mis errores ('+due+')</button>':'')+'</div>'+
   '<h3 class="ue-h">Elige un tema</h3><div class="ue-list es-m">'+GR.map(g=>g.L.length===1?g.L[0]:lzIt('ueGrp(\''+g.k+'\')',g.ic,g.n,g.d,g.of?'<span class="ue-p'+(g.ok===g.of?' ok':g.ok?' mid':'')+'">'+g.ok+' de '+g.of+'</span>':'')).join('')+'</div>'}

/* ---- Juegos: primero el juego; velocidad y palabras, en «Ajustes» ---- */
const LZ_D={listen:'Escribe lo que oyes',memory:'Encuentra las parejas',match:'Une palabra y significado',fall:'Elige antes de que caiga',tf:'¿Es esa la traducción?',fill:'Completa el hueco',flash:'Gira y di si la sabías',letters:'Escribe la que falta',hear:'Elige la que suena',mcq:'Elige la traducción',scramble:'Ordena las letras',speak:'Pronúnciala y te escucha',rush:'60 segundos sin parar'};
function renderGamesMenu(){
  const el=$('vbody');if(!el)return;if(G&&G.on&&G.host==='vocab'){renderGame();return}
  const kinds=[['mine','📚 Mis palabras y frases',deckOf('mine').length],['today','⚡ Guardadas hoy',deckOf('today').length],['new',TL()==='en'?'✨ Palabras nuevas':'✨ Sugeridas por IA',S.newWords.length],['course','🎓 Guardadas del curso',S.course.saved.length]];
  const n=deckOf(S.gdeck).length,k=kinds.find(x=>x[0]===S.gdeck)||kinds[0],op=LZ.op==null?n<1&&TL()!=='en':LZ.op,R=[[0.6,'🐢 0.6x'],[0.75,'0.75x'],[0.9,'0.9x'],[1,'1x'],[1.15,'1.15x']];
  const aj='<details class="rx-d lz-a"'+(op?' open':'')+' ontoggle="LZ.op=this.open"><summary><b>⚙ Ajustes</b><small>'+k[1].replace(/^\S+ /,'')+' ('+k[2]+') · velocidad '+(+S.vrate||1)+'x</small></summary><p class="lz-l">Palabras para jugar</p><div class="row seg">'+kinds.map(([k,l,n])=>'<button class="'+(S.gdeck===k?'on':'')+'" onclick="S.gdeck=\''+k+'\';save();renderGamesMenu()">'+l+' ('+n+')</button>').join('')+'</div><div class="row"><button onclick="gNewWords()">✨ Sugerir 10 palabras nuevas</button>'+(S.newWords.length?'<button onclick="gSaveAllNew()">⭐ Guardar las nuevas en Vocabulario</button>':'')+'<span id="g-msg" class="msg"></span></div><label class="lz-v">🔊 Velocidad de la voz <select id="g-rate" onchange="S.vrate=+this.value;save();renderGamesMenu()">'+R.map(([v,t])=>'<option value="'+v+'"'+((+S.vrate||1)===v?' selected':'')+'>'+t+'</option>').join('')+'</select></label>'+(hasG()||TL()==='en'?'':'<p class="msg">La IA no está disponible ahora: los juegos usan la voz del navegador.</p>')+'</details>';
  const gm='<div class="lz-gs">'+GAMES.map(g=>{const b=S.gbest[g.id],ok=n>=g.min||TL()==='en';return '<button class="ue-it lz-g'+(ok?'':' lz-no')+'" title="'+esc(g.d)+'" onclick="startGame(\''+g.id+'\')"><span class="ue-ic">'+g.ic+'</span><span class="ue-tx"><b>'+g.n+'</b><small>'+(ok?LZ_D[g.id]||g.d:'Pide '+g.min+' palabra'+(g.min>1?'s':''))+'</small>'+(b!=null?'<small class="lz-b">🏆 '+b+(g.id==='rush'?' pts':'%')+'</small>':'')+'</span></button>'}).join('')+'</div>';
  el.innerHTML=(n?'<p class="msg lz-i">Juegas con '+n+' palabra'+(n>1?'s y frases':'')+'.</p>':TL()==='en'?'<p class="msg lz-i">Juegas con palabras de tu nivel. Guarda las tuyas tocándolas en videos y lecturas.</p>':'<p class="msg lz-i">Esta lista está vacía. Guarda palabras tocándolas en los videos y lecturas, o pide sugerencias aquí.</p>')+(n||TL()==='en'?gm+aj:aj+gm)+gStatsHtml()}
/* ==== fin módulo:limpieza ==== */

nvMark();

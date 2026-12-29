/* ===================== APRENDER · DESDE CERO: lecciones para quien no sabe nada ===================== */
/* w: [inglés, cómo suena (para un hispanohablante), español] · f: [inglés, español] · g: [frase con ___, español, correcta, otra, otra] */
const CERO=[
{id:'c1',ic:'🔤',t:'Sonidos y primeras palabras',d:'En inglés no se lee como se escribe. Escucha.',
 tip:'La «h» suena como una j suave. La «w» suena como una u.',
 w:[['apple','ápol','manzana'],['egg','eg','huevo'],['ice','áis','hielo'],['orange','órench','naranja'],['house','jáus','casa'],['water','uóter','agua'],['yes','ies','sí'],['no','nóu','no']],
 f:[['Yes, water.','Sí, agua.'],['No, orange.','No, naranja.'],['An apple and an egg.','Una manzana y un huevo.']],
 g:[['___, water.','Sí, agua.','Yes','No','Egg'],['An ___.','Una manzana.','apple','ice','house'],['A ___.','Una casa.','house','water','egg']]},
{id:'c2',ic:'👋',t:'Saludos',d:'Lo primero que se dice al ver a alguien.',
 tip:'«Please» es por favor y «thank you» es gracias. Se usan muchísimo.',
 w:[['hello','jelóu','hola'],['bye','bái','chau'],['good morning','gud mórnin','buenos días'],['good night','gud náit','buenas noches'],['please','plis','por favor'],['thank you','zenk iu','gracias'],['sorry','sóri','perdón'],['friend','frend','amigo']],
 f:[['Hello, friend.','Hola, amigo.'],['Good morning!','¡Buenos días!'],['Water, please.','Agua, por favor.'],['Thank you. Bye!','Gracias. ¡Chau!']],
 g:[['Good ___!','¡Buenas noches!','night','morning','friend'],['Water, ___.','Agua, por favor.','please','sorry','bye'],['___, friend.','Hola, amigo.','Hello','Bye','Please']]},
{id:'c3',ic:'🙂',t:'Yo soy, tú eres',d:'Para decir quién eres y cómo estás.',
 tip:'Con «I» (yo) va «am». Con «you» (tú) va «are». Con un nombre va «is».',
 w:[['I','ái','yo'],['you','iu','tú'],['my','mái','mi'],['name','néim','nombre'],['from','from','de (un lugar)'],['happy','jápi','feliz'],['tired','táierd','cansado'],['Peru','perú','Perú']],
 f:[['I am Ana.','Yo soy Ana.'],['My name is Luis.','Mi nombre es Luis.'],['I am from Peru.','Soy de Perú.'],['You are happy.','Tú estás feliz.'],['I am tired.','Estoy cansado.']],
 g:[['I ___ happy.','Estoy feliz.','am','are','is'],['You ___ tired.','Tú estás cansado.','are','am','is'],['My name ___ Ana.','Mi nombre es Ana.','is','am','are'],['I am ___ Peru.','Soy de Perú.','from','my','you']]},
{id:'c4',ic:'❤️',t:'Tengo y me gusta',d:'Para hablar de tus cosas.',
 tip:'«I have» es yo tengo. «I like» es me gusta. «a» significa un o una.',
 w:[['have','jav','tener'],['like','láik','gustar'],['a','a','un, una'],['dog','dog','perro'],['cat','cat','gato'],['book','buk','libro'],['bread','bred','pan'],['this','dis','esto']],
 f:[['I have a dog.','Tengo un perro.'],['I like bread.','Me gusta el pan.'],['This is a book.','Esto es un libro.'],['I like my cat.','Me gusta mi gato.']],
 g:[['I ___ a dog.','Tengo un perro.','have','like','is'],['I ___ bread.','Me gusta el pan.','like','have','am'],['___ is a book.','Esto es un libro.','This','Have','You'],['I have ___ cat.','Tengo un gato.','a','is','am']]},
{id:'c5',ic:'🧩',t:'Las palabras pequeñas',d:'with, and, than… Unen todo lo demás.',
 tip:'«than» sirve para comparar: «bigger than» es más grande que.',
 w:[['and','and','y'],['with','uid','con'],['but','bat','pero'],['in','in','en, dentro de'],['the','de','el, la'],['bigger','bíguer','más grande'],['than','dan','que (al comparar)'],['where','uér','dónde']],
 f:[['A dog and a cat.','Un perro y un gato.'],['Bread with egg.','Pan con huevo.'],['The cat is in the house.','El gato está en la casa.'],['A house is bigger than a dog.','Una casa es más grande que un perro.'],['Where is the cat?','¿Dónde está el gato?']],
 g:[['Bread ___ egg.','Pan con huevo.','with','than','but'],['The cat is ___ the house.','El gato está en la casa.','in','and','than'],['A house is bigger ___ a dog.','Una casa es más grande que un perro.','than','with','and'],['___ is the cat?','¿Dónde está el gato?','Where','But','The']],
 txt:{en:'My name is Ana. I am from Peru. I have a dog and a cat. I like water and bread. I am happy with my dog.',
  es:'Mi nombre es Ana. Soy de Perú. Tengo un perro y un gato. Me gustan el agua y el pan. Estoy feliz con mi perro.',
  q:[['¿De dónde es Ana?','De Perú','De un libro','De la casa'],['¿Qué animales tiene?','Un perro y un gato','Solo un gato','Dos perros']]}}
];
let CR=null; /* lección abierta: {i, step, k, q, ok, sel} (no se guarda) */
const ceroP=id=>(S.cero||{})[id]||{};
const ceroMix=a=>shuffle(a);
function ceroSay(t){say(t,.85)}
const ceroBtn=(t,cls)=>'<button class="cr-say'+(cls||'')+'" data-s="'+esc(t)+'" onclick="ceroSay(this.dataset.s)" aria-label="Escuchar '+esc(t)+'">🔊</button>';
function ceroOpen(i){stopSay();CR={i,step:'ver',k:0};ceroRender();window.scrollTo({top:0})}
function ceroExit(){stopSay();CR=null;ceroRender();window.scrollTo({top:0})}
function ceroGo(step){const L=CERO[CR.i];stopSay();Object.assign(CR,{step,k:0,ok:0,sel:null});
  if(step==='rec')CR.q=ceroMix(L.w).slice(0,6).map(w=>({say:w[0],ans:w[2],op:ceroMix([w[2]].concat(ceroMix(L.w.filter(x=>x!==w)).slice(0,2).map(x=>x[2])))}));
  if(step==='pru'){const g=ceroMix(L.g).slice(0,3).map(x=>({t:x[0],sub:x[1],ans:x[2],say:x[0].replace('___',x[2]),op:ceroMix(x.slice(2))})),
     w=ceroMix(L.w).slice(0,5-g.length).map(x=>({t:'¿Cómo se dice «'+x[2]+'»?',ans:x[0],say:x[0],op:ceroMix([x[0]].concat(ceroMix(L.w.filter(y=>y!==x)).slice(0,2).map(y=>y[0])))}));CR.q=g.concat(w)}
  if(step==='txt')CR.q=L.txt.q.map(x=>({t:x[0],ans:x[1],op:ceroMix(x.slice(1))}));
  ceroRender();window.scrollTo({top:0});
  if(step==='rec')ceroSay(CR.q[0].say);if(step==='rep')ceroSay(L.f[0][0])}
function ceroPick(n){if(CR.sel!=null)return;const q=CR.q[CR.k];CR.sel=n;const ok=q.op[n]===q.ans;if(ok)CR.ok++;try{sfx(ok?'ok':'bad')}catch(e){}ceroRender();if(q.say&&CR.step==='pru')ceroSay(q.say)}
function ceroNext(){const L=CERO[CR.i];stopSay();
  if(CR.step==='rep'){if(++CR.k>=L.f.length)return ceroGo('rec');ceroRender();return ceroSay(L.f[CR.k][0])}
  CR.sel=null;if(++CR.k<CR.q.length){ceroRender();if(CR.step==='rec')ceroSay(CR.q[CR.k].say);return}
  if(CR.step==='rec')return ceroGo('pru');
  if(CR.step==='pru'){const n=CR.ok,pass=n>=4,p=ceroP(L.id);S.cero=S.cero||{};S.cero[L.id]={ok:!!(p.ok||pass),best:Math.max(p.best||0,n),ts:Date.now()};save();CR.score=n;
    if(pass&&L.txt)return ceroGo('txt');CR.step='fin';ceroRender();return window.scrollTo({top:0})}
  CR.tok=CR.ok;CR.step='fin';ceroRender();window.scrollTo({top:0})}
function ceroKeep(){const L=CERO[CR.i];let n=0;L.w.forEach(w=>{if(!w[0].includes(' ')&&w[0].length>1){const k=clean(w[0]);if(gSaveOne({w:k,lv:'A1',es:w[2],ex:''}))n++}});save();toast(n?'✓ '+n+' palabras guardadas en Vocabulario':'Ya las tenías guardadas')}
function ceroList(){const nx=CERO.findIndex(L=>!ceroP(L.id).ok),done=CERO.filter(L=>ceroP(L.id).ok).length;
  return '<div class="cr"><h2>Desde cero</h2><p class="msg">No necesitas saber nada. Haz una lección por día, en orden. '+done+' de '+CERO.length+' hechas.</p><div class="cr-list">'+
   CERO.map((L,i)=>'<button class="cr-it'+(i===nx?' next':'')+'" onclick="ceroOpen('+i+')"><span class="cr-n">'+(ceroP(L.id).ok?'✓':i+1)+'</span><span class="cr-tx"><b>'+L.t+'</b><small>'+L.d+'</small></span>'+(i===nx?'<span class="cr-go">Empieza</span>':'')+'</button>').join('')+'</div></div>'}
function ceroLesson(){const L=CERO[CR.i],st=CR.step,names={ver:'1 · Escucha',rep:'2 · Repite',rec:'3 · Reconoce',pru:'4 · Prueba',txt:'Tu primer texto',fin:'Resultado'};
  let h='<div class="cr"><div class="cr-top"><button onclick="ceroExit()">← Lecciones</button><span class="msg">Lección '+(CR.i+1)+' · '+names[st]+'</span></div>';
  if(st==='ver'){h+='<h2>'+L.t+'</h2><p class="msg">'+L.tip+' Toca cada palabra para oírla.</p><div class="cr-words">'+L.w.map(w=>'<button class="cr-w" data-s="'+esc(w[0])+'" onclick="ceroSay(this.dataset.s)"><b>'+esc(w[0])+'</b><i>suena «'+esc(w[1])+'»</i><span>'+esc(w[2])+'</span></button>').join('')+'</div><button class="og-cta" onclick="ceroGo(\'rep\')">Siguiente: repetir →</button>'}
  else if(st==='rep'){const f=L.f[CR.k];h+='<p class="msg">Frase '+(CR.k+1)+' de '+L.f.length+'. Escucha y dila en voz alta.</p><div class="cr-card"><div class="cr-big">'+esc(f[0])+'</div><div class="msg">'+esc(f[1])+'</div>'+ceroBtn(f[0],' big')+'</div><button class="og-cta" onclick="ceroNext()">Ya la repetí →</button>'}
  else if(st==='rec'||st==='pru'||st==='txt'){const q=CR.q[CR.k],done=CR.sel!=null;
    if(st==='txt')h+='<div class="cr-card"><p class="cr-read">'+esc(L.txt.en)+'</p>'+ceroBtn(L.txt.en)+'<details><summary>Ver en español</summary><p class="msg">'+esc(L.txt.es)+'</p></details></div>';
    h+='<p class="msg">'+(st==='rec'?'Escucha. ¿Qué significa?':'Pregunta '+(CR.k+1)+' de '+CR.q.length)+'</p>';
    if(st==='rec')h+='<div class="cr-card">'+ceroBtn(q.say,' big')+(done?'<div class="cr-big">'+esc(q.say)+'</div>':'')+'</div>';
    else h+='<div class="cr-q"><b>'+esc(q.t)+'</b>'+(q.sub?'<span class="msg">'+esc(q.sub)+'</span>':'')+'</div>';
    h+='<div class="cr-ops">'+q.op.map((o,n)=>'<button class="'+(done&&o===q.ans?'ok':done&&n===CR.sel?'no':'')+'" onclick="ceroPick('+n+')">'+esc(o)+(done&&o===q.ans?' ✓':done&&n===CR.sel?' ✗':'')+'</button>').join('')+'</div>';
    if(done)h+='<button class="og-cta" onclick="ceroNext()">Continuar →</button>'}
  else{const pass=CR.score>=4,last=CR.i===CERO.length-1;h+='<div class="cr-card"><div class="cr-big">'+CR.score+' de 5</div><p>'+(pass?(last?'¡Terminaste las '+CERO.length+' lecciones! Ya puedes probar las clases A1.':'¡Muy bien! Lección completada.'):'Casi. Necesitas 4 de 5. Escucha otra vez y vuelve a probar.')+'</p></div>'+
     (pass?(last?'<button class="og-cta" onclick="ceroExit()">Ver mis lecciones</button>':'<button class="og-cta" onclick="ceroOpen('+(CR.i+1)+')">Siguiente lección →</button>')+'<button class="cr-sec" onclick="ceroKeep()">Guardar las palabras en Vocabulario</button>':'<button class="og-cta" onclick="ceroGo(\'ver\')">Escuchar otra vez</button><button class="cr-sec" onclick="ceroGo(\'pru\')">Repetir la prueba</button>')}
  return h+'</div>'}
function ceroRender(){const el=$('learn');if(el)el.innerHTML=CR?ceroLesson():ceroList()}
{const _rl=renderLearn;renderLearn=function(){const g=lxS();if(g.tab==='cero'&&!window._tlx&&!LX){const nav=$('lnav');if(nav){nav.innerHTML='';nav.classList.add('hide')}return ceroRender()}{const nav=$('lnav');if(nav&&!LX)nav.classList.remove('hide')}return _rl.apply(this,arguments)}}
/* progreso de Desde cero al unir nube y dispositivo: gana lo más avanzado */
SF_MERGE.push((m,nube,local)=>{const a=(nube||{}).cero||{},b=(local||{}).cero||{};if(!(nube||{}).cero&&!(local||{}).cero)return;const o={};Object.keys(Object.assign({},a,b)).forEach(k=>{const x=a[k]||{},y=b[k]||{};o[k]={ok:!!(x.ok||y.ok),best:Math.max(x.best||0,y.best||0),ts:Math.max(x.ts||0,y.ts||0)}});m.cero=o});

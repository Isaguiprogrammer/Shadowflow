/* ===================== 25. LISTENING: AUDIO GENERADO CON IA (speechSynthesis o Gemini TTS) ===================== */
let aiMounted='';
async function aiAudioMake(name){
  try{
    const ai=S.ex.ai,two=ai.speakers.length===2;
    const txt=(two?'Read this conversation naturally, like a real English listening exam recording, between '+ai.speakers.map(x=>x.name).join(' and ')+':\n':'Read this naturally, like a real English listening exam recording:\n')+ai.lines.map(l=>{const sp=ai.speakers.find(x=>x.id===l.sp);return (two&&sp?sp.name+': ':'')+l.t}).join('\n');
    const blob=await gemTTS(txt,ai.speakers);
    if(!IDB.ok)throw new Error('IndexedDB no disponible para guardar el audio');
    await idbPut('blob','aud:'+name,blob);
    ai.audio=true;save();exSave(true);aiMounted='';renderExL();
    return true;
  }catch(e){toast('⚠ Gemini TTS no pudo crear la voz ('+errText(e)+'). Uso la voz del navegador.');return false}
}
async function aiAudioMount(name){
  if(aiMounted===name)return;aiMounted=name;
  try{
    await idbReady;const b=IDB.ok?await idbGet('blob','aud:'+name):null;
    if(!b){S.ex.ai.audio=false;save();renderExL();exMsg('No encontré el audio guardado: uso la voz del navegador.');return}
    const m=$('l-media');m.src=URL.createObjectURL(b);m.playbackRate=LT.rate||1;
    m.onloadedmetadata=()=>{const a=exArr();if(a&&a.length&&isFinite(m.duration)&&m.duration>0){const last=a[a.length-1].e,f=m.duration/last;if(Math.abs(f-1)>0.03){a.forEach(x=>{x.s*=f;x.e*=f});S.ex.dur=m.duration;save();renderExTrans()}}};
  }catch(e){aiMounted=''}
}
['play','pause','timeupdate','ended'].forEach(ev=>$('l-media').addEventListener(ev,()=>{if(S.ex.ai&&S.ex.ai.audio)ltUpd()}));
const LT={idx:0,playing:false,tok:0,rate:1};
const ltLines=()=>(S.ex.ai&&S.ex.ai.lines)||[];
function ltVoices(){
  let vs=[];try{vs=(speechSynthesis.getVoices()||[]).filter(v=>/^en/i.test(v.lang))}catch(e){}
  const fem=vs.filter(v=>/female|samantha|zira|susan|karen|moira|tessa|victoria|jenny|aria|emma|libby|serena|fiona|google us english/i.test(v.name));
  const mal=vs.filter(v=>/male|daniel|david|alex|fred|tom|guy|ryan|george|mark|google uk english male/i.test(v.name)&&!/female/i.test(v.name));
  return {vs,fem,mal};
}
/* una voz fija por persona mientras se usa ese audio: se reparte una sola vez, con las voces ya cargadas, y no cambia al pausar, saltar de frase o cambiar de pantalla */
const LTV={n:null,m:{},ok:0};
function ltPin(){
  const n=S.ex.name,{vs,fem,mal}=ltVoices();if(LTV.n===n&&(LTV.ok||!vs.length||LT.idx>0))return;
  const P=(S.ex.ai.speakers||[]),two=P.length>1,used={},m={};
  P.forEach((spk,i)=>{
    const g=/^f/i.test(spk.gender||'')?'f':/^m/i.test(spk.gender||'')?'m':(i%2?'m':'f'),own=g==='f'?fem:mal,opp=g==='f'?mal:fem,pref=i===0&&S.voice&&vs.find(x=>x.name===S.voice);
    const L=(pref&&!opp.includes(pref)?[pref]:[]).concat(own,vs.filter(x=>!opp.includes(x)),vs),v=L.find(x=>!used[x.name])||L[0]||null,k=v?v.name:'',c=used[k]||0;used[k]=c+1;
    m[spk.id]={v,pitch:c||two&&!v?(g==='m'?.75:1.25)+(c>1?.15:0):1};
  });
  LTV.n=n;LTV.m=m;LTV.ok=vs.length?1:0;
}
const ltVoiceFor=sp=>LTV.m[sp]||Object.values(LTV.m)[0]||{v:null,pitch:1};
function ltUpd(){
  if(S.ex.ai&&S.ex.ai.audio){const m=$('l-media'),b=$('lt-play');if(b)b.textContent=m.paused?'▶ Play':'⏸ Pausa';const st=$('lt-st');if(st)st.textContent='🗣 Voz natural (Gemini TTS) · '+fmt(m.currentTime||0)+(isFinite(m.duration)?' / '+fmt(m.duration):'');const nw=$('lt-now');if(nw)nw.textContent=m.paused?'Pulsa ▶ para escuchar. La transcripción está oculta hasta que pulses "Mostrar transcripción".':'🔊 Reproduciendo…';return}
  const b=$('lt-play');if(b)b.textContent=LT.playing?'⏸ Pausa':'▶ Play';
  const L=ltLines(),st=$('lt-st');
  if(st)st.textContent=L.length?'Frase '+Math.min(LT.idx+1,L.length)+'/'+L.length:'';
  const now=$('lt-now');
  if(now&&L.length){const l=L[Math.min(LT.idx,L.length-1)],spk=(S.ex.ai.speakers||[]).find(x=>x.id===l.sp);now.innerHTML=LT.playing?'🔊 '+(spk?'<b>'+esc(spk.name||l.sp)+'</b> está hablando…':'Reproduciendo…'):(LT.idx?'⏸ En pausa.':'Pulsa ▶ para escuchar. La transcripción está oculta hasta que pulses "Mostrar transcripción".')}
  document.querySelectorAll('#l-trans .tl').forEach((r,i)=>r.classList.toggle('act',S.ex.ai&&i===LT.idx&&(LT.playing||LT.idx>0)));
}
function ltSpeak(i){
  const L=ltLines();if(!L.length)return;
  if(!ttsOK()){toast('Tu navegador no tiene voz (speechSynthesis)');return}
  LT.tok++;const tok=LT.tok;try{speechSynthesis.cancel()}catch(e){}
  if(i>=L.length){LT.playing=false;LT.idx=0;ltUpd();exMsg('✔ Audio terminado. Responde las preguntas y pulsa Check.');return}
  LT.idx=Math.max(0,i);LT.playing=true;
  ltUpd();
  const go=()=>{
    if(tok!==LT.tok)return;ltPin();
    const l=L[LT.idx],u=LT.u=new SpeechSynthesisUtterance(l.t);u.lang=tlTTS();u.rate=LT.rate;
    const {v,pitch}=ltVoiceFor(l.sp);if(v)u.voice=v;u.pitch=pitch;
    u.onend=()=>{if(tok!==LT.tok)return;setTimeout(()=>{if(tok===LT.tok)ltSpeak(LT.idx+1)},350)};
    u.onerror=e=>{if(tok!==LT.tok||e.error==='interrupted'||e.error==='canceled')return;LT.playing=false;ltUpd();toast('No se pudo reproducir la voz')};
    speechSynthesis.speak(u);
  };
  /* la lista de voces puede tardar en llegar: se espera antes de la primera frase */
  if(LTV.n===S.ex.name||ltVoices().vs.length)go();else voicesReady().then(go);
}
function ltM(){return S.ex.ai&&S.ex.ai.audio?$('l-media'):null}
function ltToggle(){if(!S.ex.ai)return;const m=ltM();if(m){if(m.paused)m.play().catch(()=>{});else m.pause();setTimeout(ltUpd,50);return}if(LT.playing)ltPause();else ltSpeak(LT.idx)}
function ltPause(){if(!LT.playing)return;LT.tok++;try{speechSynthesis.cancel()}catch(e){}LT.playing=false;ltUpd()}
function ltStop(){LT.tok++;try{if(ttsOK()&&LT.playing)speechSynthesis.cancel()}catch(e){}LT.playing=false;LT.idx=0;ltUpd()}
function ltCurLine(){const a=exArr()||[],t=$('l-media').currentTime;let k=0;a.forEach((x,i)=>{if(x.s<=t+0.05)k=i});return k}
function ltBack(){if(!S.ex.ai)return;{const m=ltM();if(m){const a=exArr()||[],k=Math.max(0,ltCurLine()-1);m.currentTime=a[k]?a[k].s:Math.max(0,m.currentTime-5);m.play().catch(()=>{});return}}ltSpeak(Math.max(0,LT.idx-1))}
function ltRepeat(){if(!S.ex.ai)return;{const m=ltM();if(m){const a=exArr()||[],k=ltCurLine();m.currentTime=a[k]?a[k].s:0;m.play().catch(()=>{});return}}ltSpeak(LT.idx)}
function ltRestart(){if(!S.ex.ai)return;{const m=ltM();if(m){m.currentTime=0;m.play().catch(()=>{});return}}ltSpeak(0)}
function ltRate(v){LT.rate=parseFloat(v)||1;{const m=ltM();if(m){m.playbackRate=LT.rate;return}}if(LT.playing)ltSpeak(LT.idx)}
async function exGenAI(){
  if(TL()==='en')return lmXGive(S.level);
  if(exBusy){toast('Ya hay una tarea en curso');return}
  if(!hasG()){exMsg('Agrega tu API Key de Google Gemini en ⚙.',true);return}
  const n=Math.max(1,Math.min(10,Math.round(+S.exn||5))),kind=QTYPE_L[S.extype]?S.extype:'mcq',lv=S.level,dlg=['dialogue','trio','interview'].includes(S.lfmt||'dialogue');
  const words={A1:'90-130',A2:'150-200',C2:'500-550',B1:'230-280',B2:'330-380',C1:'430-480'}[lv]||'330-380';
  const style={A1:'very simple everyday situation (introductions, family, shopping), slow and clear speech, very short sentences, basic vocabulary',A2:'everyday situation (plans, directions, booking a room), clear speech, simple linking words',C2:'sophisticated discussion, lecture or podcast with fast idiomatic native speech, irony, implicit meaning and specialised vocabulary',B1:'everyday situation, clear and fairly slow speech, common vocabulary, simple linking',B2:'realistic situation (interview, radio segment, discussion), natural speech with some hesitation markers, phrasal verbs and opinions',C1:'authentic-sounding discussion, lecture extract or podcast, nuanced opinions, idioms, implicit attitudes, fast natural rhythm'}[lv];
  if(S.ex.name)exSave(true);
  exBusy=true;ltStop();exMsg('⏳ Creando el audio ('+((AL_FMT.find(x=>x[0]===(S.lfmt||'dialogue'))||[0,0,'diálogo'])[2]).toLowerCase()+', '+lv+') y '+n+' pregunta'+(n>1?'s':'')+'...');
  const {spec,ex}=exQSpec(n,kind);
  const u='Create an original, realistic English LISTENING recording script for CEFR level '+lv+' in the style of Navigate (Oxford) / Cambridge listening tracks'+(S.ltopic?' about: '+S.ltopic:' on an interesting everyday or academic topic you choose')+'.\nFormat: '+(AL_FMT_EN[S.lfmt||'dialogue']||AL_FMT_EN.dialogue)+'. Length: '+words+' words in total. Style: '+style+'. Each line = one sentence or short turn (max 30 words). Include concrete details (names, numbers, places, reasons, opinions) so the questions are answerable only by listening. Do not include stage directions or sound effects.\nThen, based ONLY on this script, '+spec.replace('Write EXACTLY','write EXACTLY').replace(/\[MM:SS\] time/g,'speaker who says it')+'\nReturn JSON: {"title":"short title","speakers":[{"id":"A","name":"Emma","gender":"female"}'+(dlg?',{"id":"B","name":"Tom","gender":"male"}':'')+((S.lfmt==='trio')?',{"id":"C","name":"Priya","gender":"female"}':'')+'],"lines":[{"sp":"A","t":"..."}],"questions":['+ex+']}';
  try{
    const j=await aiJSON(TEACHER,u,4000+n*450,150000);
    const speakers=(Array.isArray(j.speakers)?j.speakers:[]).slice(0,3).map((x,i)=>({id:String(x.id||'ABC'[i]),name:String(x.name||('Speaker '+(i+1))),gender:String(x.gender||'')}));
    if(!speakers.length)speakers.push({id:'A',name:'Speaker',gender:'female'});
    const lines=(Array.isArray(j.lines)?j.lines:[]).map(l=>({sp:String(l&&l.sp||speakers[0].id),t:String(l&&l.t||'').trim()})).filter(l=>l.t);
    if(lines.length<3)throw new Error('La IA no devolvió un guion válido. Pulsa de nuevo.');
    const qs=normExQs(j.questions,n,kind);
    let t=0;const arr=lines.map(l=>{const sp=speakers.find(x=>x.id===l.sp),d=Math.max(1.5,(l.t.match(/\S+/g)||[]).length/2.5)+0.35,o={s:t,e:t+d,t:(speakers.length>1&&sp?sp.name+': ':'')+l.t};t+=d;return o});
    const d=new Date(),name='IA · '+String(j.title||'Listening').slice(0,60)+' · '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')+':'+String(d.getSeconds()).padStart(2,'0');
    exFile=null;aiMounted='';const m=$('l-media');try{m.pause()}catch(e){}m.removeAttribute('src');
    S.cache['file:'+name]=arr;S.src['file:'+name]='Guion IA';
    S.ex={name,ai:{speakers,lines,topic:S.ltopic||'',fmt:S.lfmt||'dialogue'},level:lv,dur:t,qtype:kind,qs,ans:[],checked:false,sol:false,trans:false};
    S.exq[name]={level:lv,qs};
    save();exSave(true);LT.idx=0;renderExL();
    if(S.ttsEng==='gemini'){exMsg('🎙 Guion listo. Generando la voz natural con Gemini TTS...');const ok=await aiAudioMake(name);if(ok){exBusy=false;exMsg((qs.length<n?'⚠ La IA devolvió '+qs.length+' de '+n+' preguntas válidas. ':'✔ ')+'Audio con voz natural listo y guardado. Escucha y responde; la transcripción está oculta.');try{await $('l-media').play()}catch(e){}return}}
    exMsg((qs.length<n?'⚠ La IA devolvió '+qs.length+' de '+n+' preguntas válidas. ':'✔ ')+'Audio listo y guardado en Guardados. Escucha y responde; la transcripción está oculta.');
    exBusy=false;ltSpeak(0);return;
  }catch(e){exMsg(errText(e),true)}
  exBusy=false;
}

syncLevels();updExN();
updHdr();renderFavs();

const GRAM=[
{id:'pron',lv:'A1',ic:'👤',t:'Pronombres y posesivos',f:'I · me · my · mine',why:'Cuatro familias para hablar de personas y de quién es cada cosa.',
c:[['Sujeto: hace la acción','I · you · he · she · it · we · they  + verbo',[['She is a hero.','Ella es una heroína.'],['They are watching a film.','Ellos están viendo una película.']],'Van ANTES del verbo. En inglés nunca se omite el sujeto.',null,{p:[['b',"Nosotros somos felices.","We are happy."],['b',"Él es mi amigo.","He is my friend."],['c',"___ are happy. (nosotros)",["We","Us","Our"],0],['m',"They are watching TV.",["Ellos están viendo tele.","Ella mira tele.","Nosotros vemos tele."],0]],lead:"Antes del verbo va el sujeto. Aquí practicas quién hace la acción."}],
['Objeto: recibe la acción','me · you · him · her · it · us · them',[['Give me your jacket.','Dame tu chaqueta.'],['I\'ll wait for you at the park.','Te esperaré en el parque.']],'Van DESPUÉS del verbo o de una preposición (with, to, for, about).',null,{p:[['b',"Ayúdame, por favor.","Help me, please."],['b',"Te quiero.","I love you."],['c',"Please call ___ later. (nosotros)",["us","we","our"],0],['c',"I see ___ at school. (ellos)",["them","they","their"],0],['m',"She loves him.",["Ella lo ama.","Él la ama.","Ellos la aman."],0]],lead:"Después del verbo va el pronombre objeto: me, you, him, her, us, them."}],
['Adjetivo posesivo + cosa','my · your · his · her · its · our · their  + sustantivo',[['My car is red.','Mi carro es rojo.'],['I don\'t have her number.','No tengo su número (de ella).']],'Siempre llevan un sustantivo a la derecha.',null,{p:[['b',"Nuestro coche es rojo.","Our car is red."],['b',"Tus amigos están aquí.","Your friends are here."],['c',"This is ___ phone. (mi)",["my","me","mine"],0],['c',"The dog is eating ___ food. (su, de él)",["his","he","him"],0],['m',"Our teacher is here.",["Nuestro profesor está aquí.","Nosotros somos profesores.","Su profesor está allí."],0]],lead:"Posesivo + sustantivo: my car, your friends. Nunca va solo."}],
['Pronombre posesivo (solo)','mine · yours · his · hers · ours · theirs',[['The car is mine.','El carro es mío.'],['It\'s not my fault, it\'s hers.','No es mi culpa, es de ella.']],'Reemplazan a la cosa para no repetirla. Casi todos = posesivo + s (mine es el único distinto).',null,{p:[['b',"El carro es mío.","The car is mine."],['b',"El libro es tuyo.","The book is yours."],['c',"This pen is ___. (de ella)",["hers","her","she"],0],['c',"Those seats are ___. (nuestros)",["ours","our","we"],0],['m',"The phone is theirs.",["El teléfono es de ellos.","El teléfono es mío.","El teléfono es nuestro."],0]],lead:"Sin sustantivo detrás usas mine, yours, hers, ours, theirs."}]],
e:[['Is very cold.','It is very cold.','El inglés siempre necesita sujeto: It is…'],['I love she.','I love her.','Después del verbo va el pronombre objeto.'],['The book is my.','The book is mine.','Sin sustantivo detrás usamos mine, yours, hers…']],
k:['Truco: si puedes poner una cosa después → my/your/her… Si va solo al final → mine/yours/hers…','“Her” sirve para dos cosas: objeto (I see her) y posesivo (her car).'],
q:[['mc','___ is my best friend.',['He','Him','His'],0,'Hace la acción → pronombre sujeto.'],
['mc','Can you help ___ with this?',['I','me','my'],1,'Después del verbo help → pronombre objeto.'],
['mc','This isn\'t your phone. It\'s ___.',['my','me','mine'],2,'Va solo, sin sustantivo → mine.'],
['mc','The dog is eating ___ food.',['it\'s','its','it'],1,'Its = su (de una cosa o animal). It\'s = it is.'],
['gap','We couldn\'t find ___ pens. (nuestros)',['our'],'Posesivo + sustantivo: our pens.'],
['gap','Those seats are ___. (de ustedes)',['yours'],'Sin sustantivo detrás → yours.'],
['gap','I don\'t understand ___. (a ella)',['her'],'Objeto de ella → her.'],
['fix','Them are watching a film.','Them','They','Hace la acción → sujeto “they”.'],
['fix','This jacket is her.','her','hers','Sin sustantivo detrás → hers.'],
['ord','We will send him a letter','Le enviaremos una carta.'],
['ord','Their umbrellas are here','Sus paraguas están aquí.']]},

{id:'art',lv:'A1',ic:'🅰',t:'Artículos: a, an, the y Ø',f:'a book · an apple · the sun · Ø love',why:'Cuándo poner artículo y cuándo NO (el error más típico del hispanohablante).',
c:[['THE: algo específico','the + cosa que los dos conocemos',[['The laptop you lent me is great.','La laptop que me prestaste es genial.'],['The sun is very bright today.','El sol está muy brillante hoy.']],'Solo si tu interlocutor sabe exactamente de qué hablas, o es único.'],
['A / AN: uno cualquiera y profesiones','a + sonido consonante · an + sonido vocal',[['I want to be an administrator.','Quiero ser administrador.'],['She is a doctor.','Ella es doctora.']],'En español decimos “soy doctor”; en inglés SIEMPRE “I am a doctor”. An va ante sonido vocal: an hour, a university.'],
['Ø (sin artículo): lo general','plural general · ideas abstractas · comidas · lugares por su función',[['I like video games.','Me gustan los videojuegos.'],['Love is important.','El amor es importante.'],['Let\'s have breakfast.','Desayunemos.'],['I go to university.','Voy a la universidad (a estudiar).']],'Si hablas en general, NO lleva the. Breakfast, lunch, dinner tampoco.']],
e:[['I like the video games.','I like video games.','En general → sin artículo.'],['The love is important.','Love is important.','Ideas abstractas en general → sin the.'],['I want to be administrator.','I want to be an administrator.','Profesiones siempre con a/an.'],['Have a breakfast.','Have breakfast.','Comidas del día sin artículo.']],
k:['Pregúntate: ¿hablo de ESTE en concreto (the) o de todos en general (Ø)?','a/an depende del SONIDO, no de la letra: an hour, a university, an MBA.'],
q:[['mc','My sister is ___ engineer.',['a','an','the'],1,'Profesión con sonido vocal → an.'],
['mc','___ life is short, enjoy it.',['The','A','—'],2,'Idea abstracta general → sin artículo.'],
['mc','Can you close ___ door, please?',['a','the','—'],1,'Una puerta concreta que los dos ven → the.'],
['mc','I usually have ___ lunch at 1 pm.',['a','the','—'],2,'Comidas del día → sin artículo.'],
['mc','She waited for ___ hour.',['a','an','the'],1,'Hour suena “aur” (vocal) → an.'],
['gap','I like ___ dogs, but I prefer cats. (escribe - si no va nada)',['-','—','ø','0'],'Plural en sentido general → sin artículo.'],
['gap','He is ___ university student. (a/an)',['a'],'University empieza con sonido “yu” (consonante) → a.'],
['fix','The money is not everything.','The','—','Concepto general → sin the: Money is not everything.'],
['fix','My brother is lawyer.','lawyer','a lawyer','Profesión → a lawyer.'],
['ord','Time is money','El tiempo es dinero.'],
['ord','I want to be an architect','Quiero ser arquitecto.']]},

{id:'prep',lv:'A1',ic:'📍',t:'Preposiciones IN · ON · AT',f:'IN (grande) → ON (medio) → AT (punto exacto)',why:'Una pirámide: de lo más grande a lo más específico, igual para tiempo y lugar.',
c:[['IN: lo más grande','Tiempo: años, meses, estaciones, partes del día · Lugar: ciudades, países, espacios cerrados',[['In 2026 / In July / In the morning','En 2026 / En julio / En la mañana'],['I live in Lima, in Peru.','Vivo en Lima, en Perú.']],'Abarca toda la extensión.'],
['ON: lo intermedio','Tiempo: días y fechas · Lugar: superficies, calles, transporte público, pantallas',[['On Monday / On my birthday / On July 15th','El lunes / En mi cumpleaños / El 15 de julio'],['The keys are on the table.','Las llaves están sobre la mesa.'],['I saw it on the phone.','Lo vi en el teléfono.']],'Si está “encima” o es un día → on.'],
['AT: el punto exacto','Tiempo: horas y momentos · Lugar: direcciones exactas, puntos y eventos',[['At 7 AM / At night / At this moment','A las 7 / De noche / En este momento'],['Wait for me at the bus stop.','Espérame en el paradero.'],['We met at a party.','Nos conocimos en una fiesta.']],'Señala un punto concreto en el mapa o el reloj.']],
e:[['At the morning','In the morning','Partes del día → in (excepto at night).'],['In Monday','On Monday','Días → on.'],['In this moment','At this moment','Momento exacto → at.'],['In the bus stop','At the bus stop','Punto concreto → at.']],
k:['Excepciones que hay que memorizar: at night, at the weekend (UK) / on the weekend (US), in the car pero on the bus.'],
q:[['mc','My birthday is ___ March.',['in','on','at'],0,'Mes → in.'],
['mc','The class starts ___ 8:30.',['in','on','at'],2,'Hora exacta → at.'],
['mc','I\'ll see you ___ Friday.',['in','on','at'],1,'Día → on.'],
['mc','There\'s a picture ___ the wall.',['in','on','at'],1,'Superficie → on.'],
['mc','She works ___ a big company in Lima.',['in','on','at'],2,'Lugar como punto de trabajo → at (también se acepta “for”).'],
['gap','I usually read ___ night.',['at'],'Excepción fija: at night.'],
['gap','We arrived ___ Peru in 2019.',['in'],'País → in.'],
['gap','He lives ___ Larco Avenue.',['on'],'Calle/avenida → on.'],
['fix','I was born in 15th of May.','in','on','Fecha concreta → on.'],
['fix','See you on the morning.','on','in','Parte del día → in the morning.'],
['ord','The meeting is at noon on Tuesday','La reunión es al mediodía del martes.']]},

{id:'pres',lv:'A1',ic:'⏱',t:'Presente simple y continuo',f:'She works · She is working',why:'Rutina vs. lo que pasa ahora mismo.',
c:[['Presente simple: hábitos y verdades','I/you/we/they + verbo · he/she/it + verbo-s',[['The agency investigates fraud.','La agencia investiga fraudes.'],['Water boils at 100°C.','El agua hierve a 100 °C.']],'Negativo/pregunta con do/does: She doesn\'t work. Does she work?'],
['Presente continuo: ahora mismo','am/is/are + verbo-ing',[['The agency is investigating fraud.','La agencia está investigando un fraude.'],['I\'m studying for my exam.','Estoy estudiando para mi examen.']],'Palabras clave: now, right now, at the moment, look!, listen!'],
['Preguntas y negativos','Auxiliar + sujeto + verbo · se niega solo el auxiliar',[['Is she working now?','¿Está trabajando ahora?'],['He doesn\'t like coffee.','A él no le gusta el café.']],'En la pregunta el auxiliar sale adelante y el sujeto queda entre el auxiliar y el verbo.']],
e:[['He need water.','He needs water.','He/she/it → verbo + s.'],['She don\'t work here.','She doesn\'t work here.','Con he/she/it el auxiliar es does.'],['I am agree.','I agree.','Agree es verbo, no adjetivo.']],
k:['Verbos de estado casi nunca van en -ing: know, like, want, need, believe (NO: I\'m knowing).'],
q:[['mc','She ___ to the gym every morning.',['go','goes','is going'],1,'Rutina con she → goes.'],
['mc','Look! It ___.',['snows','is snowing','snow'],1,'“Look!” → está pasando ahora.'],
['mc','I ___ what you mean.',['understand','am understanding','understands'],0,'Understand es verbo de estado → simple.'],
['mc','___ your brother work on Saturdays?',['Do','Does','Is'],1,'Pregunta con he → Does.'],
['gap','They ___ (not / like) horror movies.',['don\'t like','do not like'],'They → don\'t + verbo.'],
['gap','Right now I ___ (write) an email.',['am writing','\'m writing'],'Right now → am + -ing.'],
['gap','My dad ___ (watch) TV every night.',['watches'],'He + rutina → watches.'],
['fix','She work in a hospital.','work','works','He/she/it → works.'],
['fix','I am wanting a coffee.','am wanting','want','Want no se usa en continuo.'],
['ord','What are you doing right now','¿Qué estás haciendo ahora mismo?'],
['ord','He doesn\'t eat meat','Él no come carne.']]},

{id:'past',lv:'A2',ic:'⏪',t:'Pasado simple y continuo',f:'I worked · I was working when…',why:'Lo que terminó vs. lo que estaba pasando en ese momento.',
c:[['Pasado simple: acción terminada','verbo-ed (o irregular) · did + verbo en negativo/pregunta',[['The agency investigated fraud yesterday.','La agencia investigó un fraude ayer.'],['We didn\'t go out last night.','No salimos anoche.']],'Momento definido: yesterday, last week, in 2020, ago.'],
['Pasado continuo: estaba pasando','was/were + verbo-ing',[['The agency was investigating when I arrived.','La agencia estaba investigando cuando llegué.'],['At 9 pm I was sleeping.','A las 9 pm estaba durmiendo.']],'Acción en progreso en un momento concreto del pasado.'],
['Juntos: interrupción','was/were + -ing  …when…  pasado simple',[['I was cooking when the phone rang.','Estaba cocinando cuando sonó el teléfono.'],['While she was driving, it started to rain.','Mientras ella conducía, empezó a llover.']],'La acción larga va en continuo; la corta que interrumpe, en simple.']],
e:[['I didn\'t went.','I didn\'t go.','Después de did, verbo base.'],['Did you saw it?','Did you see it?','Did ya marca el pasado.'],['When I arrived, she cooked.','When I arrived, she was cooking.','Si ya estaba en progreso → continuo.']],
k:['Después de did / didn\'t el verbo vuelve a su forma base: did go, didn\'t see.'],
q:[['mc','I ___ him at the party last Saturday.',['see','saw','was seeing'],1,'Acción terminada con momento definido → saw.'],
['mc','What ___ you doing at 10 pm yesterday?',['did','were','was'],1,'Acción en progreso → were + doing.'],
['mc','She ___ a shower when the lights went out.',['took','was taking','takes'],1,'Acción larga interrumpida → was taking.'],
['mc','We ___ to Cusco two years ago.',['went','were going','go'],0,'Terminado + ago → pasado simple.'],
['gap','They ___ (not / finish) the project.',['didn\'t finish','did not finish'],'Negativo: didn\'t + base.'],
['gap','While I ___ (walk) home, I met an old friend.',['was walking'],'While + acción larga → was walking.'],
['gap','___ you call her yesterday?',['Did','did'],'Pregunta en pasado → Did.'],
['fix','Did she bought a new phone?','bought','buy','Después de did → buy.'],
['fix','I was see a movie when you called.','see','seeing','Pasado continuo: was + -ing.'],
['ord','It was raining when we left the house','Estaba lloviendo cuando salimos de casa.'],
['ord','I didn\'t understand the question','No entendí la pregunta.']]},

{id:'irr',lv:'A2',ic:'🔀',t:'Verbos irregulares en 4 grupos',f:'go-went-gone · cut-cut-cut · buy-bought-bought',why:'Tu método: aprender los irregulares por patrones, no de uno en uno.',
c:[['Grupo 1: los tres iguales','cut-cut-cut · put · let · hit · cost · shut · read',[['I put it on the table yesterday.','Lo puse en la mesa ayer.'],['It cost a lot.','Costó mucho.']],'Misma escritura (read cambia solo la pronunciación: /ri:d/ → /red/).'],
['Grupo 2: pasado = participio','buy-bought-bought · bring · build · feel · find · keep · leave · make · say · send',[['I bought a new laptop.','Compré una laptop nueva.'],['She has found her keys.','Ha encontrado sus llaves.']],'Muchos que terminan en -d pasan a -t: build→built, send→sent, lend→lent.'],
['Grupo 3: participio en -EN','take-took-taken · speak-spoke-spoken · eat-ate-eaten · write-wrote-written · choose-chose-chosen',[['Have you eaten yet?','¿Ya comiste?'],['He has written three books.','Ha escrito tres libros.']],'El participio suena como “-en”: given, known, broken, stolen.'],
['Grupo 4: patrón i-a-u y totalmente distintos','begin-began-begun · drink-drank-drunk · swim-swam-swum · go-went-gone · be-was/were-been',[['I began / have begun.','Empecé / He empezado.'],['We went to the beach.','Fuimos a la playa.']],'Vocal i → a → u: sing-sang-sung, ring-rang-rung.']],
e:[['I have went.','I have gone.','Con have va el participio (3.ª columna).'],['She buyed a car.','She bought a car.','Buy es irregular.'],['He has broke it.','He has broken it.','Participio: broken.']],
k:['Columna 2 = pasado simple (yesterday I took). Columna 3 = con have/has/had y en pasiva (I have taken / It was taken).'],
q:[['mc','Yesterday I ___ my keys at home.',['leave','left','leaved'],1,'leave-left-left.'],
['mc','Have you ever ___ sushi?',['ate','eat','eaten'],2,'Con have → participio eaten.'],
['mc','She ___ the race last week.',['won','win','winned'],0,'win-won-won.'],
['mc','The window was ___ by the storm.',['broke','broken','breaked'],1,'Pasiva → participio broken.'],
['gap','We ___ (swim) in the lake last summer.',['swam'],'swim-swam-swum (i-a-u).'],
['gap','I have ___ (write) the report.',['written'],'write-wrote-written.'],
['gap','He ___ (bring) his guitar to the party.',['brought'],'bring-brought-brought.'],
['gap','It ___ (cost) 50 dollars yesterday.',['cost'],'cost-cost-cost.'],
['fix','They have went home.','went','gone','Con have → participio gone.'],
['fix','I thinked about it.','thinked','thought','think-thought-thought.'],
['ord','She has chosen the red dress','Ella ha elegido el vestido rojo.']]},

{id:'fut',lv:'A2',ic:'⏩',t:'Futuro: will y going to',f:'I\'ll help you · I\'m going to study',why:'Decisión del momento y predicción vs. plan ya decidido.',
c:[['WILL: decisión espontánea y predicción','will + verbo base',[['The agency will investigate the new case.','La agencia investigará el caso nuevo.'],['It\'s cold. I\'ll close the window.','Hace frío. Cerraré la ventana.']],'Promesas, ofertas y predicciones (I think it will rain).'],
['GOING TO: plan decidido o evidencia','am/is/are going to + verbo',[['I\'m going to study medicine.','Voy a estudiar medicina.'],['Look at those clouds! It\'s going to rain.','¡Mira esas nubes! Va a llover.']],'Ya lo decidiste antes, o lo ves venir.'],
['Presente continuo para citas','am/is/are + -ing + momento futuro',[['I\'m meeting Ana tomorrow at 5.','Me reúno con Ana mañana a las 5.']],'Planes fijos con hora y lugar.']],
e:[['I will to call you.','I will call you.','Después de will, verbo sin to.'],['Tomorrow I go to the doctor (plan).','Tomorrow I\'m going to the doctor.','Para un plan, usa going to o presente continuo.']],
k:['En el habla: going to → “gonna”, will → “ll” (I\'ll, you\'ll).'],
q:[['mc','The phone is ringing. I ___ answer it.',['will','am going to','answer'],0,'Decisión en el momento → will.'],
['mc','We ___ visit Japan next year. We bought the tickets!',['will','are going to','go'],1,'Plan ya decidido → going to.'],
['mc','Watch out! You ___ fall!',['will','are going to','fall'],1,'Evidencia clara ahora → going to.'],
['mc','I think robots ___ do most jobs in the future.',['will','are going','going to'],0,'Predicción / opinión → will.'],
['gap','I promise I ___ (not / tell) anyone.',['won\'t tell','will not tell'],'Promesa → won\'t + base.'],
['gap','She ___ (meet) her boss at 3 pm tomorrow. (cita)',['is meeting','\'s meeting','is going to meet'],'Cita fija → presente continuo.'],
['fix','I will to help you with that.','to','—','Will + verbo base, sin to.'],
['ord','I\'m going to learn English this year','Voy a aprender inglés este año.'],
['ord','Will you help me tomorrow','¿Me ayudarás mañana?']]},

{id:'mod1',lv:'A2',ic:'🛑',t:'Modales: can, should, must, have to',f:'can · should · must · have to · may · might',why:'Capacidad, consejo, prohibición, obligación y posibilidad.',
c:[['CAN / CAN\'T: capacidad y permiso','can + verbo base',[['I can play the guitar.','Sé tocar la guitarra.'],['Can I open the window?','¿Puedo abrir la ventana?']],'Pasado: could / couldn\'t.'],
['SHOULD: consejo','should / shouldn\'t + verbo',[['You should edit with CapCut.','Deberías editar con CapCut.'],['We shouldn\'t waste time.','No deberíamos perder tiempo.']],'Recomendación, no obligación.'],
['MUST / MUSTN\'T: obligación fuerte y prohibición','must + verbo · mustn\'t = está prohibido',[['You must stop at the red light.','Debes detenerte en rojo.'],['You mustn\'t park here.','No debes estacionar aquí.']],'Mustn\'t = prohibido.'],
['HAVE TO / DON\'T HAVE TO','have to = obligación externa · don\'t have to = no es necesario',[['I have to work tomorrow.','Tengo que trabajar mañana.'],['I don\'t have to work tomorrow.','No tengo que trabajar mañana (no es necesario).']],'¡Cuidado! mustn\'t (prohibido) ≠ don\'t have to (opcional).'],
['MAY / MIGHT / SHALL','may = permiso formal · might = posibilidad 50/50 · shall = propuesta formal',[['May I come in?','¿Puedo pasar?'],['We might travel to Italy next year.','Podríamos viajar a Italia el próximo año.'],['Shall we go?','¿Nos vamos?']],''],
['COULD / WOULD / OUGHT TO / HAD BETTER','could = habilidad pasada o pedido cortés · would = pedido cortés/hipótesis · ought to = deber (≈ should) · had better = más te vale (advertencia)',[['Could you open the door, please?','¿Podrías abrir la puerta, por favor?'],['Would you like some tea?','¿Quieres té?'],['You ought to see a doctor.','Deberías ir al médico.'],['You had better hurry.','Más te vale apurarte.']],'Todos van con verbo base sin to; ought to es la excepción (lleva to).']],
e:[['You must to study.','You must study.','Modales + verbo sin to (excepto have to).'],['She cans swim.','She can swim.','Los modales no llevan -s.'],['You mustn\'t come (= no es necesario).','You don\'t have to come.','Mustn\'t es prohibición.']],
k:['Modal + verbo base, siempre: can go, should eat, must stop.','Have to sí cambia: she has to, I had to.'],
q:[['mc','You ___ smoke inside the building; it\'s prohibited by law.',['don\'t have to','mustn\'t','shouldn\'t'],1,'Prohibición legal → mustn\'t.'],
['mc','You ___ wake up early on Sundays; you can sleep as much as you want.',['mustn\'t','don\'t have to','can\'t'],1,'No es necesario → don\'t have to.'],
['mc','If you want to improve your fluency, you ___ practise more.',['should','may','shall'],0,'Consejo → should.'],
['mc','According to the forecast, it ___ snow tomorrow, but nobody is sure.',['must','might','has to'],1,'Posibilidad incierta → might.'],
['mc','___ I help you with those bags?',['Shall','Must','Have'],0,'Oferta formal → Shall.'],
['mc','She ___ attend the meeting yesterday because she was ill.',['couldn\'t','can\'t','mustn\'t'],0,'Incapacidad en pasado → couldn\'t.'],
['gap','A professional athlete ___ train every day. (tiene que)',['has to','must'],'Requisito indispensable → has to / must.'],
['gap','___ I have your attention, please? (formal)',['May','may','Can','can'],'Petición formal → May.'],
['fix','He musts finish today.','musts','must','Los modales no llevan -s.'],
['fix','You should to rest.','to','—','Should + verbo base, sin to.'],
['ord','You don\'t have to pay for this','No tienes que pagar por esto.']]},
{id:'pp',lv:'B1',ic:'✅',t:'Presente perfecto',f:'have/has + participio · for / since / already / ever',why:'Conecta el pasado con el ahora: experiencias, resultados y acciones que siguen.',
c:[['Forma','have/has + participio (V3)',[['The agency has investigated fraud.','La agencia ha investigado fraudes.'],['Have you ever been to Cusco?','¿Alguna vez has estado en Cusco?']],'have/has = “ha / he”. Pregunta: Have + sujeto + V3. Negativo: haven\'t / hasn\'t.'],
['Ever, never, already, just, yet','already/ever/never/just van después del primer auxiliar',[['I have already finished.','Ya terminé.'],['She has just left.','Acaba de irse.'],['Have you finished yet?','¿Ya terminaste?']],'Yet va al final, en preguntas y negativos.'],
['For y since','for + duración · since + punto de inicio',[['I\'ve lived here for five years.','Vivo aquí desde hace cinco años.'],['I\'ve lived here since 2020.','Vivo aquí desde 2020.']],'¡No uses el presente! (NO: I live here since 2020).'],
['Perfecto continuo: enfatiza el tiempo','have/has been + -ing + for/since/all day/lately',[['The agency has been investigating fraud for weeks.','La agencia lleva semanas investigando el fraude.'],['I\'ve been studying all day.','He estado estudiando todo el día.']],'Para algo que empezó antes y sigue (o acaba de terminar).']],
e:[['I live here since 2020.','I have lived here since 2020.','Algo que empezó y sigue → presente perfecto.'],['I have seen him yesterday.','I saw him yesterday.','Con un momento terminado (yesterday) → pasado simple.'],['Have you ever went?','Have you ever gone/been?','Participio, no pasado.']],
k:['Si dices CUÁNDO (yesterday, in 2019, last week) → pasado simple. Si no importa cuándo → presente perfecto.'],
q:[['mc','I ___ this movie three times.',['saw','have seen','see'],1,'Experiencia sin momento definido → have seen.'],
['mc','She has worked here ___ 2018.',['for','since','from'],1,'Punto de inicio → since.'],
['mc','We\'ve known each other ___ ten years.',['since','for','during'],1,'Duración → for.'],
['mc','I ___ to the doctor last Monday.',['have gone','went','have been'],1,'Momento terminado (last Monday) → went.'],
['mc','Have you finished your homework ___?',['already','yet','just'],1,'Al final de una pregunta → yet.'],
['gap','He has ___ arrived. (acaba de)',['just'],'Just va después de has.'],
['gap','They ___ (be) married since 2015.',['have been','\'ve been'],'Since → presente perfecto.'],
['gap','I ___ (wait) for you all morning! (continuo)',['have been waiting','\'ve been waiting'],'Enfatiza la duración → have been + -ing.'],
['fix','I know her since we were kids.','know','have known','Desde un punto del pasado hasta hoy → have known.'],
['fix','She has finished it yesterday.','has finished','finished','Yesterday → pasado simple.'],
['ord','Have you ever been to London','¿Alguna vez has estado en Londres?'],
['tr','I started working here three years ago.','FOR','I have ___ three years.',['worked here for','been working here for'],'Ago → for + presente perfecto.']]},

{id:'cond1',lv:'B1',ic:'🔁',t:'Condicionales 0, 1 y 2',f:'If you heat… it boils · If it rains, I\'ll… · If I won, I would…',why:'Verdades, futuros reales y fantasías.',
c:[['Zero: verdad absoluta','If + presente simple → presente simple',[['If you heat water to 100°C, it boils.','Si calientas el agua a 100 °C, hierve.']],'Siempre ocurre.'],
['First: futuro real','If + presente simple → will + verbo',[['If it rains tomorrow, I will stay at home.','Si llueve mañana, me quedaré en casa.'],['If I wake up early, I\'ll arrive on time.','Si me despierto temprano, llegaré a tiempo.']],'¡Después de if NUNCA va will!'],
['Second: fantasía o improbable','If + pasado simple → would + verbo (-ría)',[['If I won the lottery, I would buy a house.','Si me tocara la lotería, me compraría una casa.'],['If I were younger, I would learn many things.','Si fuera más joven, aprendería muchas cosas.']],'Con be se usa “were” para todos (If I were you…).']],
e:[['If it will rain, I will stay.','If it rains, I will stay.','Después de if, presente.'],['If I would have money, I would travel.','If I had money, I would travel.','Would va solo en la otra mitad.'],['If I was you…','If I were you…','Forma correcta en consejos: were.']],
k:['La coma: si la frase empieza con If, pon coma. Si el if va en medio, no hace falta: I\'ll stay home if it rains.'],
q:[['mc','If you put your hand in fire, it ___.',['burns','will burn','would burn'],0,'Verdad absoluta → zero conditional.'],
['mc','If she ___ hard, she will pass.',['studies','will study','studied'],0,'First: if + presente.'],
['mc','If I ___ a millionaire, I would travel the world.',['am','were','will be'],1,'Second: if + pasado (were).'],
['mc','What would you do if you ___ a ghost?',['see','saw','will see'],1,'Second: if + pasado simple.'],
['mc','If we leave now, we ___ the train.',['catch','will catch','would catch'],1,'First → will.'],
['gap','If I ___ (be) you, I would apologise.',['were'],'Consejo → If I were you.'],
['gap','If it ___ (not / rain), we\'ll go to the beach.',['doesn\'t rain','does not rain'],'First: presente negativo.'],
['gap','She ___ (buy) a car if she had enough money.',['would buy','\'d buy'],'Second → would + verbo.'],
['fix','If I will see him, I will tell him.','will see','see','Después de if no va will.'],
['fix','If I had time, I will help you.','will','would','Second → would.'],
['tr','I don\'t have a car, so I can\'t drive to work.','IF','I could drive to work ___ a car.',['if I had'],'Situación irreal presente → second conditional.']]},

{id:'pas1',lv:'B1',ic:'🔄',t:'Voz pasiva (presente y pasado)',f:'is analyzed · was signed by…',why:'Cuando importa la acción o el objeto, no quién la hace.',
c:[['Presente pasivo','objeto + am/is/are + participio',[['We analyze the data daily. → The data is analyzed daily.','Analizamos los datos a diario → Los datos se analizan a diario.']],'Procesos y rutinas de una empresa.'],
['Pasado pasivo','objeto + was/were + participio (+ by…)',[['The manager signed the contract. → The contract was signed by the manager.','El gerente firmó el contrato → El contrato fue firmado por el gerente.']],'Reportar acciones terminadas. “By…” solo si importa quién lo hizo.'],
['Cómo transformar','1) El objeto pasa al inicio · 2) be en el tiempo del verbo original · 3) participio',[['They built this house in 1990. → This house was built in 1990.','Construyeron esta casa en 1990 → Esta casa fue construida en 1990.']],'']],
e:[['The car was repair yesterday.','The car was repaired yesterday.','Pasiva: be + participio.'],['English is speak here.','English is spoken here.','Participio de speak: spoken.']],
k:['El verbo be marca el tiempo; el participio no cambia nunca.'],
q:[['mc','This bridge ___ in 1950.',['built','was built','is build'],1,'Pasado pasivo → was built.'],
['mc','Coffee ___ in Colombia.',['grows','is grown','was growing'],1,'Proceso general → is grown.'],
['mc','The letters ___ yesterday.',['were sent','was sent','sent'],0,'Plural + pasado → were sent.'],
['gap','The emails ___ (check) every morning.',['are checked'],'Presente pasivo plural → are checked.'],
['gap','The thief ___ (catch) by the police last night.',['was caught'],'Pasado pasivo → was caught.'],
['fix','The window was broke by the kids.','broke','broken','Participio: broken.'],
['fix','Spanish is speaked in Peru.','speaked','spoken','speak-spoke-spoken.'],
['ord','The report was written by Ana','El informe fue escrito por Ana.'],
['tr','Someone stole my bike last night.','WAS','My bike ___ last night.',['was stolen'],'Pasado pasivo: was + stolen.'],
['tr','They clean the office every day.','IS','The office ___ every day.',['is cleaned'],'Presente pasivo: is + cleaned.']]},

{id:'rel',lv:'B1',ic:'🔗',t:'Oraciones de relativo',f:'who · which · that · whose · where · whom',why:'Unir dos ideas en una sola oración sin repetir.',
c:[['Who / Which / That','who = personas · which = cosas · that = ambas (informal)',[['I have a brother. He helps me study. → I have a brother who helps me study.','Tengo un hermano que me ayuda a estudiar.'],['I have an Excel sheet which organizes my notes.','Tengo un Excel que organiza mis notas.']],'Si el relativo es el SUJETO del verbo, no se puede quitar.'],
['Whose / Where / Whom','whose = cuyo · where = lugar · whom = persona objeto (formal)',[['I met a student whose notes were amazing.','Conocí a un estudiante cuyos apuntes eran increíbles.'],['This is the university where I study.','Esta es la universidad donde estudio.'],['The investor whom I called was busy.','El inversor al que llamé estaba ocupado.']],'Whose nunca se omite.'],
['¿Se puede eliminar?','Sí, cuando después viene otro sujeto',[['This is the game (that) I play on Steam.','Este es el juego que juego en Steam.'],['The investor (whom) I called was busy.','El inversor al que llamé estaba ocupado.']],'Si después del relativo viene un verbo → no se puede quitar.']],
e:[['The man which called you…','The man who called you…','Personas → who.'],['The girl who her phone was stolen…','The girl whose phone was stolen…','Posesión → whose.'],['The city where I was born in…','The city where I was born…','Where ya incluye el “en”.']],
k:['Truco: sustituye por “cuyo/a” → whose. Por “donde” → where.'],
q:[['mc','The woman ___ lives next door is a doctor.',['which','who','whose'],1,'Persona como sujeto → who.'],
['mc','This is the phone ___ I bought yesterday.',['who','where','that'],2,'Cosa → that/which.'],
['mc','I know a girl ___ father is a pilot.',['who','whose','which'],1,'Posesión (cuyo padre) → whose.'],
['mc','That\'s the café ___ we first met.',['which','where','who'],1,'Lugar → where.'],
['gap','The book ___ is on the table is mine.',['which','that'],'Cosa como sujeto → which/that.'],
['gap','He\'s the actor ___ won the Oscar.',['who','that'],'Persona como sujeto → who.'],
['fix','The car who I bought is red.','who','which','Cosa → which/that.'],
['fix','That\'s the man which helped me.','which','who','Persona → who.'],
['ord','This is the house where I grew up','Esta es la casa donde crecí.'],
['tr','I met a student. His notes were amazing.','WHOSE','I met a student ___ amazing.',['whose notes were'],'Posesión → whose.']]},

{id:'con1',lv:'B1',ic:'🧩',t:'Conectores básicos',f:'and · also · but · because · so · however · although',why:'Para que tus ideas fluyan y no suenen como una lista.',
c:[['Sumar y dar razones','and · also · because · since',[['I like coffee, and my brother prefers tea.','Me gusta el café, y mi hermano prefiere té.'],['I stayed home because it was raining.','Me quedé en casa porque llovía.']],'Also va antes del verbo principal o después de be.'],
['Resultado','so (informal) · therefore (formal)',[['I was tired, so I went to sleep early.','Estaba cansado, así que me dormí temprano.'],['I didn\'t study. Therefore, I failed.','No estudié. Por lo tanto, reprobé.']],'Therefore: punto antes, coma después.'],
['Contraste','but · however · although',[['I wanted to go, but it started to rain.','Quería ir, pero empezó a llover.'],['She studied hard. However, the exam was too difficult.','Estudió mucho. Sin embargo, el examen fue muy difícil.'],['Although it was raining, we went for a walk.','Aunque llovía, salimos a caminar.']],'Although + sujeto + verbo. However: punto antes y coma después.']],
e:[['Although it was raining, but we went.','Although it was raining, we went.','Nunca although + but juntos.'],['I was tired, however I stayed.','I was tired. However, I stayed.','However necesita punto (o ;) antes y coma después.']],
k:['But une dentro de la oración; However empieza una nueva.'],
q:[['mc','I was hungry, ___ I made a sandwich.',['because','so','although'],1,'Consecuencia → so.'],
['mc','___ it was cold, we went swimming.',['Although','However','Because'],0,'Contraste + sujeto + verbo → Although.'],
['mc','The plan is cheap. ___, it is very slow.',['However','Although','Because'],0,'Nueva oración con contraste → However,'],
['mc','She speaks English and she ___ speaks French.',['also','so','but'],0,'Añadir información → also.'],
['mc','I can\'t come ___ I have to work.',['so','because','however'],1,'Razón → because.'],
['gap','He didn\'t study. ___, he failed the exam. (por lo tanto)',['Therefore','therefore'],'Consecuencia formal → Therefore.'],
['gap','I like the city, ___ it\'s very expensive. (pero)',['but'],'Contraste simple → but.'],
['fix','Although she was tired, but she finished.','but','—','Although no va con but.'],
['ord','I stayed at home because I was sick','Me quedé en casa porque estaba enfermo.'],
['tr','It was raining, but we went out.','ALTHOUGH','___ raining, we went out.',['Although it was'],'Although + sujeto + verbo.']]},
{id:'perf',lv:'B2',ic:'⏮',t:'Pasado perfecto y perfecto continuo',f:'had + V3 · had been + -ing',why:'El “pasado del pasado”: lo que ya había pasado antes de otro momento.',
c:[['Pasado perfecto','had + participio  (antes de otro evento pasado)',[['The agency had investigated fraud before the arrests.','La agencia había investigado el fraude antes de los arrestos.'],['When I arrived, the film had already started.','Cuando llegué, la película ya había empezado.']],'Had para todos (había). Palabras clave: before, after, by the time, already.'],
['Pasado perfecto continuo','had been + -ing + for…',[['The agency had been investigating for weeks before the arrests.','La agencia llevaba semanas investigando antes de los arrestos.']],'Enfatiza cuánto tiempo duró algo antes de otro momento.'],
['After / Before + -ing','after/before + verbo-ing  ·  o + sujeto + pasado',[['After finishing, I went home.','Después de terminar, me fui a casa.'],['Before she left, she had called me.','Antes de irse, me había llamado.']],'Recuerda: después de after/before el verbo va con -ing (o con sujeto en pasado).']],
e:[['When I arrived, the train already left.','When I arrived, the train had already left.','Lo que pasó antes → had + V3.'],['After to eat, I slept.','After eating, I slept.','After + -ing.']],
k:['Si hay dos acciones pasadas y quieres dejar claro cuál fue primero → la primera en pasado perfecto.'],
q:[['mc','By the time we got there, the party ___.',['finished','had finished','has finished'],1,'Antes de otro momento pasado → had finished.'],
['mc','She was tired because she ___ all day.',['had been working','has worked','was work'],0,'Duración antes de un momento pasado → had been working.'],
['mc','I realised I ___ my wallet at home.',['left','had left','have left'],1,'Lo olvidó antes de darse cuenta → had left.'],
['gap','He ___ (never / see) the sea before that trip.',['had never seen'],'Experiencia anterior a un momento pasado.'],
['gap','After ___ (finish) the exam, we went out.',['finishing'],'After + -ing.'],
['gap','They ___ (wait) for two hours when the bus finally came.',['had been waiting'],'Duración → had been + -ing.'],
['fix','When I called, she already went to bed.','went','had gone','Acción anterior → had gone.'],
['fix','Before leave, close the door.','leave','leaving','Before + -ing.'],
['ord','I had never flown before that day','Nunca había volado antes de ese día.'],
['tr','I finished my homework and then I watched TV.','AFTER','I watched TV ___ my homework.',['after I had finished','after finishing','after I finished'],'After + pasado perfecto o -ing.']]},

{id:'cond2',lv:'B2',ic:'🕰',t:'Tercer condicional y mixtos',f:'If I had studied, I would have passed',why:'Arrepentimientos y consecuencias que cruzan el pasado y el presente.',
c:[['Third: arrepentimiento del pasado','If + had + V3 → would have + V3',[['If I had studied, I would have passed the test.','Si hubiera estudiado, habría aprobado el examen.']],'Habla de algo que NO pasó.'],
['Mixto 1: pasado → presente','If + had + V3 → would + verbo',[['If I had accepted that job, I would be rich now.','Si hubiera aceptado ese trabajo, sería rico ahora.'],['If I had eaten earlier, I wouldn\'t be hungry now.','Si hubiera comido antes, no tendría hambre ahora.']],'Una decisión pasada con efecto ahora.'],
['Mixto 2: presente → pasado','If + pasado simple → would have + V3',[['If she weren\'t so shy, she would have spoken to him yesterday.','Si no fuera tan tímida, le habría hablado ayer.'],['If I had more experience, they would have hired me.','Si tuviera más experiencia, me habrían contratado.']],'Una característica permanente que cambió algo del pasado.']],
e:[['If I would have known, I would have come.','If I had known, I would have come.','Después de if → had + V3, nunca would.'],['If I had studied, I would pass.','If I had studied, I would have passed.','Resultado en el pasado → would have.']],
k:['En el habla: would have → “would’ve” / “woulda”; If I had → “If I’d”.'],
q:[['mc','If I ___ the alarm, I wouldn\'t have been late.',['heard','had heard','would hear'],1,'Third: if + had + V3.'],
['mc','If you had told me, I ___ you.',['would help','would have helped','helped'],1,'Third → would have + V3.'],
['mc','If I had saved money, I ___ a car now.',['would have','would have had','had'],0,'Mixto: pasado → presente (now).'],
['mc','If he ___ so lazy, he would have finished the project.',['wasn\'t','hadn\'t','isn\'t'],0,'Mixto: característica presente → resultado pasado.'],
['gap','If we ___ (leave) earlier, we would have caught the train.',['had left','\'d left'],'Third: had + V3.'],
['gap','She would have come if you ___ (invite) her.',['had invited','\'d invited'],'Third: had + V3.'],
['gap','If I had learned English as a child, I ___ (be) fluent now.',['would be','\'d be'],'Mixto → would + verbo.'],
['fix','If I would have known, I would have helped.','would have known','had known','Después de if → had known.'],
['fix','If she had called, I would answer.','would answer','would have answered','Resultado pasado → would have answered.'],
['tr','I didn\'t know the answer, so I didn\'t say anything.','KNOWN','If I ___ the answer, I would have said something.',['had known'],'Third: had + known.']]},

{id:'pas2',lv:'B2',ic:'📑',t:'Pasiva: perfecto y con modales',f:'has been launched · must be submitted',why:'Clave para reportes de avance, reglas y requisitos.',
c:[['Presente perfecto pasivo','has/have been + V3',[['We have launched the new campaign. → The new campaign has been launched.','Hemos lanzado la campaña → La campaña ha sido lanzada.']],'Reportes de avance: la acción ya se completó.'],
['Pasiva con modales','modal + be + V3',[['You must submit the report on Friday. → The report must be submitted on Friday.','El informe debe entregarse el viernes.'],['This can be done online.','Esto se puede hacer en línea.']],'Reglas, políticas y requisitos académicos.'],
['Pasado perfecto y futuro pasivo','had been + V3 · will be + V3',[['The decision had been made before the meeting.','La decisión ya se había tomado antes de la reunión.'],['The results will be announced tomorrow.','Los resultados se anunciarán mañana.']],'']],
e:[['The report must submitted.','The report must be submitted.','Modal + be + V3.'],['The work has been finish.','The work has been finished.','Participio completo.']],
k:['Fórmula universal: [tiempo de BE] + participio. Solo cambia el be.'],
q:[['mc','The problem ___ already ___.',['has / been solved','is / solved','has / solved'],0,'Presente perfecto pasivo → has been solved.'],
['mc','Phones ___ be switched off during the exam.',['must','must to','have'],0,'Modal + be + V3.'],
['mc','The winners ___ next week.',['will announce','will be announced','are announce'],1,'Futuro pasivo → will be announced.'],
['gap','The tickets ___ (already / sell) out. (presente perfecto pasivo)',['have already been sold'],'have + already + been + sold.'],
['gap','This form should ___ (complete) in pen.',['be completed'],'Modal + be + V3.'],
['gap','The house ___ (paint) before we moved in.',['had been painted'],'Pasado perfecto pasivo.'],
['fix','The email should be send today.','send','sent','Participio: sent.'],
['fix','The road has being repaired.','being','been','Presente perfecto pasivo: has been.'],
['tr','They have cancelled the flight.','BEEN','The flight ___.',['has been cancelled','has been canceled'],'Presente perfecto pasivo.'],
['tr','You can\'t use this room on weekends.','BE','This room ___ on weekends.',['can\'t be used','cannot be used'],'Modal negativo + be + V3.']]},

{id:'rep',lv:'B2',ic:'💬',t:'Estilo indirecto (reported speech)',f:'“I am tired” → He said (that) he was tired',why:'Contar lo que otra persona dijo: el verbo da un paso atrás.',
c:[['El verbo retrocede un tiempo','present → past · past → past perfect · will → would · can → could',[['“I want to streamline the process.” → He said he wanted to streamline the process.','Dijo que quería simplificar el proceso.'],['“I am studying.” → She said she was studying.','Dijo que estaba estudiando.']],''],
['Pasado y perfecto → pasado perfecto','past / present perfect → had + V3',[['“We failed the first evaluation.” → They said they had failed the first evaluation.','Dijeron que habían reprobado la primera evaluación.'],['“I have finished.” → He said he had finished.','Dijo que había terminado.']],''],
['Cambian también otras palabras','today → that day · tomorrow → the next day · here → there · this → that',[['“I will call you tomorrow.” → She said she would call me the next day.','Dijo que me llamaría al día siguiente.']],'Say + (that) · tell + persona: He told me (that)…']],
e:[['He said me that…','He told me that… / He said that…','Tell + persona; say sin persona.'],['She said she is tired.','She said she was tired.','El verbo retrocede.']],
k:['Preguntas: “Where do you live?” → She asked where I lived (sin do, orden normal).'],
q:[['mc','“I can swim.” → He said he ___ swim.',['can','could','could have'],1,'can → could.'],
['mc','“I will help you.” → She said she ___ help me.',['will','would','had'],1,'will → would.'],
['mc','“We are watching TV.” → They said they ___ TV.',['are watching','were watching','watched'],1,'present continuous → past continuous.'],
['mc','He ___ me that he was busy.',['said','told','asked'],1,'Con persona → told.'],
['gap','“I have lost my keys.” → She said she ___ her keys.',['had lost'],'present perfect → past perfect.'],
['gap','“I like pizza.” → He said he ___ pizza.',['liked'],'present → past.'],
['gap','“Where do you work?” → She asked me where I ___.',['worked'],'Pregunta indirecta: orden normal + retroceso.'],
['fix','He said me he was tired.','said','told','Con “me” → told.'],
['fix','She said that she will come.','will','would','will → would.'],
['tr','“I am leaving tomorrow,” Ana said.','SAID','Ana ___ the next day.',['said she was leaving','said that she was leaving'],'present continuous → past continuous + the next day.']]},

{id:'ded',lv:'B2',ic:'🕵',t:'Deducciones: must have, might have, can\'t have',f:'modal + have + V3',why:'Adivinar con lógica sobre algo que ya pasó.',
c:[['Seguro que sí','must have + V3',[['There must have been a mistake.','Seguro que hubo un error.'],['He must have forgotten.','Debe de haberlo olvidado.']],'Estás casi 100 % seguro.'],
['Quizás','might / may / could have + V3',[['She might have missed the bus.','Puede que haya perdido el bus.'],['He might not have understood.','Puede que no haya entendido.']],'Posibilidad, no seguridad.'],
['Imposible','can\'t / couldn\'t have + V3',[['They can\'t have seen us; it was dark.','No pueden habernos visto; estaba oscuro.']],'Estás seguro de que NO pasó.'],
['Presente','must be · might be · can\'t be',[['That can\'t be the CEO\'s car. He drives a Ferrari.','Ese no puede ser el carro del CEO. Él maneja un Ferrari.'],['They must be at home; the lights are on.','Deben estar en casa; las luces están prendidas.']],'']],
e:[['He must forgot.','He must have forgotten.','Pasado → must have + V3.'],['She can have left.','She can\'t have left. / She might have left.','Can have no se usa para deducción afirmativa.']],
k:['En el habla: must have → “musta”, might have → “mighta”, should have → “shoulda”.'],
q:[['mc','The ground is wet. It ___ rained last night.',['must have','can\'t have','should'],0,'Evidencia clara → must have.'],
['mc','She isn\'t answering. She ___ her phone at home.',['might have left','must leave','can\'t leave'],0,'Posibilidad → might have left.'],
['mc','He ___ stolen the money; he was with me all night.',['must have','can\'t have','might have'],1,'Imposible → can\'t have.'],
['mc','They ___ be at home; the lights are off and the car is gone.',['must','can\'t','might'],1,'Deducción presente negativa → can\'t be.'],
['gap','You ___ (must / be) exhausted after that trip.',['must be'],'Deducción presente → must be.'],
['gap','I can\'t find my keys. I ___ (might / drop) them in the taxi.',['might have dropped'],'Posibilidad pasada → might have + V3.'],
['fix','She must have went home early.','went','gone','Participio: gone.'],
['fix','He can have been ill; he looked fine.','can','can\'t','Imposible → can\'t have.'],
['ord','There must have been a mistake','Seguro que hubo un error.'],
['tr','I\'m sure he forgot about the meeting.','MUST','He ___ about the meeting.',['must have forgotten'],'Seguridad sobre el pasado → must have + V3.']]},

{id:'con2',lv:'B2',ic:'🧠',t:'Conectores B2',f:'despite · due to · in order to · as a result · even though',why:'Los conectores que suben tu nota de Writing a B2.',
c:[['Causa y propósito','due to + sustantivo/-ing · in order to + verbo · so that + sujeto + can',[['Due to the rain, we stayed home.','Debido a la lluvia, nos quedamos en casa.'],['He woke up early in order to catch the train.','Se levantó temprano para tomar el tren.'],['I saved money so that I could buy a laptop.','Ahorré para poder comprar una laptop.']],''],
['Resultado','as a result · therefore · can lead to',[['He missed the bus. As a result, he was late.','Perdió el bus. Como resultado, llegó tarde.'],['Bad habits can lead to health problems.','Los malos hábitos pueden causar problemas de salud.']],''],
['Contraste','despite + sustantivo/-ing · even though + sujeto + verbo · on the other hand',[['Despite the rain, we played soccer.','A pesar de la lluvia, jugamos fútbol.'],['Even though he practised hard, he didn\'t win.','Aunque practicó mucho, no ganó.'],['On the one hand, city life is dynamic. On the other hand, it is stressful.','Por un lado… Por otro lado…']],'Despite NO lleva sujeto + verbo directo (NO: despite it rained).'],
['Opinión y conclusión','In my view · From my perspective · Overall · To sum up',[['In my view, working from home is more productive.','En mi opinión, trabajar desde casa es más productivo.'],['Overall, the presentation was a success.','En general, la presentación fue un éxito.']],'']],
e:[['Despite it was raining…','Despite the rain… / Even though it was raining…','Despite + sustantivo o -ing.'],['In order to I pass…','In order to pass…','In order to + verbo base.'],['Due to it rained…','Due to the rain…','Due to + sustantivo.']],
k:['Pareja clave: Despite + COSA ↔ Although/Even though + ORACIÓN.'],
q:[['mc','___ the traffic, we arrived on time.',['Although','Despite','Even though'],1,'Sustantivo → Despite.'],
['mc','___ he was ill, he went to work.',['Despite','Even though','Due to'],1,'Sujeto + verbo → Even though.'],
['mc','The flight was cancelled ___ bad weather.',['due to','in order to','although'],0,'Causa + sustantivo → due to.'],
['mc','She studies every day ___ pass the exam.',['so that','in order to','because'],1,'Propósito + verbo base → in order to.'],
['mc','He didn\'t train. ___, he lost the match.',['As a result','Despite','Even though'],0,'Consecuencia → As a result,'],
['gap','___ studying every day, I passed the exam. (Debido a)',['Due to','due to'],'Due to + -ing.'],
['gap','I left early ___ that I could avoid the traffic.',['so'],'so that + sujeto + could.'],
['fix','Despite it was cold, we swam.','it was cold','the cold','Despite + sustantivo.'],
['ord','Despite the rain we played soccer','A pesar de la lluvia, jugamos fútbol.'],
['tr','Although it was very late, she kept working.','DESPITE','She kept working ___ very late.',['despite it being','despite the fact that it was'],'Despite + it being / the fact that.']]},
{id:'futp',lv:'C1',ic:'🚀',t:'Futuro continuo y futuro perfecto',f:'will be + -ing · will have + V3 · will have been + -ing',why:'Hablar con precisión de lo que estará pasando o ya habrá pasado.',
c:[['Futuro continuo','will be + -ing (en un momento concreto)',[['The agency will be investigating the case at 9 AM tomorrow.','La agencia estará investigando el caso mañana a las 9.'],['This time next week I\'ll be lying on a beach.','A esta hora la próxima semana estaré tumbado en una playa.']],'Acción en progreso en un momento futuro.'],
['Futuro perfecto','will have + V3 + by…',[['The agency will have investigated the case by next Monday.','La agencia habrá investigado el caso para el próximo lunes.']],'Necesita palabras clave: by, by the time, by then, in two months.'],
['Futuro perfecto continuo','will have been + -ing + for…',[['By 8 PM, I will have been playing for 5 hours.','A las 8 pm habré estado jugando durante 5 horas.']],'Enfatiza la duración hasta un punto futuro.']],
e:[['By 2030 I will finish my degree.','By 2030 I will have finished my degree.','By + fecha → futuro perfecto.'],['Tomorrow at 9 I will work.','Tomorrow at 9 I will be working.','En progreso a una hora → futuro continuo.']],
k:['“By” es la señal del futuro perfecto: by Friday, by the time you arrive, by then.'],
q:[['mc','By next year, I ___ my degree.',['will finish','will have finished','will be finishing'],1,'By + futuro → will have finished.'],
['mc','Don\'t call at 8; I ___ dinner.',['will have','will be having','have had'],1,'En progreso a esa hora → will be having.'],
['mc','By June, she ___ here for ten years.',['will work','will have been working','is working'],1,'Duración hasta un punto futuro.'],
['gap','By the time you arrive, we ___ (eat) everything.',['will have eaten','\'ll have eaten'],'By the time → will have + V3.'],
['gap','This time tomorrow I ___ (fly) to Madrid.',['will be flying','\'ll be flying'],'Momento concreto → will be + -ing.'],
['fix','By Friday I will finish the report.','will finish','will have finished','By + plazo → futuro perfecto.'],
['fix','At midnight I will sleep.','will sleep','will be sleeping','En progreso → futuro continuo.'],
['ord','By then we will have saved enough money','Para entonces habremos ahorrado suficiente dinero.'],
['tr','The work will be complete before Monday.','HAVE','We ___ the work by Monday.',['will have completed','will have finished'],'Futuro perfecto: will have + V3.']]},

{id:'pas3',lv:'C1',ic:'🎩',t:'Pasiva impersonal y causativa',f:'It is believed that… · is expected to… · have something done · being + V3',why:'Las estructuras que diferencian un C1: objetivas, elegantes y académicas.',
c:[['Pasiva impersonal (tipo A)','It is + said/believed/thought + that + oración',[['People believe that inflation will rise. → It is believed that inflation will rise.','Se cree que la inflación subirá.']],'Para opiniones generales o teorías de forma objetiva.'],
['Pasiva impersonal (tipo B)','Sujeto + is expected/said/thought + to + infinitivo',[['Analysts expect the company to grow. → The company is expected to grow.','Se espera que la empresa crezca.']],'Ideal para proyecciones y noticias.'],
['Causativa: have / get something done','sujeto + have/get + objeto + V3',[['I had my computer fixed.','Me arreglaron la computadora (pagué para que lo hicieran).'],['She got her hair cut.','Se cortó el pelo (en la peluquería).']],'No lo haces tú: alguien lo hace por ti.'],
['Gerundio e infinitivo pasivos','being + V3 · to be + V3',[['I hate being interrupted.','Odio que me interrumpan.'],['This task needs to be completed now.','Esta tarea tiene que completarse ahora.']],'Being después de verbos/preposiciones que piden -ing; to be después de los que piden infinitivo.']],
e:[['I cut my hair at the salon.','I had my hair cut at the salon.','Si otro lo hace → causativa.'],['It is believed inflation rising.','It is believed that inflation will rise.','It is + V3 + that + oración.'],['I hate to be interrupt.','I hate being interrupted.','being + V3.']],
k:['En Writing C1, cambia “People say that…” por “It is widely said that…” o “X is said to…”.'],
q:[['mc','It ___ that the prime minister will resign.',['is reported','reports','is reporting'],0,'Pasiva impersonal → It is reported that.'],
['mc','The company is expected ___ profits this year.',['increase','to increase','increasing'],1,'Tipo B → to + infinitivo.'],
['mc','I\'m going to have my car ___ tomorrow.',['repair','repaired','repairing'],1,'Causativa → have + objeto + V3.'],
['mc','She doesn\'t like ___ what to do.',['being told','to tell','telling'],0,'Pasivo con -ing → being told.'],
['gap','He is said ___ (be) the richest man in town.',['to be'],'Tipo B: is said to be.'],
['gap','We need to get the roof ___ (fix).',['fixed'],'get + objeto + V3.'],
['gap','The documents need ___ (sign) by Friday.',['to be signed'],'Infinitivo pasivo.'],
['fix','I had my nails paint yesterday.','paint','painted','Causativa: V3.'],
['tr','People think that the painting is a fake.','THOUGHT','The painting ___ a fake.',['is thought to be'],'Tipo B: is thought to be.'],
['tr','A mechanic is servicing my car.','HAVING','I ___ serviced.',['am having my car'],'Causativa en continuo.']]},

{id:'con3',lv:'C1',ic:'🏛',t:'Conectores C1',f:'nevertheless · albeit · conversely · consequently · stems from',why:'El vocabulario de enlace que suena a examen C1.',
c:[['Contraste avanzado','nevertheless · albeit · conversely',[['The task was complex; nevertheless, they finished on time.','La tarea era compleja; sin embargo, terminaron a tiempo.'],['The car was old, albeit reliable.','El carro era viejo, aunque fiable.'],['Large cars are comfortable. Conversely, small cars are easy to park.','Los carros grandes son cómodos. Por el contrario, los pequeños son fáciles de estacionar.']],'Nevertheless/Conversely: punto (o ;) antes y coma después. Albeit va entre comas, sin verbo.'],
['Consecuencia formal','consequently · may result in · give rise to · have far-reaching consequences',[['The road was blocked; consequently, we arrived late.','La vía estaba bloqueada; en consecuencia, llegamos tarde.'],['The new laws give rise to confusion.','Las nuevas leyes generan confusión.']],'Result in / give rise to + sustantivo o -ing.'],
['Origen y causa','stems from · is rooted in · can be attributed to · on account of',[['Most conflicts stem from poor communication.','La mayoría de los conflictos nacen de la mala comunicación.'],['The growth can be attributed to new technologies.','El crecimiento puede atribuirse a las nuevas tecnologías.']],''],
['Opinión y adición C1','It can be argued that · There is no denying that · Moreover · Taking everything into account',[['It can be argued that technology makes us more isolated.','Se puede argumentar que la tecnología nos aísla.'],['There is no denying that English is essential for business.','Es innegable que el inglés es esencial para los negocios.']],'']],
e:[['Albeit it was old, it worked.','The car was old, albeit reliable.','Albeit va sin sujeto ni verbo.'],['Consequently we arrived late.','Consequently, we arrived late.','Coma obligatoria después.'],['It stems of poor planning.','It stems from poor planning.','Stem from.']],
k:['Para subir de B2 a C1: however → nevertheless; so → consequently; because of → on account of.'],
q:[['mc','The plan was risky; ___, it succeeded.',['nevertheless','consequently','albeit'],0,'Contraste fuerte → nevertheless.'],
['mc','The hotel was comfortable, ___ expensive.',['albeit','conversely','moreover'],0,'Concesión breve sin verbo → albeit.'],
['mc','The factory closed; ___, hundreds lost their jobs.',['conversely','consequently','albeit'],1,'Consecuencia → consequently.'],
['mc','His anxiety ___ a difficult childhood.',['stems from','results in','gives rise'],0,'Origen → stems from.'],
['gap','The success can be ___ to teamwork. (atribuido)',['attributed'],'can be attributed to.'],
['gap','There is no ___ that climate change is real. (negar)',['denying'],'There is no denying that…'],
['gap','Missing the deadline may result ___ failure.',['in'],'result in + sustantivo.'],
['fix','The road was closed, consequently we were late.','closed,','closed;','Consequently necesita ; o punto antes (y coma después).'],
['ord','There is no denying that English is essential','Es innegable que el inglés es esencial.'],
['tr','Poor communication is the cause of most conflicts.','STEM','Most conflicts ___ poor communication.',['stem from'],'stem from = tener origen en.']]},

{id:'c1w',lv:'C1',ic:'✒',t:'Fórmula C1 para opinar',f:'Sujeto + modal + idea abstracta + conector + contexto',why:'Tu fórmula para construir oraciones de nivel C1 en Writing y Speaking.',
c:[['La fórmula','Subject + modal + verb + abstract idea + connector + context',[['Universities must adapt their teaching methods if they want to remain relevant in the digital era.','Las universidades deben adaptar sus métodos si quieren seguir siendo relevantes en la era digital.']],'Idea abstracta = algo no físico: freedom, trust, knowledge, patience, justice…'],
['Contexto: dónde, cuándo y bajo qué condiciones','in modern society · in the digital era · if… · especially on…',[['People should question information, especially on social media platforms.','La gente debería cuestionar la información, sobre todo en redes sociales.'],['Governments have to protect natural resources, as environmental degradation poses serious risks to future generations.','Los gobiernos tienen que proteger los recursos naturales, ya que la degradación ambiental supone graves riesgos para las futuras generaciones.']],''],
['Ejemplos por tema','Tecnología · Psicología · Educación',[['People should reduce their dependence on technology, because it can limit their ability to think critically.','La gente debería reducir su dependencia de la tecnología, porque puede limitar su pensamiento crítico.'],['Individuals can develop emotional awareness, because understanding their emotions significantly enhances mental well-being.','Las personas pueden desarrollar conciencia emocional, porque entender sus emociones mejora mucho su bienestar.']],'']],
e:[['People must to protect freedom.','People must protect freedom.','Modal + verbo base.'],['Governments should protect the nature.','Governments should protect nature.','Idea abstracta general sin the.']],
k:['Revisa tus oraciones: ¿tienen modal? ¿idea abstracta? ¿conector? ¿contexto? Si tienen los 4, suenan a C1.'],
q:[['mc','¿Cuál oración sigue la fórmula C1 completa?',['Schools must foster critical thinking, as misinformation spreads rapidly in the digital era.','Schools are good and students like them.','Critical thinking is important.'],0,'Tiene sujeto + modal + idea abstracta + conector + contexto.'],
['mc','Elige la idea ABSTRACTA:',['trust','table','phone'],0,'Trust (confianza) no es físico.'],
['mc','Societies ___ value patience, especially in an age of instant gratification.',['should','are','has'],0,'Necesita un modal → should.'],
['mc','Completa el contexto: Companies must protect privacy ___ data breaches are increasingly common.',['as','despite','albeit'],0,'Razón → as.'],
['gap','Parents ___ encourage curiosity if they want their children to thrive. (deberían)',['should'],'Modal de consejo.'],
['gap','Governments have ___ guarantee justice for everyone. (tienen que)',['to'],'have to + verbo.'],
['fix','People should to question information on social media.','to','—','Should + verbo base.'],
['ord','Leaders must earn trust in modern society','Los líderes deben ganarse la confianza en la sociedad moderna.'],
['ord','Universities must adapt if they want to remain relevant','Las universidades deben adaptarse si quieren seguir siendo relevantes.']]},
{id:'red1',lv:'Habla',ic:'🗣',t:'Gonna, wanna, gotta, hafta',f:'going to → gonna · want to → wanna',why:'Así hablan de verdad: si no reconoces estas formas, no entiendes canciones ni series.',
c:[['Las más comunes','going to → gonna · want to → wanna · got to → gotta · have to → hafta',[['I\'m gonna eat.','(I\'m going to eat) Voy a comer.'],['I wanna dance.','(I want to dance) Quiero bailar.'],['I gotta go.','(I\'ve got to go) Me tengo que ir.'],['I hafta study.','(I have to study) Tengo que estudiar.']],'Solo al hablar o en canciones; en un examen escrito usa la forma completa.'],
['Have to vs. gotta','have to = formal, rutina · gotta = informal, urgencia',[['I have to work every day.','Tengo que trabajar todos los días.'],['I gotta go now!','¡Me tengo que ir ya!']],''],
['Más reducciones','used to → usta · supposed to → supposta · has to → hasta',[['I usta live there.','(I used to live there) Yo vivía allí.'],['You\'re supposta be here.','(You\'re supposed to be here) Se supone que debes estar aquí.']],'']],
e:[['I gonna eat.','I\'m gonna eat.','Gonna sigue necesitando am/is/are.'],['She gotta go (examen).','She has to go.','En escritura formal, forma completa.']],
k:['Gonna solo reemplaza going to cuando va seguido de verbo (NO: I\'m gonna the park).'],
q:[['lis','I\'m gonna call you later.','¿Qué escuchaste?',['I\'m going to call you later.','I\'m calling you later.','I gone call you later.'],0,'gonna = going to.'],
['lis','I wanna go home.','¿Qué significa?',['Quiero ir a casa.','Voy a ir a casa.','Tengo que ir a casa.'],0,'wanna = want to.'],
['lis','I gotta finish this.','¿Qué escuchaste?',['I\'ve got to finish this.','I got finish this.','I want to finish this.'],0,'gotta = (have) got to.'],
['mc','“You hafta try this.” = ',['You have to try this.','You half try this.','You had to try this.'],0,'hafta = have to.'],
['mc','“I usta play football.” = ',['I used to play football.','I use to played football.','I was playing football.'],0,'usta = used to.'],
['gap','Escribe la forma completa: “We’re gonna win.” → We’re ___ win.',['going to'],'gonna = going to.'],
['gap','Escribe la forma completa: “Do you wanna come?” → Do you ___ come?',['want to'],'wanna = want to.'],
['fix','I gonna travel next year.','gonna','\'m gonna','Necesita am: I\'m gonna.'],
['ord','I\'m gonna be late','Voy a llegar tarde.']]},

{id:'red2',lv:'Habla',ic:'🎧',t:'Shoulda, coulda, kinda, outta',f:'should have → shoulda · kind of → kinda',why:'Las reducciones con “of” y “have” que aparecen en cada canción.',
c:[['Modal + have → -a','should have → shoulda · could have → coulda · would have → woulda · must have → musta · might have → mighta',[['I shoulda called.','(I should have called) Debería haber llamado.'],['He musta forgotten.','(He must have forgotten) Debe de haberlo olvidado.']],''],
['… of → -a','kind of → kinda · sort of → sorta · out of → outta · lot of → lotta',[['It\'s kinda weird.','(kind of) Es un poco raro.'],['Get outta here!','(out of) ¡Sal de aquí!'],['I have a lotta work.','(a lot of) Tengo mucho trabajo.']],''],
['Otras de cada día','give me → gimme · let me → lemme · because → \'cause · I don\'t know → dunno',[['Gimme that.','(Give me that) Dame eso.'],['Lemme see.','(Let me see) Déjame ver.'],['I dunno, man.','(I don\'t know) No sé.']],'']],
e:[['I should of called.','I should have called.','Se escucha “of”, pero se escribe have.']],
k:['El error clásico de nativos y estudiantes: escribir “should of”. Lo correcto siempre es should have.'],
q:[['lis','I coulda won.','¿Qué escuchaste?',['I could have won.','I could won.','I can win.'],0,'coulda = could have.'],
['lis','It\'s kinda cold.','¿Qué significa?',['Hace un poco de frío.','Hace mucho frío.','Hace frío amable.'],0,'kinda = kind of = un poco.'],
['lis','Lemme help you.','¿Qué escuchaste?',['Let me help you.','Lemon help you.','Let help you.'],0,'lemme = let me.'],
['mc','“I woulda stayed.” = ',['I would have stayed.','I would stay.','I wood stayed.'],0,'woulda = would have.'],
['mc','“Get outta my way!” = ',['Get out of my way!','Get outer my way!','Get out my way of!'],0,'outta = out of.'],
['gap','Forma completa: “I shoulda listened.” → I should ___ listened.',['have'],'shoulda = should have.'],
['gap','Forma completa: “Gimme a second.” → ___ me a second.',['Give','give'],'gimme = give me.'],
['fix','You should of told me.','of','have','Se escribe should have.'],
['ord','I dunno what to do','No sé qué hacer.']]},

{id:'pal',lv:'Habla',ic:'🔊',t:'Palatalización: didja, wanchu, blesh-u',f:'T+Y = CH · D+Y = J · S+Y = SH',why:'Cuando una palabra termina en T, D, S o Z y la siguiente empieza con “you/y”, los sonidos se funden.',
c:[['T + Y = /ch/','want you → wanchu · don\'t you → donchu · last year → laschier',[['I want you to stay.','/ai wán-chu tu stei/'],['Nice to meet you.','/nais tu mí-chu/']],'También dentro de palabras: nature /néi-chur/, future /fiú-chur/.'],
['D + Y = /j/','did you → didja · would you → wouldja · could you → couldja',[['Did you see that?','/dí-ja si ðat/'],['Would you help me?','/wú-ja help mi/']],''],
['S + Y = /sh/ · Z + Y = /zh/','bless you → blesh-u · miss you → mishu · is your → izhor · as you → azhu',[['Bless you!','/blé-shu/'],['Is your laptop working?','/í-zhor láp-top/']],'']],
e:[['Escuchar “didja” y buscar una palabra nueva.','Es did you pronunciado rápido.','No es una palabra: es la fusión de dos.']],
k:['Cuando escuches un sonido “ch/j/sh” raro antes de “you”, piensa en T/D/S + you.'],
q:[['lis','Did you eat?','Se pronuncia aprox.:',['/dí-ja it/','/did yu it/','/di iu it/'],0,'D + Y = /j/: didja.'],
['lis','I miss you.','Se pronuncia aprox.:',['/ai mí-shu/','/ai mis iu/','/ai mi-su/'],0,'S + Y = /sh/.'],
['lis','Can I meet you tomorrow?','“meet you” suena como:',['/mí-chu/','/mit yu/','/mi-tu/'],0,'T + Y = /ch/.'],
['mc','“Wouldja like some coffee?” es:',['Would you like some coffee?','Would ya like coffee?','Wood you like coffee?'],0,'wouldja = would you.'],
['mc','¿Por qué “nature” suena /néi-chur/?',['La T choca con el sonido “yu” de la u.','Se escribe con ch.','Es un error de pronunciación.'],0,'T + /y/ → /ch/.'],
['gap','“Whatcha doing?” = What ___ you doing?',['are'],'whatcha = what are you.'],
['ord','Did you see that','¿Viste eso?'],
['ord','Don\'t you worry','No te preocupes.']]},

{id:'flap',lv:'Habla',ic:'🎯',t:'La T suave y la T muda',f:'water → wader · button → bu\'n',why:'El sonido que más cambia entre el inglés de clase y el de verdad (sobre todo el americano).',
c:[['T entre vocales = R suave','water → /wó-der/ · better → /bé-der/ · get out of → /ge-rau-rof/',[['Get out of here!','/ge-rau-rov hir/'],['If it is…','/i-fi-ris/']],'Cuando la T queda rodeada de sonidos vocales, suena como una “r” rápida.'],
['T atrapada en la garganta (glottal stop)','button → /bu\'n/ · important → /im-por-t\'n/ · tonight → /t\'nai\'/',[['That\'s important.','/ðæts im-pór-t\'n/']],'Al final de palabra o antes de “n”, se corta el aire.'],
['T y D que desaparecen','first person → firs person · text message → tex message · second → secon',[['Text message','/teks mé-sich/']],'Entre dos consonantes, la T o D casi no suena.']],
e:[['Pronunciar water como “guá-ter”.','/wó-der/ (americano)','La T entre vocales se suaviza.']],
k:['Escucha canciones americanas y busca la “r” en lugar de la T: little, city, party, beautiful.'],
q:[['lis','A little bit of water.','La T de “little” y “water” suena como:',['Una r suave (/lí-rl/, /wó-der/)','Una t fuerte','No suena nada'],0,'T entre vocales = flap.'],
['lis','That\'s important.','“important” al final suena:',['/im-pór-t\'n/ (aire cortado)','/im-por-tant/ con t fuerte','/im-por-ran/'],0,'Glottal stop antes de n.'],
['mc','¿Cuál palabra tiene la T como “r” suave?',['city','stop','street'],0,'city: T entre vocales.'],
['mc','“First person” suena aprox.:',['/firs pér-son/','/first-te pér-son/','/fir pér-son/'],0,'La T entre consonantes desaparece.'],
['mc','“Get out” rápido suena:',['/ge-ráut/','/get áut/','/gé-tout/'],0,'T entre vocales → r suave + enlace.'],
['gap','“Bedder” en realidad es la palabra ___ (mejor).',['better'],'T entre vocales → suena como d/r.'],
['ord','I need a little bit of water','Necesito un poquito de agua.']]},

{id:'link',lv:'Habla',ic:'🔗',t:'Habla conectada',f:'open it → o-pe-nit · rock and roll → rock-n-roll',why:'Los nativos no separan las palabras: las unen en bloques.',
c:[['Consonante + vocal = se pegan','open it → /o-pe-nit/ · check out → /che-kaut/ · turn on → /ter-non/',[['Turn it off.','/ter-ni-tof/'],['Check it out!','/che-ki-raut/']],'La consonante final salta a la siguiente palabra.'],
['AND → /n/','rock and roll → /rok-n-rol/ · you and me → /iu-n-mi/',[['Bread and butter','/bred-n-ba-der/']],'And casi nunca se pronuncia completo.'],
['H que desaparece','tell him → /té-lim/ · ask her → /ás-ker/ · must have → /mós-tav/',[['Tell him the truth.','/té-lim ðə truθ/']],'En he, him, his, her, have, has, had (si no van al inicio).'],
['Sonidos que se insertan','do it → /du-wit/ · be able → /bi-yei-bl/ · pay it → /pei-yit/',[['Just do it.','/dʒʌs du-wit/']],'Entre dos vocales aparece una /w/ o una /y/ para unirlas.']],
e:[['Pronunciar palabra por palabra: “She… is… my… sister.”','“She’s my SISter.”','Agrupa en bloques y acentúa solo las palabras importantes.']],
k:['Etapas de fluidez: 1) palabra por palabra → 2) bloques → 3) habla conectada → 4) ritmo y entonación (acentúa las palabras clave).'],
q:[['lis','Turn it on.','Suena aprox.:',['/ter-ni-ron/','/turn it on/ separado','/tur-ton/'],0,'Consonante + vocal se unen.'],
['lis','Tell him I said hi.','“tell him” suena:',['/té-lim/','/tel jim/','/tel him/'],0,'La h de him desaparece.'],
['lis','You and me.','“and” suena:',['/n/','/and/','/en-de/'],0,'And → /n/.'],
['mc','En “do it” se inserta el sonido:',['/w/','/y/','/r/'],0,'Termina en /u/ → /w/: du-wit.'],
['mc','En “be able” se inserta el sonido:',['/y/','/w/','/h/'],0,'Termina en /i/ → /y/: bi-yeibl.'],
['mc','¿Qué palabras se acentúan en “I can\'t BELIEVE it\'s FRIday”?',['believe y Friday (contenido)','I y it\'s','todas igual'],0,'Se acentúan las palabras de contenido.'],
['ord','Check it out','¡Míralo!'],
['ord','Turn it off','Apágalo.']]}
];


// Una lectura = una sola voz: grabación o voz del aparato, sin cambiar entre párrafos, pestañas, pausas ni cortes de red
const {chromium}=require('./nav');
(async()=>{const S0=await require('./servidor')(),b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});let bad=0;const ck=(n,v,x)=>{if(!v){bad++;console.log('MAL ',n,x===undefined?'':JSON.stringify(x))}};
const nueva=async(o={})=>{const c=await b.newContext({viewport:{width:1280,height:800},serviceWorkers:'block'}),p=await c.newPage();p.er=[];p.on('pageerror',e=>p.er.push(e.message));await c.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
 if(o.sinAudio)await c.route(/content\/audio\/rm\//,r=>r.fulfill({status:404,body:''}));
 // voces de mentira: tardan en cargar (como en Chrome) y apuntan cuál habló
 await p.addInitScript(()=>{window.DICHO=[];const V=[['Zoe local','en-GB'],['Google US English','en-US'],['Microsoft Aria Online (Natural)','en-US']].map(v=>({name:v[0],lang:v[1],localService:false}));let on=0,q=null,ls=[];
  class U{constructor(t){this.text=t;this.voice=null;this.rate=1}};window.SpeechSynthesisUtterance=U;
  const s={getVoices:()=>on?V:[],addEventListener:(k,f)=>ls.push(f),removeEventListener(){},cancel(){clearTimeout(q);q=null},pause(){},resume(){},speak(u){DICHO.push([u.voice?u.voice.name:'(sin fijar)',u.text]);q=setTimeout(()=>u.onend&&u.onend({}),40)}};
  Object.defineProperty(window,'speechSynthesis',{value:s,configurable:true});setTimeout(()=>{on=1;ls.forEach(f=>f())},3600)});
 await p.goto(`http://localhost:${S0.puerto}/index.html`);await p.waitForTimeout(900);
 await p.evaluate(async()=>{S.onboarded=true;S.onb2=1;S.tl='en';S.level='A1';S.ttsChosen=true;S.ttsEng='gemini';$('onb').classList.add('hide');await rmLoad();S.rdview='path';show('reading');await rmOpen('a1-bus-driver','p')});return p};
// 1. grabación
let p=await nueva();await p.evaluate(()=>ttsToggle());await p.waitForTimeout(1200);
let r=await p.evaluate(()=>({e:TTS.eng,on:TTS.playing,t:TTS.fau&&TTS.fau.currentTime,src:TTS.fau&&TTS.fau.src,d:DICHO.length}));ck('usa la grabación',r.e==='file'&&r.on&&r.t>0&&/rm\/a1-bus-driver/.test(r.src)&&!r.d,r);
await p.evaluate(()=>ttsSpeak(2,0));await p.waitForTimeout(500);r=await p.evaluate(()=>({i:TTS.idx,e:TTS.eng,d:DICHO.length,t:TTS.fau.currentTime,m:TTS.fm.t[2]}));ck('cambia de párrafo sin cambiar de voz',r.i===2&&r.e==='file'&&!r.d&&Math.abs(r.t-r.m)<2,r);
await p.evaluate(()=>{ttsPause();ttsToggle()});await p.waitForTimeout(400);r=await p.evaluate(()=>[TTS.idx,TTS.eng,DICHO.length,TTS.playing]);ck('pausa y sigue igual',r[0]===2&&r[1]==='file'&&!r[2]&&r[3],r);
await p.evaluate(()=>say('station'));await p.waitForTimeout(300);r=await p.evaluate(()=>[TTS.playing,TTS.fau.paused,TTS.idx]);ck('tocar una palabra pausa la lectura',!r[0]&&r[1]&&r[2]===2,r);
await p.evaluate(()=>{ttsToggle()});await p.waitForTimeout(400);await p.evaluate(()=>TTS.fau.onerror());await p.waitForTimeout(300);r=await p.evaluate(()=>[TTS.playing,DICHO.filter(x=>x[1].length>30).length]);ck('si se corta, espera y no mete otra voz',!r[0]&&!r[1],r);
await p.evaluate(()=>ttsToggle());await p.waitForTimeout(800);r=await p.evaluate(()=>[TTS.playing,TTS.eng,TTS.fau.currentTime>0,TTS.idx]);ck('después del corte sigue donde iba',r[0]&&r[1]==='file'&&r[2]&&r[3]===2,r);
await p.evaluate(()=>show('home'));await p.waitForTimeout(300);r=await p.evaluate(()=>[TTS.playing,TTS.fau.paused]);ck('al cambiar de pestaña se calla',!r[0]&&r[1],r);ck('sin errores',!p.er.length,p.er);await p.context().close();
// 2. sin grabación, con voces que cargan tarde
p=await nueva({sinAudio:1});await p.evaluate(()=>ttsToggle());await p.waitForTimeout(8500);r=await p.evaluate(()=>({v:[...new Set(DICHO.map(x=>x[0]))],n:DICHO.length,x:DICHO.map(x=>x[1]).join(' ')===rmGet('a1-bus-driver').p.join(' '),on:TTS.playing}));
ck('voz del aparato: una sola en toda la lectura',r.v.length===1&&r.v[0]!=='(sin fijar)'&&r.n>4,r);ck('lee todo el texto, sin saltos ni repetidos',r.x&&!r.on,r);
const v1=r.v[0];await p.evaluate(()=>{DICHO.length=0;rmClose();return rmOpen('a1-lost-cat','p')});await p.evaluate(()=>ttsToggle());await p.waitForTimeout(700);r=await p.evaluate(()=>[...new Set(DICHO.map(x=>x[0]))]);ck('otra lectura, la misma voz',r.length===1&&r[0]===v1,r);
await p.evaluate(()=>{ttsStop();DICHO.length=0;sayBrowser('A phrase')});r=await p.evaluate(()=>DICHO[0][0]);ck('las frases, la misma voz',r===v1,r);ck('sin errores (aparato)',!p.er.length,p.er);
await b.close();S0.cerrar();console.log(bad?'MAL voz: '+bad:'BIEN voz');process.exit(bad?1:0)})();

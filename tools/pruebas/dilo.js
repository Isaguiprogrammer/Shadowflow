// Dilo tú: compara lo que se oyó (con un dictado simulado), palabras que suenan igual o parecido, grupos, fallos y final
const {chromium}=require('./nav');
(async()=>{const S0=await require('./servidor')(),b=await chromium.launch();let bad=0;const ck=(n,v,x)=>{if(!v)bad++;console.log((v?'ok   ':'MAL  ')+n+(v||x===undefined?'':' '+JSON.stringify(x)))};
for(const [d,vp] of [['cel',{width:360,height:705}],['pc',{width:1366,height:850}]]){
const c=await b.newContext({viewport:vp,serviceWorkers:'block'}),p=await c.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await c.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.addInitScript(()=>{window.OYE=null;const F=class{start(){this.t=setTimeout(()=>{const A=window.OYE;if(A)this.onresult({results:[Object.assign(A.map(x=>({transcript:x})),{isFinal:true})]});else this.onerror({error:'no-speech'});this.onend()},60)}stop(){}abort(){clearTimeout(this.t)}};window.SpeechRecognition=window.webkitSpeechRecognition=F});
await p.goto(`http://localhost:${S0.puerto}/index.html`);await p.waitForTimeout(1200);
await p.evaluate(async()=>{S.onboarded=true;S.onb2=1;S.spk=Object.assign(S.spk||{},{au:1});S.tl='en';S.level='B1';S.tut={all:1};$('onb').classList.add('hide');['header','main'].forEach(q=>document.querySelector(q).inert=false);S.wcap={gem:true,ts:Date.now()};window.DICE=[];say=(t,r)=>{DICE.push([t,r||1])};S.spk=S.spk||{};spS().frs={lv:'B1',best:{'B1:0':90}};await dtLoad()});
const shot=n=>p.screenshot({path:`/tmp/sf/dt-${n}-${d}.png`}),ancho=async n=>ck(d+' sin desborde: '+n,await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
if(d==='cel'){const r=await p.evaluate(()=>{const f=(t,...a)=>{const c=dtCmp(t,a);return c.pct+' '+c.V.filter(v=>v.st!=='ok').map(v=>v.w.replace(/\W/g,'')+':'+v.st+(v.said?'='+v.said:'')).join(',')};return [
 ['been/being',f('I have been learning English for two years.','I have being learning English for 2 years'),'95 been:near=being'],
 ['to/too',f('I want to go.','I want too go'),'100 to:eq=too'],
 ['contracción',f("I'm from Peru.",'I am from Peru'),'100 '],
 ['their/there',f('This is their house.','this is there house'),'100 their:eq=there'],
 ['otra lectura posible',f('I like dogs.','I like ducks','I like dogs'),'87 dogs:near=ducks'],
 ['varias mal',f('She asked me where I had bought my bag.','he ask me where I have bought my back'),null],
 ['falta una',f('This is my house.','this is house'),'75 my:miss'],
 ['números',f('It costs twenty dollars.','it costs $20'),'100 '],
 ['hora',f('I get up at seven.','I get up at 7:00'),'100 '],
 ['otra cosa',f('Thank you very much.','the cat is black'),null],
 ['inglés británico',f('My favorite color.','my favourite colour'),'100 ']]});
 r.forEach(x=>x[2]===null?console.log('     '+x[0]+': '+x[1]):ck(x[0],x[1]===x[2],x[1]));
 console.log('     '+await p.evaluate(()=>['hello','water','comfortable','schedule','three','been','being','ship','sheep','beautiful','Wednesday','I have never been to London.','Can you help me, please?','thought','judge','young','photographer','cliché'].map(x=>x+' → '+dtSp(x)).join(' · ')));
 const z=await p.evaluate(()=>{const o=[];['w','f'].forEach(k=>FRS_LV.forEach(l=>dtSets(k,l).forEach(s=>s.L.forEach(q=>{pvTok(dtNa(q.t)).forEach(x=>{if(!dtIpa(x.w))o.push(q.t+': '+x.w)});if(dtCmp(q.t,[q.t]).pct!==100)o.push('no igual '+q.t)}))));dtSets('p').forEach(s=>s.L.forEach(q=>{if(dtDist(pvN(q.t),pvN(q.o))<=.1)o.push('suenan igual '+q.t+' '+q.o)}));return o});ck('todo tiene pronunciación y se reconoce a sí mismo',!z.length,z.slice(0,20))}
await p.evaluate(()=>show('output'));await p.waitForTimeout(300);await p.click('.mz-t button >> nth=1');await p.click('.mz-r:has-text("Dilo tú")');await p.waitForTimeout(700);
ck(d+' sin «Mi nivel»',await p.evaluate(()=>!/Mi nivel/.test($('spv').textContent)&&document.querySelectorAll('.dt-gr button').length===15));await shot('1-palabras');await ancho('palabras');
await p.click('.dt-tb button >> nth=1');await p.waitForTimeout(200);await shot('2-frases');ck(d+' conserva el progreso anterior',await p.evaluate(()=>/1 de 6/.test(document.querySelector('.dt-gr').textContent)));await p.click('.dt-tb button >> nth=2');await p.waitForTimeout(200);await shot('3-sonidos');await ancho('sonidos');await p.click('.dt-tb button >> nth=0');await p.waitForTimeout(150);
const di=async a=>{await p.evaluate(a=>{window.OYE=a},a);await p.click('#dt-mc');await p.waitForTimeout(180)},q=()=>p.evaluate(()=>dtQ()&&dtQ().t);
await p.click('.dt-gr button >> nth=0');await p.waitForTimeout(350);await shot('4-palabra');await ancho('palabra');ck(d+' la dice sola al entrar',await p.evaluate(()=>DICE.at(-1)[0]===dtQ().t));
await p.evaluate(()=>{window.OYE=['x'];dtMic()});await shot('5-oyendo');await p.waitForTimeout(150);
await di(null);ck(d+' avisa si no se oyó',/No se oyó/.test(await p.textContent('#dt-h')));
await di(['banana']);ck(d+' muestra lo que dijo',await p.textContent('.dt-sd')==='banana'&&/Otra vez/.test(await p.textContent('.dt-vd')));await shot('6-mal');
await p.click('#dt-nx');for(let i=1;i<10;i++){await p.waitForTimeout(40);await di([(await q()).toLowerCase()]);if(i===1)await shot('7-bien');await p.click('#dt-nx')}await p.waitForTimeout(200);
let r=await p.textContent('.dt-fn');ck(d+' final 9 de 10',/18\/20/.test(r)&&/9 de 10/.test(r),r);await shot('8-final');await ancho('final');await p.evaluate(()=>nvBack());await p.waitForTimeout(250);ck(d+' «atrás» vuelve a los grupos',await p.evaluate(()=>!DT.s&&!!document.querySelector('.dt-gr')));
await p.click('.dt-tb button >> nth=3');await p.waitForTimeout(150);ck(d+' el fallo se guardó',/Se oyó «banana»/.test(await p.textContent('.dt-bl')));await shot('9-fallos');await p.click('.dt-bl button');await p.waitForTimeout(250);await di([await q()]);await p.click('#dt-nx');await p.waitForTimeout(100);await p.click('.dt-ft .on');await p.waitForTimeout(150);ck(d+' y se va al decirlo bien',await p.evaluate(()=>dtBad().length===0));
// frase con error, de las de siempre, y reto
await p.evaluate(()=>{dtGo([dtItem('f',FRS.B1[4],'B1')],'x',{})});await p.waitForTimeout(250);await shot('10-frase');await di(['he asked me where I have bought my back','she asked me where I had bought my back']);await shot('11-frase-mal');await ancho('frase');r=await p.evaluate(()=>({s:document.querySelector('.dt-sd').textContent,w:[...document.querySelectorAll('.dt-ws>span')].map(x=>x.className).join()}));ck(d+' frase: literal y por palabra',r.s==='he asked me where I have bought my back'&&r.w==='near,ok,ok,ok,ok,near,ok,ok,near',r);
r=await p.evaluate(async()=>{let u='';navigator.share=async o=>{u=o.url};await rtShare();return u});ck(d+' reto a un amigo',/\?reto=B1\.4\.\d+$/.test(r),r);
r=await p.evaluate(()=>{const t=DT.d.f.A2[1][2][3][0],i=dtFi('A2',t);localStorage.setItem('sf_reto',JSON.stringify({lv:'A2',i,p:70}));return [i,rtCard().includes(esc(t)),!!localStorage.removeItem('sf_reto')]});ck(d+' reto con frase nueva',r[0]===113&&r[1],r);
// pareja
await p.evaluate(()=>{dtExit();dtTab('p')});await p.waitForTimeout(150);await p.click('.dt-gr button >> nth=0');await p.waitForTimeout(250);await shot('12-pareja');await di([await p.evaluate(()=>dtQ().o)]);ck(d+' avisa si sonó como la otra',/Sonó como la otra/.test(await p.textContent('.dt-b')));await shot('13-pareja-mal');await ancho('pareja');
// análisis con IA sobre la grabación
r=await p.evaluate(async()=>{dtGo([dtItem('f',FRS.B1[0],'B1')],'x',{});decodeMono16k=async()=>({pcm:new Float32Array(16000),sr:16000});gemRequest=async()=>({candidates:[{content:{parts:[{text:JSON.stringify({heard:'I have being learning English for two years',words:'I have been learning English for two years'.split(' ').map(w=>w==='been'?{w,ok:false,said:'being',tip:'Corta la i.'}:{w,ok:true})})}]}}]});DT.blob=new Blob(['x']);await dtAsk();return [DT.f.pct,$('spv').textContent.includes('Corta la i.'),$('spv').textContent.includes('La IA oyó')]});ck(d+' análisis con IA',r[0]===95&&r[1]&&r[2],r);
ck(d+' une celular y PC',await p.evaluate(()=>{const m={};syncUnion(m,{},{dt:{b:{'w:zz':{p:90,l:90,n:2,ts:5}},ts:1}});return m.dt.b['w:zz'].p===90&&Object.keys(m.dt.b).length>8}));
ck(d+' sin errores',!er.length,er);await c.close()}
await b.close();S0.cerrar();console.log('FALLOS',bad);process.exit(bad?1:0)})();

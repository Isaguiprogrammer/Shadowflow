// Palabras con imagen, notas de las prácticas nuevas, metas por nivel y dibujos en la ficha de una palabra
const {chromium}=require('./nav');
(async()=>{const S0=await require('./servidor')(),b=await chromium.launch();let bad=0;const ck=(n,v,x)=>{if(!v)bad++;console.log((v?'ok   ':'MAL  ')+n+(v||x===undefined?'':' '+JSON.stringify(x)))};
for(const [d,vp] of [['cel',{width:360,height:705}],['pc',{width:1366,height:850}]]){
const c=await b.newContext({viewport:vp,serviceWorkers:'block',reducedMotion:'reduce'}),p=await c.newPage(),er=[],nf=[];p.on('pageerror',e=>er.push(e.message));p.on('response',r=>r.status()===404&&nf.push(r.url().split('/').slice(3).join('/')));await c.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
const U=`http://localhost:${S0.puerto}/index.html`,ev=(f,a)=>p.evaluate(f,a),w=t=>p.waitForTimeout(t),prep=()=>ev(()=>{S.onboarded=true;S.onb2=1;S.level='A1';S.tut={all:1};$('onb').classList.add('hide');document.body.classList.remove('obopen');['header','main'].forEach(q=>document.querySelector(q).inert=false);window.DI=[];say=t=>{DI.push(t)}}),ancho=async n=>ck(d+' sin desborde: '+n,await ev(()=>document.documentElement.scrollWidth<=innerWidth+1));
await p.goto(U);await w(1400);await prep();
ck(d+' 60 temas de 10 palabras y todos los dibujos citados existen',await ev(async()=>{const D=await wiLoad(),L=Object.values(D.L).flat();return L.length===60&&L.every(s=>s.w.length===10)}));
if(d==='cel'){const F=await ev(()=>[...new Set(Object.values(WI.d.m))]),fs=require('fs');ck('los '+F.length+' dibujos están en content/img/w',F.every(f=>fs.existsSync(__dirname+'/../../content/img/w/'+f+'.webp')))}
ck(d+' encuentra plurales y -ing, y calla si no hay dibujo',await ev(()=>!!wiOf('apples')&&!!wiOf('The apple')&&!wiOf('although')&&!wiOf('')));
await ev(()=>{hxS().lv='A1';ejOpen('fig')});await p.waitForSelector('.fg-l button');ck(d+' lista con 12 temas de A1',await p.locator('.fg-l button').count()===12);await ancho('lista');await p.screenshot({path:`/tmp/sf/fig-${d}.png`});
await p.locator('.fg-l button').first().click();await w(500);ck(d+' enseña la palabra y la dice',await ev(()=>DI.includes(EJ.s.L.w[0][0])&&$('ej').textContent.includes(EJ.s.L.w[0][1])));await ancho('ver');
for(let i=0;i<9;i++)await p.locator('.vx-ft .on').click();await p.locator('.vx-ft .on').click();await w(200);ck(d+' 20 preguntas, dos por palabra',await ev(()=>EJ.q.L.length===20));
ck(d+' cada pregunta tiene 4 opciones distintas',await ev(()=>EJ.q.L.every(x=>new Set(x.o.map(y=>y.replace(/Dibujo \d/,''))).size===4&&x.a>=0)));
for(let i=0;i<20;i++){await ev(i=>ejPick(i<2?(EJ.q.L[EJ.q.i].a+1)%4:EJ.q.L[EJ.q.i].a),i);if(i===3)await ancho('pregunta');await p.click('#ej-nx')}
ck(d+' da la nota sobre 20',/18\/20/.test(await ev(()=>$('ej').innerText.replace(/\s/g,''))));await p.locator('.vx-ft .on').click();await w(150);
ck(d+' pasa a escribirlas',await p.locator('#fg-i').count()===1);for(let i=0;i<10;i++){const t=await ev(()=>EJ.s.L.w[EJ.s.n][0]);if(i<5){await p.fill('#fg-i',i?t.toUpperCase():'zzz');await p.keyboard.press('Enter')}else await ev(()=>{$('fg-i').value=EJ.s.L.w[EJ.s.n][0];fgCk()});await p.click('#fg-n')}
ck(d+' nota al escribir, sin importar mayúsculas',/18\/20/.test(await ev(()=>$('ej').innerText.replace(/\s/g,''))));
ck(d+' guarda las palabras en Vocabulario',await ev(()=>{const n=Object.keys(S.vocab).length;[...document.querySelectorAll('.vx-ft button')].find(x=>/Guardar/.test(x.textContent)).click();return Object.keys(S.vocab).length>=n+8}));
await w(600);await p.reload();await w(1600);await prep();ck(d+' la nota sigue tras recargar',await ev(()=>wiLoad().then(()=>{const s=WI.d.L.A1[0];return fgB('fig',s)===90&&fgB('fge',s)===90})));
await ev(()=>{show('english')});await w(200);ck(d+' el menú cuenta lo hecho',/1\/12/.test(await ev(()=>$('mnv').innerText)));
/* metas */
ck(d+' metas: todos los apartados con contenido en cada nivel',await ev(()=>EJ_LV.every(l=>Object.keys(MT_D[l]).every(k=>{const r=MT_D[l][k];return (Array.isArray(r)?r.length:r)>=3}))));
await ev(()=>{show('output')});await w(150);ck(d+' barra del mínimo del nivel',/Mínimo de A1: 0 de \d+ tareas/.test(await ev(()=>$('mnv').innerText)),await ev(()=>$('mnv').innerText.slice(0,200)));await ancho('menú');
ck(d+' las metas coinciden con el contenido',await ev(async()=>{const [o,h,m]=await Promise.all(['oido_en','historias_en','mensajes_en'].map(ejGet));await paLoad();return EJ_LV.every(l=>MT_D[l]['study.not'].length===o.n[l].length&&MT_D[l]['study.oid'].length===o.g.filter(g=>g.lv===l).length&&MT_D[l]['reading.his'].length===h.levels[l].length&&MT_D[l]['writing.men']===m[l].length&&MT_D[l]['writing.pat'].length===PA.d[l].pat.length&&MT_D[l]['writing.wvo']===PA.d[l].voc.length)}));
/* vocabulario para escribir */
await ev(()=>paLoad().then(()=>voGo('B1',2)));await w(300);ck(d+' vocabulario para escribir: 16 preguntas con 4 opciones',await ev(()=>window._sec==='ej'&&EJ.q.L.length===16&&EJ.q.L.every(x=>x.o.length===4&&new Set(x.o).size===4&&x.a>=0)));
ck(d+' en todos los niveles y temas hay una sola correcta',await ev(()=>{let ok=true;EJ_LV.forEach(l=>PA.d[l].voc.forEach((v,i)=>{voGo(l,i);ok=ok&&EJ.q.L.every(x=>x.o.length===4&&new Set(x.o).size===4)}));return ok}));
await ev(()=>{while(EJ.q.i<EJ.q.L.length){ejPick(EJ.q.L[EJ.q.i].a);ejNext()}});ck(d+' y da su nota',await ev(()=>/20\/20/.test($('ej').innerText.replace(/\s/g,''))));
/* historia con comprobación */
await ev(async()=>{await ejGet('historias_en');const h=EJ.F.historias_en.levels.A1[3];ejOpen('his',{id:h.id,n:0})});await w(400);await ev(()=>hiQz());ck(d+' comprobar un capítulo: 3 de verdad o falso y las palabras',await ev(()=>EJ.q.L.length>=10&&EJ.q.L[0].o.length===2));
ck(d+' todos los capítulos tienen su comprobación',await ev(()=>{let n=0;EJ_LV.forEach(l=>EJ.F.historias_en.levels[l].forEach(h=>h.c.forEach((c,i)=>{EJ.q=null;EJ.s={id:h.id,n:i};hiQz();if(EJ.q&&EJ.q.L.length>=9&&EJ.q.L.slice(3).every(x=>x.o.length===4&&x.a>=0))n++;else console.log(h.id,i)})));return n}).then(n=>n===180||n));
/* borradores */
await ev(async()=>{await Promise.all(['mensajes_en','oido_en'].map(ejGet));hxS().lv='A2';ejOpen('men');EJ.s={i:1,t:''};ejDraw()});await w(200);await p.fill('#me-t','Hi Anna, I am late');await w(600);await ev(()=>{show('home');ejOpen('men');EJ.s={i:1,t:''};ejDraw()});await w(200);ck(d+' un mensaje a medias vuelve',await p.inputValue('#me-t')==='Hi Anna, I am late');
await ev(()=>{ejOpen('not');EJ.s={i:0,v:{}};ejDraw()});await w(200);await p.locator('.no-l input').first().fill('blue');await ev(()=>{show('home');ejOpen('not');EJ.s={i:0,v:{}};ejDraw()});await w(200);ck(d+' las notas a medias vuelven',await p.locator('.no-l input').first().inputValue()==='blue');
await ev(()=>{noEnd();noEnd()});await ev(()=>{ejBack();EJ.s={i:0,v:{}};ejDraw()});await w(150);ck(d+' al terminar, el borrador se borra',await p.locator('.no-l input').first().inputValue()==='');
await ev(()=>{ejOpen('dia')});await p.waitForSelector('#dy-t');await p.fill('#dy-t','Today I went');await ev(()=>{show('home');ejOpen('dia')});await p.waitForSelector('#dy-t');ck(d+' el diario a medias vuelve',await p.inputValue('#dy-t')==='Today I went');
await ev(()=>{EJ.q=null;show('home')});
await ev(()=>openWord('umbrella'));await w(2600);ck(d+' la ficha de una palabra enseña su dibujo',await ev(()=>{const i=document.querySelector('#popc .wi');return !!i&&i.naturalWidth>50}));await ancho('ficha');
ck(d+' sin errores',!er.length,er);ck(d+' sin archivos que falten',!nf.length,nf);await c.close()}
await b.close();S0.cerrar();console.log('FALLOS',bad);process.exit(bad?1:0)})()

// Desde cero: ninguna palabra en inglés antes de enseñarla, y las lecciones se pueden completar en cel y PC.
const {chromium}=require('./nav'),fs=require('fs'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'../../src/aprender/desde-cero.js'),'utf8');
const CERO=eval(src.slice(src.indexOf('const CERO=')+11,src.indexOf('let CR=')).replace(/;\s*$/,''));
const fail=[],seen=new Set(),names=['ana','tom'];
const tok=t=>(t.toLowerCase().match(/[a-z]+/g)||[]);
const ok=w=>seen.has(w)||names.includes(w)||seen.has(w.replace(/s$/,''));
for(const L of CERO){L.w.forEach(w=>tok(w[0]).forEach(x=>seen.add(x)));
  const txt=[...L.f.map(f=>f[0]),...(L.g||[]).flatMap(g=>[g[0],...g.slice(2)]),L.txt?L.txt.en:''].join(' ');
  const bad=[...new Set(tok(txt).filter(w=>!ok(w)))];if(bad.length)fail.push(L.id+' usa sin enseñar: '+bad);
  for(const g of L.g||[])if(!g[0].includes('___')||new Set(g.slice(2)).size!==3)fail.push(L.id+' pregunta mal: '+g[0])}
(async()=>{const S0=await require('./servidor')(),b=await chromium.launch();
for(const [d,vp] of [['cel',{width:360,height:705}],['pc',{width:1366,height:768}]]){const c=await b.newContext({viewport:vp,serviceWorkers:'block',reducedMotion:'reduce'}),p=await c.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
 await c.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto(`http://localhost:${S0.puerto}/index.html`);await p.waitForTimeout(900);
 await p.evaluate(()=>{S.onboarded=true;S.onb2=1;S.tl='en';S.level='A1';$('onb').classList.add('hide');document.body.classList.remove('obopen');['header','main'].forEach(q=>document.querySelector(q).inert=false);S.tut={all:1};Object.keys(TUT).concat('menu','tabs').forEach(k=>S.tut[k]=1);show('home')});
 await p.waitForTimeout(500);await p.click('#cr-home');
 const shot=async n=>{await p.waitForTimeout(150);await p.screenshot({path:`/tmp/sf/cero-${n}-${d}.png`});if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))fail.push(n+' se sale '+d)};
 await shot('lista');
 for(let i=0;i<CERO.length;i++){await p.evaluate(i=>ceroOpen(i),i);if(!i||i===5)await shot('ver'+i);
  await p.click('#learn > .cr > .og-cta');let n=0,h=0,w=0;
  while(n++<60){const st=await p.evaluate(()=>CR.step);if(st==='fin')break;if(st==='rep'){await p.click('#learn > .cr > .og-cta');continue}
   const q=await p.evaluate(()=>{const q=CR.q[CR.k];return {a:q.op.indexOf(q.ans),n:new Set(q.op).size,h:!!q.pic}});if(q.a<0||q.n<2)fail.push(CERO[i].id+' sin opciones');
   await p.locator('.cr-ops button').nth(q.a).click();
   if(i===5&&st==='pru'){if(q.h&&!h++)await shot('oir');if(!q.h&&!w++)await shot('dibujo')}if(st==='txt')await shot('txt');
   await p.click('#learn > .cr > .og-cta')}
  if(await p.evaluate(()=>CR.step!=='fin'||CR.score!==5))fail.push(CERO[i].id+' no termina '+d);
  if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))fail.push(CERO[i].id+' se sale '+d)}
 if(er.length)fail.push(d+' '+er.slice(0,2));await c.close()}
await b.close();S0.cerrar();console.log(CERO.length+' lecciones ·',fail.length?'MAL':'BIEN',fail.slice(0,12));process.exit(fail.length?1:0)})();

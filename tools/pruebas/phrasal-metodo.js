// Phrasal verbs · Aprender: una lección completa respondiendo como un alumno, errores que vuelven, repaso, salir y seguir
const {chromium}=require('./nav');
(async()=>{const S0=await require('./servidor')(),b=await chromium.launch();let bad=0;const ck=(n,v,x)=>{if(!v)bad++;console.log((v?'ok   ':'MAL  ')+n+(v||x===undefined?'':' '+JSON.stringify(x)))};
for(const [d,vp,cs] of [['cel',{width:360,height:705},'dark'],['pc',{width:1366,height:850},'light']]){
const c=await b.newContext({viewport:vp,serviceWorkers:'block',colorScheme:cs}),p=await c.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await c.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.goto(`http://localhost:${S0.puerto}/index.html`);await p.waitForTimeout(1200);
const prep=()=>p.evaluate(async()=>{S.onboarded=true;S.onb2=1;S.tl='en';S.level='B1';S.tut={all:1};$('onb').classList.add('hide');['header','main'].forEach(q=>document.querySelector(q).inert=false);S.wcap={gem:true,ts:Date.now()};aiJSON=async()=>({fixed:'I grew up in Lima.',tips:['Bien']});window.DICE=[];say=t=>{DICE.push(t)};await pvLoad()});
const shot=n=>p.screenshot({path:`/tmp/sf/vx-${n}-${d}.png`}),ancho=async n=>ck(d+' sin desborde: '+n,await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
await prep();
if(d==='cel'){const r=await p.evaluate(()=>{const o=[],all=[],n={};VX_LV.forEach(v=>{const L=vxLes(v);n[v]=L.length;L.forEach(l=>{if(l.ks.length<3||l.ks.length>7)o.push('tamaño '+l.id);all.push(...l.ks)})});if(all.length!==PV.d.size||new Set(all).size!==all.length)o.push('faltan '+(PV.d.size-new Set(all).size));
  VX.s={ks:['get up']};PV.d.forEach((x,k)=>{[[x.s[0][4],'1'],[x.t[1],'2']].forEach(([t,i])=>{if(!vxGap(t,k))o.push('sin hueco '+i+' '+k+': '+t)});const q=vxOpts(k,4),w=vxParts(k);if(q.length!==4||!q.includes(k))o.push('opciones '+k);if(w.length<3)o.push('partículas '+k+' '+w)});VX.s=null;return [o,n]});ck('las lecciones cubren los '+await p.evaluate(()=>PV.d.size)+' y todos tienen pregunta',!r[0].length,r);console.log('     lecciones',JSON.stringify(r[1]));
 const f=await p.evaluate(()=>['stop','carry','make','die','see','go','run','be','plug','hurry','wash','take','listen','answer','let','burn','jot'].map(v=>v+':'+pvForms(v).join('/')).join(' '));console.log('     '+f)}
await p.evaluate(()=>{show('vocab');setVtab('pv')});await p.waitForTimeout(400);await shot('inicio');await ancho('inicio');
await p.click('.vx-lv button:has-text("A2")');await p.waitForTimeout(150);await p.click('.vx-l button >> nth=0');await p.waitForTimeout(300);
// responde: falla a propósito el primer «escribir»
let fallo=false,pasos=0;const vistos=new Set();
const responde=async bien=>{const q=await p.evaluate(()=>{const s=VX.s;return s&&s.Q[s.i]?{t:s.Q[s.i].t,k:s.Q[s.i].k,re:s.Q[s.i].re||0,ok:VX.a.ok,L:VX.a.L}:null});if(!q)return null;
 if(!vistos.has(q.t)){vistos.add(q.t);await shot('1-'+q.t);await ancho(q.t)}
 if(q.t==='idea'){await p.click('.vx-ft .on')}
 else if(q.t==='see'){await p.click('.vx-o button >> nth='+q.L.indexOf(q.k));await p.waitForTimeout(80);if(!vistos.has('ficha')){vistos.add('ficha');await p.click('#vx-rb');await p.screenshot({path:`/tmp/sf/vx-2-ficha-${d}.png`,fullPage:true});await ancho('ficha')}await p.click('.vx-ft .on')}
 else if(q.t==='hear'||q.t==='part'){await p.click('.vx-o button >> nth='+q.L.indexOf(q.ok));await p.waitForTimeout(60);await p.click('#vx-nx')}
 else if(q.t==='write'){if(bien===false||!fallo&&!q.re){fallo=true;await p.fill('#vx-in',q.k.split(' ')[0]);await p.click('.vx-w .on');const h=await p.textContent('#vx-h');ck(d+' avisa que falta la partícula',/partícula/.test(h),h);await p.click('button:has-text("Dame una pista")');await p.click('button:has-text("No lo recuerdo")');await p.waitForTimeout(80);await shot('3-fallo');await ancho('fallo')}else{await p.fill('#vx-in',q.k);await p.press('#vx-in','Enter');await p.waitForTimeout(60)}await p.click('#vx-nx')}
 await p.waitForTimeout(60);pasos++;return q};
for(let i=0;i<8;i++)await responde();
// salir a medias, recargar y seguir en el mismo paso
const antes=await p.evaluate(()=>VX.s.i);await p.evaluate(()=>nvBack());await p.waitForTimeout(250);ck(d+' «atrás» sale de la lección, no de la pantalla',await p.evaluate(()=>!VX.on&&vtab==='pv'&&!!document.querySelector('.vx-c')));await p.evaluate(()=>persistNow(true));await p.reload();await p.waitForTimeout(1000);await prep();
ck(d+' Inicio ofrece terminarla',await p.evaluate(()=>HOY_SRC.map(f=>{try{return f()}catch(e){return null}}).some(x=>x&&x.k==='pv'&&/Termina/.test(x.t))));
await p.evaluate(()=>{show('vocab');setVtab('pv')});await p.waitForTimeout(400);await p.click('.vx-c button:has-text("Continuar")');await p.waitForTimeout(250);ck(d+' sigue en el mismo paso',await p.evaluate(()=>VX.s.i)===antes,[antes]);
let q;for(let i=0;i<30;i++){q=await p.evaluate(()=>VX.s.Q[VX.s.i]&&VX.s.Q[VX.s.i].t);if(q==='use'||!q)break;await responde()}
ck(d+' el que falló volvió a salir',await p.evaluate(()=>VX.s.Q.some(x=>x.re===1)));
await p.fill('#vx-tx','I grew up in Lima. Hurry up! I looked the word up and I picked her up.');await p.waitForTimeout(100);ck(d+' marca los que usa',await p.evaluate(()=>[...document.querySelectorAll('.vx-ch .ok')].map(x=>x.dataset.k).sort().join())==='grow up,hurry up,look up,pick up',await p.evaluate(()=>[...document.querySelectorAll('.vx-ch .ok')].map(x=>x.dataset.k)));await p.click('#vx-ab');await p.waitForTimeout(150);await shot('4-usalos');await ancho('úsalos');await p.click('.vx-ft .on');await p.waitForTimeout(150);await shot('5-final');await ancho('final');
let r=await p.evaluate(()=>({n:document.querySelector('.vx-nt').textContent,p:Object.values(S.pvl.p).map(x=>x.k),due:Object.values(S.pvl.p).every(x=>x.due>Date.now()+8e7),cur:S.pvl.cur,y:Object.values(S.pvl.y)[0].t.slice(0,9)}));ck(d+' nota, repasos para mañana y texto guardado',r.n==='18/20'&&r.p.length===5&&r.p.every(k=>k===1)&&r.due&&r.cur===null&&r.y==='I grew up',r);
// mañana
await p.evaluate(()=>{Object.values(S.pvl.p).forEach(x=>x.due=Date.now()-1000);vxExit()});await p.waitForTimeout(150);ck(d+' al día siguiente toca repasar',/Toca repasar 5/.test(await p.textContent('.vx-c h3')));await shot('6-toca');await p.click('.vx-c button >> nth=0');await p.waitForTimeout(150);for(let i=0;i<14;i++){if(!await p.evaluate(()=>VX.s&&VX.s.Q[VX.s.i]))break;await responde(i===0?false:true)}
r=await p.evaluate(()=>({k:Object.values(S.pvl.p).map(x=>x.k).sort().join(''),d:Object.values(S.pvl.p).map(x=>Math.round((x.due-Date.now())/864e5)).sort().join()}));ck(d+' el que sabe vuelve en 3 días; el que falla, mañana',r.k==='12222'&&r.d==='1,3,3,3,3',r);
// casos al escribir
r=await p.evaluate(()=>{const t=(k,v)=>{VX.s={m:'les',ks:[k],i:0,r:{},Q:[{t:'write',k}]};VX.on=true;VX.a=null;vxStep();$('vx-in').value=v;vxChk();return VX.a.v===null?'?':VX.a.good?'si':'no'};const o=[['give up','gave up'],['give up','to give up'],['give up','give in'],['look after','look for'],['figure out','figur out'],['fill in','fill out'],['turn off','turn of'],['get rid of','got rid of']].map(([a,b])=>b+':'+t(a,b)).join();VX.s=null;VX.on=false;S.pvl.cur=null;return o});ck(d+' acepta y rechaza bien lo escrito',r==='gave up:si,to give up:si,give in:no,look for:no,figur out:si,fill out:?,turn of:no,got rid of:si',r);
// ficha completa desde cualquier texto
await p.evaluate(()=>pvOpen('look up'));await p.waitForTimeout(200);ck(d+' ficha con truco, formas y parecidos',await p.evaluate(()=>!!document.querySelector('#popc .pv-tk')&&/looked up/.test($('popc').textContent)&&document.querySelectorAll('.pv-fb button').length>=4));await p.evaluate(()=>{const e=$('pop');const s=e.style;s.position='absolute'});await shot('7-ficha');await p.evaluate(()=>{$('pop').style.position='';closePop()});
ck(d+' une celular y PC',await p.evaluate(()=>{const m={};syncUnion(m,{},{pvl:{ts:2,p:{'look up':{k:6,ts:9},zz:{k:2,ts:9}},y:{}}});return m.pvl.p.zz.k===2&&m.pvl.p['look up'].k<6&&Object.keys(m.pvl.p).length===6}));
ck(d+' sin errores',!er.length,er);await c.close()}
await b.close();S0.cerrar();console.log('FALLOS',bad);process.exit(bad?1:0)})();

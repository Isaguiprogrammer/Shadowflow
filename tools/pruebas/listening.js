const {chromium,devices}=require('./nav');const out='/tmp/sf';
(async()=>{const b=await chromium.launch({channel:undefined,args:['--autoplay-policy=no-user-gesture-required']});let bad=0;const ck=(n,c,x)=>{if(!c)bad++;console.log((c?'ok  ':'MAL ')+n+(x!==undefined?' '+JSON.stringify(x):''))};
for(const [nm,o,th] of [['cel',devices['Pixel 7'],'dark'],['pc',{viewport:{width:1440,height:900}},'light']]){const c=await b.newContext({...o,serviceWorkers:'block'});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));const nf=[];p.on('response',r=>{if(r.status()>=400&&!/content\/en\.json/.test(r.url()))nf.push(r.url())});await c.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.goto('http://localhost:'+(process.env.PORT||8798)+'/index.html');await p.waitForTimeout(1200);await p.evaluate(()=>{S.onboarded=true;S.tl='en';S.level='B1';$('onb').classList.add('hide');document.body.classList.remove('obopen');['header','main'].forEach(q=>document.querySelector(q).inert=false);S.tut={all:1};Object.keys(TUT).concat('menu','tabs').forEach(k=>S.tut[k]=1)});await p.evaluate(th=>thSet(th),th);
await p.evaluate(()=>{show('input');mnGo('study','path')});await p.waitForTimeout(1500);await p.screenshot({path:out+'/L_'+nm+'_lista.png',fullPage:true});
ck(nm+' lista de 10',await p.evaluate(()=>document.querySelector('main>section:not(.hide)').innerText.replace(/\n+/g,' | ').slice(0,300)));
await p.evaluate(()=>lmOpen('b1-cave-tour','p'));await p.waitForTimeout(1500);await p.screenshot({path:out+'/L_'+nm+'_antes.png'});
ck(nm+' audio carga',await p.evaluate(()=>!LMX.err),await p.evaluate(()=>[LMX.au.duration,LMX.au.readyState,LMX.err,LMX.M['b1-cave-tour']&&LMX.M['b1-cave-tour'].d]));
// todos los audios y contextos
ck(nm+' 60 con contexto',await p.evaluate(()=>LM_LV.every(l=>LMX.d.levels[l].length===10&&LMX.d.levels[l].every(t=>LMX.cx[t.id]))));
const go=async(id,m,good)=>{await p.evaluate(([i,m])=>{lmHide();lmOpen(i,m)},[id,m]);await p.waitForTimeout(900);
 await p.evaluate(async([good])=>{const t=lmT(),at=lmAt();at.w=t.open.map(o=>o.model);at.pl=2;at.hd=99;at.s=2;t.q.forEach((q,i)=>{const ok=q.o.find(x=>x.ok),no=q.o.find(x=>!x.ok);at.a[q.id]=(i<good?ok:no).id});save();lmDraw()},[good]);await p.waitForTimeout(300);await p.screenshot({path:out+'/L_'+nm+'_'+m+'_preg.png'});
 await p.evaluate(()=>lmGrade());await p.waitForTimeout(900);const r=await p.evaluate(()=>({s:lmAt().s,p:lmS().p[LMX.id],tx:$('lm').innerText.replace(/\n+/g,' | ').slice(-700)}));await p.screenshot({path:out+'/L_'+nm+'_'+m+'_res.png'});return r};
let r=await go('b1-cave-tour','p',6);ck(nm+' práctica corregida',r.s>=3,r.p);
r=await go('b1-cat-sitter','l',6);ck(nm+' Level Check aprobado',r.p&&r.p.l&&r.p.l.ok===1,r.p);
r=await go('b1-station-voice','l',2);ck(nm+' Level Check suspendido',r.p&&r.p.l&&!r.p.l.ok,r.p);console.log('   ',r.tx.slice(0,500));
ck(nm+' nivel Listening',1,await p.evaluate(()=>{const x=lvSkill('listening');return[x.lv,x.pct,x.next,x.why]}));
await p.evaluate(()=>{lmClose();show('home')});await p.waitForTimeout(700);ck(nm+' sin 404',!nf.length,nf);ck(nm+' errores',!er.length,er);await c.close()}
await b.close();console.log('FALLOS',bad)})()

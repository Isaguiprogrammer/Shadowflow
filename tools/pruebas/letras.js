// Letras de los videos: la IA entra sola a los 4 s, lo guardado sale al instante y lo amarillo sigue el ritmo
const {chromium}=require('./nav');
(async()=>{const S0=await require('./servidor')(),b=await chromium.launch();let bad=0;const ck=(n,v,x)=>{if(!v){bad++;console.log('MAL ',n,x===undefined?'':JSON.stringify(x))}else console.log('ok  ',n)};
const c=await b.newContext({viewport:{width:1280,height:800},serviceWorkers:'block'}),p=await c.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await c.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
const U=`http://localhost:${S0.puerto}/index.html`;
const prep=()=>p.evaluate(()=>{S.onboarded=true;S.onb2=1;S.tl='en';S.level='B2';S.owner=true;$('onb').classList.add('hide');S.wcap={gem:true,ts:Date.now()};loadAPI=()=>{};waitDur=async()=>{};getDur=()=>200;aiJSON=async()=>({level:'B2'});asrWords=async()=>{throw new Error('red')};
 window.N={yt:0,ly:0,ai:0};window.YT_=()=>new Promise(()=>{});window.LY_=()=>new Promise(()=>{});window.AI_=async()=>{await sleep(600);return '[00:02.4-00:04.1] Hello from the AI.\n[00:06.0-00:09.5] This is the second line.\n[00:11] And a third one.'};
 fetchAuto=id=>{N.yt++;return YT_(id)};lrcGet_=0;const _l=lyricsSearch;window._ly0=_l;lyricsSearch=async a=>{N.ly++;return LY_(a)};
 gemText=async(s,m)=>{if(/fileUri/.test(JSON.stringify(m))){N.ai++;return AI_()}return 'x'}});
await p.goto(U);await p.waitForTimeout(1200);await prep();
const abre=(id,t)=>p.evaluate(([id,t])=>openYT({id,title:t,ch:'Canal'}),[id,t]),st=()=>p.evaluate(()=>({n:subs.length,N:{...N},src:S.src[cur.id],tx:$('subs').innerText.slice(0,60)}));
// 1. nada responde → IA sola a los 4 s
let t0=Date.now();await abre('aaaaaaaaaaa','Mario Judah - I Miss The Rage (lyrics)');await p.waitForTimeout(3000);let r=await st();ck('a los 3 s aún no gasta IA',r.N.ai===0&&!r.n,r);
await p.waitForFunction(()=>subs.length===3,null,{timeout:6000}).catch(()=>{});r=await st();const s=(Date.now()-t0)/1000;ck('IA sola entre 4 y 6 s',r.n===3&&r.N.ai===1&&s>4&&s<6.5,[s,r]);
ck('usa décimas y final de línea',await p.evaluate(()=>subs[0].s0===2.4&&subs[0].e0===4.1&&subs[2].s0===11),await p.evaluate(()=>subs.map(x=>[x.s0,x.e0])));
// 2. al volver sale al instante, también tras recargar
await abre('bbbbbbbbbbb','Otro');await p.waitForTimeout(200);await abre('aaaaaaaaaaa','x');r=await st();ck('al volver, al instante',r.n===3&&r.N.ai===1&&r.N.yt===2,r);
await p.evaluate(()=>persistNow(true));await p.reload();await p.evaluate(()=>{S.owner=true;loadAPI=()=>{};window.N0=0;fetchAuto=()=>{N0++;return new Promise(()=>{})};openYT({id:'aaaaaaaaaaa',title:'x'})});await p.waitForTimeout(1500);ck('tras recargar, sin buscar otra vez',await p.evaluate(()=>subs.length===3&&N0===0),await p.evaluate(()=>[subs.length,N0]));
await prep();
// 3. YouTube llega mientras la IA trabaja → se queda YouTube
await p.evaluate(()=>{AI_=async()=>{await sleep(3000);return '[00:01] ai one\n[00:05] ai two'};YT_=async()=>{await sleep(5200);return [{s:1,e:3,t:'from youtube one'},{s:3,e:6,t:'from youtube two'}]}});
await abre('ccccccccccc','Tarde');await p.waitForTimeout(8200);r=await st();ck('la IA no pisa lo que llegó antes',r.n===2&&/YouTube/.test(r.src)&&r.N.ai===1,r);
// 4. se va antes de que lleguen: quedan guardadas
await p.evaluate(()=>{YT_=async()=>{await sleep(900);return [{s:1,e:3,t:'saved one'},{s:3,e:6,t:'saved two'}]}});await abre('ddddddddddd','Me voy');await p.waitForTimeout(200);await p.evaluate(()=>{YT_=()=>new Promise(()=>{})});await abre('eeeeeeeeeee','Otro');await p.waitForTimeout(1500);ck('si te vas, se guarda igual',await p.evaluate(()=>S.cache.ddddddddddd&&S.cache.ddddddddddd.length===2&&!subs.length));
// 5. video bloqueado: la otra subida busca su letra, y al volver al original sale todo
await p.evaluate(()=>{AI_=async()=>{await sleep(300);return '[00:01] one line here\n[00:05] two line here'};searchVideos=async()=>[{id:'ggggggggggg',title:'La otra subida',thumb:'t'}];S.favs.unshift({id:'fffffffffff',title:'Bloqueado',thumb:''})});
await abre('fffffffffff','Bloqueado song');await p.waitForTimeout(500);await p.evaluate(()=>handleBlocked());await p.waitForTimeout(5600);r=await p.evaluate(()=>({id:cur.id,n:subs.length,fav:$('favbtn').textContent,v:S.valt}));ck('la otra subida tiene letra (antes se quedaba buscando)',r.id==='ggggggggggg'&&r.n===2,r);ck('sigue como guardado',/Guardado/.test(r.fav),r.fav);
await abre('aaaaaaaaaaa','x');const n0=(await st()).N;await abre('fffffffffff','Bloqueado song');r=await p.evaluate(()=>({id:cur.id,n:subs.length,fav:$('favbtn').textContent}));const n1=(await st()).N;ck('desde guardados: directo y con letra',r.id==='ggggggggggg'&&r.n===2&&/Guardado/.test(r.fav)&&n1.ai===n0.ai&&n1.yt===n0.yt,[r,n0,n1]);
// 6. sin botón de rehacer
ck('sin botón de IA en opciones',!(await p.evaluate(()=>$('drawer').textContent)).includes('Hacerlos de nuevo'));
// 7. ritmo: cantantes lentos y rápidos simulados, con pausas; error medio de cada palabra frente al cálculo viejo
r=await p.evaluate(()=>{let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,T=['But the pain in our love made me too mad and too moody','I swear I wanted love from you','Every morning I remember what you told me','Hold my hand and never let it go','We were walking down the empty road tonight','Nobody knows the reason why you left'];
 const old=x=>{const w=wUnits(x.t),tot=w.reduce((a,v)=>a+v,0),d=x.e0-x.s0,sp=Math.min(d,Math.max(d*.55,tot*.24+.25));let a=0;return w.map(v=>{const o=a/tot*sp;a+=v;return o})};const R={};
 for(const pace of [.16,.25,.4,.55]){let t=1;const L=[],real=[];for(let i=0;i<30;i++){const x=T[i%6],w=wUnits(x),s=t,tr=w.map(v=>{const o=t-s;t+=v*pace*(.6+.8*rnd());return o});t+=rnd()<.3?1.5+rnd()*3:.15;L.push({s,e:t,t:x});real.push(tr)}
  setSubs(L);let a=0,b=0,n=0;subs.forEach((x,i)=>{const o=old(x);x.wt.forEach((v,k)=>{a+=Math.abs(o[k]-real[i][k]);b+=Math.abs(v-real[i][k]);n++})});R[pace]=[+(a/n).toFixed(2),+(b/n).toFixed(2)]}return R});
console.log('error medio en segundos [antes, ahora] por ritmo:',JSON.stringify(r));ck('sigue mejor el ritmo',Object.values(r).every(([a,b])=>b<=a+.03)&&r['0.55'][1]<r['0.55'][0]*.6,r);
ck('sin errores',!er.length,er);await b.close();S0.cerrar();console.log('FALLOS',bad);process.exit(bad?1:0)})();

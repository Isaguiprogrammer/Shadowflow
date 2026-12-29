const {chromium,devices}=require('./nav');(async()=>{const b=await chromium.launch();const c=await b.newContext({...devices['Pixel 7'],serviceWorkers:'block'});const p=await c.newPage();const E=[];p.on('pageerror',e=>E.push(e.message));let loads=0;p.on('load',()=>loads++);
await c.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:'+(process.env.PORT||8798)+'/index.html');await p.waitForTimeout(1500);
const R=await p.evaluate(async()=>{S.onboarded=true;document.getElementById('onb').classList.add('hide');S.tut={home:1,vocab:1,reading:1};await persistNow(true);
 const w=(id,en,mt,x)=>Object.assign({id,en,es:en+'_es',ts:mt,mt},x||{});
 S.tl='en';S.vocab={cel:{w:'cel',es:'c',box:1}};S.phrases=[{t:'cel phrase',es:'x'}];S.L={de:{vocab:{haus:{w:'haus'}},phrases:[]}};
 S.cls=[{id:'A',name:'Clase A',date:'2026-12-20',ts:1,mt:1,words:[w('1','one',10),w('2','two',50,{del:1})]},{id:'C',name:'Solo cel',date:'2026-12-22',ts:3,mt:3,words:[w('9','nine',9)]}];
 S._syncU='u';S._syncT=1000;S._mt=2000;S.rd.story={title:'LEYENDO',questions:[]};
 // la PC quedó en portugués, con su inglés guardado en L.en
 const cloud={t:5000,n:1,data:{tl:'pt',vocab:{casa:{w:'casa'}},phrases:[{t:'bom dia'}],rd:{story:{title:'OTRA'}},stats:{xp:9,streak:1,done:0,day:''},course:{done:{}},L:{en:{vocab:{pc:{w:'pc'}},phrases:[{t:'pc phrase'}],level:'B2'},de:{vocab:{auto:{w:'auto'}}}},
  cls:[{id:'A',name:'Clase A (renombrada)',date:'2026-12-20',ts:1,mt:99,words:[w('1','one',10),w('2','two',20),w('3','three',30)]}]}};
 window.cloudGet=async()=>JSON.parse(JSON.stringify(cloud));window.syncPush=async()=>{S._syncT=Date.now()};ACC.user={uid:'u'};ACC.fb={};
 show('reading');const st=S.rd.story;await syncNow(true);
 return {tl:S.tl,en:Object.keys(S.vocab).sort(),fr:S.phrases.map(x=>x.t).sort(),pt:Object.keys(S.L.pt.vocab),de:Object.keys(S.L.de.vocab).sort(),lectura:S.rd.story===st,cls:S.cls.map(f=>f.name+': '+clW(f).map(x=>x.en)),msg:ACC.msg}});
await p.waitForTimeout(1500);console.log(JSON.stringify(R,null,1),'recargas',loads-1,'errores',E);await b.close()})()

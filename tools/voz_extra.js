// Junta todo lo que la app lee en voz alta fuera de las clases (Speaking, Writing, historias, imágenes, examen) → tools/content_src/voz_extra.json
// Uso: node tools/voz_extra.js && python3 tools/aula_extra.py voz.onnx, y sube AUV.  «node tools/voz_extra.js ver» dice qué falta por grabar
const {chromium}=require('./pruebas/nav');
(async()=>{const S0=await require('./pruebas/servidor')(),b=await chromium.launch(),p=await b.newPage();await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto(`http://localhost:${S0.puerto}/index.html`);await p.waitForTimeout(2000);
const R=await p.evaluate(async()=>{const J=f=>fetch('content/'+f+'.json').then(r=>r.json()),o=new Set(),add=t=>{t=String(t||'').replace(/…/g,',').replace(/\s+/g,' ').trim();if(/[a-z]/i.test(t))o.add(t)},clean=t=>String(t||'').replace(/[[\]]/g,'');
const E=await J('escenas_en');E.l.forEach(x=>{add(x.m);x.w.forEach(w=>add(w[0]));x.ph.forEach(w=>add(String(w[0]).replace(/…|\.\.\./g,'')))});
Object.values((await J('historias_en')).levels).flat().forEach(h=>h.c.forEach(c=>c.w.forEach(w=>add(w[0]))));
const A=await J('patterns_en');for(const l in A)A[l].voc.forEach(v=>{v.v.forEach(x=>add(x[1]));v.c.forEach(x=>add(x[0]));v.k.forEach(x=>add(x[0]))});
Object.values((await J('imagenes_en')).L).flat().forEach(s=>s.w.forEach(w=>add(w[0])));
const T=await J('topics_en');for(const l in T.t)T.t[l].forEach(t=>{t.v.forEach(x=>add(x[1]));t.a.forEach(x=>add(x[0]));t.d.forEach(x=>add(x[1]));t.m.slice(1).forEach(add)});
for(const l in T.f)for(const k in T.f[l])T.f[l][k].forEach(x=>add(x[0]));
(await J('speak_en')).kit.forEach(k=>{k[3].forEach(x=>add(x[0]));add(k[5])});
const Q=await J('schemes_en');for(const c in Q.E)Q.E[c].forEach(x=>{const u=t=>add(String(t).replace(/ \/ /g,', '));for(const k in x.f||{})x.f[k].forEach(y=>u(y[0]));(x.d||[]).forEach(y=>u(y[1]));(x.v||[]).forEach(y=>u(y[0]))});for(const c in Q.L)Q.L[c].q.forEach(x=>add(x[2]));
(await J('exams_en')).tipos.forEach(t=>{const L=t.L||{};add(t.xq)});
Object.values((await J('ejemplos_en')).lv).flat().forEach(x=>{add(x[0]);add(x[3])});   // juegos: palabras y frases
(await J('cards_en')).cards.forEach(c=>add(c.en+'. '+c.ex));   // carta del día
CERO.forEach(L=>{L.w.forEach(w=>add(w[4]||w[0]));L.f.forEach(f=>add(f[0]));(L.g||[]).forEach(g=>add(g[0].replace('___',g[2])));(L.lib||[]).forEach(x=>add(x[2]));if(L.txt)add(L.txt.en)});   // Desde cero
(await J('chuletas_en')).l.forEach(x=>x.s.forEach(s=>s[1].forEach(r=>add(chSay(r[0])))));   // chuletas
/* el audio del examen de las clases */
for(const l in EXR)(EXR[l].lis||[]).forEach(x=>add(x.txt));
const L=[...o].filter(t=>t.length<1400),no=[];for(const t of L)if(!await fixedUrl(t))no.push(t);return {L,no}});
if(process.argv[2]==='ver'){console.log(R.no.length,'sin grabar de',R.L.length);console.log(R.no.slice(0,40).join('\n'))}else{require('fs').writeFileSync(__dirname+'/content_src/voz_extra.json',JSON.stringify(R.L));console.log(R.L.length,'textos,',R.no.length,'por grabar,',R.no.join(' ').split(' ').length,'palabras')}
await b.close();S0.cerrar()})()

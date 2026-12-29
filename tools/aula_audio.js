// Junta todo lo que se oye en las clases de inglés (Desde cero + Aprender) → /tmp/aula.json. Luego: python3 tools/aula_audio.py voz.onnx
const {chromium}=require('./pruebas/nav'),fs=require('fs');
(async()=>{const S0=await require('./pruebas/servidor')(),b=await chromium.launch(),c=await b.newContext({serviceWorkers:'block'}),p=await c.newPage();
await c.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto(`http://localhost:${S0.puerto}/index.html`);await p.waitForTimeout(1500);
const L=await p.evaluate(async()=>{S.tl='en';try{await renderLearn()}catch(e){}await new Promise(r=>setTimeout(r,800));
  const o=new Set(),add=t=>{t=String(t||'').replace(/…/g,'').trim();if(t&&/[a-z]/i.test(t))o.add(t)};
  CERO.forEach(x=>{x.w.forEach(w=>add(w[0]));x.f.forEach(f=>add(f[0]));(x.g||[]).forEach(g=>add(g[0].replace('___',g[2])));if(x.txt)add(x.txt.en)});
  GRAM.forEach(t=>{t.c.forEach(c=>{(c[2]||[]).forEach(e=>add(e[0].replace(/\s*→.*$/,'')));(c[4]||[]).forEach(w=>add(w[0]))});((t.vt&&t.vt.rows)||[]).forEach(r=>add(String(r[0]).replace(/\s*→.*$/,'')));lxReal(t).forEach(x=>add(x.en));(t.e||[]).forEach(e=>add(e[1]));(t.q||[]).forEach(q=>{if(q[0]==='lis')add(q[1])})});
  return {t:[...o],n:GRAM.length,lv:[...new Set(GRAM.map(x=>x.lv))]}});
// guiones de los exámenes por mes y vocabulario de cada unidad
const M=fs.readFileSync('src/contenido/meses-en.js','utf8'),T=fs.readFileSync('src/aprender/temario.js','utf8');
for(const m of (M+T).matchAll(/lis:\{t:"(?:[^"\\]|\\.)*",\s*(?:txt|tx):("(?:[^"\\]|\\.)*")/g))L.t.push(JSON.parse(m[1]));
console.log(L.n,'clases',L.lv,L.t.length,'textos');fs.writeFileSync('/tmp/aula.json',JSON.stringify(L.t));await b.close();S0.cerrar()})();

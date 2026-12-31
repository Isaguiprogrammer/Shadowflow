// Servidor local con soporte de audio por partes. Uso: const {puerto}=await require('./servidor')()
const http=require('http'),fs=require('fs'),path=require('path'),R=path.resolve(__dirname,'../..');
const T={html:'text/html; charset=utf-8',js:'text/javascript',mjs:'text/javascript',wasm:'application/wasm',css:'text/css',json:'application/json',png:'image/png',svg:'image/svg+xml',m4a:'audio/mp4',mp3:'audio/mpeg',webmanifest:'application/manifest+json'};
module.exports=(p=0)=>new Promise(ok=>{const s=http.createServer((q,r)=>{let f=path.join(R,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';if(!f.startsWith(R)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
  const n=fs.statSync(f).size,h={'Content-Type':T[f.split('.').pop()]||'application/octet-stream','Accept-Ranges':'bytes','Cache-Control':'no-store'},m=/bytes=(\d+)-(\d*)/.exec(q.headers.range||'');
  if(m){const a=+m[1],b=m[2]?Math.min(+m[2],n-1):n-1;r.writeHead(206,{...h,'Content-Range':`bytes ${a}-${b}/${n}`,'Content-Length':b-a+1});fs.createReadStream(f,{start:a,end:b}).pipe(r)}else{r.writeHead(200,{...h,'Content-Length':n});fs.createReadStream(f).pipe(r)}});
  s.listen(p,()=>ok({puerto:s.address().port,cerrar:()=>s.close()}))});
if(require.main===module)module.exports(+process.argv[2]||8798).then(x=>console.log('http://localhost:'+x.puerto));

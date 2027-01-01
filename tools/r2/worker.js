/* Sirve los audios guardados en Cloudflare R2. Solo lectura. Lo publica .github/workflows/r2.yml */
const TIPO={m4a:'audio/mp4',mp3:'audio/mpeg',bin:'application/octet-stream',json:'application/json'};
export default{async fetch(q,env,ctx){const H=new Headers({'access-control-allow-origin':'*','access-control-expose-headers':'content-length,content-range'});if(q.method==='OPTIONS'){H.set('access-control-allow-headers','range');H.set('access-control-max-age','86400');return new Response(null,{status:204,headers:H})}
  if(q.method!=='GET'&&q.method!=='HEAD')return new Response('no',{status:405,headers:H});const u=new URL(q.url),k=decodeURIComponent(u.pathname.slice(1));if(!/^(audio|content\/audio)\/[\w./#-]+$/.test(k))return new Response('no',{status:404,headers:H});
  const R=q.headers.get('range'),ck=new Request(u.origin+u.pathname+u.search),c=caches.default;if(!R&&q.method==='GET'){const h=await c.match(ck);if(h)return h}
  const o=q.method==='HEAD'?await env.A.head(k):await env.A.get(k,R?{range:q.headers}:undefined);if(!o)return new Response('no',{status:404,headers:H});
  H.set('content-type',TIPO[k.split('.').pop()]||'application/octet-stream');H.set('etag',o.httpEtag);H.set('accept-ranges','bytes');H.set('cache-control','public, max-age='+(k.endsWith('.json')?300:2592000));
  if(R&&o.range){const a=o.range.offset!=null?o.range.offset:o.size-o.range.suffix,n=o.range.length!=null?o.range.length:o.size-a;H.set('content-range',`bytes ${a}-${a+n-1}/${o.size}`);H.set('content-length',String(n));return new Response(o.body,{status:206,headers:H})}
  H.set('content-length',String(o.size));const r=new Response(q.method==='HEAD'?null:o.body,{headers:H});if(q.method==='GET')ctx.waitUntil(c.put(ck,r.clone()));return r}};

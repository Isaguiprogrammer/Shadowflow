// ShadowFlow · service worker: abre la app aunque la señal sea mala.
// Solo guarda los archivos propios de la app; nunca las llamadas a YouTube, Gemini u otros servicios.
const CACHE='shadowflow-vomega12';
const FILES=['./','./index.html','./manifest.webmanifest','./icono-192.png','./icono-512.png','./content/nivel_en.json','./lib/fonts/sf-icons.woff2','./lib/fonts/inter.woff2','./lib/fonts/inter-ext.woff2','./lib/fonts/instrument.woff2','./lib/fonts/instrument-ext.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&!k.startsWith('voz-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin||u.pathname.indexOf('/content/audio/')>=0||u.pathname.endsWith('/voz/oido.onnx'))return;
  // Red primero (siempre la versión más nueva); si no hay conexión, la copia guardada.
  e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));
});

/* hilo aparte: carga el modelo una vez (queda guardado en el aparato) y comprueba lo que se dijo */
importScripts('ort.js','nucleo.js');
const N=self.OIDO,VER='voz-1',PESO=46419854;let S=null,P=null;
ort.env.wasm.numThreads=1;ort.env.wasm.wasmPaths=self.location.href.replace(/[^/]*$/,'');
async function baja(){const C=await caches.open(VER).catch(()=>null),u='oido.onnx';let r=C&&await C.match(u);if(r)return new Uint8Array(await r.arrayBuffer());
  r=await fetch(u);if(!r.ok)throw new Error('red');const rd=r.body.getReader(),B=[];let n=0;for(;;){const {done,value}=await rd.read();if(done)break;B.push(value);n+=value.length;postMessage({k:'pct',p:Math.min(99,Math.round(n/PESO*100))})}
  if(n!==PESO)throw new Error('incompleto');const b=new Blob(B);if(C)try{await C.put(u,new Response(b,{headers:{'content-type':'application/octet-stream'}}))}catch(e){}return new Uint8Array(await b.arrayBuffer())}
const carga=()=>P=P||(async()=>{N.piezas(await(await fetch('piezas.json')).json());const m=await baja();S=await ort.InferenceSession.create(m,{executionProviders:['wasm']});await oye(new Float32Array(8000))})().catch(e=>{P=null;throw e});
async function oye1(x){const {F,T}=N.feats(x),r=await S.run({audio_signal:new ort.Tensor('float32',F,[1,80,T]),length:new ort.Tensor('int64',BigInt64Array.from([BigInt(T)]),[1])}),o=r[S.outputNames[0]];return {L:o.data,T:o.dims[1],V:o.dims[2]}}
/* audios largos: por partes de hasta 24 s, cortando donde hay más silencio; así no se llena la memoria del celular */
async function oye(x){const M=24*16000;if(x.length<=M*1.25)return oye1(x);const B=[];for(let a=0;a<x.length;){let z=Math.min(x.length,a+M);if(x.length-z<16000*3)z=x.length;if(z<x.length){let be=1e9,bz=z;for(let k=z-6*16000;k<z;k+=800){let e=0;for(let q=k;q<k+2400;q++)e+=x[q]*x[q];if(e<be){be=e;bz=k+1200}}z=bz}B.push(await oye1(x.slice(a,z)));a=z}const V=B[0].V,T=B.reduce((n,b)=>n+b.T,0),L=new Float32Array(T*V);let o=0;B.forEach(b=>{L.set(b.L.subarray(0,b.T*V),o);o+=b.T*V});return {L,T,V}}
/* palabra suelta: sin frase alrededor, comparar contra un tope fijo castiga el acento. Compite contra un léxico: gana si suena mejor (o casi) que todas las demás */
const LQ=new Map(),serie=w=>{if(LQ.has(w))return LQ.get(w);const P=w.split(' ').map(z=>N.partes(z,4)),o=P.some(p=>!p.length)?[]:P.reduce((a,p)=>a.flatMap(x=>p.slice(0,3).map(y=>x.concat(y))),[[]]).slice(0,8);LQ.set(w,o);return o};let LX=[];
async function una(q){const {L,T,V}=await oye(q.x),f=N.libre(L,T,V),p=w=>{const s=serie(w);return s.length?N.suelta(L,T,V,0,T,s,f):-1e9},y=p(q.w);let b=-1e9,k='';for(const w of LX){if(w===q.w||(q.ig||[]).includes(w))continue;const v=p(w);if(v>b){b=v;k=w}}return {y,b,k,rv:q.riv?p(q.riv):null,t:N.texto(f.a,0,T)}}
/* q: {x:audio 16k, W:[palabra dicha como se lee, …], th} */
self.onmessage=async e=>{const q=e.data;try{await carga();if(q.k==='carga')return postMessage({id:q.id,ok:1});if(q.lx)LX=q.lx;if(q.k==='libre'){const {L,T,V}=await oye(q.x);return postMessage({id:q.id,t:N.texto(N.libre(L,T,V).a,0,T)})}if(q.k==='una')return postMessage(Object.assign({id:q.id},await una(q)));
  const {L,T,V}=await oye(q.x),A=N.alinea(L,T,V,q.W.map(w=>N.partes(w,5)),{th:q.th})||N.alinea(L,T,V,q.W.map(w=>N.partes(w,2)),{th:q.th}),s=q.x.length/16000/T;if(!A)throw new Error('larga');
  /* si falla una sola palabra (o pocas) y con un poco más de margen sí encaja, cuenta como «casi»: suele ser el acento */
  const no=A.R.filter(r=>!r.ok).length;if(no&&q.W.length>2&&no<=Math.max(1,q.W.length/3)){const B=N.alinea(L,T,V,q.W.map(w=>N.partes(w,3)),{th:(q.th||10)+3});if(B)A.R.forEach((r,i)=>{if(!r.ok&&!r.m&&B.R[i].ok)r.c=1})}
  const R=A.R.map((r,i)=>{const z={ok:r.ok,m:r.m||0,c:r.c||0,r:Math.round(r.r*10)/10,a:r.i<0?-1:r.i*s,b:r.j<0?-1:r.j*s,said:r.said||''};return z});
  postMessage({id:q.id,R,t:A.t})}catch(x){postMessage({id:q.id,err:String(x&&x.message||x)})}};

/* ===================== DETECTOR DE VOZ PROPIO =====================
   Comprueba en el aparato si se dijo lo que tocaba (voz/obrero.js y voz/nucleo.js). La voz no se envía a ningún sitio y funciona sin internet.
   vzSR(frase) da un objeto con la misma forma que el reconocedor del navegador: donde se sabe qué frase toca, se usa este; si no está descargado, el del navegador. Solo inglés. */
const VZ={st:'no',p:0,wk:null,q:{},n:0,ld:null,LK:'sf_voz'},VZ_MB=58;
const vzCan=()=>TL()==='en'&&!!(window.Worker&&window.WebAssembly&&window.caches&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder),vzOn=()=>VZ.st==='ok'&&TL()==='en';
const vzHas=()=>{try{return localStorage.getItem(VZ.LK)==='1'}catch(e){return false}},vzSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
function vzAsk(m,tr){return new Promise((ok,no)=>{const id=++VZ.n;VZ.q[id]=[ok,no];VZ.wk.postMessage(Object.assign({id},m),tr||[])})}
function vzLoad(){if(VZ.ld)return VZ.ld;if(!vzCan())return Promise.reject(new Error('no'));VZ.st='baja';VZ.p=0;vzUI();
  return VZ.ld=(async()=>{const w=VZ.wk=new Worker('voz/obrero.js?3');w.onmessage=e=>{const d=e.data;if(d.k==='pct'){VZ.p=d.p;vzUI();return}const q=VZ.q[d.id];delete VZ.q[d.id];if(q)d.err?q[1](new Error(d.err)):q[0](d)};w.onerror=e=>{Object.values(VZ.q).forEach(q=>q[1](new Error('hilo')));VZ.q={}};
    await vzAsk({k:'carga'});VZ.st='ok';vzSet(VZ.LK,'1');if(!SR)SR=VzSR;vzUI(1)})().catch(e=>{VZ.st='mal';VZ.ld=null;try{VZ.wk.terminate()}catch(x){}VZ.wk=null;vzUI(1);throw e})}
const vzGo=()=>vzLoad().then(()=>toast('Listo. Ya te escucho con el detector propio.')).catch(()=>toast('No se pudo descargar. Revisa tu conexión y prueba otra vez.'));
/* si ya se descargó, se prepara solo al entrar donde se habla */
function vzWarm(){if(vzHas()&&vzCan()&&VZ.st==='no')vzLoad().catch(()=>{})}
/* tarjeta para activarlo: una vez, y se puede dejar para luego */
function vzCard(){if(!vzCan()||VZ.st==='ok'||VZ.no&&VZ.st==='no')return '';const h=vzHas();
  return '<div class="vz-c" id="vz-c">'+(VZ.st==='baja'?'<div class="grow"><b>'+(h?'Preparando el detector de voz':'Descargando el detector de voz')+'</b><div class="vx-br" role="progressbar" aria-label="Descarga" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+VZ.p+'"><i style="width:'+VZ.p+'%"></i></div><small>'+(h?'Un momento…':VZ.p+' % de '+VZ_MB+' MB. Puedes seguir usando la app.')+'</small></div>':
    '<div class="grow"><b>'+(VZ.st==='mal'?'No se pudo descargar':'Haz que te entienda mejor')+'</b><small>Un detector propio que acepta tu acento. Se descarga una vez ('+VZ_MB+' MB), funciona sin internet y tu voz no sale del aparato.</small></div><div class="vz-b"><button class="on" onclick="vzGo()">'+(VZ.st==='mal'?'Intentar otra vez':'Descargar')+'</button><button onclick="VZ.no=1;vzUI(1)">Ahora no</button></div>')+'</div>'}
function vzUI(all){const e=$('vz-c');if(e){const h=vzCard();if(h)e.outerHTML=h;else e.remove()}if(all)try{if(window._sec==='speak'&&spS().tab==='frs'&&!DT.rc)renderSpeak();else if(ejOn('sha')&&!EJ.s)ejDraw()}catch(x){}}
/* ---- comprobar: texto pedido + audio → la misma forma que dtCmp ---- */
const vzW=w=>dtTk(w).W.length?dtNa(w).toLowerCase().replace(/[’‘]/g,"'").replace(/(\d)[:.]00\b/g,'$1').replace(/\$\s?([\d,.]+)/g,'$1 dollars').replace(/%/g,' percent').replace(/(\d),(\d{3})/g,'$1$2').replace(/\d+/g,m=>' '+dtNum(m)+' ').replace(/[^a-z' ]/g,' ').split(/\s+/).map(x=>x.replace(/^'+|'+$/g,'')).filter(Boolean):[];
async function vzCheck(text,pcm,o){o=o||{};const D=dtNa(text).replace(/(\w)[-–—](\w)/g,'$1 $2').split(/\s+/).filter(x=>/[a-z0-9]/i.test(x)),W=[],M=[];D.forEach((w,i)=>vzW(w).forEach(x=>{W.push(x);M.push(i)}));if(!W.length)throw new Error('vacía');
  const dur=pcm.length/16000;
  if(W.length<3){await dtLoad();const w=W.join(' '),lx=VZ.lx?null:VZ.lx=[...new Set(FRS_LV.flatMap(l=>dtSets('w',l).flatMap(s=>s.L.map(q=>vzW(q.t).join(' ')))).concat(DT.d.p.flatMap(s=>s[3].flatMap(x=>[x[0],x[2]]).map(x=>vzW(x).join(' ')))))].filter(Boolean),
      ig=VZ.lx.filter(v=>v!==w&&!/ /.test(v)&&!/ /.test(w)&&dtDist(w,v)<=.1),r=await vzAsk({k:'una',x:pcm,w,lx,ig,riv:o.riv?vzW(o.riv).join(' '):''},[pcm.buffer]),g=r.b-r.y,rv=r.rv!=null&&r.rv>r.y+1.5;
    let st=r.y>-3||r.y>-45&&g<=6?'ok':r.y>-45&&g<=11?'near':'bad';if(rv&&st==='ok')st='near';const said=rv?o.riv:st==='ok'?'':r.b>-30?r.k:r.t||r.k;
    return {vz:1,t:rv?o.riv:st==='ok'?w:said,V:D.map(w=>({w,st,said})),H:st==='ok'?D.map(w=>({w:dtCl(w),st})):[{w:said||'…',st}],pct:rv?40:st==='ok'?g<=0?100:g<=2?95:85:st==='near'?60:0,dur}}
  const r=await vzAsk({k:'dice',x:pcm,W,th:10},[pcm.buffer]);
  const V=D.map((w,i)=>{const R=r.R.filter((_,k)=>M[k]===i),bad=R.filter(x=>!x.ok),said=bad.map(x=>x.said).filter(Boolean).join(' ').trim(),a=Math.min(...R.map(x=>x.a<0?1e9:x.a)),b=Math.max(...R.map(x=>x.b));let st='ok';
    if(bad.length){st=bad.length===R.length&&bad.every(x=>x.m||!x.said)?'miss':'bad';if(said){const c=dtDist(dtCl(w).toLowerCase(),said.replace(/\s+/g,''));if(c<=.1)st='eq';else if(c<=.6)st='near'}if(st==='bad'&&bad.every(x=>x.c))st='near'}
    return {w,st,said,a:a>=1e9?-1:a,b}});
  const t=r.t,pct=Math.round(V.reduce((a,v)=>a+(v.st==='ok'||v.st==='eq'?1:v.st==='near'?.6:0),0)/V.length*100);
  return {vz:1,t,V,H:V.filter(v=>v.st!=='miss').map(v=>({w:v.st==='ok'||v.st==='eq'?dtCl(v.w):v.said||'…',st:v.st==='eq'?'ok':v.st})),pct,dur}}
/* ---- grabar hasta que se calla ---- */
function vzRec(o){o=o||{};const X={off:0,blob:null},AC=window.AudioContext||window.webkitAudioContext,ac=new AC();/* se crea con el toque: en iPhone, después ya no arranca */X.p=(async()=>{try{const st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});if(X.off===2){st.getTracks().forEach(t=>t.stop());return null}
    const an=ac.createAnalyser(),ch=[],m=new MediaRecorder(st);try{await ac.resume()}catch(e){}ac.createMediaStreamSource(st).connect(an);an.fftSize=1024;const B=new Uint8Array(an.fftSize);m.ondataavailable=e=>{if(e.data.size)ch.push(e.data)};
    const fin=new Promise(ok=>m.onstop=ok);m.start();const t0=Date.now(),H=[];let said=0,last=0,act=0,tot=0,pk=0,tp=t0;if(o.on)o.on();
    await new Promise(ok=>{const T=setInterval(()=>{an.getByteTimeDomainData(B);let s=0;for(let i=0;i<B.length;i++){const v=(B[i]-128)/128;s+=v*v}const r=Math.sqrt(s/B.length),n=Date.now(),e=n-t0;H.push(r);if(H.length>60)H.shift();pk=Math.max(pk*.998,r);/* ruido de fondo = lo más callado de los últimos 3 s, no el primer instante (ahí ya puede estar hablando) */const fl=H.length>3?Math.min(.03,H.slice().sort((a,b)=>a-b)[H.length/6|0]):.004;
      const pla=fl>=pk*.3;if(pla&&H.length===24)said=last=tot=0;/* más de un segundo sin subir ni bajar: es ruido, no voz */const dt=Math.min(120,n-tp);tp=n;
      if(r>Math.max(.006,pla?H.length<24?.006:fl*1.8:fl*2.2,pk*.07)){act+=dt;tot+=dt;if(act>=100){if(!said)said=n-50;last=n}}else act=0;
      /* si habló menos de lo que dura la frase, está pensando la palabra que sigue: se le espera más */const sil=o.sil||(o.len&&tot<o.len*55?2400:o.len?1300:1100);if(o.lv)o.lv(Math.min(1,r*6));
      if(X.off||e>(o.max||12000)||said&&!o.man&&n-last>sil&&last-said>90||!said&&!o.man&&e>(o.wait||8000)){clearInterval(T);ok()}},50)});
    try{m.stop()}catch(e){}await fin;st.getTracks().forEach(t=>t.stop());if(X.off===2)return null;X.blob=new Blob(ch,{type:m.mimeType||'audio/webm'});const {pcm}=await decodeMono16k(new File([X.blob],'voz.webm',{type:X.blob.type}));if(pcm.length<3200)throw new Error('silencio');if(o.man&&o.len&&said)return pcm.slice(Math.max(0,Math.round((said-t0-800)*16)),Math.round((last-t0+1000)*16));/* sin el silencio de antes y después */if(!said){/* se decide con lo grabado, no con el medidor */let p=0;for(let i=0;i+800<=pcm.length;i+=800){let s=0;for(let k=i;k<i+800;k++)s+=pcm[k]*pcm[k];p=Math.max(p,Math.sqrt(s/800))}if(p<.006)throw new Error('silencio')}return pcm}finally{try{ac.close()}catch(e){}}})();
  X.stop=()=>{X.off=X.off||1};X.abort=()=>{X.off=2};return X}
const VZ_ER=e=>/NotAllowed|Permission/i.test(e.name+e.message)?'not-allowed':/silencio/.test(e.message)?'no-speech':'network';
/* con la forma del reconocedor del navegador: onresult, onerror y onend */
function VzSR(){const me=this;me.target='';me.start=()=>{const X=me.X=vzRec({man:me.man?1:0,max:me.man?90000:me.max||(me.target?Math.max(12000,6000+me.target.length*260):20000),sil:me.sil||(me.target?/\s/.test(me.target)?0:900:1400),len:me.target.length,on:()=>me.onready&&me.onready()});
    X.p.then(async p=>{if(!p)return;me.blob=X.blob;if(me.onthink)me.onthink();let c;if(me.target)c=await vzCheck(me.target,p,{riv:me.riv});else{const r=await vzAsk({k:'dice',x:p,W:['the'],th:1},[p.buffer]);c={t:r.t}}if(X.off===2)return;
      const t=me.target?c.V.filter(v=>v.st!=='miss').map(v=>v.st==='ok'||v.st==='eq'?v.w:v.said).join(' ').trim():c.t;if(!t){if(me.onerror)me.onerror({error:'no-speech'});return}const a=[{transcript:t}];a.isFinal=true;if(me.onresult)me.onresult({results:[a],resultIndex:0,vz:c})}).catch(e=>{if(X.off!==2&&me.onerror)me.onerror({error:VZ_ER(e)})}).then(()=>{if(me.onend)me.onend()})};
  me.stop=()=>{if(me.X)me.X.stop()};me.abort=()=>{if(me.X)me.X.abort()}}
/* donde se sabe la frase: el propio si está listo; si no, el del navegador */
/* El reconocedor del navegador se corta en la primera pausa. En frases de 3 palabras o más, si falta el final se vuelve a abrir y se une lo que se dijo */
function VzTr(target){const me=this;let P=[],R=[],n=0,off=0,tm=0,r=null,t0=0;const mix=L=>Array.from({length:Math.max(0,...L.map(z=>z.length))},(_,i)=>L.map(z=>z[Math.min(i,z.length-1)]).join(' ').trim());
  const todo=()=>{const L=P.concat(R.length?[mix(R)]:[]);if(!L.length)return [];const A=mix(L);if(L.length>1)try{const u=L[L.length-1];/* la repitió entera desde el principio */if(dtCmp(target,u).pct>dtCmp(target,A).pct)return u}catch(e){}return A};
  const sale=f=>{const A=todo();if(!A.length||!me.onresult)return;const a=A.map(t=>({transcript:t}));a.isFinal=!!f;me.onresult({results:[a],resultIndex:0})};
  const falta=()=>{if(off||n>(me.man?6:2)||Date.now()-t0>(me.man?90000:25000))return 0;try{const V=dtCmp(target,todo()).V;let k=0;while(k<V.length&&V[V.length-1-k].st==='miss')k++;return k<V.length?k:0}catch(e){return 0}};
  const abre=()=>{const s=r=new SR();R=[];s.lang=me.lang||'en-US';s.interimResults=true;s.maxAlternatives=me.maxAlternatives||5;s.onresult=e=>{clearTimeout(tm);R=[...e.results].map(z=>[...z].map(a=>a.transcript.trim()));sale([...e.results].every(z=>z.isFinal))};
    s.onerror=e=>{if(!n&&me.onerror)me.onerror(e)};s.onend=()=>{if(r!==s)return;clearTimeout(tm);const oyo=R.length;if(oyo)P.push(mix(R));R=[];const hay=oyo||me.man&&P.length;if(hay&&falta()){n++;if(me.onmas)me.onmas();r=null;setTimeout(()=>{if(off)return;try{abre();if(!me.man)tm=setTimeout(()=>{try{r.stop()}catch(e){}},4000)}catch(e){fin()}},80);return}if(me.man&&hay&&!off){/* ya dijo todo: espera a «Entregar» */r=null;if(me.onlisto)me.onlisto();return}fin()};s.start()};
  let ya=0;const fin=()=>{if(ya)return;ya=1;if(off===2)P=[];if(P.length)sale(1);if(me.onend)me.onend()};
  me.start=()=>{t0=Date.now();abre()};me.stop=()=>{off=off||1;if(r)r.stop();else fin()};me.abort=()=>{off=2;if(r)r.abort();else fin()}}
function vzSR(target,riv,man){if(!vzOn())return SR!==VzSR&&String(target||'').trim().split(/\s+/).length>(man?0:2)?Object.assign(new VzTr(String(target)),{man}):new SR();const r=new VzSR();r.target=String(target||'');r.riv=riv||'';r.man=man;return r}

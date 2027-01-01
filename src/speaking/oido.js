/* ===================== DETECTOR DE VOZ PROPIO =====================
   Comprueba en el aparato si se dijo lo que tocaba (voz/obrero.js y voz/nucleo.js). La voz no se envía a ningún sitio y funciona sin internet.
   vzSR(frase) da un objeto con la misma forma que el reconocedor del navegador: donde se sabe qué frase toca, se usa este; si no está descargado, el del navegador. Solo inglés. */
const VZ={st:'no',p:0,wk:null,q:{},n:0,ld:null,LK:'sf_voz'},VZ_MB=58;
const vzCan=()=>TL()==='en'&&!!(window.Worker&&window.WebAssembly&&window.caches&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder),vzOn=()=>VZ.st==='ok'&&TL()==='en';
const vzHas=()=>{try{return localStorage.getItem(VZ.LK)==='1'}catch(e){return false}},vzSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
function vzAsk(m,tr){return new Promise((ok,no)=>{const id=++VZ.n;VZ.q[id]=[ok,no];VZ.wk.postMessage(Object.assign({id},m),tr||[])})}
function vzLoad(){if(VZ.ld)return VZ.ld;if(!vzCan())return Promise.reject(new Error('no'));VZ.st='baja';VZ.p=0;vzUI();
  return VZ.ld=(async()=>{const w=VZ.wk=new Worker('voz/obrero.js?2');w.onmessage=e=>{const d=e.data;if(d.k==='pct'){VZ.p=d.p;vzUI();return}const q=VZ.q[d.id];delete VZ.q[d.id];if(q)d.err?q[1](new Error(d.err)):q[0](d)};w.onerror=e=>{Object.values(VZ.q).forEach(q=>q[1](new Error('hilo')));VZ.q={}};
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
    if(bad.length){st=bad.length===R.length&&bad.every(x=>x.m||!x.said)?'miss':'bad';if(said){const c=dtDist(dtCl(w).toLowerCase(),said.replace(/\s+/g,''));if(c<=.1)st='eq';else if(c<=.6)st='near'}}
    return {w,st,said,a:a>=1e9?-1:a,b}});
  const t=r.t,pct=Math.round(V.reduce((a,v)=>a+(v.st==='ok'||v.st==='eq'?1:v.st==='near'?.6:0),0)/V.length*100);
  return {vz:1,t,V,H:V.filter(v=>v.st!=='miss').map(v=>({w:v.st==='ok'||v.st==='eq'?dtCl(v.w):v.said||'…',st:v.st==='eq'?'ok':v.st})),pct,dur}}
/* ---- grabar hasta que se calla ---- */
function vzRec(o){o=o||{};const X={off:0,blob:null};X.p=(async()=>{const st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});if(X.off===2){st.getTracks().forEach(t=>t.stop());return null}
    const AC=window.AudioContext||window.webkitAudioContext,ac=new AC(),an=ac.createAnalyser(),ch=[],m=new MediaRecorder(st);try{await ac.resume()}catch(e){}ac.createMediaStreamSource(st).connect(an);an.fftSize=1024;const B=new Uint8Array(an.fftSize);m.ondataavailable=e=>{if(e.data.size)ch.push(e.data)};
    const fin=new Promise(ok=>m.onstop=ok);m.start();const t0=Date.now();let fl=.02,said=0,last=0,mx=0;if(o.on)o.on();
    await new Promise(ok=>{const T=setInterval(()=>{an.getByteTimeDomainData(B);let s=0;for(let i=0;i<B.length;i++){const v=(B[i]-128)/128;s+=v*v}const r=Math.sqrt(s/B.length),n=Date.now(),e=n-t0;if(e<250)fl=Math.min(.05,e<80?r:Math.max(fl*.9,r));mx=Math.max(mx,r);if(r>Math.max(.014,fl*2.6)){if(!said)said=n;last=n}if(o.lv)o.lv(Math.min(1,r*6));
      if(X.off||e>(o.max||12000)||said&&!o.man&&n-last>(o.sil||1100)&&last-said>90||!said&&!o.man&&e>(o.wait||7000)){clearInterval(T);ok()}},50)});
    try{m.stop()}catch(e){}await fin;st.getTracks().forEach(t=>t.stop());try{ac.close()}catch(e){}if(X.off===2)return null;X.blob=new Blob(ch,{type:m.mimeType||'audio/webm'});if(!said&&mx<.01)throw new Error('silencio');const {pcm}=await decodeMono16k(new File([X.blob],'voz.webm',{type:X.blob.type}));if(pcm.length<3200)throw new Error('silencio');return pcm})();
  X.stop=()=>{X.off=X.off||1};X.abort=()=>{X.off=2};return X}
const VZ_ER=e=>/NotAllowed|Permission/i.test(e.name+e.message)?'not-allowed':/silencio/.test(e.message)?'no-speech':'network';
/* con la forma del reconocedor del navegador: onresult, onerror y onend */
function VzSR(){const me=this;me.target='';me.start=()=>{const X=me.X=vzRec({max:me.max||(me.target?Math.max(6000,me.target.length*170):20000),sil:me.sil||(me.target&&!/\s/.test(me.target)?900:1400)});
    X.p.then(async p=>{if(!p)return;me.blob=X.blob;if(me.onthink)me.onthink();let c;if(me.target)c=await vzCheck(me.target,p,{riv:me.riv});else{const r=await vzAsk({k:'dice',x:p,W:['the'],th:1},[p.buffer]);c={t:r.t}}if(X.off===2)return;
      const t=me.target?c.V.filter(v=>v.st!=='miss').map(v=>v.st==='ok'||v.st==='eq'?v.w:v.said).join(' ').trim():c.t;if(!t){if(me.onerror)me.onerror({error:'no-speech'});return}const a=[{transcript:t}];a.isFinal=true;if(me.onresult)me.onresult({results:[a],resultIndex:0,vz:c})}).catch(e=>{if(X.off!==2&&me.onerror)me.onerror({error:VZ_ER(e)})}).then(()=>{if(me.onend)me.onend()})};
  me.stop=()=>{if(me.X)me.X.stop()};me.abort=()=>{if(me.X)me.X.abort()}}
/* donde se sabe la frase: el propio si está listo; si no, el del navegador */
function vzSR(target,riv){if(!vzOn())return new SR();const r=new VzSR();r.target=String(target||'');r.riv=riv||'';return r}

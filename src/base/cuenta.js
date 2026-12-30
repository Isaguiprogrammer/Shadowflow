/* ===================== Cuentas y sincronización (Firebase) ===================== */
// Configuración web de Firebase. Es pública por diseño: la seguridad la dan las reglas de Firestore.
const FB_CFG={
  apiKey:"AIzaSyCA0BGYfPI4lJBrGbc3hJCInvhqgfTWeK4",
  authDomain:"shadowflow-d54ea.firebaseapp.com",
  projectId:"shadowflow-d54ea",
  storageBucket:"shadowflow-d54ea.firebasestorage.app",
  messagingSenderId:"945372411109",
  appId:"1:945372411109:web:5ca5f16d1f224a9cc8500c",
  measurementId:"G-E19VDXCE8F"
};
const FBB='https://www.gstatic.com/firebasejs/10.12.2/';
const ACC={fb:null,user:null,busy:false,t:null,chk:0,msg:''};
const SYNC_SKIP=new Set(['cache','dict','wmeta','trmap','docs','chat','gkey','apikey','aikey','owner','wcap','clTr','_mt','_syncT','_syncU']);
function syncPayload(){const o={};Object.keys(S).forEach(k=>{if(!SYNC_SKIP.has(k))o[k]=S[k]});
  // transcripciones de lo que abriste (videos y audios): viajan con la cuenta, hasta ~2,5 MB
  try{const C=S.cache||{},ids=[];const add=i=>{if(i&&Array.isArray(C[i])&&!ids.includes(i))ids.push(i)};(S.favs||[]).forEach(x=>{add(x.id);const b=S.valt&&S.valt[x.id];if(b)add(b.id)});(S.vhist||[]).forEach(x=>add(x.id));if(S.lastVid)add(S.lastVid.id);
    const tc={};let n=0;for(const i of ids){const js=JSON.stringify(C[i]);if(n+js.length>2.5e6)break;tc[i]=C[i];n+=js.length}o.cache=tc}catch(e){}
  return o}
function syncUnion(m,loc,cl){cl=cl||{};try{
  const ob=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
  m.cache=Object.assign({},ob(cl.cache),ob(S.cache),ob(m.cache));
  ['exq','exsaved','trans','src','off','resume','vlv','gstats','daily'].forEach(k=>{if(loc[k]||cl[k])m[k]=Object.assign({},ob(cl[k]),ob(loc[k]),ob(m[k]))});
  ['vhist','favs','wrhist','rdsaved','vlog','folders'].forEach(k=>{const A=Array.isArray(m[k])?m[k]:[],ids=new Set(A.map(x=>x&&(x.id||JSON.stringify(x))));const add=[...(Array.isArray(loc[k])?loc[k]:[]),...(Array.isArray(cl[k])?cl[k]:[])].filter(x=>{if(!x)return false;const i=x.id||JSON.stringify(x);if(ids.has(i))return false;ids.add(i);return true});if(A.length||add.length)m[k]=A.concat(add)});
  [ob(loc.daily),ob(cl.daily)].forEach(D=>Object.keys(D).forEach(d=>{const x=D[d],y=m.daily[d];if(x&&(!y||(x.sec||0)>(y.sec||0)))m.daily[d]=x}));
  m.cls=clsMerge(cl.cls,S.cls);m.ue=ueMerge(cl.ue,S.ue);m.spk=spMerge(cl.spk,S.spk);m.wdoc=S.wdoc||cl.wdoc;{const a=ob(cl.wes),b=ob(S.wes);m.wes=weMerge(a,b)}m.rsk=rxMerge(cl.rsk,S.rsk);m.rm=rmMerge(cl.rm,S.rm);SF_MERGE.forEach(f=>{try{f(m,cl,S)}catch(e){console.warn('unión',e)}});{const LA=ob(loc.L),LB=ob(cl.L),LM=ob(m.L);m.L=Object.assign({},LA,LB,LM);Object.keys(m.L).forEach(k=>{const a=ob(LA[k]),b=ob(LB[k]);if(!LA[k]||!LB[k])return;m.L[k]=Object.assign({},ob(m.L[k]),{vocab:Object.assign({},ob(a.vocab),ob(b.vocab),ob(ob(m.L[k]).vocab))});const ph=[...(ob(m.L[k]).phrases||[]),...(a.phrases||[]),...(b.phrases||[])],s=new Set();m.L[k].phrases=ph.filter(x=>{const i=x&&(x.t+'|'+(x.vid||''));if(!x||s.has(i))return false;s.add(i);return true})})}
  if(Array.isArray(m.vhist))m.vhist.sort((a,b)=>(b.ts||0)-(a.ts||0));
}catch(e){console.warn(e)}return m}
const AC_ERR={'auth/invalid-email':'El correo no es válido.','auth/user-not-found':'No existe una cuenta con ese correo.','auth/wrong-password':'Contraseña incorrecta.','auth/invalid-credential':'Correo o contraseña incorrectos.','auth/email-already-in-use':'Ya existe una cuenta con ese correo: usa “Entrar”.','auth/weak-password':'La contraseña debe tener al menos 6 caracteres.','auth/popup-closed-by-user':'Cerraste la ventana de Google.','auth/unauthorized-domain':'Este dominio no está autorizado en Firebase (Authentication → Settings → Authorized domains).','auth/network-request-failed':'Sin conexión. Inténtalo otra vez.','auth/operation-not-allowed':'Ese método de acceso no está activado en Firebase.','auth/too-many-requests':'Demasiados intentos. Espera unos minutos.','auth/missing-password':'Escribe tu contraseña.'};
function acErr(e){ACC.msg='⚠ '+(AC_ERR[e&&e.code]||((e&&e.message)||'Error'));renderAcct()}
async function fbInit(){
  if(ACC.fb||!FB_CFG)return ACC.fb;
  const [app,auth,fs]=await Promise.all([import(FBB+'firebase-app.js'),import(FBB+'firebase-auth.js'),import(FBB+'firebase-firestore.js')]);
  const a=app.initializeApp(FB_CFG);
  ACC.fb={auth,fs,A:auth.getAuth(a),D:fs.getFirestore(a)};
  try{await auth.setPersistence(ACC.fb.A,auth.browserLocalPersistence)}catch(e){}
  auth.getRedirectResult(ACC.fb.A).then(r=>{let p=false;try{p=sessionStorage.getItem('sfRedir')==='1';sessionStorage.removeItem('sfRedir')}catch(x){}if(p&&!r&&!ACC.fb.A.currentUser){ACC.msg='⚠ Google no pudo terminar el inicio en esta app instalada. Abre la página en Chrome o Safari y entra desde ahí, o entra con correo y contraseña (créala en tu PC: Perfil → Cuenta).';renderAcct();try{toast('⚠ No se completó el inicio con Google')}catch(x){}}}).catch(acErr);
  auth.onAuthStateChanged(ACC.fb.A,u=>{ACC.user=u;renderAcct();if(u)syncNow(true)});
  return ACC.fb;
}
// Inicio con Google: siempre por ventana (popup). La redirección falla en celulares modernos (github.io ≠ firebaseapp.com).
function gSignIn(onOk,onMsg){
  const go=f=>{const p=new f.auth.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});
    return f.auth.signInWithPopup(f.A,p).then(r=>{onOk&&onOk(r);return r}).catch(e=>{const c=e&&e.code||'';
      if(/popup-blocked/.test(c))onMsg('⚠ Tu navegador bloqueó la ventana de Google. Permite ventanas emergentes para este sitio y vuelve a tocar el botón, o entra con correo y contraseña.');
      else if(/operation-not-supported|web-storage-unsupported/.test(c)){try{sessionStorage.setItem('sfRedir','1')}catch(x){}onMsg('⏳ Abriendo Google…');return f.auth.signInWithRedirect(f.A,p)}
      else if(/popup-closed|cancelled-popup/.test(c))onMsg('Cerraste la ventana de Google antes de terminar. Vuelve a intentarlo.');
      else onMsg('⚠ '+(AC_ERR[c]||e.message||'Error'))})};
  // si Firebase ya está cargado, abrimos la ventana en el mismo toque (si no, el navegador la bloquea)
  if(ACC.fb)return go(ACC.fb);return fbInit().then(go).catch(e=>onMsg('⚠ No se pudo cargar el inicio de sesión. Revisa tu conexión.'))}
// Google Identity Services: lista de cuentas dentro de la app (también en la app instalada). Luego entramos a Firebase con ese token.
const GIS={p:null,ok:false,cid:null};
async function gisCid(){try{let c=localStorage.getItem('sf_gcid');if(c)return c;
  const r=await fetch('https://identitytoolkit.googleapis.com/v1/accounts:createAuthUri?key='+FB_CFG.apiKey,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({providerId:'google.com',continueUri:'https://'+FB_CFG.authDomain+'/__/auth/handler'})});
  const j=await r.json(),m=/[?&]client_id=([^&]+)/.exec(j.authUri||'');if(m){c=decodeURIComponent(m[1]);try{localStorage.setItem('sf_gcid',c)}catch(e){}return c}}catch(e){console.warn('gisCid',e)}return null}
function gisLoad(){if(GIS.p)return GIS.p;GIS.p=new Promise(async res=>{const cid=await gisCid();if(!cid)return res(false);GIS.cid=cid;
  const go=()=>{try{google.accounts.id.initialize({client_id:cid,callback:gisCb,use_fedcm_for_prompt:true,use_fedcm_for_button:true,itp_support:true,context:'signin',ux_mode:'popup',cancel_on_tap_outside:true});GIS.ok=true;res(true)}catch(e){console.warn(e);res(false)}};
  if(window.google&&google.accounts&&google.accounts.id)return go();
  const sc=document.createElement('script');sc.src='https://accounts.google.com/gsi/client';sc.async=true;sc.onload=go;sc.onerror=()=>res(false);document.head.appendChild(sc)});return GIS.p}
async function gisCb(r){try{ACC.msg='⏳ Entrando…';renderAcct();const f=await fbInit();await f.auth.signInWithCredential(f.A,f.auth.GoogleAuthProvider.credential(r.credential));ACC.msg='';renderAcct();toast('✅ Sesión iniciada. Sincronizando tu progreso…');try{if(!$('onb').classList.contains('hide'))obEnd('home')}catch(e){}}
  catch(e){ACC.msg='⚠ '+(AC_ERR[e&&e.code]||(e&&e.message)||'No se pudo entrar');renderAcct()}}
function gisBtn(id,w){const el=$(id);if(!el)return;if(!GIS.ok){gisLoad().then(ok=>{if(ok)gisBtn(id,w)});return}
  try{el.innerHTML='';google.accounts.id.renderButton(el,{type:'standard',theme:'filled_black',size:'large',shape:'pill',text:'continue_with',logo_alignment:'center',width:Math.min(w||340,el.clientWidth||340),locale:'es'});el.parentNode.querySelectorAll('.gfb').forEach(x=>x.classList.add('hide'))}catch(e){console.warn(e)}}
function acGoogle(){ACC.msg='⏳ Abriendo Google…';renderAcct();gSignIn(()=>{ACC.msg='';renderAcct()},m=>{ACC.msg=m;renderAcct()})}
async function acLinkPw(){const u=ACC.user,pw=($('ac-npw')||{}).value||'';if(!u||!ACC.fb)return;if(pw.length<6){ACC.msg='⚠ La contraseña debe tener al menos 6 caracteres.';renderAcct();return}
  try{const f=ACC.fb,cred=f.auth.EmailAuthProvider.credential(u.email,pw);await f.auth.linkWithCredential(u,cred);await u.reload();ACC.user=f.A.currentUser;ACC.msg='✅ Listo. En el celular u otro dispositivo entra con '+u.email+' y esa contraseña: es la misma cuenta.'}
  catch(e){const c=e.code||'';ACC.msg=c==='auth/requires-recent-login'?'⚠ Por seguridad, cierra sesión, vuelve a entrar con Google y crea la contraseña enseguida.':c==='auth/provider-already-linked'||c==='auth/credential-already-in-use'||c==='auth/email-already-in-use'?'✔ Esta cuenta ya tiene contraseña. Úsala para entrar en el celular (o toca «Olvidé mi contraseña» allí).':c==='auth/operation-not-allowed'?'⚠ El inicio con correo y contraseña no está activado en Firebase (dueño: Authentication → Sign-in method → Correo/contraseña).':'⚠ '+(AC_ERR[c]||e.message)}
  renderAcct()}
async function acEmail(create){
  const em=($('ac-em').value||'').trim(),pw=$('ac-pw').value||'';
  if(!em){ACC.msg='⚠ Escribe tu correo.';renderAcct();return}
  try{const f=await fbInit();ACC.msg='⏳ '+(create?'Creando tu cuenta…':'Entrando…');renderAcct();
    if(create)await f.auth.createUserWithEmailAndPassword(f.A,em,pw);else await f.auth.signInWithEmailAndPassword(f.A,em,pw);ACC.msg='';
  }catch(e){acErr(e)}
}
async function acReset(){
  const em=($('ac-em').value||'').trim();if(!em){ACC.msg='⚠ Escribe tu correo arriba y vuelve a tocar “Olvidé mi contraseña”.';renderAcct();return}
  try{const f=await fbInit();await f.auth.sendPasswordResetEmail(f.A,em);ACC.msg='📧 Te enviamos un correo para cambiar la contraseña.';renderAcct()}catch(e){acErr(e)}
}
async function acSwitch(){
  if(!ACC.fb)return;try{await syncPush()}catch(e){}
  try{await ACC.fb.auth.signOut(ACC.fb.A)}catch(e){}
  S._syncU='';persistNow();ACC.msg='Elige la otra cuenta…';renderAcct();acGoogle();
}
async function acOut(){
  if(!ACC.fb)return;try{await syncPush()}catch(e){}
  await ACC.fb.auth.signOut(ACC.fb.A);S._syncU='';persistNow();ACC.msg='Sesión cerrada. Tus datos siguen guardados en este dispositivo.';renderAcct();
}
const CH=300000;
async function cloudGet(){
  const {fs,D}=ACC.fb,uid=ACC.user.uid,m=await fs.getDoc(fs.doc(D,'sf',uid));
  if(!m.exists())return null;const md=m.data(),n=md.n||0;
  const ps=await Promise.all(Array.from({length:n},(_,i)=>fs.getDoc(fs.doc(D,'sf',uid,'p',String(i)))));
  try{return {t:md.t||0,n,data:JSON.parse(ps.map(x=>(x.data()||{}).d||'').join(''))}}catch(e){return null}
}
async function syncPush(oldN){
  if(!ACC.user||!ACC.fb)return;await idbReady;
  const {fs,D}=ACC.fb,uid=ACC.user.uid,js=JSON.stringify(syncPayload()),parts=[];
  for(let i=0;i<js.length;i+=CH)parts.push(js.slice(i,i+CH));
  const b=fs.writeBatch(D),t=Date.now();
  parts.forEach((d,i)=>b.set(fs.doc(D,'sf',uid,'p',String(i)),{d}));
  for(let i=parts.length;i<(oldN||0);i++)b.delete(fs.doc(D,'sf',uid,'p',String(i)));
  b.set(fs.doc(D,'sf',uid),{n:parts.length,t,words:Object.keys(S.vocab||{}).length,email:ACC.user.email||''});
  await b.commit();S._syncT=t;S._syncU=uid;await persistNow();renderAcct();
}
function hasData(o){return !!o&&(Object.keys(o.vocab||{}).length||((o.stats||{}).xp||0)>0||Object.keys((o.course||{}).done||{}).length)}
function mergeData(loc,cl,locNewer){
  const a=locNewer?cl:loc,b=locNewer?loc:cl,o=Object.assign({},a,b);
  o.vocab=Object.assign({},a.vocab||{},b.vocab||{});
  o.stats=Object.assign({},a.stats||{},b.stats||{});['xp','streak','best'].forEach(k=>{const v=Math.max(+(a.stats||{})[k]||0,+(b.stats||{})[k]||0);if(v)o.stats[k]=v});
  const ca=(a.course||{}).done||{},cb=(b.course||{}).done||{},done={};
  new Set([...Object.keys(ca),...Object.keys(cb)]).forEach(l=>{const x=ca[l]||{},y=cb[l]||{},d={};new Set([...Object.keys(x),...Object.keys(y)]).forEach(u=>d[u]=Math.max(x[u]||0,y[u]||0));done[l]=d});
  o.course=Object.assign({},a.course||{},b.course||{},{done});
  const ga=a.gstats||{},gb=b.gstats||{};o.gstats=Object.assign({},ga,gb);Object.keys(ga).forEach(k=>{if(gb[k]&&(ga[k].n||0)>(gb[k].n||0))o.gstats[k]=ga[k]});
  o.daily=Object.assign({},a.daily||{},b.daily||{});
  if(Array.isArray(a.phrases)||Array.isArray(b.phrases)){const seen=new Set();o.phrases=[...(b.phrases||[]),...(a.phrases||[])].filter(x=>{const k=JSON.stringify(x);if(seen.has(k))return false;seen.add(k);return true})}
  return o;
}
/* si el otro dispositivo quedó en otro idioma, pone sus datos en el idioma de aquí antes de unir (no mezcla vocabularios) */
function syncLang(d,to){try{const fr=d&&TLS[d.tl]?d.tl:'en';if(!d||fr===to)return d;d.L=d.L||{};const sn={};TL_KEYS.forEach(k=>{if(d[k]!==undefined)sn[k]=d[k];delete d[k]});d.L[fr]=sn;const nx=d.L[to]||{};TL_KEYS.forEach(k=>{if(nx[k]!==undefined)d[k]=JSON.parse(JSON.stringify(nx[k]))});d.tl=to}catch(e){console.warn(e)}return d}
/* lo que está abierto en pantalla no se reemplaza a mitad de la actividad */
function syncLive(){const o={},s=window._sec;if(s==='reading'){o.rd=S.rd;o.ex=S.ex}if(s==='writing')o.wr=S.wr;if(s==='learn')o.course=S.course;return o}
function syncRelink(){try{const f=it=>{const r=it.k==='w'?S.vocab[it.r.w]:S.phrases.find(p=>p.t===it.r.t);return r?{k:it.k,r}:it};if(RV.seen)RV.seen=new Set([...RV.seen].map(r=>f({k:r.w?'w':'p',r}).r));RV.list=RV.list.map(f)}catch(e){}}
function syncPaint(){try{const s=window._sec||'home',a=document.activeElement;if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))return;if(s==='home')renderHome();else if(s==='progress')show('progress');else if(s==='vocab'&&(vtab==='words'||vtab==='phrases'||(vtab==='cls'&&!CL.q&&!CL.form&&!CL.edit)))renderVocab()}catch(e){console.warn(e)}}
async function syncNow(auto){
  if(!ACC.user||ACC.busy)return;ACC.busy=true;renderAcct();
  try{
    await idbReady;const cl=await cloudGet(),uid=ACC.user.uid;
    if(!cl){await syncPush();if(!auto)toast('☁ Tus datos se subieron a tu cuenta');return}
    const dirty=(S._mt||0)>(S._syncT||0)||S._syncU!==uid;
    if(cl.t<=(S._syncT||0)&&S._syncU===uid){if(dirty)await syncPush(cl.n);else if(!auto)toast('☁ Todo está al día');return}
    ['gkey','apikey','aikey','owner','wcap'].forEach(k=>{try{delete cl.data[k]}catch(e){}});
    syncLang(cl.data,TL());const loc=syncPayload(),before=JSON.stringify(loc);
    if(S._syncU&&S._syncU!==uid&&hasData(loc)&&hasData(cl.data)){
      if(confirm('Este dispositivo tenía el progreso de OTRA cuenta.\n\nAceptar = usar solo el progreso de esta cuenta (el de la otra queda guardado en su cuenta).\nCancelar = combinar los dos.')){
        const keep={};['gkey','apikey','aikey','owner','worker','theme','color'].forEach(k=>{if(S[k]!==undefined)keep[k]=S[k]});
        Object.keys(S).forEach(k=>{if(!SYNC_SKIP.has(k))delete S[k]});Object.assign(S,JSON.parse(JSON.stringify(DEF)),cl.data,keep);sNorm();IDB.last={};
        await syncPush(cl.n);toast('☁ Cuenta cargada');setTimeout(()=>location.reload(),700);return}}
    const merged=syncUnion(!hasData(loc)?Object.assign({},cl.data):(!dirty?Object.assign({},loc,cl.data):mergeData(loc,cl.data,(S._mt||0)>cl.t)),dirty?loc:{},cl.data);
    const busy=auto?syncLive():{};Object.assign(S,merged,busy);sNorm();if(auto)syncRelink();IDB.last={};
    await syncPush(cl.n);
    const changed=JSON.stringify(syncPayload())!==before;
    if(changed&&auto){syncPaint();toast('☁ Progreso de tu cuenta actualizado')}
    else if(changed){toast('☁ Progreso de tu cuenta cargado');setTimeout(()=>location.reload(),700)}
    else if(!auto)toast('☁ Sincronizado');
  }catch(e){ACC.msg='⚠ No se pudo sincronizar: '+(e.code==='permission-denied'?'revisa las reglas de Firestore.':(e.message||e));console.warn(e)}
  finally{ACC.busy=false;renderAcct()}
}
function acSched(){if(!ACC.user||ACC.t)return;ACC.t=setTimeout(()=>{ACC.t=0;syncPush().catch(()=>{})},15000)}
window.addEventListener('pagehide',()=>{try{if(ACC.user&&(S._mt||0)>(S._syncT||0))syncPush().catch(()=>{})}catch(e){}});
document.addEventListener('visibilitychange',()=>{
  if(!ACC.user)return;
  if(document.hidden){if((S._mt||0)>(S._syncT||0)){clearTimeout(ACC.t);ACC.t=0;syncPush().catch(()=>{})}}
  else if(Date.now()-ACC.chk>60000){ACC.chk=Date.now();syncNow(true)}
});
const GSVG='<svg width="20" height="20" viewBox="0 0 48 48" style="vertical-align:middle"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
function renderAcct(){
  const el=$('acct');if(!el)return;
  const m=ACC.msg?'<p class="msg" style="margin:10px 0 0;text-align:center">'+esc(ACC.msg)+'</p>':'';
  let h='<div class="sheet acbox" style="margin-bottom:12px">';
  if(!FB_CFG){h+='<p class="msg">Las cuentas no están activadas.</p>'}
  else if(!ACC.user){
    h+='<div style="text-align:center;padding:6px 4px"><div style="font-size:1.25rem;font-weight:800;margin-bottom:6px">Crea tu cuenta o inicia sesión</div><p class="msg" style="margin:0 0 16px">Tu progreso se guarda en tu cuenta de Google y lo ves igual en el celular y en la PC.</p>'+
      '<div id="gis-acct" style="display:flex;justify-content:center;min-height:44px"></div>'+
      '<button class="gfb" onclick="acGoogle()" style="width:100%;max-width:340px;margin:0 auto;display:flex;align-items:center;justify-content:center;gap:10px;padding:12px 18px;border-radius:999px;background:#111;border:1px solid #555;color:#fff;font-weight:700;font-size:1rem">'+GSVG+' Continuar con Google</button>'+
      '<p class="msg" style="font-size:.75rem;margin:14px 0 0">Solo usamos tu nombre y correo para guardar tu progreso. <a href="#" style="color:var(--mu)" onclick="event.preventDefault();acGoogle()">¿No abre? Probar otra forma</a></p></div>';
  }else{
    const u=ACC.user,t=S._syncT?new Date(S._syncT).toLocaleString():'—';
    h+='<div class="row" style="align-items:center;margin:0">'+(u.photoURL?'<img src="'+esc(u.photoURL)+'" alt="" referrerpolicy="no-referrer" style="width:44px;height:44px;border-radius:50%">':'<span style="font-size:2rem">👤</span>')+'<div class="grow" style="min-width:0"><b class="ell" style="display:block">'+esc(u.displayName||u.email||'Tu cuenta')+'</b><span class="msg ell" style="display:block">'+esc(u.email||'')+'</span></div><span title="Conectada" style="color:var(--g);font-weight:700">● Conectada</span></div>'+
      '<p class="msg" style="margin:10px 0">'+(ACC.busy?'⏳ Sincronizando…':'☁ Tu progreso se guarda solo en esta cuenta. Última sincronización: '+esc(t))+'</p>'+
      '<div class="row" style="margin:0"><button class="on" onclick="syncNow(false)"'+(ACC.busy?' disabled':'')+'>☁ Sincronizar ahora</button><button onclick="acOut()">Cerrar sesión</button></div>';
  }
  el.innerHTML=h+m+'</div>';
  if(FB_CFG&&!ACC.user)setTimeout(()=>gisBtn('gis-acct',340),0);
}
idbReady.then(()=>{if(FB_CFG){setTimeout(()=>fbInit().catch(e=>console.warn('Firebase',e)),200);setTimeout(()=>gisLoad(),600)}});



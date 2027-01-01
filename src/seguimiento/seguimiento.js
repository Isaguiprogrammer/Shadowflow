/* ==== módulo:seguimiento ==== */
/* ---- tiempo de práctica activa: total del día y por habilidad ----
   Otra sección puede avisar que tiene una práctica abierta con SG_SRC.push(()=>({sk:'listening',long:0})||null) */
const SG={act:0,n:0,dirty:0,med:new Set(),ev:{}},SG_SRC=window.SG_SRC=[],SG_SK=['speaking','writing','reading','listening','grammar','vocab'],SG_NM={speaking:'Speaking',writing:'Writing',reading:'Reading',listening:'Listening',grammar:'Gramática',vocab:'Vocabulario'};
const SG_BY={speak:'speaking',writing:'writing',reading:'reading',study:'listening',search:'listening',learn:'grammar',use:'grammar',vocab:'vocab'},SG_PT={reading:'reading',use:'grammar',listening:'listening',writing:'writing'};
const sgSks=()=>TL()==='en'?SG_SK:SG_SK.filter(k=>k!=='speaking');
['keydown','pointerdown','input','wheel','touchmove'].forEach(e=>document.addEventListener(e,()=>{SG.act=Date.now()},{capture:true,passive:true}));
document.addEventListener('selectionchange',()=>{const s=getSelection();if(s&&!s.isCollapsed)SG.act=Date.now()});
/* todo audio o video que se pone en marcha, esté o no en la página */
{const p=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){SG.med.add(this);return p.apply(this,arguments)};document.addEventListener('play',e=>{if(e.target instanceof HTMLMediaElement)SG.med.add(e.target)},true)}
function sgSound(){let on=false;SG.med.forEach(m=>{if(m.paused||m.ended)SG.med.delete(m);else if(!m.muted)on=true});if(on)return true;
  if(TTS.playing||LT.playing||LS.fb&&LS.fb.playing||RS.say)return true;
  return !!(window._sec==='study'&&cur&&cur.type==='yt'&&ytp&&ytp.getPlayerState&&ytp.getPlayerState()===1)}
const sgUe=R=>UE.back||R.a&&(((UE.d||{})[R.lv]||{}).w||[]).includes(R.a)?'writing':['pv','co','wf'].includes(R.mix||R.a&&ueCat(R.a.id))?'vocab':'grammar';
/* pantalla de práctica abierta: {sk, long:1 si hay un texto largo}. Menús, listas, Inicio, Perfil y Ajustes no cuentan */
function sgOpen(){const s=window._sec||'home',v=(sk,long)=>({sk,long});for(const f of SG_SRC){let r=null;try{r=f()}catch(e){}if(r&&SG_NM[r.sk])return r}
  if(s==='speak')return SP.v!=='home'?v('speaking'):null;
  if(s==='reading'){if(window._v==='listening')return S.ex.name||(S.ex.qs||[]).length?v('listening'):null;if(window._rmst||RX.r)return v('reading',1);return S.rdview==='main'&&S.rd.story&&!$('r-text').classList.contains('hide')?v('reading',1):null}
  if(s==='writing'){const w=S.wrv||'free';return w==='free'||w==='task'||w==='path'&&PA.id||w==='esq'&&WE.v!=='home'?v('writing'):null}
  if(s==='use')return UE.r&&UE.v!=='home'?v(sgUe(UE.r)):null;
  if(s==='pt')return PT.view==='run'?v(SG_PT[PT.skill]||'grammar',PT.skill==='reading'):null;
  if(s==='learn')return G&&G.host==='course'?v('vocab'):LX&&LX.kind!=='hub'?v('grammar'):null;
  if(s==='vocab')return vtab==='review'&&RV.list[RV.i]||vtab==='games'&&G&&G.on||vtab==='tutor'?v('vocab'):null;
  if(s==='study')return cur?v('listening'):null;
  if(s==='search')return S.lsview==='path'&&(LS.cur||document.querySelector('#ls-path input,#ls-path textarea,#ls-path audio'))?v('listening'):null;
  return null}
/* habilidad que se practica en este segundo, o null */
function sgNow(){const o=$('onb');if(o&&!o.classList.contains('hide'))return null;
  if(SP.x&&SP.x.st!=='err'&&SP.x.st!=='end')return 'speaking';
  const w=sgOpen();if(w&&Date.now()-SG.act<(w.long?90:60)*1000)return w.sk;
  if(sgSound())return w?w.sk:window._v==='listening'?'listening':SG_BY[window._sec]||null;return null}
function sgTick(){if(document.hidden)return;let sk=null;try{sk=sgNow()}catch(e){}if(!sk)return;
  const k=dayKey(),d=S.daily[k]=S.daily[k]||{sec:0,xp:0,n:0};d.sec=(d.sec||0)+1;d.sk=d.sk||{};d.sk[sk]=(d.sk[sk]||0)+1;SG.dirty=1;
  if(S.goalDay!==k&&d.sec>=(S.goal||10)*60){S.goalDay=k;save();toast('🎯 Meta diaria cumplida: '+(S.goal||10)+' minutos hoy');confetti(140);sfx('win')}
  /* el progreso ligero se guarda cada 20 s; todo lo demás y la nube, cada minuto */
  if(++SG.n%60===0)save();else if(SG.n%20===0)sgKeep()}
/* guardado inmediato y sin esperas: sirve cuando la app se está cerrando */
function sgKeep(){if(!IDB.failed&&!IDB.loaded)return false;try{S._mt=Date.now();localStorage.setItem(KEY,JSON.stringify(IDB.ok&&IDB.loaded?lightS():S));SG.dirty=0;return true}catch(e){return false}}
{const _s=save;save=function(){SG.dirty=1;return _s.apply(this,arguments)};const _p=persistNow;persistNow=function(){const r=_p.apply(this,arguments);Promise.resolve(r).then(ok=>{if(ok)SG.dirty=0}).catch(()=>{});return r}}
const sgBye=()=>{try{spdKeep(1)}catch(e){}if(SG.dirty)sgKeep()};
window.addEventListener('pagehide',sgBye);document.addEventListener('visibilitychange',()=>{if(document.hidden)sgBye();else try{spdMic()}catch(e){}});
setInterval(()=>{try{spdKeep()}catch(e){}sgTick()},1000);
/* el mismo día en dos equipos: se queda lo mayor de cada habilidad y el total nunca es menor que su suma */
function sgDay(a,b){if(!a||!b)return a||b;const mx=(x,y)=>{const o=Object.assign({},x);Object.entries(y||{}).forEach(([k,v])=>{o[k]=typeof v==='number'?Math.max(+o[k]||0,v):o[k]??v});return o},o=mx(a,b);
  if(a.by||b.by)o.by=mx(a.by,b.by);if(a.sk||b.sk){o.sk=mx(a.sk,b.sk);o.sec=Math.max(o.sec||0,Object.values(o.sk).reduce((s,x)=>s+(+x||0),0))}return o}
SF_MERGE.push((m,nube,local)=>{const A=(nube||{}).daily||{},B=(local||{}).daily||{};m.daily=m.daily||{};new Set([...Object.keys(A),...Object.keys(B)]).forEach(k=>{m.daily[k]=sgDay(sgDay(A[k],B[k]),m.daily[k])});
  const L=new Map();[(nube||{}).nts,(local||{}).nts].forEach(z=>(Array.isArray(z)?z:[]).forEach(x=>{if(x&&x.d)L.set(x.d+x.sk+x.id,x)}));m.nts=[...L.values()].sort((x,y)=>x.d-y.d).slice(-600)});

/* ---- aviso único al terminar cada actividad con resultado ---- */
const sgEmit=(sk,pct,pass,id,t)=>sfDone({sk,pct:Math.max(0,Math.min(100,Math.round(+pct||0))),pass:!!pass,id:String(id),t:String(t||'')});
document.addEventListener('sf:done',e=>{const d=e.detail||{};if(!SG_NM[d.sk]||d.pct===null)return;if(!Array.isArray(S.nts))S.nts=[];S.nts.push({d:Date.now(),sk:d.sk,p:Math.round(+d.pct||0),ok:d.pass?1:0,id:String(d.id||'').slice(0,60),t:String(d.t||'').slice(0,80)});if(S.nts.length>600)S.nts=S.nts.slice(-600);save()});
/* nota de una conversación hablada: {p, ok} cuando ya tiene la que le corresponde */
function sgSpN(r){if(r.rs){const R=r.rs,d=rsBest(R);if(!d||!R.ai&&!r.er)return null;const C=R.tg?rsChk(d,R.tg,r.lv):[],off=R.ai&&R.ai.off,ck=C.length?100*C.filter(c=>c[1]).length/C.length:0;
    if(R.m==='ret')return R.n==null?null:{p:R.n,ok:R.n>=70};if(R.m==='pod')return {p:Math.min(100,d.v/60*100),ok:d.v>=60&&!off};if(R.m==='v3')return {p:off?0:ck,ok:R.rd.length>1&&ck>=70&&!off};return {p:off?0:ck,ok:rsOk(r)}}
  if(r.few)return null;if(r.ex)return r.ex.res?{p:r.ex.res.total,ok:r.ex.m==='e'?r.ex.res.pass:r.ex.res.total>=OK_N}:null;if(r.em)return r.em.res?{p:r.em.res.n,ok:r.em.res.n>=OK_N&&!r.em.res.sh}:null;
  const pf=r.pf||r.gl;if(pf)return pf.res?{p:pf.res.total,ok:r.tk?r.tk.done:pf.res.pass}:null;const n=r.ev?prSc(r):null;return n==null||isNaN(n)?null:{p:n,ok:n>=60}}
function sgSpEnd(id){const r=spS().h.find(x=>x.id===id);if(!r||r.sfd)return;const N=sgSpN(r);if(!N)return;r.sfd=1;delete r.sus;spdDrop(id);save();sgEmit('speaking',N.p,N.ok,'sp:'+id,r.t)}
{const w=f=>async function(id){SG.ev[id]=(SG.ev[id]||0)+1;try{return await f.apply(this,arguments)}finally{if(!--SG.ev[id]){delete SG.ev[id];try{sgSpEnd(id)}catch(e){console.warn(e)}}}};spEval=w(spEval);esEval=w(esEval);xmEval=w(xmEval)}
{const _f=rmGrade;rmGrade=function(){const t=rmGet(RM.id),b=t&&rmAt().s,r=_f.apply(this,arguments);if(t&&b!==3&&rmAt().s===3){const x=rmPct(rmAt(),t);sgEmit('reading',x.pct,x.pass,'rm:'+t.id,t.title)}return r}}
{const _f=rdGrade;rdGrade=function(){const b=S.rd.graded,r=_f.apply(this,arguments),st=S.rd.story;if(!b&&S.rd.graded&&st){const n=st.questions.length,p=100*st.questions.filter((q,i)=>S.rd.answers[i]===q.answer).length/n,P=st.path;sgEmit('reading',p,p>=(P&&P.exam?80:70),'rd:'+(P?P.lv+':'+(P.exam?'x':P.i):st.id||st.title),st.title)}return r}}
{const _f=rxEnd;rxEnd=function(){const R=RX.r,b=R.end,r=_f.apply(this,arguments);if(!b&&R.end)sgEmit('reading',R.p,R.p>=60,'rx:'+R.k+R.i,R.t.t);return r};const _d=rxDrawS;rxDrawS=function(){const R=RX.r,b=R.end,r=_d.apply(this,arguments);if(!b&&R.end&&R.L.length){const p=100*R.ok/R.L.length;sgEmit('reading',p,p>=70,'rx:'+R.ty,(RX_SK.find(k=>k[0]===R.ty)||[])[2])}return r}}
{const _f=wrSaveAnalysis;wrSaveAnalysis=function(A){const P=S.wr.path,r=_f.apply(this,arguments);sgEmit('writing',A.total*5,A.total>=wpPass(P&&P.exam),P?'wp:'+P.lv+':'+(P.exam?'x':P.i):'wr:'+(S.wr.type||'free'),P?(P.exam?'Examen final '+P.lv:'Tarea '+(P.i+1)+' · '+P.lv):S.wr.type);return r}}
{const _f=paCheck;paCheck=async function(){const lv=paLv(),p=paP(),s=p&&paS(lv,p.id),b=s&&(s.h[0]||{}).id,r=await _f.apply(this,arguments),a=s&&s.h[0];if(a&&a.id!==b)sgEmit('writing',a.n,a.n>=OK_N,'pa:'+lv+':'+p.id,p.t);return r}}
{const _f=esEnd;esEnd=async function(){const T=SP.tx,b=T&&T.res,r=await _f.apply(this,arguments);if(T&&!b&&T.res)sgEmit('writing',T.res.n,T.res.n>=OK_N,'we:'+weK(T)+':'+T.em.ro,T.ti);return r}}
{const _f=lxFinish;lxFinish=function(){const L=LX,b=L&&L.res,r=_f.apply(this,arguments);if(L&&!b&&L.res){const s=L.res.score;if(L.kind==='lesson')sgEmit('grammar',s,s>=70,'lx:'+L.id+':'+L.step,(lxT(L.id)||{}).t);else sgEmit('grammar',s,s>=(L.kind==='exam'?60:70),L.kind==='exam'?'lxx:'+L.lv:'lxrev',L.kind==='exam'?'Examen '+L.lv:'Repaso')}return r}}
{const _f=exGrade;exGrade=function(){const L=LX,b=L.res2,r=_f.apply(this,arguments);if(!b&&L.res2)sgEmit('grammar',L.res2.score,L.res2.score>=EX_PASS,'ex2:'+L.lv,'Examen '+L.lv);return r}}
{const _f=mexFinish;mexFinish=function(){const L=LX,b=L.res,r=_f.apply(this,arguments);if(!b&&L.res)sgEmit('grammar',L.res.tot,L.res.tot>=MON_PASS,'mex:'+L.lv+':'+(L.m+1),'Examen del mes '+(L.m+1)+' · '+L.lv);return r}}
{const _f=ueNext;ueNext=function(){const R=UE.r,b=R.st,r=_f.apply(this,arguments);if(b!=='end'&&R.st==='end'){const p=100*R.ok/R.qs.length;sgEmit(sgUe(R),p,p>=70,'ue:'+(R.a?R.a.id:R.mix||(R.own?'own':'rev')),R.a?R.a.t:R.mix?UE_CT.find(x=>x[0]===R.mix)[1]:'Repaso de errores')}return r};
 const _x=ueFinish;ueFinish=function(){const R=UE.r,b=R.st,r=_x.apply(this,arguments);if(b!=='end'&&R.st==='end')sgEmit('grammar',R.sc.p,R.sc.p>=60,'uet:'+R.lv+':'+R.i,R.t.t);return r}}
{const _f=gEnd;gEnd=function(){const g=G,b=g&&g.done,r=_f.apply(this,arguments);if(g&&!b&&g.done&&g.host!=='course'){const h=S.ghist[0]||{};sgEmit('vocab',h.pct,h.pct>=70,'g:'+g.id,g.g&&g.g.n)}return r};const _c=cStepDone;cStepDone=function(p){const g=G,r=_c.apply(this,arguments);sgEmit('vocab',p,p>=60,'cur:'+g.lv+':'+g.u+':'+g.step,'Unidad '+(g.u+1)+' · '+g.lv);return r}}
{const _s=rvStart;rvStart=function(){RV.sfd=0;return _s.apply(this,arguments)};const _f=renderReview;renderReview=function(){const r=_f.apply(this,arguments);if(RV.done&&RV.list.length&&!RV.list[RV.i]&&!RV.sfd){RV.sfd=1;const p=100*RV.ok/RV.done;sgEmit('vocab',p,p>=70,'rv:'+RV.mode,'Repaso de vocabulario')}return r}}
{const _f=lsCheck;lsCheck=function(){const C=LS.cur,b=C&&C.done,r=_f.apply(this,arguments);if(C&&!b&&C.done){const p=100*C.t.qs.filter((q,i)=>lsOk(C,i)).length/C.t.qs.length;sgEmit('listening',p,p>=70,'ls:'+C.lv+':'+C.i,C.t.title)}return r}}
{const _f=exCheck;exCheck=function(){const b=S.ex.checked,r=_f.apply(this,arguments);if(!b&&S.ex.checked){const q=S.ex.qs,p=100*q.filter((x,i)=>exOk(x,S.ex.ans[i])).length/q.length;sgEmit('listening',p,p>=70,'ex:'+S.ex.name,S.ex.name||'Audio local')}return r}}

/* ---- conversación hablada que se corta: borrador en este equipo (texto, nunca audio) y «sin terminar» ----
   sf_voz:<id> = borrador mientras hablas · sf_vozs:<id> = lo necesario para continuarla */
const SPD='sf_voz:',SPC='sf_vozs:',spdGet=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}},spdKeys=p=>{const o=[];try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith(p))o.push(k)}}catch(e){}return o};
const spdSaid=x=>(x.tr||[]).some(t=>t.r==='u'&&t.t&&t.t.trim()),spdDrop=id=>{try{localStorage.removeItem(SPC+id)}catch(e){}};
function spdSnap(X){const x={};['id','ty','ic','t','lv','words','ks','ex','em','lg','pf','gl','rs','q','t0','sec','vt','mode','pz','rmax','rm','ut','pi','fin','parts','tr','from'].forEach(k=>{if(X[k]!==undefined)x[k]=X[k]});if(X.ss)x.ss=Object.assign({},X.ss,{T:0});if(X.ks)x.xt=SP.xt;return {up:Date.now(),el:Date.now()-X.t0,x}}
/* cada turno, y como mucho cada 3 s mientras sale el texto */
function spdKeep(now){const X=SP.x;if(!X||X.st==='end'||!spdSaid(X))return;const z=X.tr[X.tr.length-1],a=X.tr.length+'|'+X.st+'|'+X.pi,b=z.t.length+a,t=Date.now();if(!now&&(b===X.dkb||a===X.dka&&t-(X.dkt||0)<3000))return;X.dka=a;X.dkb=b;X.dkt=t;try{localStorage.setItem(SPD+X.id,JSON.stringify(spdSnap(X)))}catch(e){}}
/* solo una pestaña habla a la vez: así otra pestaña no toma por cortada una conversación que sigue */
{const _b=spBegin;spBegin=function(){const o=SP.x,r=_b.apply(this,arguments),X=SP.x;if(X&&X!==o&&navigator.locks)try{navigator.locks.request('sf-voz',{mode:'shared'},()=>new Promise(k=>{if(X.st==='end')k();X.lkr=k})).catch(()=>{})}catch(e){}return r};
 const _k=spKill;spKill=function(X){const r=_k.apply(this,arguments);if(X.lkr)X.lkr();return r};
 const _s=spStore;spStore=function(X){const r=_s.apply(this,arguments);if(r&&X.from){const o=spS().h.find(h=>h.id===X.from);if(o&&o!==r){o.del=1;delete o.sus}spdDrop(X.from)}SG.dirty=1;if(sgKeep()||!r)try{localStorage.removeItem(SPD+X.id)}catch(e){}return r};
 /* salir sin terminar también se puede continuar */
 const _q=spQuit;spQuit=function(){const X=SP.x,d=X&&spdSaid(X)?spdSnap(X):null,r=_q.apply(this,arguments);if(d)spdMark(d);return r}}
const spdCan=x=>!x.fin&&!x.rs&&x.ty!=='ctl'&&!(x.ex&&x.ex.m==='e');
function spdMark(d){const r=spS().h.find(h=>h.id===d.x.id);if(!r||r.del)return;r.sus=1;if(spdCan(d.x)){spdKeys(SPC).forEach(k=>localStorage.removeItem(k));try{localStorage.setItem(SPC+r.id,JSON.stringify(d))}catch(e){}}save()}
/* al volver: lo que ya habías dicho entra en «Mis conversaciones» */
async function spdRec(){if(SP.x||SG.rec)return;const K=spdKeys(SPD);if(!K.length)return;SG.rec=1;let n=null;try{
    if(navigator.locks&&navigator.locks.query){const q=await navigator.locks.query();if((q.held||[]).some(l=>l.name==='sf-voz'))return}
    for(const k of K){const d=spdGet(k),x=d&&d.x;if(!navigator.locks&&d&&Date.now()-d.up<9e4){setTimeout(spdRec,95e3);continue}if(!x||!spdSaid(x)||spS().h.some(h=>h.id===x.id)){localStorage.removeItem(k);continue}
      await spLoad();if(SP.x)return;const X=Object.assign({aud:[],an:0,amax:1,words:[],vt:0,sec:0,pz:0,rmax:0},JSON.parse(JSON.stringify(x)));if(X.ss&&!(X.ss.T=tkT(X.ss.lv,X.ss.ti)))delete X.ss;X.t0=Date.now()-d.el;const r=spStore(X);if(r){r.ts=x.t0;r.dur=Math.round(d.el/1000);spdMark(d);n=r}}
  }catch(e){console.warn('borrador',e)}finally{SG.rec=0}
  if(n){save();toast('Tu conversación «'+n.t+'» se cortó: la guardé para que la continúes');if(window._sec==='home')renderHome();else if(window._sec==='speak'&&SP.v==='home')renderSpeak()}}
idbReady.then(()=>setTimeout(()=>{spdKeys(SPC).forEach(k=>{const r=spS().h.find(h=>SPC+h.id===k);if(r&&(r.del||!r.sus))spdDrop(r.id)});spdRec()},700));window.addEventListener('online',()=>spdRec());
const spdLast=()=>spH().find(r=>r.sus&&!r.few&&Date.now()-r.ts<3*864e5&&!sgSpN(r));
function spdOpen(id){SP.sid=id;SP.v='res';show('speak')}
/* vuelve a entrar con lo ya conversado, igual que cuando se cae la conexión */
async function spdGo(id){const d=spdGet(SPC+id),x=d&&d.x;if(!x||SP.x)return;if(!hasG()){toast('La IA no está disponible ahora. Tu conversación sigue guardada');return}try{await spLoad()}catch(e){toast('No se pudo cargar. Revisa tu conexión');return}if(SP.x)return;
  const P=x.parts[x.pi];if(P.sys){P.sys+='\n\nConversation so far:\n'+x.tr.filter(t=>t.r!=='p'&&t.t).slice(-16).map(t=>(t.r==='u'?'Student: ':'You: ')+t.t.trim()).join('\n');P.hist='';P.rec=1;P.kick='The connection was interrupted. Continue naturally from where you stopped.'}
  if(x.ss)x.ss.T=tkT(x.ss.lv,x.ss.ti);if(x.xt)SP.xt=x.xt;if(window._sec!=='speak')show('speak');
  spBegin({ty:x.ty,ic:x.ic,t:x.t,lv:x.lv,words:x.words,ks:x.ks,ss:x.ss,ex:x.ex,em:x.em,lg:x.lg,pf:x.pf,q:x.q,gl:x.gl,parts:x.parts});const X=SP.x;if(!X)return;
  Object.assign(X,{gl:x.gl,parts:x.parts,pi:x.pi||0,tr:x.tr.filter(t=>t.t&&t.t.trim()),sec:x.sec||0,vt:x.mode==='live'?x.vt||0:x.sec||0,pz:x.pz||0,rmax:x.rmax||0,ut:x.ut||0,t0:Date.now()-d.el,from:id});spUi(X,1)}
/* si una llamada se quedó con el micrófono, se dice en vez de esperar en silencio */
function spdMic(){const X=SP.x;if(!X||!X.ms||X.st==='err'||X.mode!=='live')return;const T=X.ms.getAudioTracks();if(T.length&&T.every(t=>t.readyState==='ended')){X.st='err';X.err='Otra app usó el micrófono y la conversación se cortó. Lo que hablaste está guardado: puedes ver tu nota o salir y continuarla después.';spDraw()}}
{const _t=spTop;spTop=function(r){if(!r.sus||r.few||SP.ev===r.id||sgSpN(r))return _t.apply(this,arguments);const U=r.tr.filter(t=>t.r==='u').length,go=spdGet(SPC+r.id);
  return '<section class="rt"><h3>Se cortó antes de terminar</h3><p>Guardé '+(U===1?'tu respuesta':'tus '+U+' respuestas')+(go?'. Puedes seguir donde ibas o ver tu nota con lo que ya dijiste.':'. Puedes ver tu nota con lo que ya dijiste.')+(r.er?' '+esc(r.er):'')+'</p><div class="rt-b">'+(go?'<button class="on" onclick="spdGo(\''+r.id+'\')">🎙 Continuar</button>':'')+'<button class="'+(go?'':'on')+'" onclick="spEval(\''+r.id+'\')">✨ Calcular mi nota</button></div></section>'};
 const _h=spHome;spHome=function(){let h=_h.apply(this,arguments);const r=spdLast(),t=spS().tab||'esq';if(!r||(r.ty==='free'||r.ty==='sit'?'lib':r.pf?'ret':r.ex?'exa':r.rs?'rst':'esq')!==t)return h;const i=h.indexOf('</p>',h.indexOf('class="tk-ds"'))+4;
  return h.slice(0,i)+'<button class="ue-it sg-sus" onclick="spdOpen(\''+r.id+'\')"><span class="ue-ic">🎙</span><span class="ue-tx"><b>'+esc(r.t)+'</b><small>Se quedó sin terminar el '+esc(clDate(r.ts,{day:'numeric',month:'short'}))+'</small></span><span class="ue-p mid">Sin terminar</span></button>'+h.slice(i)}}

/* ---- lo que quedó a medias, para «Para hoy» ---- */
const sgRec=t=>Date.now()-(t||0)<14*864e5,sgHome=p=>{p.then(()=>{if(window._sec==='home')renderHome()}).catch(()=>{})};
HOY_SRC.push(()=>{const r=TL()==='en'&&spdLast();return r?{k:'sg-voz',sk:'speaking',ic:'🎙',t:'Termina tu conversación',s:r.t,w:95,go:()=>spdOpen(r.id)}:null},
 ()=>{const h=TL()==='en'&&weH().find(h=>!h.res&&sgRec(h.up||h.ts)&&(h.dr||(h.L||[]).some(m=>m.r==='u')));return h?{k:'sg-chat',sk:'writing',ic:'💬',t:'Sigue tu conversación escrita',s:h.ti,w:92,go:()=>{show('writing');wrView('esq');spLoad().then(()=>weOpen(h.id)).catch(()=>toast('No se pudo cargar. Revisa tu conexión'))}}:null},
 ()=>{if(TL()!=='en')return null;const A=rmS().at,k=Object.keys(A).filter(k=>{const a=A[k];return a&&a.s<3&&sgRec(a.d)&&(a.s>1||(a.w||[]).some(x=>x&&x.trim())||Object.keys(a.a||{}).length)}).sort((x,y)=>(A[y].d||0)-(A[x].d||0))[0];if(!k)return null;const [id,m]=k.split('|'),t=rmGet(id);if(!t){if(RM.d)return null;if(!SG.rl){SG.rl=1;sgHome(rmLoad())}}
   return {k:'sg-read',sk:'reading',ic:'📖',t:'Termina tu lectura',s:(t?t.title:'Texto a medias')+(m==='l'?' · Level Check':''),w:91,go:()=>{S.rdview='path';show('reading');rmOpen(id,m)}}},
 ()=>{const V=lxS().sv||{},x=Object.keys(V).filter(id=>{const l=V[id].lx||{};return lxT(id)&&sgRec(V[id].t)&&(l.ci>0||l.step!=='learn')}).sort((a,b)=>V[b].t-V[a].t)[0];return x?{k:'sg-clase',sk:'grammar',ic:'📘',t:'Sigue tu clase',s:lxT(x).t+' · '+lxSvDesc(V[x]),w:90,go:()=>{show('learn');lxResume(x)}}:null});

/* ---- Perfil → Estadísticas ---- */
/* últimas notas de una habilidad, en %: lo registrado al terminar y, antes de eso, lo que ya estaba guardado */
function sgNotes(sk,full){const N=(Array.isArray(S.nts)?S.nts:[]).filter(x=>x.sk===sk),d0=N.length?N[0].d:Infinity,rd=l=>S.hist.rd.filter(x=>(x.kind==='listening')===l).map(x=>({d:x.d,p:x.ok/(x.n||5)*100}));let O=[];
  if(sk==='writing')O=S.hist.wr.map(x=>({d:x.d,p:x.total*5})).concat(weH().filter(h=>h.res).map(h=>({d:h.up||h.ts,p:h.res.n})));
  if(sk==='reading')O=rd(false);if(sk==='listening')O=rd(true).concat(Object.values(S.lsp||{}).flatMap(L=>Object.values(L||{}).map(x=>({d:x.d,p:x.last}))));
  if(sk==='speaking')O=spH().filter(r=>!r.sfd).map(r=>{let n=null;try{n=sgSpN(r)}catch(e){}return n&&{d:r.ts,p:n.p}}).filter(Boolean);
  if(sk==='grammar')O=(lxS().ex||[]).map(x=>({d:x.d,p:x.score}));if(sk==='vocab')O=(S.ghist||[]).map(x=>({d:x.ts,p:x.pct}));
  const A=O.filter(x=>x.d&&x.d<d0-5000&&x.p!=null&&!isNaN(x.p)).sort((a,b)=>a.d-b.d).concat(N);return full?A:A.slice(-6).map(x=>Math.round(x.p))}
function sgTime(n){const o={sec:0};SG_SK.forEach(k=>o[k]=0);for(let i=0;i<n;i++){const d=S.daily[dayKey(Date.now()-i*864e5)]||{};o.sec+=d.sec||0;SG_SK.forEach(k=>o[k]+=((d.sk||{})[k]||0))}return o}
function sgActs(by){const o={};Object.keys(by).forEach(k=>{const s=SG_BY[k];if(s)o[s]=(o[s]||0)+by[k]});return o}
const sgMin=s=>s>0&&s<60?'<1 min':Math.round(s/60)+' min';
function sgWeek(){const W=plWeekStats(),T=sgTime(7),A=sgActs(W.by),K=sgSks(),mx=Math.max(1,...K.map(k=>T[k])),old=T.sec-SG_SK.reduce((a,k)=>a+T[k],0);
  const df=(a,b)=>b>0&&a!==b?'<small>'+(a>b?'▲ ':'▼ ')+Math.abs(Math.round((a-b)/b*100))+' %</small>':'',tl=(v,k,s)=>'<div><b>'+v+'</b><span>'+k+(s?' '+s:'')+'</span></div>';
  return '<div class="sheet sg-c"><h2 class="sg-h">Últimos 7 días</h2><div class="sg-t">'+tl(W.c.min+' min','de práctica',df(W.c.min,W.p.min))+tl(W.c.act+' de 7','días practicados')+tl(W.c.goalD+' de 7','días con meta')+tl(W.c.n,W.c.n===1?'actividad':'actividades',df(W.c.n,W.p.n))+tl(W.c.xp,'XP ganado',df(W.c.xp,W.p.xp))+tl(W.c.best+' min','mejor día')+'</div>'+(W.p.min||W.p.xp?'<p class="msg">Las flechas comparan con los 7 días anteriores.</p>':'')+
   '<h3 class="sg-h">Tiempo por habilidad</h3>'+K.map(k=>'<div class="sg-r"><span>'+SG_NM[k]+(A[k]?'<small>'+A[k]+(A[k]===1?' actividad':' actividades')+'</small>':'')+'</span><div class="ue-bar"><i style="width:'+Math.round(T[k]/mx*100)+'%"></i></div><b>'+sgMin(T[k])+'</b></div>').join('')+(old>=60?'<p class="msg">Otros '+Math.round(old/60)+' min son de antes de separar el tiempo por habilidad.</p>':'')+
   '<h3 class="sg-h">Para avanzar</h3><ul class="sg-l">'+plAdvice(W).map(x=>'<li>'+x+'</li>').join('')+'</ul></div>'}
function sgScores(){const K=sgSks();return '<div class="sheet"><div class="sh">Últimas notas</div>'+K.map(k=>{const N=sgNotes(k);return '<div class="sg-r"><span>'+SG_NM[k]+'</span><div class="sg-n">'+(N.length?N.map(n=>'<i class="'+(n>=70?'ok':'')+'">'+n+'</i>').join(''):'Sin notas aún')+'</div><b>'+(N.length?Math.round(N.reduce((a,b)=>a+b,0)/N.length/5)+'/20':'—')+'</b></div>'}).join('')+'<p class="msg">En porcentaje, de la más antigua a la más reciente. A la derecha, el promedio.</p></div>'}
/* ==== fin módulo:seguimiento ==== */


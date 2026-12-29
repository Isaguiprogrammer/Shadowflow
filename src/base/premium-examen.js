/* ===================== v32: marca, entrada, prueba de 5, límites y examen ===================== */
/* ---------- pantalla de entrada ---------- */
try{const h=$('hlogo');if(h)h.innerHTML=SF_MARK(34)}catch(e){}


/* ---------- bienvenida: prueba de nivel de 5 preguntas que se adapta ---------- */
const OB_TT=['mc','lis','chip','ord','mc'];
function obPool(){const P={};GRAM.forEach(t=>{if(!['A1','A2','B1','B2','C1'].includes(t.lv))return;const p=P[t.lv]=P[t.lv]||{mc:[],ord:[],lis:[]};
  t.q.forEach(q=>{if(q[0]==='mc'&&q[2].length>=3&&q[2].length<=4&&/_{2,}/.test(q[1]))p.mc.push(q);else if(q[0]==='ord'&&lxTok(q[1]).length>=4&&lxTok(q[1]).length<=9)p.ord.push(q);else if(q[0]==='lis'&&/escuchaste/i.test(q[2]))p.lis.push(q)})});return P}
function obTestStart(){const P=obPool(),st=['A1','A2','B1','B2','C1'].filter(l=>P[l]&&P[l].mc.length>4&&P[l].ord.length>3);if(!st.length)return bvLvl('A1');let li=st.indexOf(S.onb.self||'A2');if(li<0)li=0;
  OBT={P,st,li,n:5,k:0,ok:0,used:new Set(),log:[],pick:null,fb:null,t0:Date.now()};obNextQ();obTKeep();obTo('test')}
/* si se recarga a mitad, la prueba sigue en la misma pregunta */
function obTKeep(){if(BV.re||!OBT)return;const {P,used,...o}=OBT;S.onb.t=JSON.parse(JSON.stringify(Object.assign(o,{used:[...used]})))}
function bvTestBack(){if(OBT)return true;if(OBK==='res')return !!S.onb.placed;const t=S.onb.t;if(!t||!t.q)return false;OBT=Object.assign({},t,{P:obPool(),used:new Set(t.used||[])});return true}
function obTake(arr){const a=arr.filter(q=>!OBT.used.has(q[1]));const q=a[Math.floor(Math.random()*a.length)]||arr[0];OBT.used.add(q[1]);return q}
function obNextQ(){const lv=OBT.st[OBT.li],ty=OB_TT[OBT.k]||'mc',P=OBT.P[lv];OBT.pick=null;OBT.fb=null;
  if(ty==='ord'&&P.ord.length){const q=obTake(P.ord),tk=lxTok(q[1]);OBT.q={ty,lv,en:q[1],es:q[2],pool:bvMix(tk).map((w,i)=>({w,i,used:0})),built:[]};return}
  if(ty==='lis'){if(P.lis.length){const q=obTake(P.lis),ord=obShuf(q[3].map((x,i)=>i));OBT.q={ty,lv,audio:q[1],opts:ord.map(i=>q[3][i]),ans:ord.indexOf(q[4]),why:q[5]}}
    else{const a=obShuf(P.ord).slice(0,3);a.forEach(q=>OBT.used.add(q[1]));OBT.q={ty,lv,audio:a[0][1]+'.',opts:obShuf(a.map(q=>q[1]+'.')),why:''};OBT.q.ans=OBT.q.opts.indexOf(a[0][1]+'.')}
    setTimeout(()=>{if(OBK==='test'&&bvOn()&&OBT.q.audio)try{say(OBT.q.audio)}catch(e){}},400);return}
  const q=obTake(P.mc),ord=obShuf(q[2].map((x,i)=>i));OBT.q={ty:ty==='chip'?'chip':'mc',lv,stem:q[1],opts:ord.map(i=>q[2][i]),ans:ord.indexOf(q[3]),why:q[4]}}
function obTestHtml(){const q=OBT.q,fb=OBT.fb,t=bvH({mc:'¿Cuál completa la frase?',lis:'¿Qué escuchaste?',chip:'¿Cuál completa la frase?',ord:'Ponla en orden'}[q.ty],q.ty==='ord'?'«'+esc(q.es)+'»':'Pregunta '+(OBT.k+1)+' de '+OBT.n);let h=t;
  if(q.ty==='lis')h+=bvAud('say(OBT.q.audio)')+bvQOpts(q.opts,q.ans,OBT.pick,fb,'obTPick',1);
  else if(q.ty==='ord')h+=bvBuilt(q.built,q.pool,fb,'obTUnb','obTBld');
  else h+='<p class="bv-ph" lang="'+bvCode()+'">'+bvBlank(q.stem,q.opts[q.ans],fb)+'</p>'+bvQOpts(q.opts,q.ans,OBT.pick,fb,'obTPick',1);
  if(fb){const sol=q.ty==='ord'?q.en:q.opts[q.ans];h+=bvFb(fb.ok,fb.ok?['Bien.','Eso es.','Exacto.','Así es.','Bien.'][OBT.k%5]:'Era «'+esc(sol)+'».',esc(q.why||''),'obAfter()')}
  else h+=bvFoot('<button class="bv-2" onclick="obSkipQ()">Esta no la sé</button>');
  return h}
function obTPick(i){OBT.pick=i;obCheck()}
function obTBld(i){const t=OBT.q.pool.find(x=>x.i===i);t.used=1;OBT.q.built.push(t);if(OBT.q.built.length===OBT.q.pool.length)return obCheck();renderOb()}
function obTUnb(j){const t=OBT.q.built.splice(j,1)[0];t.used=0;renderOb()}
function obSkipQ(){if(OBT.q.ty==='ord'){OBT.q.built=[]}else OBT.pick=-1;obCheck()}
function obCheck(){const q=OBT.q;let ok;if(q.ty==='ord')ok=lxNorm(q.built.map(t=>t.w).join(' '))===lxNorm(q.en);else ok=OBT.pick===q.ans;
  OBT.fb={ok};OBT.log.push([OBT.li,ok]);if(ok)OBT.ok++;obTKeep();bvKeep();try{sfx(ok?'ok':'tap')}catch(e){}renderOb();bvSay(ok?'Correcto':'La respuesta era otra')}
function obAfter(){const ok=OBT.fb.ok;OBT.k++;OBT.li=Math.max(0,Math.min(OBT.st.length-1,OBT.li+(ok?1:-1)));bvStop();
  if(OBT.k>=OBT.n){const good=OBT.log.filter(x=>x[1]).map(x=>x[0]);let r=good.length?Math.max(...good):0;
    const bad=OBT.log.filter(x=>!x[1]&&x[0]<=r).length;if(good.length&&bad>=2)r=Math.max(0,r-1);
    const L=OBT.st[r];OBT.res=L;/* cinco preguntas no bastan para dar un C2 */setLevel(L);S.onb.placed=L;S.onb.self='';delete S.onb.t;delete S.onb.sk;try{sfx('ok')}catch(e){}return obTo('res')}
  obNextQ();obTKeep();renderOb();bvKeep()}

/* ---------- plan gratis vs Premium ---------- */
const PREMIUM_LIMITS=true; // false = todo libre para todos (pruebas)
const FREE_N={A1:5,A2:5,B1:5,Habla:2},FREE_EX=['A1','A2'],FREE_VID=3;
function isPrem(){return !PREMIUM_LIMITS||(!S.simFree&&(!!S.premium||isOwner()))}
function lxFree(t){if(!t||isPrem())return true;return GRAM.filter(x=>x.lv===t.lv).indexOf(t)<(FREE_N[t.lv]||0)}
function lxLvLocked(l){return !isPrem()&&!FREE_N[l]}
function lxExLocked(l){return !isPrem()&&!FREE_EX.includes(l)}
function vidGate(id){if(isPrem())return true;S.vidU=S.vidU||[];if(S.vidU.includes(id))return true;
  if(S.vidU.length<FREE_VID){S.vidU.push(id);save();const left=FREE_VID-S.vidU.length;toast(left?'🎬 Video gratis: te quedan '+left+' de '+FREE_VID:'🎬 Este es tu último video gratis');return true}
  pwShow('videos');return false}
function pwShow(lv){let el=$('pw');if(!el){el=document.createElement('div');el.id='pw';document.body.appendChild(el)}
  const why=lv==='videos'?'Ya usaste tus '+FREE_VID+' videos gratis.':lv==='exam'?'Este examen es parte de Premium.':lv&&lv!=='Habla'?'Las clases de '+esc(lv)+' que siguen son parte de Premium.':'Esta clase es parte de Premium.';
  const F=[['cap','Las '+GRAM.length+' clases de A1 a C2','Pizarra, práctica, prueba y casos reales'],['spark','B1, B2, C1 y C2 completos','Lo que piden Cambridge, IELTS y las empresas'],['check','Exámenes de todos los niveles','Con lectura, audio y revisión de errores'],['head','Videos y audios sin límite','Con subtítulos que siguen la voz'],['pen','Writing y Reading con IA','Corrección y textos nuevos cuando quieras'],['cards','Sin anuncios','Solo tú y el inglés']];
  el.innerHTML='<div class="pw-bg" onclick="pwHide()"></div><div class="pw-card"><button class="og-ico pw-x" onclick="pwHide()">'+ic('x')+'</button><div class="pw-top">'+SF_MARK(64,true)+'<div><span class="pw-badge">PREMIUM</span><h2>Desbloquea todo ShadowFlow</h2><p class="msg">'+why+' Gratis tienes: 5 clases de A1, 5 de A2, 3 de B1, los exámenes A1–A2 y '+FREE_VID+' videos.</p></div></div>'
   +'<div class="pw-feat">'+F.map(f=>'<div><span class="hm-ti" style="--c:var(--a)">'+ic(f[0],18)+'</span><div><b>'+f[1]+'</b><small>'+f[2]+'</small></div></div>').join('')+'</div>'
   +'<div class="pw-plans"><button class="pw-plan" onclick="pwPick(this)"><b>Mensual</b><span class="pw-pr">US$ 4.99</span><small>al mes</small></button><button class="pw-plan on" onclick="pwPick(this)"><i class="pw-best">Ahorra 33%</i><b>Anual</b><span class="pw-pr">US$ 39.99</span><small>US$ 3.33 al mes</small></button></div>'
   +'<button class="og-cta" disabled>Muy pronto</button><p class="msg pw-note">Vista previa: los pagos todavía no están activos. Precios de ejemplo.</p><button class="og-sec" onclick="pwHide()">Seguir con el plan gratis</button></div>';
  el.classList.add('on');document.body.classList.add('obopen')}

/* ---------- examen v2: 6 partes, lectura y audio, navegación libre y revisión ---------- */
const EX_PASS=70,EX_MIN=40;
const EX_PN=[['Opción múltiple','Elige la palabra o frase correcta.'],['Huecos abiertos','Escribe UNA palabra o expresión en cada hueco.'],['Corrige el error','Toca la parte incorrecta de cada frase.'],['Transformación','Completa la segunda frase con la palabra clave, sin cambiarla.'],['Comprensión lectora','Lee el texto y responde.'],['Comprensión auditiva','Escucha el audio (máximo 2 veces) y responde.']];
function lxExamStart(lv){if(lxExLocked(lv))return pwShow('exam');const g=lxS();g.svx=g.svx||{};if(g.svx[lv]){LX=JSON.parse(JSON.stringify(g.svx[lv]));LX.t0=Date.now()-(LX.el||0);exTimer();renderLearn();return}
  const ix=LX_ALL.indexOf(lv),pool=GRAM.filter(t=>t.lv===lv||(ix>0&&t.lv===LX_ALL[ix-1])),items=[];pool.forEach(t=>t.q.forEach((q,i)=>items.push({tid:t.id,i,q,own:t.lv===lv})));
  const used=new Set(),pick=(ty,n)=>{const r=shuffle(items.filter(x=>x.q[0]===ty&&!used.has(x))).sort((a,b)=>b.own-a.own+(Math.random()-.5)*0.9).slice(0,n);r.forEach(x=>used.add(x));return r};
  if(window._tlx&&TLPACK){const tid=(pool[0]||GRAM[0]).id;['mc','gap','fix'].forEach(k=>(TLPACK[k]||[]).forEach((q,i)=>items.push({tid,i:900+i,q,own:true})))}
  let P=[pick('mc',10),pick('gap',8),pick('fix',5),pick('tr',4)];if(P[3].length<4)P[3]=P[3].concat(pick('gap',4-P[3].length));
  const X=window._tlx?(TLPACK&&TLPACK.read.txt?{read:[TLPACK.read],lis:[TLPACK.lis]}:null):(EXR[lv]||EXR.B1),rd=X?X.read[Math.floor(Math.random()*X.read.length)]:{t:'',txt:'',q:[]},ls=X?X.lis[Math.floor(Math.random()*X.lis.length)]:{t:'',txt:'',q:[]};
  const it=[];P.forEach((a,p)=>a.forEach(x=>it.push({p,ty:x.q[0],q:x.q,tid:x.tid,i:x.i})));
  rd.q.forEach(q=>it.push({p:4,ty:'rq',q}));ls.q.forEach(q=>it.push({p:5,ty:'lq',q}));if(!it.length){toast('Aún no hay suficientes ejercicios para este examen.');return}
  LX={kind:'ex2',lv,it,rd:{t:rd.t,txt:rd.txt},ls:{t:ls.t,txt:ls.txt},a:{},fl:{},k:0,t0:Date.now(),plays:0,conf:0};exTimer();renderLearn();window.scrollTo({top:0})}
function exTimer(){clearInterval(lxTimer);lxTimer=setInterval(()=>{if(!LX||LX.kind!=='ex2'||LX.res2)return clearInterval(lxTimer);const left=EX_MIN*60-Math.floor((Date.now()-LX.t0)/1000),e=$('ex-time');if(e){e.textContent=fmt(Math.max(0,left));e.classList.toggle('hot',left<120)}if(left<=0){clearInterval(lxTimer);exGrade()}},1000)}
function exDone(k){const v=LX.a[k];return v!=null&&v!==''}
function exHtml(){const L=LX,x=L.it[L.k],n=L.it.length,ans=L.a[L.k],left=EX_MIN*60-Math.floor((Date.now()-L.t0)/1000),done=Object.keys(L.a).filter(k=>exDone(k)).length;
  let h='<div class="lx-wrap ex2"><div class="lx-top"><button onclick="exQuit()" title="Salir y guardar"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="grow"><b>🎯 Examen '+L.lv+'</b> <span class="msg">· '+done+'/'+n+' respondidas</span></div><span class="ex-time" id="ex-time">'+fmt(Math.max(0,left))+'</span><button class="og-cta ex-sub" onclick="exAsk()">Entregar</button></div>';
  h+='<div class="ex-parts">'+EX_PN.map((pn,p)=>{const ks=L.it.map((y,i)=>y.p===p?i:-1).filter(i=>i>=0);if(!ks.length)return '';return '<div class="ex-pt'+(x.p===p?' on':'')+'"><small>Parte '+(p+1)+'</small><div class="ex-nums">'+ks.map(i=>'<button class="'+(i===L.k?'cur ':'')+(exDone(i)?'ok ':'')+(L.fl[i]?'fl':'')+'" onclick="exGo('+i+')">'+(i+1)+'</button>').join('')+'</div></div>'}).join('')+'</div>';
  h+='<div class="ex-card"><div class="lx-kick">Parte '+(x.p+1)+' · '+EX_PN[x.p][0]+'</div><p class="msg" style="margin:2px 0 12px">'+EX_PN[x.p][1]+'</p>';
  if(x.ty==='rq')h+='<details class="ex-text" open><summary>📄 '+esc(L.rd.t)+'</summary><div>'+esc(L.rd.txt).replace(/\n/g,'<br>')+'</div></details>';
  if(x.ty==='lq')h+='<div class="ex-audio"><button class="og-pbig" '+(L.plays>=2?'disabled':'')+' onclick="exPlay()">'+ic('head',28)+'</button><div><b>'+esc(L.ls.t)+'</b><small>'+(L.plays>=2?'Ya escuchaste el audio 2 veces.':'Puedes escucharlo '+(2-L.plays)+' '+(2-L.plays===1?'vez':'veces')+' más.')+'</small></div></div>';
  const q=x.q;h+='<div class="ex-q"><span class="ex-n">'+(L.k+1)+'</span><div class="grow">';
  if(x.ty==='mc'||x.ty==='rq'||x.ty==='lq'){const stem=x.ty==='mc'?q[1]:q[0],opts=x.ty==='mc'?q[2]:q[1];h+='<div class="lx-stem">'+lxBlank(stem)+'</div><div class="ex-opts">'+opts.map((o,i)=>'<button class="'+(ans===i?'on':'')+'" onclick="exSet('+i+')"><span>'+'ABCD'[i]+'</span>'+esc(o)+'</button>').join('')+'</div>'}
  else if(x.ty==='gap')h+='<div class="lx-stem">'+esc(q[1]).replace(/_{2,}/,'<input id="ex-in" class="ex-in" autocomplete="off" autocapitalize="off" spellcheck="false" value="'+esc(ans||'')+'" oninput="exSet(this.value,1)">')+'</div>';
  else if(x.ty==='tr')h+='<div class="lx-orig">'+esc(q[1])+'</div><div class="lx-key">'+esc(q[2])+'</div><div class="lx-stem">'+esc(q[3]).replace(/_{2,}/,'<input id="ex-in" class="ex-in w" autocomplete="off" autocapitalize="off" spellcheck="false" value="'+esc(ans||'')+'" oninput="exSet(this.value,1)">')+'</div>';
  else if(x.ty==='fix')h+='<div class="ex-fix">'+q[1].split(/\s+/).map((w,i)=>'<button class="'+(ans===i?'on':'')+'" onclick="exSet('+i+')">'+esc(w)+'</button>').join('')+'</div>';
  h+='</div></div></div>';
  h+='<div class="row lx-nav ex-nav"><button onclick="exGo('+(L.k-1)+')"'+(L.k?'':' disabled')+'>◀ Anterior</button><button class="'+(L.fl[L.k]?'fl':'')+'" onclick="LX.fl[LX.k]=!LX.fl[LX.k];lxRender()">⚑ '+(L.fl[L.k]?'Marcada':'Revisar luego')+'</button><span class="grow"></span>'+(L.k<n-1?'<button class="og-cta hm-go" onclick="exGo('+(L.k+1)+')">'+(exDone(L.k)?'Siguiente':'Saltar')+' ▶</button>':'<button class="og-cta hm-go" onclick="exAsk()">Revisar y entregar</button>')+'</div>';
  if(L.conf){const miss=n-done,fl=Object.keys(L.fl).filter(k=>L.fl[k]).length;h+='<div class="ex-modal"><div class="ex-mc"><h3>¿Entregar el examen?</h3><p>'+(miss?'Te faltan <b>'+miss+'</b> pregunta'+(miss>1?'s':'')+' sin responder.':'Respondiste todas las preguntas.')+(fl?' Tienes <b>'+fl+'</b> marcada'+(fl>1?'s':'')+' para revisar.':'')+'</p><p class="msg">Necesitas '+EX_PASS+' % para aprobar.</p><div class="row"><button onclick="LX.conf=0;lxRender()">Seguir revisando</button><button class="og-cta hm-go" onclick="exGrade()">Entregar</button></div></div></div>'}
  return h+'</div>'}
function exSet(v,typed){LX.a[LX.k]=v;if(typed){const e=document.querySelector('.ex-q');return}try{sfx('tap')}catch(e){}lxRender()}
function exGo(k){if(k<0||k>=LX.it.length)return;LX.k=k;lxRender();const i=$('ex-in');if(i&&innerWidth>800)i.focus()}
function exPlay(){if(LX.plays>=2)return;LX.plays++;try{say(LX.ls.txt,.95)}catch(e){}lxRender()}
function exAsk(){LX.conf=1;lxRender()}
function exQuit(){if(LX&&LX.kind==='ex2'&&!LX.res2){const g=lxS();g.svx=g.svx||{};const c=JSON.parse(JSON.stringify(LX));c.el=Date.now()-LX.t0;c.conf=0;g.svx[LX.lv]=c;save();toast('💾 Examen guardado: puedes continuarlo luego')}clearInterval(lxTimer);LX=null;renderLearn()}
function exIsOk(x,a){const q=x.q;if(a==null||a==='')return false;
  if(x.ty==='mc')return a===q[3];if(x.ty==='rq'||x.ty==='lq')return a===q[2];
  if(x.ty==='gap'||x.ty==='tr'){const acc=(x.ty==='gap'?q[2]:q[4]).map(lxNorm),v=lxNorm(a);return acc.includes(v)||acc.includes(v.replace(/^(i|we|you|they|he|she|it) /,''))}
  if(x.ty==='fix'){const sp=lxFixSpan(q);return a>=sp[0]&&a<=sp[1]}return false}
function exGrade(){const L=LX;clearInterval(lxTimer);const res=L.it.map((x,k)=>exIsOk(x,L.a[k])),ok=res.filter(Boolean).length,score=Math.round(ok/L.it.length*100);
  const parts=EX_PN.map((_,p)=>{const ks=L.it.map((x,k)=>x.p===p?k:-1).filter(k=>k>=0);return ks.length?Math.round(ks.filter(k=>res[k]).length/ks.length*100):null});
  L.it.forEach((x,k)=>{if(!res[k]&&x.tid!=null)try{lxAddRev(x.tid,x.i)}catch(e){}});
  const g=lxS();g.ex.push({lv:L.lv,score,d:Date.now(),parts});g.ex=g.ex.slice(-60);if(g.svx)delete g.svx[L.lv];try{lxLog({k:'exam',lv:L.lv,s:score})}catch(e){}save();try{bumpStats(score)}catch(e){}
  L.res2={score,res,parts,sec:Math.floor((Date.now()-L.t0)/1000)};L.conf=0;if(score>=EX_PASS)try{confetti(140)}catch(e){};lxRender();window.scrollTo({top:0})}
function exAnsTxt(x,a){const q=x.q;if(a==null||a==='')return '<i>sin responder</i>';if(x.ty==='mc')return esc(q[2][a]);if(x.ty==='rq'||x.ty==='lq')return esc(q[1][a]);if(x.ty==='fix')return esc(q[1].split(/\s+/)[a]||'');return esc(a)}
function exSolTxt(x){const q=x.q;if(x.ty==='mc')return esc(q[1].replace(/_{2,}/,q[2][q[3]]));if(x.ty==='rq'||x.ty==='lq')return esc(q[1][q[2]]);if(x.ty==='gap')return esc(q[1].replace(/_{2,}/,q[2][0]).replace(/\s*\([^)]*\)/,''));if(x.ty==='tr')return esc(q[3].replace(/_{2,}/,q[4][0]));if(x.ty==='fix')return '<s>'+esc(q[2])+'</s> → <b>'+esc(q[3])+'</b>';return ''}
function exResHtml(){const L=LX,R=L.res2,s=R.score,pass=s>=EX_PASS,C=2*Math.PI*52,wrongT={};
  L.it.forEach((x,k)=>{if(!R.res[k]&&x.tid)wrongT[x.tid]=(wrongT[x.tid]||0)+1});
  let h='<div class="lx-wrap ex2"><div class="ex-res '+(pass?'ok':'no')+'"><svg width="128" height="128" class="ex-ring"><circle cx="64" cy="64" r="52" class="b"/><circle cx="64" cy="64" r="52" class="f" stroke-dasharray="'+C.toFixed(1)+'" stroke-dashoffset="'+(C*(1-s/100)).toFixed(1)+'"/></svg><div class="ex-rv"><b>'+s+'%</b><small>'+R.res.filter(Boolean).length+'/'+L.it.length+'</small></div>'
   +'<div class="grow"><div class="hm-k">Examen '+L.lv+' · '+fmt(R.sec)+'</div><h2>'+(s>=85?'🏆 ¡Aprobado con distinción!':pass?'✅ ¡Aprobado!':'📚 Aún no apruebas')+'</h2><p class="msg">'+(pass?'Superaste el '+EX_PASS+' % necesario.':'Necesitas '+EX_PASS+' % para aprobar. Te faltaron '+Math.max(1,Math.ceil(EX_PASS/100*L.it.length)-R.res.filter(Boolean).length)+' respuestas.')+' Tus errores ya están en el Repaso.</p></div></div>';
  h+='<div class="ex-bd">'+EX_PN.map((pn,p)=>R.parts[p]==null?'':'<div><span>'+(p+1)+'. '+pn[0]+'</span><div class="lx-bar"><i style="width:'+R.parts[p]+'%;background:'+(R.parts[p]>=70?'var(--g)':R.parts[p]>=50?'#fbbf24':'var(--r)')+'"></i></div><b>'+R.parts[p]+'%</b></div>').join('')+'</div>';
  const wt=Object.keys(wrongT).map(lxT).filter(Boolean);
  if(wt.length)h+='<div class="hm-sec in" style="margin-top:16px">Clases para repasar</div><div class="ex-rev">'+wt.map(t=>'<button onclick="lxOpen(\''+t.id+'\')"><span>'+t.ic+'</span><div class="grow"><b>'+esc(t.t)+'</b><small>'+t.lv+' · '+wrongT[t.id]+' error'+(wrongT[t.id]>1?'es':'')+'</small></div>▶</button>').join('')+'</div>';
  h+='<div class="hm-sec in" style="margin-top:16px">Revisión pregunta por pregunta</div><div class="ex-list">'+L.it.map((x,k)=>{const ok=R.res[k],q=x.q,stem=x.ty==='mc'?q[1]:x.ty==='gap'?q[1]:x.ty==='tr'?q[1]+' → '+q[3]:x.ty==='fix'?q[1]:q[0];const why=x.ty==='mc'?q[4]:x.ty==='gap'?q[3]:x.ty==='tr'?q[5]:x.ty==='fix'?q[4]:q[3];
    return '<details class="ex-it '+(ok?'ok':'no')+'"'+(ok?'':' open')+'><summary><span class="ex-n">'+(k+1)+'</span><span class="grow">'+esc(stem)+'</span>'+(ok?'✓':'✗')+'</summary><div class="ex-d"><div><small>Tu respuesta</small><span class="'+(ok?'g':'r')+'">'+exAnsTxt(x,L.a[k])+'</span></div>'+(ok?'':'<div><small>Correcto</small><span class="g">'+exSolTxt(x)+'</span></div>')+(why?'<p>💡 '+esc(why)+'</p>':'')+(x.tid&&lxT(x.tid)?'<button class="lx-link" onclick="lxOpen(\''+x.tid+'\')">Repasar la clase: '+esc(lxT(x.tid).t)+'</button>':'')+'</div></details>'}).join('')+'</div>';
  h+='<details class="ex-text"><summary>📄 Texto de la lectura</summary><div>'+esc(L.rd.txt).replace(/\n/g,'<br>')+'</div></details><details class="ex-text"><summary>🎧 Transcripción del audio</summary><div>'+esc(L.ls.txt)+'</div></details>';
  h+='<div class="row lx-nav"><button onclick="LX=null;lxExamStart(\''+L.lv+'\')">↺ Nuevo examen '+L.lv+'</button><span class="grow"></span><button class="og-cta hm-go" onclick="LX=null;renderLearn()">Terminar</button></div></div>';
  return h}
function lxFoldExam(l){const g=lxS(),hs=g.ex.filter(e=>e.lv===l).slice(-8).reverse(),r=lxLvStat(l).pct,lk=lxExLocked(l),sv=g.svx&&g.svx[l],best=hs.length?Math.max(...hs.map(e=>e.score)):0;
  let h='<div class="lf-hero ex"><div class="grow"><div class="hm-k">Examen final · '+l+'</div><h2>Simulacro tipo Cambridge</h2><p class="msg">6 partes: opción múltiple, huecos, corregir errores, transformaciones, <b>lectura</b> y <b>audio</b>. Unas 40 preguntas en '+EX_MIN+' minutos. Puedes saltar y volver a cualquier pregunta. Apruebas con <b>'+EX_PASS+' %</b> y al final ves cada error con su explicación.</p>'
   +'<div class="lf-pbar"><i style="width:'+r+'%"></i></div><small class="msg">Preparación del nivel: '+r+'%'+(best?' · Mejor nota: '+best+'%':'')+'</small></div><div class="ex-btns">'+(sv?'<button class="og-cta hm-go" onclick="lxExamStart(\''+l+'\')">▶ Continuar (pregunta '+(sv.k+1)+')</button><button class="og-sec" onclick="delete lxS().svx[\''+l+'\'];save();lxExamStart(\''+l+'\')">Empezar uno nuevo</button>':'<button class="og-cta hm-go" onclick="lxExamStart(\''+l+'\')">'+(lk?'🔒 ':'')+'Empezar examen</button>')+'</div></div>';
  h+='<div class="hm-sec in" style="margin-top:18px">Tus intentos</div>'+(hs.length?'<div class="lf-hist">'+hs.map(e=>'<div><b class="'+(e.score>=85?'g':e.score>=EX_PASS?'y':'r')+'">'+e.score+'%</b><span>'+new Date(e.d).toLocaleDateString('es',{day:'numeric',month:'short',year:'numeric'})+'</span><small>'+(e.score>=85?'Distinción':e.score>=EX_PASS?'Aprobado':'No aprobado')+'</small></div>').join('')+'</div>':'<p class="msg">Aún no has dado este examen.</p>');
  return h}



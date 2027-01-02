/* ==== prueba de nivel de la bienvenida, resultado y plan ====
   6 niveles, 5 preguntas en cada uno (content/nivel_en.json, dos juegos por nivel que se turnan). Con 3 de 5 se sube; con menos, termina.
   Saltar un nivel: «muy fácil» sigue con el siguiente (si ahí falla, se comprueba el que saltó) y «no entiendo nada» termina.
   En los demás idiomas las preguntas salen de los ejercicios de sus clases. A medias se guarda en S.onb.t; el resultado, en S.onb.tr; las tres recomendaciones, en S.onb.pl. */
const BQ_K=[['v','Vocabulario','cards'],['g','Gramática','check'],['l','Escucha','head'],['r','Lectura','book'],['c','Conversación','chat']],BQ_H={v:'¿Qué palabra completa la frase?',g:'¿Cuál completa la frase?',l:'Escucha y responde',r:'Lee y responde',c:'Te dicen esto'};
let BQ_D=null;
function obShuf(a){return a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1])}
const bqMix=q=>{const o=obShuf(q.o.map((x,i)=>i));return Object.assign({},q,{o:o.map(i=>q.o[i]),a:o.indexOf(q.a||0),x:q.x?o.map(i=>i?q.x[i-1]:''):null})};
/* preguntas de las clases: para los otros idiomas, o si el archivo no cargó */
function bqPool(l,n){const P=[],A=[];GRAM.filter(t=>t.lv===l).forEach(t=>(t.q||[]).forEach(q=>{if(q[0]==='mc'&&q[2].length>=3&&q[2].length<=4&&/_{2,}/.test(q[1]))P.push({k:'g',q:q[1],o:q[2],a:q[3],w:q[4]||''});else if(q[0]==='lis'&&/escuchaste/i.test(q[2])&&q[3].length>2)A.push({k:'l',t:q[1],q:'¿Qué escuchaste?',o:q[3],a:q[4],w:q[5]||'',z:1})}));
  const g=obShuf(P),a=obShuf(A).slice(0,1);return g.slice(0,n-a.length).concat(a).slice(0,n)}
function bqQs(l,s){return (TL()==='en'&&BQ_D?BQ_D.levels[l][s]:bqPool(l,5)).map(bqMix)}
async function bqStart(re){try{sfx('tap')}catch(e){}if(!re&&bqBack()&&Object.keys(OBT.R).length)return obTo('test');const k0=(BV_KN.find(x=>x[0]===S.onb.kn)||BV_KN[1])[1];
  if(TL()==='en'&&!BQ_D)try{BQ_D=await(await fetch('content/nivel_en.json?2')).json()}catch(e){BQ_D=null}
  if(!bvOn()||OBK!=='how')return;const L=bvLvs().filter(l=>TL()==='en'&&BQ_D||bqPool(l,5).length===5);if(!L.length){toast('No se pudo cargar la prueba. Revisa tu conexión.');return}
  S.onb.ts=S.onb.ts?0:1;const i0=Math.max(0,L.indexOf(k0)),sk={};L.slice(0,i0).forEach(l=>sk[l]='easy');OBT={v:2,tl:TL(),L,i:i0,q:0,R:{},Q:{},sk,st:S.onb.ts,f:'q',dn:0};bqLoad();bqKeep();obTo('test')}
const bqLoad=()=>{const l=OBT.L[OBT.i];if(!OBT.Q[l])OBT.Q[l]=bqQs(l,OBT.st)};
/* si se recarga a mitad, sigue en la misma pregunta */
function bqKeep(){if(!BV.re&&OBT)S.onb.t=JSON.parse(JSON.stringify(OBT))}
function bqBack(){if(OBT)return true;const t=S.onb&&S.onb.t;if(!t||t.v!==2||t.tl!==TL()||!t.Q||!t.Q[t.L[t.i]])return false;OBT=JSON.parse(JSON.stringify(t));return true}
const bqKey=()=>[OBT.i,OBT.q,OBT.f].join('-');
const bqN=(T,l)=>(T.R[l]||[]).filter(x=>x.ok).length,bqSc=(T,l)=>T.R[l]&&T.R[l].length?bqN(T,l):T.sk[l]==='none'?0:null;
/* arriba: un tramo por nivel que se llena con sus 5 preguntas */
function bqTrack(){const T=OBT;return '<div class="bq-tr" role="img" aria-label="Nivel '+T.L[T.i]+', pregunta '+(T.q+1)+' de 5">'+T.L.map((l,i)=>{const n=(T.R[l]||[]).length,e=T.sk[l]==='easy';return '<span class="'+(i===T.i?'me':n||e?'y':'')+(e?' sk':'')+'"><i><b style="width:'+(e?100:n*20)+'%"></b></i>'+l+'</span>'}).join('')+'</div>'}
const bqBlank=(s,f)=>esc(s).replace(/_{2,}/,f?'<span class="bv-gap f">'+esc(f)+'</span>':'<span class="bv-gap">&nbsp;</span>').replace(/_{2,}/g,'…');
function bqHtml(){const T=OBT,l=T.L[T.i],nx=T.L[T.i+1];
  if(T.f==='ok'){const n=bqN(T,l);return '<button class="bq-mid" onclick="bqUp()" aria-label="Seguir con '+nx+'"><span class="bq-big">'+n+'<small>/5</small></span><span class="bv-h" id="bv-h" tabindex="-1">'+l+(n===5?' completo':' superado')+'</span>'+bqDots(T.R[l])+'<span class="bv-s">Ahora, '+nx+'</span></button>'}
  if(T.f==='dn')return '<div class="bq-mid"><div class="bq-big">'+l+'</div>'+bvH('Probemos con '+l,'Con estas 5 preguntas sabremos en qué nivel ponerte.')+'</div>'+bvFoot(bvCta('Hacer '+l,"OBT.f='q';bqGo()")+'<button class="bv-lk" onclick="bqEnd()">Terminar aquí y ver mi nivel</button>');
  const q=T.Q[l][T.q],K=BQ_K.find(k=>k[0]===q.k),en=q.q[0]!=='¿',es=!en&&!q.z&&'lr'.includes(q.k),fb=T.fb?(T.R[l]||[])[T.q]:null;
  let h='<p class="bq-k">'+ic(K[2],18)+'<b>'+K[1]+'</b><span>'+(T.q+1)+' de 5</span></p>';
  if('vg'.includes(q.k))h+=bvH(BQ_H[q.k])+'<p class="bv-ph" lang="'+bvCode()+'">'+bqBlank(q.q,T.fb&&q.o[q.a])+'</p>';
  else{const qh='<h1 class="bq-q" id="bv-h" tabindex="-1"'+(en?' lang="en-GB"':'')+'>'+esc(q.q)+'</h1>';
    if(q.k==='l')h+='<div class="bq-au"><button class="bv-play" onclick="bqPlay(1)" aria-label="Escuchar otra vez">'+ic('play',30)+'</button><span>Escúchalo las veces que quieras</span></div>'+qh;
    else if(q.k==='r')h+='<p class="bq-tx" lang="'+bvCode()+'">'+esc(q.t)+'</p>'+qh;
    else h+='<div class="bq-sy"><button class="bv-play sm" onclick="bqPlay(1)" aria-label="Escuchar">'+ic('play',24)+'</button><p lang="'+bvCode()+'">'+esc(q.t)+'</p></div>'+qh}
  h+='<div class="bv-list">'+q.o.map((o,i)=>{const c=fb?i===q.a?'ok':i===fb.p?'bad':'dim':'';return bvOpt(i+1,'<span class="bv-tx"><b'+(es?'':' lang="'+bvCode()+'"')+'>'+esc(o)+'</b></span>'+(c==='ok'?ic('check',20):c==='bad'?ic('x',20):''),'bqPick('+i+')',c,!!fb)}).join('')+'</div>';
  if(fb)return h+'<div class="bv-foot bv-fb bq-fb"><p class="bq-r '+(fb.ok?'y':fb.p<0?'':'n')+'">'+(fb.p<0?'':ic(fb.ok?'check':'x',22))+(fb.ok?'Correcto':fb.p<0?'Esta era la respuesta':'No es esa')+'</p>'+(q.k==='l'?'<p class="bq-sd"><small>Lo que dijo</small><span lang="'+bvCode()+'">'+esc(q.t)+'</span></p>':'')+
    (!fb.ok&&fb.p>=0&&q.x?'<p><b class="n">Tu respuesta:</b> '+esc(q.x[fb.p])+'</p>':'')+(q.w||!fb.ok?'<p>'+(fb.ok?'':'<b class="y">La correcta:</b> ')+esc(q.w||q.o[q.a])+'</p>':'')+bvCta('Continuar','bqNext()')+'</div>';
  if(T.sh)return h+'<div class="bv-foot bq-sh" role="group" aria-label="Saltar '+l+'"><p><b>¿Por qué quieres saltar '+l+'?</b></p>'+(nx&&!T.dn?'<button class="bv-2" onclick="bqSkip(\'easy\')">Es muy fácil: pasar a '+nx+'</button>':'')+'<button class="bv-2" onclick="bqSkip(\'none\')">No entiendo nada: ver mi nivel</button><button class="bv-lk" onclick="OBT.sh=0;renderOb()">Seguir contestando</button></div>';
  return h+(Object.keys(T.R).length||T.q?'':'<p class="bv-n">Si no sabes una, no adivines: toca «No la sé» y el resultado será más justo.</p>')+'<div class="bv-foot bq-ft"><button class="bv-2" onclick="bqPick(-1)">No la sé</button><button class="bv-2" onclick="OBT.sh=1;renderOb()">Saltar '+l+'</button></div>'}
const bqDots=R=>'<p class="bq-ds" role="img" aria-label="'+R.filter(x=>x.ok).length+' de 5 bien">'+[0,1,2,3,4].map(i=>'<i class="'+(R[i]?R[i].ok?'y':'n':'')+'"></i>').join('')+'</p>';
/* entre un nivel y otro no hay que tocar nada */
function bqPlay(x){const T=OBT;if(!x&&T&&T.f==='ok'){clearTimeout(BV.tm);BV.tm=setTimeout(()=>{if(bvOn()&&OBK==='test'&&OBT===T&&T.f==='ok')bqUp()},1700);return}const q=T&&T.f==='q'&&T.Q[T.L[T.i]][T.q];if(!q||!'lc'.includes(q.k)||!x&&q.k==='c')return;clearTimeout(BV.tm);if(x)return say(q.t);BV.tm=setTimeout(()=>{if(bvOn()&&OBK==='test')try{say(q.t)}catch(e){}},420)}
/* al marcar se ve cuál era, por qué, y por qué no la elegida; se sigue con «Continuar» */
function bqPick(i){const T=OBT;if(!T||T.f!=='q'||T.fb)return;const l=T.L[T.i],q=T.Q[l][T.q],R=T.R[l]=(T.R[l]||[]).slice(0,T.q);R.push({p:i,ok:i===q.a?1:0});T.fb=1;T.sh=0;bvStop();try{sfx(i===q.a?'ok':'tap')}catch(e){}
  bqGo();const m=document.querySelector('#bv .bv-main');if(m)m.scrollTop=9999;bvSay((i===q.a?'Correcto. ':'La correcta es '+q.o[q.a]+'. ')+(q.w||''))}
function bqNext(){const T=OBT;if(!T||!T.fb)return;T.fb=0;bvStop();if(T.q<4){T.q++;return bqGo()}bqLevel()}
function bqGo(){bqLoad();bqKeep();renderOb();bvKeep()}
function bqLevel(){const T=OBT,l=T.L[T.i],nx=T.L[T.i+1];delete T.sk[l];if(bqN(T,l)<3)return bqDown();if(!nx||bqSc(T,nx)!=null)return bqEnd();T.f='ok';try{sfx('ok')}catch(e){}bqGo()}
function bqUp(){clearTimeout(BV.tm);OBT.i++;OBT.q=0;OBT.f='q';bqGo()}
/* si el nivel anterior se saltó por fácil, se comprueba antes de dar el resultado */
function bqDown(){const T=OBT,p=T.L[T.i-1];if(!p||T.sk[p]!=='easy')return bqEnd();delete T.sk[p];delete T.R[p];T.i--;T.q=0;T.dn=1;T.f='dn';bqGo()}
function bqSkip(w){const T=OBT,l=T.L[T.i];T.sh=0;bvStop();T.sk[l]=w;if(w==='none')return bqDown();delete T.R[l];bqUp()}
/* atrás solo cierra el aviso de saltar: una respuesta ya vista no se cambia */
function bqPrev(){const T=OBT;if(!T||T.f!=='q'||!T.sh)return false;T.sh=0;renderOb();return true}
/* el nivel: el más alto con 3 o más; si lo domina (4 o 5) y ya acierta algo del siguiente, trabaja en el siguiente. C2 pide 4 de 5 */
function bqCalc(T){const s=T.L.map(l=>bqSc(T,l));let p=-1;s.forEach((n,i)=>{if(n>=3&&(T.L[i]!=='C2'||n>=4))p=i});if(p<0)return {lv:T.L[0],p:-1};
  if(s[p]>=4&&s[p+1]>=2&&T.L[p+1]!=='C2')return {lv:T.L[p+1],p};return {lv:T.L[p],p}}
function bqEnd(quiet){const T=OBT,c=bqCalc(T),k={},s={},rev=[];T.L.forEach(l=>{const n=bqSc(T,l);if(n!=null)s[l]=n;(T.R[l]||[]).forEach((x,i)=>{const q=T.Q[l][i],a=k[q.k]=k[q.k]||[0,0];a[1]++;if(x.ok)a[0]++;rev.push({l,k:q.k,q:q.q,t:q.t||'',a:q.o[q.a],p:x.p<0?'':q.o[x.p],ok:x.ok,w:q.w||'',y:!x.ok&&x.p>=0&&q.x?q.x[x.p]:''})})});
  setLevel(c.lv);S.onb.placed=c.lv;S.onb.self='';S.onb.tr={lv:c.lv,p:c.p<0?'':T.L[c.p],L:T.L,s,sk:Object.keys(T.sk).filter(l=>T.sk[l]==='easy'),k,ts:Date.now(),rev};['t','sk','pl'].forEach(x=>delete S.onb[x]);OBT=null;if(quiet)return;try{sfx('win')}catch(e){}obTo('res')}

/* ---- resultado ---- */
/* lo que más y lo que menos le sale, si hay diferencia y al menos dos preguntas de cada cosa */
function bqBest(r){const A=BQ_K.filter(k=>r.k[k[0]]&&r.k[k[0]][1]>1).map(k=>[k[0],r.k[k[0]][0]/r.k[k[0]][1]]).sort((a,b)=>b[1]-a[1]);return A.length<2||A[0][1]===A[A.length-1][1]?null:{up:A[0][0],dn:A[A.length-1][0]}}
const bqNm=k=>BQ_K.find(x=>x[0]===k)[1];
function bqWhy(r){const n=l=>r.s[l],i=r.L.indexOf(r.lv),nx=r.L[i+1];if(!r.p)return n('A1')?'Acertaste '+n('A1')+' de 5 en A1. Es el mejor sitio para armar una buena base.':'Vamos desde lo básico, paso a paso.';
  if(r.p!==r.lv)return 'Dominas '+r.p+' ('+n(r.p)+' de 5) y en '+r.lv+' ya acertaste '+n(r.lv)+'. Ahí es donde más vas a avanzar.';
  return 'Acertaste '+n(r.lv)+' de 5 en '+r.lv+'. '+(!nx?'Es el nivel más alto.':n(nx)!=null?nx+' todavía queda un poco lejos: será lo siguiente.':'Paraste ahí. Si crees que sabes más, repite la prueba cuando quieras.')}
function bqRes(){const r=S.onb.tr,b=bqBest(r),i=r.L.indexOf(r.lv),no=r.L.filter((l,j)=>j>i&&r.s[l]==null);
  return bvH('Tu nivel es '+r.lv,bqWhy(r))+'<ol class="bq-rs">'+r.L.map((l,j)=>{const n=r.s[l];if(n==null&&j>i)return '';return '<li class="'+(j===i?'me':'y')+'" style="--n:'+j+'"><b>'+l+'</b>'+(n!=null?bqDots(Array.from({length:5},(_,x)=>({ok:x<n})))+'<span>'+n+' de 5</span>':'<em>'+'Lo diste por sabido'+'</em>')+'</li>'}).join('')+(no.length?'<li class="no">'+no.map(l=>'<b>'+l+'</b>').join('')+'<em>Lo que viene</em></li>':'')+'</ol>'+
   (b?'<div class="bq-bd"><p><small>Lo que mejor te sale</small><b>'+ic(BQ_K.find(k=>k[0]===b.up)[2],20)+bqNm(b.up)+'</b></p><p><small>Lo que toca reforzar</small><b>'+ic(BQ_K.find(k=>k[0]===b.dn)[2],20)+bqNm(b.dn)+'</b></p></div>':'')+
   bvFoot(bvCta('Continuar','obNext()')+'<div class="bv-dos">'+(r.rev&&r.rev.length?'<button class="bv-lk" onclick="obTo(\'rev\')">Ver mis respuestas</button>':'')+'<button class="bv-lk" onclick="obTo(\'know\')">No es mi nivel</button></div>')}
function bqRev(){const r=S.onb.tr;let l0='';return bvH('Tus respuestas')+'<div class="bq-rv">'+(r.rev||[]).map(x=>{const h=x.l!==l0?'<h2>'+x.l+'<small>'+r.s[x.l]+' de 5</small></h2>':'';l0=x.l;const f='vg'.includes(x.k)?x.q.replace(/_{2,}/,'\u0001'):'';
   return h+'<div class="'+(x.ok?'y':'n')+'">'+ic(x.ok?'check':'x',20)+'<div>'+(f?'<p lang="'+bvCode()+'">'+esc(f).replace('\u0001','<b>'+esc(x.a)+'</b>')+'</p>':'<p lang="'+bvCode()+'">'+esc(x.t)+'</p><p><span>'+esc(x.q)+'</span> <b>'+esc(x.a)+'</b></p>')+(x.ok?'':'<p class="me">'+(x.p?'Elegiste «'+esc(x.p)+'». '+esc(x.y||''):'No la sabías')+'</p>')+(x.w?'<small>'+esc(x.w)+'</small>':'')+'</div></div>'}).join('')+'</div>'+bvFoot(bvCta('Volver a mi resultado','obTo(\'res\')'))}

/* ---- por dónde empezar: tres cosas concretas según el nivel, lo que falló y para qué quiere el idioma ---- */
const BP_M={cero:['learn','cero'],lv:['learn','lv'],pv:['vocab','pv'],games:['vocab','games'],frs:['speak','frs'],esq:['speak','esq'],lsp:['study','path'],oid:['study','oid'],yt:['study','search'],his:['reading','his'],rdp:['reading','path'],men:['writing','men'],wrp:['writing','path']},
 BP_S={v:'El vocabulario te costó en la prueba.',g:'La gramática te costó en la prueba.',l:'Escuchar te costó en la prueba.',r:'La lectura te costó en la prueba.',c:'Conversar te costó en la prueba.'};
function bpInfo(k){const [m,x]=BP_M[k];if(k==='cero')return {t:'Desde cero',s:'Letras, sonidos, palabras y frases, en orden',e:'🎯',sk:'grammar'};const g=Object.keys(MNU).find(g=>MNU[g][m]),I=MNU[g][m].find(y=>y[0]===x);return {t:k==='lv'?'Clases de '+S.level:I[2],s:I[3],e:I[1],sk:mnSk(m,x)}}
function bvPlan(){const en=TL()==='en',lo=['A1','A2'].includes(S.level),r=S.onb.placed&&S.onb.tr,b=r&&bqBest(r),w=(S.onb.why||[])[0],O=[],add=(k,y)=>{if(k&&O.length<3&&!O.some(o=>o[0]===k)&&(en||['lv','esq','lsp','rdp','yt','wrp'].includes(k)))O.push([k,y])};
  if(en&&S.level==='A1'&&(!r||(r.s.A1||0)<4))add('cero','El primer paso, con dibujos y voz.');
  const F={c:[lo?'frs':'esq','Quieres mejorar al hablar.'],l:[lo?'lsp':'oid','Quieres entender mejor lo que oyes.'],r:[lo?'his':'rdp','Quieres leer mejor.'],w:[lo?'men':'wrp','Quieres escribir mejor.'],v:[lo?'games':'pv','Quieres más vocabulario.'],g:['lv','Quieres mejorar tu gramática.']}[S.onb.foc];if(F)add(en?F[0]:{c:'esq',l:'lsp',r:'rdp',w:'wrp',g:'lv'}[S.onb.foc],F[1]);
  if(b)add({v:lo?'games':'pv',g:'lv',l:lo?'lsp':'oid',r:lo?'his':'rdp',c:lo?'frs':'esq'}[b.dn],BP_S[b.dn]);
  const W={media:['yt','Videos reales con subtítulos.'],work:S.level==='A1'?['frs','Frases cortas desde el primer día.']:['men','Correos y mensajes de trabajo.'],study:['rdp','Textos con preguntas de examen.'],travel:['frs','Frases que usarás en un viaje.'],people:[lo?'frs':'esq','Para soltarte a conversar.'],fun:['his','Por capítulos y sin exámenes.']}[w];if(W)add(W[0],W[1]);
  add('lv','La base de tu nivel.');add('frs','Hablas y ves qué se te entendió.');add('his','Lectura fácil de tu nivel.');add('lsp','Audios de tu nivel.');add('rdp','Textos de tu nivel.');add('esq','Hablas de un tema, paso a paso.');return O}
const bpRow=(o,i,on)=>{const I=bpInfo(o[0]);return '<li data-sk="'+I.sk+'"><button data-n="'+(i+1)+'" onclick="'+on+'('+i+')"><span class="bp-i">'+I.e+'</span><span class="bp-t"><b>'+esc(I.t)+'</b><small>'+esc(o[1])+'</small></span>'+(o[2]?ic('check',22):'<svg class="ic bp-a" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>')+'</button></li>'};
/* el final: tu nivel en el camino, la ruta (solo se mira; se abre desde Inicio), aviso y cuenta si los quiere, y una sola puerta: Inicio */
function bvFin(){if(!S.onb.pl)S.onb.pl=bvPlan();const P=S.onb.pl,R=plS().rem,g=S.onb.g||S.goal||10;return bvRoad(Math.max(0,LEVELS.indexOf(S.level)))+bvH('Todo listo','Empiezas en '+S.level+', con '+g+' minutos al día. Esto te espera en Inicio:')+
  '<ol class="bv-ft">'+P.map(o=>'<li><span class="bp-i">'+bpInfo(o[0]).e+'</span><span class="bp-t"><b>'+esc(bpInfo(o[0]).t)+'</b><small>'+esc(o[1])+'</small></span></li>').join('')+'</ol>'+
  ('Notification' in window?'<div class="bv-rm">'+(R.on?'<p>'+ic('check',20)+'<span>Te aviso cada día a las '+R.time+'. Suena con la app abierta; para que suene siempre, <button class="bv-in-lk" onclick="bvIcs()">añádelo a tu calendario</button>.</span></p>':'<p><b>¿Te lo recuerdo cada día?</b></p><div role="group" aria-label="Hora del aviso">'+[['08:00','Mañana'],['13:00','Mediodía'],['20:00','Noche']].map(x=>'<button onclick="BV.rt=\''+x[0]+'\';bvRem()">'+x[1]+'<small>'+x[0].replace(/^0/,'')+'</small></button>').join('')+'</div>')+bvMsg()+'</div>':bvMsg())+
  bvFoot(bvCta('Entrar a la app','obEnd()')+(bvCanSave()?'<button class="bv-lk" onclick="obGoogle()">Guardar mi avance con Google</button>':''))}
function bpGo(i){const P=S.onb.pl,o=P&&P[i];if(!o)return;o[2]=1;if(bvOn())obEnd();save();const m=BP_M[o[0]];mnGo(m[0],m[1])}
/* en Inicio, hasta abrir las tres u ocultarlo */
function bpHome(){const e=$('home'),old=$('bp-home');if(old)old.remove();const P=S.onb&&S.onb.pl;if(!e||!P||S.onb.plx||P.every(o=>o[2]))return;const at=e.querySelector('.ms-now');if(!at)return;
  const L=P.map((o,i)=>[o,i]).filter(x=>!(x[0][0]==='cero'&&S.level==='A1'));if(L.every(x=>x[0][2]))return;
  at.insertAdjacentHTML('afterend','<section id="bp-home"><div class="bp-h"><h3>Tu punto de partida</h3><button onclick="S.onb.plx=1;save();bpHome()">Ocultar</button></div><ol class="bp">'+L.map(x=>bpRow(x[0],x[1],'bpGo')).join('')+'</ol></section>')}
{const _r=renderHome;renderHome=function(){const r=_r.apply(this,arguments);try{bpHome()}catch(e){console.warn(e)}return r}}

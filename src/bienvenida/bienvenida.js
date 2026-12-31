/* ===================== 39. PRESENTACIÓN INICIAL (v28) ===================== */
const IC={
 home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 head:'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4.5" height="7" rx="2"/><rect x="16.5" y="14" width="4.5" height="7" rx="2"/>',
 book:'<path d="M2 5.5C5 4.5 8 4.6 12 6.5v13c-4-1.9-7-2-10-1z"/><path d="M22 5.5c-3-1-6-.9-10 1v13c4-1.9 7-2 10-1z"/>',
 pen:'<path d="M4 20h4L19.5 8.5a2.1 2.1 0 0 0-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
 cap:'<path d="M2 9.5 12 4.5l10 5-10 5z"/><path d="M6 11.6V16c3.5 2.6 8.5 2.6 12 0v-4.4"/><path d="M22 9.5v5"/>',
 cards:'<rect x="3" y="7" width="13" height="14" rx="2.5"/><path d="M8 3.5h10.5A2.5 2.5 0 0 1 21 6v11"/>',
 game:'<rect x="2" y="7" width="20" height="11" rx="5.5"/><path d="M7 10.5v4M5 12.5h4"/><circle cx="15.5" cy="11.5" r=".6"/><circle cx="18" cy="13.8" r=".6"/>',
 play:'<circle cx="12" cy="12" r="9.5"/><path d="m10 8.3 5.6 3.7-5.6 3.7z"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.6-4.6"/>',
 mic:'<rect x="9" y="3" width="6" height="11.5" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
 back:'<path d="M15 5l-7 7 7 7"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',
 bag:'<rect x="3" y="7.5" width="18" height="12.5" rx="3"/><path d="M8.5 7.5V6A2.5 2.5 0 0 1 11 3.5h2A2.5 2.5 0 0 1 15.5 6v1.5M3 13h18"/>',plane:'<path d="M10.5 13.5 3 11l1.5-1.5 7 .5 4.8-4.8c1.1-1.1 3-1.4 3.7-.7s.4 2.6-.7 3.7L14.500 13l.5 7L13.500 21.500l-3-7.500-3 3v2.500L6 21l-1.500-3L1.500 16.500 3 15h2.500z"/>',chat:'<path d="M12 4c5 0 9 3.300 9 7.500S17 19 12 19c-1 0-2-.1-2.900-.4L4 20.500l1.300-3.900C3.900 15.200 3 13.400 3 11.500 3 7.300 7 4 12 4z"/><path d="M8.500 11.500h.01M12 11.500h.01M15.500 11.500h.01"/>',
 check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>'
};
function ic(n,s){return '<svg class="ic" width="'+(s||22)+'" height="'+(s||22)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(IC[n]||'')+'</svg>'}

/* ==== módulo:bienvenida ==== */
/* Primera entrada: hi → why (para qué) → foc (qué mejorar) → goal (minutos) → know (cuánto sabe) → how (¿lo comprobamos?) → test → res → fin → Inicio.
   Quien empieza de cero pasa de know a fin. Aparte: tl (idioma), acct (ya tengo cuenta) y rev (mis respuestas). fin cierra siempre en Inicio: nunca manda a una lección. La prueba y el plan viven en prueba.js. El paso se guarda en S.onb.step. */
let OBK='hi',OBT=null,OBM='';
const BV={re:0,key:'',tm:0};
const OB_WHY=[['media','play','Ver series, videos y música'],['work','bag','Mi trabajo'],['study','cap','Estudios y exámenes'],['travel','plane','Viajar'],['people','chat','Conversar con gente'],['fun','spark','Porque me gusta']];
const OB_FOC=[['c','mic','Hablar'],['l','head','Entender lo que oigo'],['r','book','Leer'],['w','pen','Escribir'],['v','cards','Vocabulario'],['g','check','Gramática']];
const OB_GOAL=[[5,'Relajado'],[10,'Normal'],[15,'Constante'],[20,'Intenso']];
/* cuánto sabe: de ahí sale dónde empieza la prueba */
const BV_KN=[['0','A1','Nada todavía'],['1','A1','Algunas palabras y frases'],['2','A2','Pido algo y hablo de mí'],['3','B1','Cuento lo que hice y opino'],['4','B2','Hablo de casi todo'],['5','C1','Lo hablo con soltura']];
const bvLang=()=>TLS[TL()].n.toLowerCase().split(' ')[0],bvCode=()=>TL()==='en'?'en-GB':TLS[TL()].tts;
/* otros idiomas: solo los niveles que tienen curso */
const bvLvs=()=>{const n=['A1','A2','B1','B2','C1'];if(TL()==='en')return n.concat('C2');const h=new Set(GRAM.map(t=>t.lv));return n.filter(l=>h.has(l)||l==='A1')};
/* alguien que ya usa la app no ve nada de esto, aunque sus datos sean de una versión sin estas marcas */
const bvOld=()=>!!(S.onboarded||S.onb2||!(S.onb&&S.onb.step)&&(((S.stats||{}).xp||0)>0||Object.keys(S.vocab||{}).length||(S.vhist||[]).length||(S.wrhist||[]).length));
const bvOn=()=>!$('onb').classList.contains('hide');
/* mientras la bienvenida está a la vista, lo de atrás no recibe foco ni toques */
const bvInert=()=>document.querySelectorAll('body>header,body>main').forEach(e=>e.inert=bvOn());new MutationObserver(bvInert).observe($('onb'),{attributes:true,attributeFilter:['class']});

/* pasos de versiones anteriores que ya no existen */
const BV_OLD=['mini','win','lesson','done','rem','save','plan'];
function showOnboarding(){const el=$('onb');BV.fx=0;BV.re=S.onboarded?1:0;OBM='';S.onb=Object.assign({why:[]},S.onb||{});if(!BV.re&&!S.onb.nv)S.onb.nv=Date.now();
  OBK=!BV.re&&S.onb.step||'hi';if(BV_OLD.includes(OBK))OBK=S.onb.self||S.onb.placed?'fin':'why';if(OBK==='lvl')OBK='know';if(!BV_S[OBK])OBK='hi';if(OBK==='how'&&!S.onb.kn)OBK='know';if(OBK==='test'&&!bqBack()||['res','rev'].includes(OBK)&&!S.onb.tr)OBK='know';
  el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-labelledby','bv-h');el.innerHTML='<div class="bv-live" id="bv-live" aria-live="polite"></div><div id="bv"></div>';
  el.classList.remove('hide');document.body.classList.add('obopen');bvInert();BV.key='';bvGuard();renderOb()}
/* el paso se guarda en el momento: recargar no hace perder nada */
function bvKeep(){if(BV.re)return;S.onb.step=OBK;S._mt=Date.now();persistNow()}
function obTo(k){bvStop();OBK=k;OBM='';if(k!=='hi')bvGuard();renderOb();bvKeep()}
const bvCanSave=()=>!!FB_CFG&&!ACC.user&&navigator.onLine!==false;

function obNext(){try{sfx('tap')}catch(e){}const n={hi:'why',tl:'hi',why:'foc',foc:'goal',goal:'know',know:'how',res:'fin',rev:'res'}[OBK];n?obTo(n):obEnd()}
function obBack(){const k=OBK;if(k==='test'&&bqPrev())return;
  const n={tl:'hi',acct:'hi',why:'hi',foc:'why',goal:'foc',know:'goal',how:'know',test:'how',res:'know',rev:'res',fin:S.onb.placed&&S.onb.tr?'res':'know'}[k];if(n)obTo(n)}
function obEnd(go){bvStop();const el=$('onb');S.onboarded=true;S.onb2=1;S.onb=S.onb||{};if(!S.onb.done)S.onb.done=Date.now();if(!S.onb.pl&&(S.onb.self||S.onb.placed))S.onb.pl=bvPlan();['step','mk','t','les'].forEach(k=>delete S.onb[k]);OBT=null;if(S.onb.tr)delete S.onb.tr.rev;S._mt=Date.now();persistNow();
  el.classList.add('hide');el.innerHTML='';document.body.classList.remove('obopen');bvInert();show(go||'home');try{updHdr()}catch(e){}}
/* omitir: vale lo que ya respondió en la prueba; si no hay nada, empieza en A1 (nunca en el B2 de fábrica) */
function obSkip(){if(BV.re){bvStop();const el=$('onb');el.classList.add('hide');el.innerHTML='';document.body.classList.remove('obopen');OBT=null;bvInert();return}
  if(OBT&&Object.keys(OBT.R).length&&OBK==='test')bqEnd(1);if(!S.onb.self&&!S.onb.placed){setLevel('A1');S.onb.sk=1}obEnd('home')}
/* elegir nivel sin prueba: directo al final */
function bvLvl(l){S.onb.self=l;delete S.onb.placed;delete S.onb.sk;delete S.onb.pl;setLevel(l);try{sfx('tap')}catch(e){}obTo('fin')}
function bvKnow(k){const x=BV_KN.find(y=>y[0]===k);if(S.onb.kn!==k){OBT=null;S.onb.t=null}S.onb.kn=k;k==='0'?bvLvl('A1'):obNext()}
function obFoc(k){S.onb.foc=k;delete S.onb.pl;obNext()}

/* atrás del celular: un paso atrás dentro de la bienvenida */
function bvGuard(){try{if(!(history.state&&history.state.ob)){history.pushState({nv:1,ob:1},'');nvUrl=location.href}}catch(e){}}
window.addEventListener('popstate',e=>{if(!bvOn())return;e.stopImmediatePropagation();if(['hi'].includes(OBK))return;obBack();if(OBK!=='hi')bvGuard()});
document.addEventListener('keydown',e=>{if(!bvOn())return;const t=(e.target||{}).tagName||'',q=s=>$('onb').querySelector(s);
  if(/^[1-9]$/.test(e.key)&&t!=='INPUT'&&!e.ctrlKey&&!e.metaKey&&!e.altKey){const b=$('onb').querySelectorAll('[data-n]')[+e.key-1];if(b&&!b.disabled)b.click();return}
  if(e.key==='Enter'&&!/^(BUTTON|A)$/.test(t)){const b=q('.bv-foot .og-cta:not([disabled])');if(b){e.preventDefault();b.click()}}});

function bvStop(){clearTimeout(BV.tm);try{stopSay()}catch(e){}}
const bvSay=t=>{const e=$('bv-live');if(e){e.textContent='';setTimeout(()=>{e.textContent=t},60)}};

/* ---- piezas ---- */
const bvH=(t,s)=>'<h1 class="bv-h" id="bv-h" tabindex="-1">'+t+'</h1>'+(s?'<p class="bv-s">'+s+'</p>':'');
const bvCta=(t,on,dis,x)=>'<button class="og-cta"'+(dis?' disabled':'')+' '+(x||'')+' onclick="'+on+'">'+t+'</button>';
const bvFoot=h=>'<div class="bv-foot">'+h+'</div>';
const bvOpt=(i,h,on,c,d)=>'<button class="bv-opt'+(c?' '+c:'')+'" data-n="'+i+'"'+(d?' disabled':'')+' onclick="'+on+'">'+h+'</button>';
function bvPct(){return {why:12,foc:28,goal:44,know:60,how:76,res:88,rev:88,fin:100}[OBK]||0}
/* portada: el camino de los seis niveles y la marca que lo recorre buscando el tuyo */
function bvRoad(lv){const fin=lv!=null,P=fin?[[24,112],[83,108],[142,102],[201,96],[260,89],[319,80]]:[[32,220],[92,200],[142,160],[198,134],[250,92],[312,44]],d=fin?'M24 112C122 106 220 96 319 80':'M32 220C54 220 74 214 92 200S120 172 142 160S178 148 198 134S228 104 250 92S292 74 312 44',F=[0,.196,.394,.594,.796,1],to=fin?F[lv]:.59,w=fin?.15:$('splash')?1.3:.25,still=matchMedia('(prefers-reduced-motion: reduce)').matches,at=fin?P[lv]:P[3],n=fin?lv:3;
  return '<div class="bv-road'+(fin?' fin':'')+'" style="--w:'+w+'s;--to:'+(100-Math.round(to*100))+'"'+(fin?' role="img" aria-label="Estás en '+LEVELS[lv]+', nivel '+(lv+1)+' de 6"':' aria-hidden="true"')+'><svg viewBox="0 '+(fin?-10:0)+' 346 '+(fin?144:250)+'"><path class="r0" d="'+d+'"/><path class="r1" pathLength="100" d="'+d+'"/>'+P.map((p,i)=>'<g class="nd'+(i<=n?' on':'')+'" style="--n:'+i+'"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="19"/><text x="'+p[0]+'" y="'+(p[1]+5)+'">'+LEVELS[i]+'</text></g>').join('')+
   '<g class="mk"'+(still?' transform="translate('+at.join(' ')+')"':'')+'>'+(still?'':'<animateMotion dur="'+(fin?1.4:2.3)+'s" begin="'+w+'s" fill="freeze" calcMode="spline" '+(fin?'keyPoints="0;'+to+'" keyTimes="0;1" keySplines=".4 0 .2 1"':'keyPoints="0;.9;.59" keyTimes="0;.62;1" keySplines=".45 0 .3 1;.5 0 .2 1"')+' path="'+d+'"/>')+'<g class="mk2"><g transform="translate(-37 -90) scale(.145)">'+SF_BUB+'</g></g></g></svg></div>'}

/* ---- pantallas ---- */
const BV_S={
 hi(){return '<div class="bv-hi">'+bvRoad()+'<div class="bv-hx">'+bvH('Descubre tu nivel de '+bvLang()+' y súbelo.','Unas preguntas rápidas y te preparo por dónde empezar a hablar, escuchar, leer y escribir.')+bvFoot(bvCta('Empezar','obNext()')+'<button class="bv-lk" onclick="obTo(\'acct\')">Ya tengo cuenta</button>')+'</div></div>'},
 tl(){return bvH('¿Qué idioma quieres aprender?','Puedes cambiarlo cuando quieras. Cada idioma guarda su propio avance.')+'<div class="bv-list">'+tlList().map((k,i)=>bvOpt(i+1,'<span class="bv-fl">'+tlFlag(k,20)+'</span><span class="bv-tx"><b>'+TLS[k].n+'</b></span>'+(TL()===k?ic('check',20):''),"bvTl('"+k+"')",TL()===k?'on':'')).join('')+'</div>'},
 acct(){return bvH('Entra y sigue donde lo dejaste','Tus palabras, tu avance y tu racha vuelven a este aparato.')+'<div class="bv-ac">'+bvGoogle()+'<div class="og-or"><span>o con tu correo</span></div><label class="bv-lb">Correo<input id="ob-em" class="bv-in" type="email" autocomplete="email"></label><label class="bv-lb">Contraseña<input id="ob-pw" class="bv-in" type="password" autocomplete="current-password"></label>'+bvMsg()+'</div>'+bvFoot(bvCta('Entrar','obEmail()'))},
 why(){return bvH('¿Para qué quieres el '+bvLang()+'?')+bvGrid(OB_WHY,'obWhy',(S.onb.why||[])[0])},
 foc(){return bvH('¿Qué quieres mejorar primero?')+bvGrid(OB_FOC,'obFoc',S.onb.foc)},
 goal(){const g=S.onb.g||0;return bvH('¿Cuánto tiempo al día?','Mejor poco y todos los días. Puedes cambiarlo cuando quieras.')+'<div class="bv-list bv-rd">'+OB_GOAL.map((x,i)=>bvOpt(i+1,'<span class="bv-mn"><b>'+x[0]+'</b> min</span><span class="bv-tx"><span>'+x[1]+'</span></span>'+(g===x[0]?ic('check',20):''),'bvGoal('+x[0]+')',g===x[0]?'on':'')).join('')+'</div>'},
 know(){const o=S.onb,L=bvLvs(),r=o.placed&&o.tr;return bvH('¿Cuánto '+bvLang()+' sabes?')+'<div class="bv-list bv-rd">'+BV_KN.map((x,i)=>L.includes(x[1])?bvOpt(i+1,'<span class="bv-sg" aria-hidden="true">'+[1,2,3,4,5].map(n=>'<i class="'+(n<=i?'y':'')+'"></i>').join('')+'</span><span class="bv-tx"><b>'+x[2]+'</b></span>',"bvKnow('"+x[0]+"')",o.kn===x[0]&&!r?'on':''):'').join('')+'</div>'},
 how(){const x=BV_KN.find(y=>y[0]===S.onb.kn),t=bqBack()&&Object.keys(OBT.R).length;return bvH('¿Lo comprobamos?')+'<div class="bv-how"><button class="bv-big" data-n="1" onclick="bqStart()"><b>'+(t?'Seguir la prueba':'Hacer la prueba')+'</b><span>'+(t?'Ibas en '+OBT.L[OBT.i]+'. Tus respuestas siguen guardadas.':'Empieza en '+x[1]+'. Son 5 preguntas por nivel y paras cuando quieras.')+'</span></button>'+
   bvOpt(2,'<span class="bv-tx"><b>Entrar sin prueba</b><small>Empiezas en '+x[1]+' y lo cambias cuando quieras</small></span>',"bvLvl('"+x[1]+"')")+'</div>'+(t?bvFoot('<button class="bv-lk" onclick="bqStart(1)">Empezar la prueba otra vez</button>'):'')},
 test(){return bqHtml()},
 res(){return bqRes()},
 rev(){return bqRev()},
 fin(){return bvFin()}
};
const bvGoogle=()=>'<div id="gis-ob"></div><button class="gfb bv-gg" onclick="obGoogle()">'+GSVG+'<span>Continuar con Google</span></button>';
const bvMsg=()=>'<p class="bv-msg" role="alert">'+(OBM||'')+'</p>';
function bvTl(k){tlSwitch(k,1);S.onb.self='';['placed','tr','pl'].forEach(x=>delete S.onb[x]);OBT=null;S.onb.t=null;obTo('hi')}
const bvGrid=(L,f,on)=>'<div class="bv-why">'+L.map((w,i)=>bvOpt(i+1,'<span class="bv-ic">'+ic(w[1],26)+'</span><b>'+w[2]+'</b>',f+"('"+w[0]+"')",on===w[0]?'on':'')).join('')+'</div>';
function bvGoal(n){S.goal=S.onb.g=n;save();obNext()}
/* si la hora de hoy ya pasó, el primer aviso es mañana */
function bvRemSet(){const P=plS(),d=new Date(),hm=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');P.rem={on:true,time:BV.rt||'20:00'};if(hm>=P.rem.time)P.nt['d'+dayKey()]=1;save()}
async function bvRem(){let r='denied';try{r=Notification.permission==='granted'?'granted':await Notification.requestPermission()}catch(e){}if(!bvOn()||OBK!=='fin')return;
  if(r==='granted'){bvRemSet();OBM=''}else OBM='Sin ese permiso no puedo avisarte aquí.';renderOb()}
function bvIcs(){const P=plS(),t=P.rem.time;P.rem.time=BV.rt||t;try{plIcs()}catch(e){}save()}
function obWhy(k){S.onb.why=[k];delete S.onb.pl;obNext()}

function renderOb(){const el=$('bv');if(!el)return;if(OBK==='test'&&!OBT||['res','rev'].includes(OBK)&&!S.onb.tr)OBK='know';if(OBK==='how'&&!S.onb.kn)OBK='know';
  const key=OBK+(OBK==='test'?bqKey():''),same=key===BV.key,ae=document.activeElement,fn=same&&ae&&el.contains(ae)?[...el.querySelectorAll('button,input')].indexOf(ae):-1,sc=same?(el.querySelector('.bv-main')||{}).scrollTop:0;BV.key=key;
  const back=OBK!=='hi',pct=bvPct(),fl=OBK==='hi'?'<button class="bv-tl" onclick="obTo(\'tl\')" aria-label="Idioma que quieres aprender: '+TLS[TL()].n+'. Cambiar">'+tlFlag(TL(),14)+'<span>'+TLS[TL()].n.split(' ')[0]+'</span></button>':'';
  el.innerHTML='<div class="bv k-'+OBK+(same?' still':'')+'"><div class="bv-top">'+(back?'<button class="bv-bk" onclick="obBack()" aria-label="Volver">'+ic('back',22)+'</button>':fl)+(['hi','acct','tl'].includes(OBK)?'<div class="grow"></div>':OBK==='test'?bqTrack():'<div class="bv-prg" role="progressbar" aria-label="Avance de la bienvenida" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pct+'"><i style="width:'+pct+'%"></i></div>')+(['acct','fin'].includes(OBK)?'':'<button class="bv-sk" onclick="obSkip()">'+(BV.re?'Cerrar':'Omitir')+'</button>')+'</div><div class="bv-main">'+BV_S[OBK]()+'</div></div>';
  if($('gis-ob'))setTimeout(()=>gisBtn('gis-ob',340),0);
  if(OBK==='test'&&!same)bqPlay();if(OBK==='fin'&&!same&&!BV.fx){BV.fx=1;setTimeout(()=>{try{sfx('win');confetti(70)}catch(e){}},900)}
  if(same){const L=el.querySelectorAll('button,input'),x=el.querySelector('.bv-main');if(x)x.scrollTop=sc||0;const nx=el.querySelector('.bv-fb .og-cta')||L[fn];if(nx&&(fn>=0||el.querySelector('.bv-fb')))try{nx.focus({preventScroll:true})}catch(e){}}
  else{const h=$('bv-h');if(h)try{h.focus({preventScroll:true})}catch(e){}}}

/* cuenta */
function obGoogle(){const a=S.onboarded,b=S.onb2;S.onboarded=true;S.onb2=1;persistNow();OBM='Abriendo Google…';renderOb();gSignIn(()=>{obEnd('home');toast('✅ Sesión iniciada. Sincronizando tus datos…')},m=>{if(/^⏳/.test(m))return;S.onboarded=a;S.onb2=b;persistNow();if(!bvOn())return;OBM=esc(m.replace(/^⚠\s*/,''));renderOb()})}
async function obEmail(){const em=($('ob-em').value||'').trim(),pw=$('ob-pw').value||'',say=t=>{OBM=t;const x=document.querySelector('#bv .bv-msg');if(x)x.textContent=t};if(!em||!pw)return say('Escribe tu correo y tu contraseña.');
  try{say('Entrando…');const f=await fbInit();await f.auth.signInWithEmailAndPassword(f.A,em,pw);obEnd('home');toast('✅ Sesión iniciada. Sincronizando tus datos…')}
  catch(e){const c=e.code||'';say(/invalid-credential|wrong-password|user-not-found/.test(c)?'El correo o la contraseña no coinciden. Revísalos y prueba otra vez.':/invalid-email/.test(c)?'Ese correo no está completo. Revísalo.':/network/.test(c)||!c?'No hay conexión. Prueba otra vez en un momento.':AC_ERR[c]||e.message||c)}}
/* sesión ya abierta en este navegador: si la nube trae a alguien que ya usa la app, la bienvenida se cierra sola */
{const _s=syncNow;syncNow=async function(){const r=await _s.apply(this,arguments);try{if(bvOn()&&!BV.re&&S.onb2){obEnd('home')}}catch(e){}return r}}
/* cuenta que ya tenía avance + bienvenida recién hecha en un aparato nuevo: manda lo de la nube (nivel, meta, plan…); lo recién ganado se suma con las uniones de siempre */
const BV_SUM=['vocab','stats','phrases','daily','course','gstats','cache','exq','exsaved','trans','src','off','resume','vlv','vhist','favs','wrhist','rdsaved','vlog','folders','cls','ue','wdoc','wes','rsk','rm','L','onboarded','onb2'];
SF_MERGE.push((m,cl,lo)=>{const o=lo&&lo.onb;if(!o||!o.nv||lo._syncU||!hasData(cl)||Date.now()-o.nv>72e5)return;Object.keys(cl).forEach(k=>{if(!BV_SUM.includes(k)&&cl[k]!=null)m[k]=cl[k]});m.stats=Object.assign({},m.stats,{done:Math.max((cl.stats||{}).done||0,(lo.stats||{}).done||0)})});
/* ==== fin módulo:bienvenida ==== */

/* ==== módulo:inicio ==== */
/* Inicio: la misión del día y lo que la acompaña (racha con protector, rango, reto de la semana, récords y cartas).
   Todo su estado vive en S.mis y se une entre equipos en msMerge. Las propuestas de otros módulos llegan por HOY_SRC. */
const MS={act:null,ld:'',C:null,eff:0,go:0,ls:null,ov:'',nt:null,t0:Date.now()};
const MS_SK={speaking:['mic','Speaking',5],reading:['book','Reading',6],listening:['head','Listening',5],grammar:['cap','Gramática',7],vocab:['cards','Vocabulario',3],writing:['pen','Writing',12]};
const MS_BY={speak:'speaking',reading:'reading',study:'listening',search:'listening',writing:'writing',learn:'grammar',use:'grammar',vocab:'vocab'};
/* ---- fechas y tiempo por habilidad ---- */
const msD=(i,k)=>{const d=k?new Date(k+'T12:00'):new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+(i||0));return dayKey(d.getTime())};
const msActive=k=>{const d=S.daily[k];return !!d&&((d.xp||0)>0||(d.n||0)>0)};
const msSec=(k,sk)=>(((S.daily[k]||{}).sk||{})[sk])||0;
const msBy=(k,sk)=>{const b=(S.daily[k]||{}).by||{};return Object.keys(b).reduce((a,x)=>a+(MS_BY[x]===sk?b[x]:0),0)};
const msMin=(sk,n)=>{let t=0;for(let i=0;i<n;i++){const k=msD(-i);t+=msSec(k,sk)/60||msBy(k,sk)*(sk==='vocab'?.4:4)}return t};
const msDays=()=>Object.keys(S.daily||{}).filter(k=>k<dayKey()&&((S.daily[k].sec||0)>=60||msActive(k))).length;
const msNew=()=>!msDays()&&(S.stats.done||0)<=4;
const msTx=h=>{const d=document.createElement('div');d.innerHTML=h;return d.textContent};
const msCut=(t,n)=>{t=String(t||'').trim();return t.length>n?t.slice(0,n-1).replace(/\s+\S*$/,'')+'…':t};
/* lo automático (crear la misión, pasar de día) se guarda sin marcar «cambios míos»: así un equipo recién abierto no le gana a la nube */
const msKeep=()=>{clearTimeout(MS.kt);MS.kt=setTimeout(()=>persistNow(),500)};
function msS(){const s=S.mis&&typeof S.mis==='object'&&!Array.isArray(S.mis)?S.mis:(S.mis={});['m','sv','gn','dn','rec','cards'].forEach(k=>{if(!s[k]||typeof s[k]!=='object'||Array.isArray(s[k]))s[k]={}});
  if(!s.v){s.v=1;s.c=0;s.rk=msRank().n;const g=msGap();if(g!=null&&g<=2)for(let i=0;i<Math.min(2,Math.floor((S.stats.streak||0)/5));i++)s.gn['base'+i]=1;s.rec=msRecs()}return s}

/* ---- rango: XP con nombre. La cabeza es la de la marca (pandaSVG); el cuerpo crece ---- */
const MS_RK=[['Cascarón',0,'Ya escuchas desde dentro'],['Polluelo',40,'Primeras palabras'],['Búho curioso',250,'Preguntas por todo'],['Búho oyente',800,'Distingues cada sonido'],['Búho conversador',2200,'Respondes sin traducir'],['Búho narrador',5500,'Cuentas historias enteras'],['Búho de altura',12000,'Vas donde quieres'],['Voz propia',25000,'Tu inglés suena a ti']];
let _msu=0;
function msOwl(k,size,cls){const u='mo'+(++_msu),O='#1c0e04',ol='stroke="'+O+'" stroke-width="2.4" stroke-linejoin="round"',
  hd=(cx,cy,w,t)=>pandaSVG({size:w,bg:false,uid:u}).replace('<svg ','<svg x="'+(cx-w/2)+'" y="'+(cy-.557*w)+'" ').replace(/class="sfmark[^"]*"/,'class="ms-hd"').replace(/<path class="pd-w .*?\/>/g,''),
  feet=y=>'<g stroke="#c2670a" stroke-width="4.5" stroke-linecap="round" fill="none"><path d="M84 '+y+'v7m-6 1l6-3 6 3M116 '+y+'v7m-6 1l6-3 6 3"/></g>',
  body=(cy,rx,ry)=>'<ellipse cx="100" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="url(#'+u+'b)" '+ol+'/><ellipse cx="100" cy="'+(cy+4)+'" rx="'+rx*.62+'" ry="'+ry*.78+'" fill="#ecd7ac"/>'+[[-12,0],[0,5],[12,0],[-7,13],[7,13],[0,21]].map(p=>'<path d="M'+(100+p[0]*rx/40-4)+' '+(cy+2+p[1]*ry/38)+'q4 5 8 0" stroke="#a87a43" stroke-width="2.2" fill="none" stroke-linecap="round"/>').join(''),
  fold=(cy,rx,ry,s)=>'<path transform="translate('+(100+s*rx*.86)+' '+(cy-ry*.55)+') scale('+s+' 1)" d="M0 0C14 8 16 '+ry*.9+' 0 '+ry*1.35+'C-9 '+ry+' -9 '+ry*.4+' 0 0Z" fill="#5a3818" '+ol+'/>',
  wing=(x,y,s,r)=>'<path transform="translate('+x+' '+y+') scale('+s+' 1) rotate('+r+')" d="M0 0C18 -26 46 -34 70 -30C66 -20 60 -14 54 -11C60 -9 62 -8 64 -6C56 2 48 5 41 5C45 8 46 10 47 13C34 20 14 18 0 12Z" fill="#6b431d" '+ol+'/><path transform="translate('+x+' '+y+') scale('+s+' 1) rotate('+r+')" d="M12 -6C24 -17 40 -23 54 -23M12 2C24 -6 36 -9 46 -9" stroke="#c8944f" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".75"/>',
  arcs=s=>'<g fill="none" stroke="var(--a)" stroke-width="5" stroke-linecap="round"><path class="ms-w1" d="M'+(100+s*76)+' 70q'+s*11+' 16 0 32"/><path class="ms-w2" d="M'+(100+s*89)+' 60q'+s*17+' 26 0 52" opacity=".55"/></g>',
  branch='<path d="M22 181c40 -7 110 -6 156 -1" stroke="#5a3818" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M158 178c6 -8 14 -11 22 -11c-3 8 -11 12 -22 11Z" fill="var(--g)" opacity=".8"/>';
  let s='';
  if(k===0)s='<path d="M100 34C136 34 158 88 158 122C158 157 132 180 100 180C68 180 42 157 42 122C42 88 64 34 100 34Z" fill="url(#'+u+'e)" '+ol+'/><g fill="#b68a52" opacity=".6"><circle cx="76" cy="78" r="5"/><circle cx="128" cy="92" r="4"/><circle cx="118" cy="62" r="3.4"/><circle cx="68" cy="152" r="4"/><circle cx="134" cy="150" r="5"/><circle cx="96" cy="164" r="3.4"/></g><g stroke="var(--a3)" stroke-width="7" stroke-linecap="round"><path d="M70 118v6M82 109v24M94 116v10M106 104v34M118 113v16M130 118v6"/></g><path d="M44 112C44 14 156 14 156 112" stroke="var(--a2)" stroke-width="10" fill="none" stroke-linecap="round"/><rect x="30" y="98" width="25" height="44" rx="11" fill="var(--a3)" '+ol+'/><rect x="145" y="98" width="25" height="44" rx="11" fill="var(--a3)" '+ol+'/>';
  else if(k===1)s=hd(100,88,158)+'<path d="M44 118l13 11 14 -13 14 14 15 -14 15 14 14 -14 14 13 13 -11C157 157 134 183 100 183C66 183 43 157 44 118Z" fill="url(#'+u+'e)" '+ol+'/><g fill="#b68a52" opacity=".6"><circle cx="74" cy="152" r="5"/><circle cx="126" cy="146" r="4"/><circle cx="104" cy="166" r="4"/></g><path d="M34 178l10 -9 7 10M156 180l9 -8 8 9" fill="#ecd7ac" '+ol+'/>';
  else if(k===2)s=body(144,38,34)+fold(144,38,34,-1)+fold(144,38,34,1)+feet(176)+hd(100,82,168);
  else if(k===3)s=branch+body(138,42,38)+fold(138,42,38,-1)+fold(138,42,38,1)+feet(172)+hd(100,78,160)+arcs(-1)+arcs(1);
  else if(k===4)s=branch+wing(63,132,-1,28)+body(140,42,38)+fold(140,42,38,1)+feet(172)+hd(88,84,150)+'<path d="M136 14h40a12 12 0 0 1 12 12v24a12 12 0 0 1 -12 12h-20l-14 13 2 -13h-8a12 12 0 0 1 -12 -12V26a12 12 0 0 1 12 -12Z" fill="var(--a)" '+ol+'/><g stroke="var(--on)" stroke-width="5" stroke-linecap="round"><path d="M139 35v6M148 29v18M157 34v8M166 27v22M175 34v8"/></g>';
  else if(k===5)s=branch+body(140,43,39)+fold(140,43,39,-1)+fold(140,43,39,1)+hd(100,74,158)+'<path d="M62 118c22 12 54 12 76 0l3 11c-24 13 -58 13 -82 0Z" fill="var(--a3)" '+ol+'/><path d="M100 148C86 138 66 138 52 143v32c14 -5 34 -5 48 5c14 -10 34 -10 48 -5v-32c-14 -5 -34 -5 -48 5Z" fill="#fff7e4" '+ol+'/><path d="M100 148v32M62 152c9 -2 19 -1 28 3M62 162c9 -2 19 -1 28 3M138 152c-9 -2 -19 -1 -28 3M138 162c-9 -2 -19 -1 -28 3" stroke="#b68a52" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  else{const M=k===7?'<g stroke="var(--a)" stroke-width="5" stroke-linecap="round">'+Array.from({length:52},(_,i)=>{const a=i/52*6.283,h=3+13*Math.abs(Math.sin(i*1.15)*Math.cos(i*.43)),r=78;return '<path d="M'+(100+r*Math.cos(a)).toFixed(1)+' '+(98+r*Math.sin(a)).toFixed(1)+'L'+(100+(r+h)*Math.cos(a)).toFixed(1)+' '+(98+(r+h)*Math.sin(a)).toFixed(1)+'" opacity="'+(.5+h/36).toFixed(2)+'"/>'}).join('')+'</g><circle cx="100" cy="98" r="71" fill="var(--p3)"/>':'<g stroke="var(--a)" stroke-width="5" stroke-linecap="round" fill="none"><path d="M40 184q10 -9 20 0t20 0" opacity=".5"/><path d="M112 190q10 -9 20 0t20 0" opacity=".8"/></g>';
    s=M+wing(70,122,-1,-14)+wing(130,122,1,-14)+body(132,36,36)+'<path d="M88 164l12 20 12 -20Z" fill="#5a3818" '+ol+'/>'+hd(100,82,k===7?136:146)}
  return '<svg class="ms-owl'+(cls?' '+cls:'')+'" width="'+size+'" height="'+size+'" viewBox="0 0 200 200" aria-hidden="true"><defs><radialGradient id="'+u+'e" cx=".42" cy=".3" r=".8"><stop offset="0" stop-color="#fff7e4"/><stop offset=".65" stop-color="#ecd7ac"/><stop offset="1" stop-color="#c39a61"/></radialGradient><radialGradient id="'+u+'b" cx=".5" cy=".25" r=".9"><stop offset="0" stop-color="#a06c35"/><stop offset="1" stop-color="#4a2e14"/></radialGradient></defs>'+s+'</svg>'}
function msRank(x){x=x==null?S.stats.xp||0:x;let i=0;while(i<7&&x>=MS_RK[i+1][1])i++;let a=MS_RK[i][1],b,n=i;if(i<7)b=MS_RK[i+1][1];else{const q=Math.floor((x-a)/1e4);a+=q*1e4;b=a+1e4;n=7+q}
  return{i,n,x,l:b-x,p:Math.max(.02,(x-a)/(b-a)),t:n>7?'Voz propia '+(n-6):MS_RK[i][0],nx:n>=7?'Voz propia '+(n-5):MS_RK[i+1][0]}}
function msXp(n){if(!n)return;S.stats.xp+=n;const k=dayKey(),d=S.daily[k]=S.daily[k]||{sec:0,xp:0,n:0};d.xp=(d.xp||0)+n;updHdr()}

/* ---- racha con protector: se gana uno cada 5 días de práctica (máximo 2) y cubre solo un día perdido ---- */
function msGap(){if(!S.stats.day)return null;const a=new Date(S.stats.day);if(isNaN(a))return null;a.setHours(12,0,0,0);const b=new Date();b.setHours(12,0,0,0);return Math.round((b-a)/864e5)}
const msShield=()=>{const s=msS();return Math.max(0,Math.min(2,Object.keys(s.gn).length-Object.keys(s.sv).filter(k=>!msActive(k)).length))};
function msRoll(){const s=S.stats,M=msS(),g=msGap();if(g==null||g<2||!s.streak)return;const lost=g-1,sh=msShield();
  if(lost<=sh){for(let i=1;i<=lost;i++)M.sv[msD(-i)]=1;const y=new Date();y.setDate(y.getDate()-1);s.day=y.toDateString();M.nt={d:dayKey(),k:'sv',n:lost}}
  else{M.nt={d:dayKey(),k:'new',n:s.streak};msBest('racha',s.streak);s.streak=0}
  msKeep()}
function msDay(){const s=S.stats,M=msS(),t=new Date().toDateString();if(s.day===t)return;msRoll();const g=msGap();if(g!=null&&g<0)return;s.streak=g===1?(s.streak||0)+1:1;s.day=t;
  M.c=(M.c||0)+1;if(M.c>=5){if(msShield()<2){M.gn[dayKey()]=1;M.c=0;M.nt={d:dayKey(),k:'gn'}}else M.c=5}}
{const _b=bumpStats;bumpStats=function(p,r){let e=0;try{msDay();const k=dayKey(),d=S.daily[k]=S.daily[k]||{sec:0,xp:0,n:0};if(!r){e=Math.min(40,Math.max(0,Math.round(((d.sec||0)-(d.xs||0))/40)));d.xs=d.sec||0;S.stats.xp+=e;d.xp=(d.xp||0)+e}else if(window._sec==='vocab')msWk('vocab',1)}catch(x){console.warn('xp',x)}MS.eff=e;try{return _b.apply(this,arguments)}finally{MS.eff=0}}}
/* el esfuerzo (1 XP por cada 40 s practicados) se suma al acierto y se anuncia junto */
{const _f=fxReward;fxReward=function(p,r,g){return _f.call(this,p,r,(g||0)+(MS.eff||0))}}

/* ---- récords: solo se celebran cuando ya había una marca que superar ---- */
const MS_RC={conv:['Conversación más larga',v=>pfTime(v)],min:['Día con más minutos',v=>v+' min'],racha:['Racha más larga',v=>v+(v===1?' día':' días')],txt:['Texto más largo superado',v=>v+' palabras'],xp:['Día con más XP',v=>v+' XP']};
function msRecs(){const r={},add=(k,v)=>{if(v>0)r[k]={v:Math.round(v),d:dayKey()}};let c=0;try{((S.spk||{}).h||[]).forEach(h=>{if(h&&!h.del&&h.dur>c&&h.dur<5400)c=h.dur})}catch(e){}add('conv',c);
  let m=0,x=0;Object.values(S.daily||{}).forEach(d=>{m=Math.max(m,Math.floor((d.sec||0)/60));x=Math.max(x,d.xp||0)});add('min',m);add('xp',x);add('racha',S.stats.streak||0);
  try{if(RM.d){let w=0;const P=rmS().p;RM_LV.forEach(l=>(RM.d.levels[l]||[]).forEach(t=>{const p=P[t.id];if(p&&(p.p&&p.p.ok||p.l&&p.l.ok))w=Math.max(w,t.w)}));add('txt',w)}}catch(e){}return r}
function msBest(k,v){const R=msS().rec,o=R[k];if(!o||v>o.v){R[k]={v,d:dayKey()};return o||null}return null}
/* devuelve la frase del récord más notable de esta actividad, o nada */
function msRecNew(){const N=msRecs(),R=msS().rec,t=dayKey(),out=[];['conv','txt','racha','min','xp'].forEach(k=>{const n=N[k],o=R[k];if(!n)return;if(!o){R[k]=n;return}if(n.v<=o.v)return;const min={conv:30,txt:50,racha:3,min:5,xp:40}[k],big=k==='racha'?o.d!==msD(-1):k==='min'||k==='xp'?o.d!==t:true;R[k]={v:n.v,d:t};if(big&&o.v>=min)out.push([k,n.v,o.v])});
  const r=out[0];return r?{k:r[0],t:MS_RC[r[0]][0],v:MS_RC[r[0]][1](r[1]),o:MS_RC[r[0]][1](r[2])}:null}

/* ---- reto de la semana: uno, sobre lo que menos practicas ---- */
const msMon=()=>msD(-((new Date().getDay()+6)%7)),msLeft=()=>6-((new Date().getDay()+6)%7);
const MS_WK={speaking:[3,n=>n>1?'Habla '+n+' veces':'Habla una vez'],listening:[3,n=>n>1?'Escucha '+n+' audios':'Escucha un audio'],reading:[2,n=>n>1?'Lee '+n+' textos':'Lee un texto'],writing:[2,n=>n>1?'Escribe '+n+' textos o conversaciones':'Escribe un texto o una conversación'],grammar:[3,n=>n>1?'Haz '+n+' prácticas de gramática':'Haz una práctica de gramática'],vocab:[30,n=>'Repasa '+n+' palabras'],mis:[4,n=>n>1?'Completa la misión '+n+' días':'Completa una misión']};
function msWkGet(){const s=msS(),w=msMon();if(s.wk&&s.wk.w===w)return s.wk;const l=msLeft();if(msDays()<2||l<1)return null;
  const en=TL()==='en',L=(en?['speaking','listening','reading','writing','grammar','vocab']:['listening','reading','grammar','writing']).filter(k=>k!=='vocab'||Object.keys(S.vocab||{}).length>=12).map(k=>[k,msMin(k,14)*(k==='vocab'?2:1)]).sort((a,b)=>a[1]-b[1]),top=Math.max(...L.map(x=>x[1])),last=(s.wk||{}).k;
  const k=top>0&&L[0][1]>top*.6?'mis':(L.find(x=>x[0]!==last)||L[0])[0],n=k==='vocab'?Math.min(30,Math.max(10,Object.keys(S.vocab||{}).length)):Math.min(MS_WK[k][0],l+1);
  s.wk={w,k,n,p:0};msKeep();return s.wk}
function msWk(k,n){const w=msWkGet();if(!w||w.k!==k||w.ok)return;w.p=Math.min(w.n,(w.p||0)+n);if(w.p>=w.n){w.ok=Date.now();msXp(60);MS.wok=1}}

/* ---- contenido: se carga lo justo para saber qué toca ---- */
function msCards(){return MS.C?Promise.resolve(MS.C):fetch('content/cards_en.json?'+LIBCV).then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>MS.C=d)}
function msLoad(){const tl=TL(),L=tl==='en'?[spLoad(),rmLoad(),lsLoad(),wpLoad(),msCards(),hasG()?0:wPing()]:[rpLoad(),lsLoad(),wpLoad()];return Promise.race([Promise.allSettled(L),new Promise(r=>setTimeout(r,3500))]).then(()=>{if(TL()===tl)MS.ld=tl})}
const msWpm=lv=>/^A/.test(lv)?100:/^B/.test(lv)?150:190,msLv=L=>L.includes(S.level)?S.level:L[L.length-1];
const msHalfTx=()=>{const w=S.wr||{},t=String(w.text||'').trim();return t.split(/\s+/).length>=8&&t!==String(w.checked||'').trim()};
/* ---- lo que se puede proponer ahora mismo. w: 90+ a medias, 70–89 vence hoy, 40–69 siguiente paso ---- */
function msCand(){const C=[],en=TL()==='en',lv=S.level,add=(k,sk,t,s,w,m,x)=>C.push(Object.assign({k,sk,t,s,w,m:Math.max(1,Math.round(m))},x)),tr=f=>{try{f()}catch(e){console.warn('hoy',e)}},age=t=>(Date.now()-(t||0))/864e5,half=t=>{const a=age(t);return a<4?92:a<15?64:0};
  tr(()=>{const v=S.lastVid,r=v&&S.resume[v.id];if(!r||r.d&&r.d-r.t<20)return;const w=half(r.ts);if(w)add('vid','listening','Termina «'+msCut(v.title||'tu video',48)+'»','Te quedaste en '+fmt(r.t)+(r.d?' de '+fmt(r.d):''),w,r.d?Math.min(12,(r.d-r.t)/60+1):6,{h:1})});
  tr(()=>{const n=dueItems().length;if(n>=3)add('voc','vocab','Repasa '+(n>20?20:n)+' palabras',n>20?'Tienes '+n+' para hoy: con 20 basta':'Vencen hoy: un vistazo y se quedan',n>=8?84:74,Math.max(2,Math.min(6,n*.3)))});
  tr(()=>{const n=lxDue();if(n)add('gr','grammar',n>1?'Corrige '+Math.min(15,n)+' ejercicios que fallaste':'Corrige un ejercicio que fallaste','Repaso de gramática que vence hoy',n>3?80:72,Math.max(2,Math.min(6,n*.4)))});
  tr(()=>{const x=lxNext();if(!x)return;const p=lxP(x.id),b=p.seen&&(p.stars||0)<2;add('lx:'+x.id,'grammar',(b?'Sigue la clase: ':'Clase: ')+x.t,b?'La empezaste y falta la prueba':x.why?msTx(x.why):'Tu siguiente clase de '+x.lv,b?70:50,b?6:8,{h:b?1:0})});
  tr(()=>{if(!msHalfTx())return;const p=S.wr.path;add('wrt','writing','Termina tu texto','«'+msCut(S.wr.text,60)+'»',88,8,{h:1,p:p?1:0})});
  tr(()=>{const D=WP[TL()],L=rpLvs(),l=msLv(L),A=(D&&D[l])||[],P=wpP(l),i=A.findIndex((x,i)=>!(P['t'+i]&&P['t'+i].best>=12));if(i>=0&&!msHalfTx())add('wp:'+l+':'+i,'writing','Escribe «'+A[i].title+'»',A[i].type+' con guía, párrafo por párrafo',45,/^A/.test(l)?8:14)});
  if(en){
    tr(()=>{const A=rmS().at;Object.keys(A).forEach(k=>{const a=A[k],t=rmGet(k.split('|')[0]);if(!t||a.s>2||a.s<2&&!a.w.some(x=>(x||'').trim())&&age(a.d)>1)return;const w=half(a.d);if(w)add('rmh:'+k,'reading','Termina «'+t.title+'»',a.s===2?'Te faltan las preguntas':'Lo dejaste a medias',w+(a.s===2?2:0),a.s===2?4:t.w/msWpm(t.lv)+2,{h:1,d:a.d})})});
    tr(()=>{const h=((S.wes||{}).h||[]).filter(h=>h&&!h.res&&!h.del&&(h.L||[]).some(m=>m.r==='u')).sort((a,b)=>(b.up||b.ts)-(a.up||a.ts))[0],w=h&&half(h.up||h.ts);if(w)add('weh:'+h.id,'writing','Sigue tu conversación','«'+msCut(h.ti||'Conversación escrita',50)+'», por donde ibas',w,5,{h:1})});
    tr(()=>{const d=(S.ue||{}).dr;if(d&&d.k)add('dr:'+d.k,'grammar','Termina tu examen de práctica','Use of English '+d.k.replace(/_.*/,'')+', a medias',90,10,{h:1})});
    tr(()=>{if(!RM.d)return;const L=RM_LV,P=rmS().p,un=l=>(RM.d.levels[l]||[]).find(t=>{const p=P[t.id]||{};return !(p.p&&p.p.ok||p.l&&p.l.ok)}),m=t=>t.w/msWpm(t.lv)+t.q.length*.4,q=(t,w,n)=>t&&add('rm:'+t.id,'reading','Lee «'+t.title+'»',t.w+' palabras y '+t.q.length+' preguntas',w,m(t),n);
      const l=L.includes(lv)?lv:'B1',t=un(l)||l==='B1'&&un('B1+');q(t,55);if(!t){const c=(RM.d.levels[l]||[]).find(t=>!((P[t.id]||{}).l||{}).ok);if(c&&!rmLvSt(l).ok)add('rml:'+c.id,'reading','Level Check: «'+c.title+'»','Para dar por superado '+l+' en Reading',52,m(c))}
      const e={A1:'A1',A2:'A2',B1:'A2',B2:'B1',C1:'B1',C2:'B1+'}[l],n=un(e);if(n)q(n,20,{nw:1})});
    tr(()=>{if(!SP.d||!ES.L||!hasG())return;const c=tyCy(),A=pfCy(),N=mcNx(c,esL(),lgL(),A[A.findIndex(x=>x.id===c.id)+1]);add('sp:'+N[3],'speaking',msTx(N[0]),msTx(N[1]),60,c.sec/60+3,{b:N[2]})});
    tr(()=>{if(MS.C)add('rep','speaking','Repite 5 frases en voz alta','Escuchas una frase y la dices tú',hasG()?30:55,2)});
    tr(()=>{if(msWords(lv).length>=5)add('w5','vocab','Aprende 5 palabras de '+lv,'Mañana te las volvemos a preguntar',Object.keys(S.vocab||{}).length<30?52:28,2)});
  }else tr(()=>{const D=RP[TL()],l=msLv(rpLvs()),A=(D&&D[l])||[],P=rpProg(l),i=A.findIndex((t,i)=>!(P['t'+i]&&P['t'+i].best>=70));if(i>=0)add('rp:'+l+':'+i,'reading','Lee «'+A[i].title+'»','Un texto de '+l+' con preguntas',55,A[i].paragraphs.join(' ').split(/\s+/).length/90+2)});
  const X=[];(window.HOY_SRC||[]).forEach(f=>tr(()=>{const r=f();if(r&&r.k&&MS_SK[r.sk])X.push({k:'x:'+r.k,sk:r.sk,t:r.t,s:r.s||'',w:+r.w||40,m:r.m||MS_SK[r.sk][2],h:r.w>=90?1:0,go:r.go})}));
  if(!X.some(x=>x.sk==='listening'))tr(()=>{const D=LSD[TL()],L=Object.keys(D||{});if(!L.length)return;const l=L.includes(lv)?lv:L[L.length-1],P=lsProg(l),i=(D[l]||[]).findIndex((t,i)=>!t.real&&!(P['t'+i]&&P['t'+i].best>=70)),t=(D[l]||[])[i];if(t)add('ls:'+l+':'+i,'listening','Escucha «'+t.title+'»',(t.topic?t.topic+': ':'')+'un audio y '+(t.qs||[]).length+' preguntas',55,(t.segs||[]).map(g=>g[1]).join(' ').split(/\s+/).length/130+2)});
  return C.concat(X)}
const msPend=(k,C)=>(C||msCand()).find(c=>c.k===k);
/* ---- abrir ---- */
async function msRun(k,C){const [p,...z]=k.split(':'),v=z.join(':');
  if(p==='x'){const c=msPend(k,C);if(!c)throw new Error('ya no está');return c.go()}
  if(p==='rep')return msRep();if(p==='w5')return msWord();
  if(p==='vid')return openYT(S.lastVid);
  if(p==='voc'){show('vocab');return setVtab('review')}
  if(p==='gr'){const g=lxS();g.tab='rev';g.fold=null;LX=null;show('learn');return lxRevStart()}
  if(p==='lx'){show('learn');return lxOpen(v)}
  if(p==='wrt'){S.wrv=S.wr.path?'task':'free';return show('writing')}
  if(p==='wp'){if(!await wpLoad())throw 0;const [l,i]=v.split(':');S.wrv='path';show('writing');return wpOpen(l,+i)}
  if(p==='weh'){await spLoad();S.wrv='esq';show('writing');return weOpen(v)}
  if(p==='dr'){await ueLoad();const [l,i]=v.split('_');UE.back=0;UE.v='home';UE.r=null;show('use');return ueTest(l,+i)}
  if(p==='rm'||p==='rml'||p==='rmh'){if(!await rmLoad())throw 0;const [id,m]=v.split('|');S.rdview='path';show('reading');return rmOpen(id,p==='rml'?'l':m||'p')}
  if(p==='rp'){if(!await rpLoad())throw 0;const [l,i]=v.split(':');show('reading');return rpOpen(l,+i)}
  if(p==='ls'){if(!await lsLoad())throw 0;const [l,i]=v.split(':');S.lsview='path';show('search');await lsHome(l);return lsOpen(l,+i)}
  if(p==='sp'){await spLoad();spS().tab='esq';show('speak');return new Function(v)()}
  throw new Error(k)}
/* ---- la misión: se fija una vez al día y por idioma ---- */
const msMis=()=>{const M=msS().m[TL()];return M&&M.d===dayKey()&&Array.isArray(M.st)&&M.st.length?M:null};
function msBal(){const o={},m={};let top=0;Object.keys(MS_SK).forEach(k=>{m[k]=msMin(k,7)*(k==='vocab'?2:1);top=Math.max(top,m[k])});Object.keys(m).forEach(k=>o[k]=top?18*(1-m[k]/top):0);return o}
function msPick(C,have,max,no){const g=S.goal||10,B=msBal(),used=new Set(have.map(x=>x.sk)),out=[];let tot=have.reduce((a,x)=>a+x.m,0);
  C.filter(c=>!c.nw&&!(no||[]).includes(c.k)).map(c=>({c,v:c.w+(c.w<90?B[c.sk]:0)-Math.max(0,c.m-g)*2})).sort((a,b)=>b.v-a.v).forEach(({c})=>{if(out.length>=max||used.has(c.sk)||have.length+out.length>1&&tot+c.m>Math.max(9,g*1.6))return;used.add(c.sk);out.push(c);tot+=c.m});return out}
const msStep=(c,y)=>{const o={k:c.k,sk:c.sk,t:c.t,s:c.s,m:c.m,b:msSec(dayKey(),c.sk),n:msBy(dayKey(),c.sk)};if(c.h)o.h=1;if(c.b)o.a=c.b;if(y)o.y=y;return o};
const MS_Y={rep:'Tu boca aprende igual que tu oído: repitiendo.',rm:'Un texto corto que se entiende entero enseña más que uno largo a medias.',w5:'Cinco palabras al día son más de mil en un año.'};
function msMake(){const s=msS(),C=msCand();let st=[];if(TL()==='en'&&msNew()){const r=C.find(c=>c.k==='rep'),t=C.find(c=>c.nw),w=C.find(c=>c.k==='w5');st=[r&&msStep(r,MS_Y.rep),t&&msStep(t,MS_Y.rm),w&&msStep(w,MS_Y.w5)].filter(Boolean)}
  if(st.length<2)st=msPick(C,[],3).sort((a,b)=>b.w-a.w).map(c=>msStep(c));if(!st.length)return null;
  const M=s.m[TL()]={d:dayKey(),ts:Date.now(),lv:S.level,st};msKeep();return M}
const msAlt=(M,x,C)=>C.filter(c=>c.sk===x.sk&&!c.nw&&c.k!==x.k).sort((a,b)=>b.w-a.w)[0]||msPick(C,M.st.filter(y=>y!==x),1,[x.k])[0];
/* un paso desaparece si su actividad ya no está: si se practicó cuenta como hecho; si no, se cambia por otro */
function msCheck(M){const C=msCand(),T=dayKey();let ch=0;if(M.lv!==S.level&&msNew()&&!M.st.some(x=>x.dn)&&!MS.act){delete msS().m[TL()];msMake();return 1}if(M.lv!==S.level){M.lv=S.level;M.st.forEach((x,i)=>{if(!x.dn&&!x.h&&!/^(voc|gr|vid|x:)/.test(x.k)&&!(MS.act&&MS.act.k===x.k)){const o=msAlt(M,x,C);if(o){M.st[i]=msStep(o);ch=1}}})}
  M.st.forEach((x,i)=>{if(x.dn||MS.act&&MS.act.k===x.k)return;if(msSec(T,x.sk)-(x.b||0)>=x.m*60){msMark(M,i);ch=1;return}
    if(x.k==='rep'||x.k==='w5'||msPend(x.k,C)||x.k.slice(0,2)==='x:'&&Date.now()-MS.t0<4000)return;if(x.k.slice(0,3)==='rm:'&&RM.d&&rmGet(x.k.slice(3))&&!(rmS().p[x.k.slice(3)]||{}).p)return;if(/^(rm|sp|ls|wp|rp)/.test(x.k)&&(!MS.ld||x.k.slice(0,3)==='sp:'&&!hasG()))return;
    if(msBy(T,x.sk)>(x.n||0)){msMark(M,i);ch=1;return}const o=msAlt(M,x,C);if(o){M.st[i]=msStep(o);ch=1}});if(ch)msKeep();return ch}
function msSwap(i){const M=msMis(),x=M&&M.st[i];if(!x||x.dn)return;M.no=(M.no||[]).concat(x.k).slice(-12);let o=msPick(msCand(),M.st.filter(y=>y!==x),1,M.no)[0];if(!o){M.no=[x.k];o=msPick(msCand(),M.st.filter(y=>y!==x),1,M.no)[0]}if(!o)return toast('Por ahora no hay otro paso distinto');M.st[i]=msStep(o);save();MS.in='st';renderHome();const b=document.querySelector('.ms-go');if(b)b.focus({preventScroll:true})}
/* ---- marcar un paso: 10 XP, con combo si vas seguido (×1,25 y ×1,5) ---- */
function msMark(M,i){const x=M.st[i],t=Date.now();if(x.dn)return 0;x.dn=t;M.cb=M.lt&&t-M.lt<27e5?Math.min(2,(M.cb||0)+1):0;M.lt=t;x.xp=Math.round(10*[1,1.25,1.5][M.cb]);let g=x.xp;msDay();msXp(x.xp);
  if(M.st.every(y=>y.dn)&&!M.ok){M.ok=t;g+=20;msXp(20);msS().dn[dayKey()]=1;msWk('mis',1);msCard(M)}return g}
function msCard(M){if(M.card||TL()!=='en')return;const s=msS();if(!MS.C){msCards().then(()=>{if(!M.card){msCard(M);save();if(NV.v==='home')renderHome()}}).catch(()=>{});return}
  const L=MS.C.cards,mx=Math.max(3,LEVELS.indexOf(S.level)+2),U=L.filter(c=>!s.cards[c.id]),P=U.filter(c=>LEVELS.indexOf(c.l)<mx),A=P.length?P:U.length?U:L,c=A[Math.floor(Math.random()*A.length)];M.card=c.id;if(!s.cards[c.id])s.cards[c.id]=Date.now()}
async function msGo(i){const M=msMis(),x=M&&M.st[i];if(!x||MS.go)return;MS.go=1;msShOff();const C=msCand();
  if(!/^(rep|w5)$/.test(x.k)&&!msPend(x.k,C)&&!/^(rm|sp|ls|wp|rp|lx)/.test(x.k)){MS.go=0;const o=msAlt(M,x,C);if(o){M.st[i]=msStep(o);save()}toast('Ese paso ya no estaba. Aquí tienes otro');return NV.v==='home'?renderHome():show('home')}
  MS.act={k:x.k,sk:x.sk,tl:TL(),xp:S.stats.xp,t:Date.now()};try{await msRun(x.k,C)}catch(e){console.warn('paso',e);MS.act=null;toast('No se pudo abrir. Revisa tu conexión.')}finally{MS.go=0}}
async function msMore(k){if(MS.go)return;MS.go=1;try{await msRun(k)}catch(e){toast('No se pudo abrir. Revisa tu conexión.')}finally{MS.go=0}}
/* ---- fin de una actividad ---- */
document.addEventListener('sf:done',e=>{try{msDone(e.detail||{})}catch(x){console.warn('misión',x)}});
function msDone(d){const sk=d.sk,t=Date.now();if(!MS_SK[sk]||MS.ls&&MS.ls.sk===sk&&t-MS.ls.t<2500)return;MS.ls={sk,t};msDay();MS.wok=0;if(sk!=='vocab')msWk(sk,1);
  const M=msMis(),A=MS.act&&MS.act.tl===TL()&&MS.act.sk===sk?MS.act:null;let i=-1,g=0;
  if(M){if(A)i=M.st.findIndex(x=>x.k===A.k);if(i<0&&d.id)i=M.st.findIndex(x=>!x.dn&&x.sk===sk&&x.k.includes(d.id));if(i<0)i=M.st.findIndex(x=>!x.dn&&x.sk===sk);if(i>=0)g=msMark(M,i)}
  const rec=msRecNew(),wok=MS.wok;save();
  if(A&&M&&i>=0){MS.act=null;clearTimeout(MS.st);MS.pd=1;MS.st=setTimeout(()=>msSheet({i,xp:S.stats.xp-A.xp,rec,wok}),matchMedia('(prefers-reduced-motion: reduce)').matches?500:1300)}
  else{const n=M?M.st.filter(x=>x.dn).length:0;if(g&&M.ok)toast('Misión de hoy completa');else if(g)toast('Paso '+n+' de '+M.st.length+' de hoy, hecho · +'+g+' XP');else if(rec)toast('Récord: '+msLow(rec.t)+', '+rec.v);else if(wok)toast('Reto de la semana cumplido · +60 XP')}
  if(NV.v==='home'&&!MS.ov)renderHome()}
setInterval(()=>{if(document.hidden||!MS.ld)return;const M=msMis();if(!M){if(NV.v==='home'&&!MS.ov)renderHome();return}if(M.ok)return;const n=M.st.filter(x=>x.dn).length;if(msCheck(M)){const k=M.st.filter(x=>x.dn).length;if(k>n){save();toast(M.ok?'Misión de hoy completa':'Paso '+k+' de '+M.st.length+' de hoy, hecho')}if(NV.v==='home'&&!MS.ov)renderHome()}},15000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&NV.v==='home'&&!MS.ov)renderHome()});
/* ---- la onda del día: cada paso es un tramo; la sombra espera y tu voz la llena ---- */
function msWave(M,nw){const N=11,sd=[...M.d].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7),f=(g,i)=>{const x=i/(N-1),a=Math.abs(Math.sin((g*N+i)*1.15+sd%97)*Math.cos((g*N+i)*.43+sd%13));return(.2+.8*Math.pow(Math.sin(Math.PI*(.08+x*.84)),.9)*(.35+.65*a)).toFixed(2)},cu=M.st.findIndex(x=>!x.dn),n=M.st.filter(x=>x.dn).length;
  return '<div class="ms-wv" role="img" aria-label="'+n+' de '+M.st.length+' pasos hechos">'+M.st.map((x,g)=>'<span class="'+(x.dn?'ok':g===cu?'now':'')+(nw===g?' nw':'')+'">'+Array.from({length:N},(_,i)=>'<i style="--h:'+f(g,i)+';--n:'+i+'"></i>').join('')+'</span>').join('')+'</div>'}
/* ---- Inicio ---- */
const MS_G={rep:'Oyes una frase, tocas el micrófono y la dices tú.',w5:'Toca la palabra para oírla y pasa a la siguiente cuando quieras.',rm:'Toca cualquier palabra que no conozcas y verás qué significa.',speaking:'Habla como te salga: la corrección viene después.',reading:'Toca cualquier palabra que no conozcas y verás qué significa.',listening:'Puedes bajar la velocidad y repetirlo las veces que quieras.',grammar:'Primero la explicación corta, luego la práctica. Si sales, se guarda.',vocab:'Intenta recordar antes de mirar la respuesta.',writing:'Escribe con lo que sabes. Todo se guarda solo.'};
const msIc=(k,n)=>ic(MS_SK[k][0],n||20),msDoing=x=>MS_SK[x.sk][1]+' · unos '+x.m+' min';
function msNow(M){const n=M.st.filter(x=>x.dn).length,T=M.st.length,cu=M.st.findIndex(x=>!x.dn),d=S.daily[dayKey()]||{},g=S.goal||10,mi=Math.floor((d.sec||0)/60),left=M.st.filter(x=>!x.dn).reduce((a,x)=>a+x.m,0),nw=msNew()&&!n,xp=d.xp||0;
  if(cu<0)return msDoneHtml(M,xp);
  const x=M.st[cu],o=M.st.map((y,i)=>[y,i]).filter(z=>z[1]!==cu),gd=msDays()<5&&(MS_G[x.k.split(':')[0]]||MS_G[x.sk]);
  return '<div class="ms-now" data-sk="'+x.sk+'"><div class="ms-a"><div class="ms-hd"><div><h2>'+(nw?'Empieza por aquí':n?'Llevas '+n+' de '+T:'Para hoy, '+T+(T>1?' pasos':' paso'))+'</h2><p>'+(mi>=g?'Tu meta de '+g+' min ya está cumplida. Lo que queda es opcional.':nw?T+' pasos, unos '+left+' min':'Unos '+left+' min'+(n?' más':' en total'))+'</p></div>'+msRkBtn()+'</div>'+msWave(M)+
   '<div class="ms-st"><h3>'+esc(x.t)+'</h3><p class="ms-mt">'+msIc(x.sk,20)+'<span>'+msDoing(x)+'</span>'+(nw?'':'<button class="ms-sw" onclick="msSwap('+cu+')" aria-label="Cambiar este paso por otro">Cambiar</button>')+'</p><p class="ms-y">'+esc(x.y||x.s)+'</p><button class="on ms-go" onclick="msGo('+cu+')">'+(x.h?'Continuar':n?'Siguiente paso':'Empezar')+'</button>'+(gd?'<p class="ms-gd">'+esc(gd)+'</p>':'')+'</div></div>'+
   '<div class="ms-b">'+msRkBtn(1)+'<ol class="ms-l">'+o.map(([y,i])=>'<li'+(y.dn?' class="ok"':'')+'>'+(y.dn?'<div>'+ic('check',20)+'<span><b>'+esc(y.t)+'</b></span><em>+'+(y.xp||10)+' XP</em></div>':'<button data-sk="'+y.sk+'" onclick="msGo('+i+')">'+msIc(y.sk,20)+'<span><b>'+esc(y.t)+'</b><small>'+msDoing(y)+'</small></span></button>')+'</li>').join('')+'</ol>'+'</div></div>'}
function msDoneHtml(M,xp){const T=M.st.length,s=msS(),c=M.card&&MS.C&&MS.C.cards.find(x=>x.id===M.card),used=M.st.map(x=>x.k),ex=msPick(msCand(),[],1,used)[0];
  return '<div class="ms-now fin"><div class="ms-a"><div class="ms-hd"><div><h2>Listo por hoy</h2><p>'+T+' de '+T+(T>1?' pasos':' paso')+' · +'+xp+' XP</p></div>'+msRkBtn()+'</div>'+msWave(M)+(c?msCardHtml(c,!M.cf):M.card||TL()!=='en'?'':'<p class="msg">Tu carta de hoy aparecerá cuando haya conexión.</p>')+'</div>'+
   '<div class="ms-b">'+msRkBtn(1)+(ex?'<p class="ms-ex">Si quieres seguir (es opcional):</p><ol class="ms-l"><li><button onclick="msMore(\''+esc(ex.k).replace(/\\/g,'\\\\').replace(/&#39;|'/g,"\\'")+'\')">'+msIc(ex.sk,20)+'<span><b>'+esc(ex.t)+'</b><small>'+msDoing(ex)+'</small></span></button></li></ol>':'')+'</div></div>'}
/* ---- carta del día: contenido útil, siempre gratis ---- */
const msGot=c=>(S.phrases||[]).some(p=>p.t===c.en);
function msCardHtml(c,shut){const n=Object.keys(msS().cards).length,t=c.k==='c';return '<div class="ms-cf'+(shut?' shut':'')+'"><div class="ms-cr"><div class="ms-ckw"><button class="ms-ck" onclick="msFlip()"'+(shut?'':' tabindex="-1" aria-hidden="true"')+'><span class="ms-cw" aria-hidden="true">'+Array.from({length:23},(_,i)=>'<i style="--h:'+(.16+.84*Math.pow(Math.sin(Math.PI*i/22),1.2)*(.45+.55*Math.abs(Math.sin(i*1.7)))).toFixed(2)+'"></i>').join('')+'</span><b>Tu carta de hoy</b><small>Toca para abrirla</small></button></div><div class="ms-cv"'+(shut?' aria-hidden="true" inert':'')+'>'+msCardIn(c)+'<div class="ms-cb"><button onclick="msAlbum()">Mis cartas · '+n+'</button></div></div></div></div>'}
function msCardIn(c){const g=msGot(c);return '<div class="ms-ch"><div class="grow"><h3 lang="en-GB">'+esc(c.en)+'</h3><p class="ms-ce">'+esc(c.es)+'</p></div><button class="ms-sy" onclick="msSay(\''+c.id+'\')" aria-label="Escuchar">🔊</button></div><p class="ms-cx"><span lang="en-GB">'+esc(c.ex)+'</span><small>'+esc(c.exs)+'</small></p><p class="ms-cn">'+esc(c.n)+'</p><button class="ms-cs" onclick="msSave(\''+c.id+'\',this)"'+(g?' disabled':'')+'>'+(g?'Guardada en tus frases':'Guardar en mis frases')+'</button>'}
const msCardOf=id=>MS.C&&MS.C.cards.find(c=>c.id===id);
function msSay(id){const c=msCardOf(id);if(c)say(c.en+'. '+c.ex)}
function msSave(id,b){const c=msCardOf(id);if(!c||msGot(c))return;S.phrases.unshift({t:c.en,lv:c.l,es:c.es,vid:null,vtitle:'Carta del día',time:0,added:Date.now(),box:0,due:Date.now()+72e6});save();b.disabled=true;b.textContent='Guardada en tus frases'}
function msFlip(){const M=msMis(),e=document.querySelector('.ms-cf');if(!M||!e)return;M.cf=1;save();e.classList.remove('shut');e.querySelector('.ms-cv').removeAttribute('inert');e.querySelector('.ms-cv').removeAttribute('aria-hidden');const k=e.querySelector('.ms-ck');k.tabIndex=-1;k.setAttribute('aria-hidden','true');sfx('win');msBuzz([12,40,18]);const el=$('home');if(el)el._ms='';setTimeout(()=>{const s=e.querySelector('.ms-sy');if(s)s.focus({preventScroll:true})},420)}
const msBuzz=p=>{try{if(S.sfx!==false&&navigator.vibrate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)navigator.vibrate(p)}catch(e){}};
const msLow=t=>t[0].toLowerCase()+t.slice(1);
/* ---- la semana ---- */
const MS_DN=['lunes','martes','miércoles','jueves','viernes','sábado','domingo'];
function msWeek(){const s=S.stats,M=msS(),T=dayKey(),g=S.goal||10,sh=msShield(),st=s.streak||0,td=msActive(T),mi=Math.floor(((S.daily[T]||{}).sec||0)/60),nt=M.nt&&M.nt.d===T?M.nt:null,best=(M.rec.racha||{}).v||0;
  const L=[6,5,4,3,2,1,0].map(b=>{const k=msD(-b),d=S.daily[k]||{},m=(d.sec||0)/60,a=msActive(k),v=!a&&M.sv[k],t=!b,i=(new Date(k+'T12:00').getDay()+6)%7,n=MS_DN[i],x=a?'practicaste'+(m>=1?' '+Math.round(m)+' min':''):v?'lo cubrió tu protector':t?'hoy, todavía sin práctica':'sin práctica';return '<li class="'+(a?'y ':'')+(v?'s ':'')+(t?'t':'')+'" aria-label="'+n+': '+x+'" title="'+n+': '+x+'"><span>'+(a?ic('check',18):v?'🛡':'')+'</span><small>'+'LMXJVSD'[i]+'</small></li>'}).join('');
  const m=nt&&nt.k==='sv'?(nt.n>1?'Tus protectores cubrieron '+nt.n+' días. Tu racha sigue.':'Tu protector cubrió ayer. Tu racha sigue.'):nt&&nt.k==='gn'?'Ganaste un protector: cubre solo un día que no puedas.':nt&&nt.k==='new'&&!td?'Hoy empieza una racha nueva. Tu mejor marca: '+best+' días.':td?'Hoy ya cuenta.':st?'Con un paso de hoy llegas a '+(st+1)+'.':'Un paso al día y empieza tu racha.';
  return '<section class="ms-w"><div class="ms-wh"><p class="ms-sk"><b>'+st+'</b><span>'+(st===1?'día seguido':'días seguidos')+'</span></p>'+(sh?'<p class="ms-sd" title="Cubre solo un día que no practiques">🛡 '+sh+(sh>1?' protectores':' protector')+'</p>':'')+'</div><ol class="ms-dy">'+L+'</ol><div class="ms-wf"><p>'+m+'</p><button aria-expanded="'+!!MS.gl+'" onclick="MS.gl=!MS.gl;renderHome()">Hoy: '+mi+' de '+g+' min</button></div>'+(MS.gl?'<div class="ms-gl" role="group" aria-label="Meta diaria">'+[5,10,15,20,30].map(x=>'<button class="'+(x===g?'on':'')+'" aria-pressed="'+(x===g)+'" onclick="S.goal='+x+';MS.gl=0;save();renderHome()">'+x+' min</button>').join('')+'</div>':'')+'</section>'}
function msBar(p){return '<span class="ms-br"><i style="--p:'+p.toFixed(3)+'"></i></span>'}
function msRkBtn(big){const r=msRank();return '<button class="ms-rk'+(big?' ms-xl':'')+'" onclick="msMe()" aria-label="Tu búho: '+r.t+'. Te faltan '+r.l+' XP para '+r.nx+'">'+msOwl(r.i,big?128:46)+'<span><b>'+r.t+'</b>'+msBar(r.p)+'<small>'+(big?'Te faltan '+r.l.toLocaleString('es')+' XP para '+r.nx:'Faltan '+r.l.toLocaleString('es')+' XP')+'</small></span></button>'}
function msWkRow(){const w=msWkGet();if(!w)return '';const d=msLeft(),n=w.n>8?0:w.n;return '<div class="ms-rt'+(w.ok?' ok':'')+'"><b>'+(w.ok?'Reto de la semana cumplido':'Reto de la semana')+'</b><p>'+MS_WK[w.k][1](w.n)+(w.ok?'. El lunes hay otro.':' esta semana')+'</p><div>'+(n?'<span class="ms-sg">'+Array.from({length:n},(_,i)=>'<i class="'+(i<w.p?'y':'')+'"></i>').join('')+'</span>':msBar(w.p/w.n))+'<small>'+w.p+' de '+w.n+(w.ok?' · +60 XP':d?' · quedan '+(d+1)+' días':' · hoy es el último día')+'</small></div></div>'}
function msTabs(){S.tut=S.tut||{};if(S.tut.tabs||(S.stats.done||0)>25)return '';const en=TL()==='en',mb=matchMedia('(max-width:800px)').matches,s=v=>{const e=document.querySelector('.tab[data-v="'+v+'"] svg');return e?e.outerHTML:''};
  return '<div class="ms-tb" role="note"><p>'+(mb?'Abajo':'Arriba')+' está todo lo demás:</p><ul><li>'+s('output')+'<b>Output</b><small>'+(en?'Escribir y hablar':'Escribir')+'</small></li><li>'+s('input')+'<b>Input</b><small>Escuchar y leer</small></li><li>'+s('english')+'<b>'+mnT('english')+'</b><small>Gramática y palabras</small></li></ul><button onclick="S.tut.tabs=1;save();renderHome()">Entendido</button></div>'}
function renderHome(){const el=$('home');if(!el)return;const tl=TL();try{msS();msRoll()}catch(e){console.warn(e)}
  let M=msMis();if(!M&&MS.ld!==tl||tl==='en'&&!M&&MS.ld===tl&&!MS.C&&!GRAM.length){el._ms='';if(!el.querySelector('.ms-sq'))el.innerHTML='<div class="ms"><div class="ms-now ms-sq" role="status" aria-label="Preparando lo de hoy"><i class="skel k1"></i><i class="skel k2"></i><i class="skel k3"></i><i class="skel k4"></i></div></div>';if(MS.lp!==tl){MS.lp=tl;msLoad().then(()=>{MS.lp='';if(NV.v==='home')renderHome()})}return}
  if(MS.ld!==tl&&MS.lp!==tl){MS.lp=tl;msLoad().then(()=>{MS.lp='';if(NV.v==='home')renderHome()})}
  else if(MS.ld===tl){try{if(tl==='en'&&SP.d)cySync()}catch(e){}if(M){if(msCheck(M))M=msMis()}else if(S.onboarded)M=msMake();if(M&&M.st.every(x=>x.dn)&&!M.card)msCard(M)}
  const tb=msTabs(),nw=msNew(),h='<div class="ms'+(tb?' tb':'')+'">'+(M?msNow(M):'<div class="ms-now"><div class="ms-hd"><div><h2>Todavía no hay nada para hoy</h2><p>No se pudo cargar el contenido. Vuelve a intentarlo cuando tengas señal.</p></div></div><button class="on ms-go" onclick="MS.ld=\'\';renderHome()">Volver a intentarlo</button></div>')+tb+'<div class="ms-r">'+msWeek()+''+(nw?'':msWkRow())+'</div></div>';
  if(el._ms===h&&el.firstChild)return;const sw=MS.in||(el._ms?'':'on');MS.in='';el._ms=h;el.innerHTML=h;if(sw&&el.firstChild)el.firstChild.classList.add('in-'+sw);
  const r=msRank(),s=msS();if(s.rk==null)s.rk=r.n;if(r.n>s.rk&&!MS.st0&&!MS.pd&&!$('ms-sh')){MS.st0=setTimeout(()=>{MS.st0=0;if(NV.v==='home'&&!MS.ov&&!MS.pd&&!$('ms-sh')&&msRank().n>msS().rk)msSheet({up:1})},700)}}
/* ---- hoja al terminar un paso: no tapa el resultado, se encoge al bajar o al cerrarla ---- */
function msShOff(){clearTimeout(MS.st);MS.pd=0;const e=$('ms-sh');if(e)e.remove();document.body.classList.remove('ms-pad')}
function msShMin(){const e=$('ms-sh');if(e&&!e.classList.contains('min')&&!e.dataset.up){e.classList.add('min');sfx('tap')}else if(e&&e.dataset.up)msShOff()}
function msHome(){msShOff();try{rmHide()}catch(e){}try{MS.act=null}catch(e){}if(MS.ov)msOff();show('home')}
function msNext(i){msShOff();try{rmHide()}catch(e){}if(MS.ov)msOff();msGo(i)}
function msSheet(o){msShOff();const M=msMis(),s=msS(),r=msRank(),up=r.n>s.rk,from=Math.min(7,s.rk);s.rk=Math.max(s.rk,r.n);save();if(o.up&&!up)return;if(!o.up&&!M)return;
  const n=M?M.st.filter(x=>x.dn).length:0,T=M?M.st.length:0,nx=M?M.st.findIndex(x=>!x.dn):-1,fin=nx<0,x=o.up?null:M.st[o.i],cb=x&&M.cb&&x.xp>10?[1,1.25,1.5][M.cb]:0,e=document.createElement('div');e.id='ms-sh';e.setAttribute('role','region');e.setAttribute('aria-label',o.up?'Nuevo rango':'Paso terminado');if(o.up)e.dataset.up=1;
  const L=[];if(up&&!o.up)L.push('<p class="ms-up"><b>Nuevo rango: '+r.t+'.</b> '+MS_RK[r.i][2]+'.</p>');if(o.rec)L.push('<p>🏆 <b>Récord:</b> '+msLow(o.rec.t)+', '+o.rec.v+' (antes '+o.rec.o+').</p>');if(o.wok)L.push('<p>🎯 <b>Reto de la semana cumplido.</b> +60 XP</p>');if(s.nt&&s.nt.d===dayKey()&&s.nt.k==='gn'&&!s.nt.sn){s.nt.sn=1;L.push('<p>🛡 <b>Ganaste un protector.</b> Cubre solo un día que no puedas.</p>')}
  const N=nx>=0?M.st[nx]:null;
  e.innerHTML='<div class="ms-sc"><div class="ms-s1"><div class="ms-ow'+(up?' ev':'')+'">'+(up?msOwl(Math.min(7,from),92,'a')+msOwl(r.i,92,'b'):msOwl(r.i,72))+'</div><div class="grow"><h3 tabindex="-1">'+(o.up?r.t:fin?'Listo por hoy':'Paso '+n+' de '+T+', hecho')+'</h3><p class="ms-xg">'+(o.up?'Nuevo rango. '+MS_RK[r.i][2]+'.':(o.xp?'<b data-xp="'+o.xp+'">+'+o.xp+' XP</b>':'')+(cb?'<span>combo ×'+String(cb).replace('.',',')+'</span>':''))+'</p></div><button class="ms-x" onclick="msShMin()" aria-label="'+(o.up?'Cerrar':'Encoger y ver mi resultado')+'">'+ic('x',20)+'</button></div>'+(o.up?'<p class="ms-sl">Te faltan '+r.l.toLocaleString('es')+' XP para '+r.nx+'.</p>':msWave(M,o.i))+(L.length?'<div class="ms-sl" aria-live="polite">'+L.slice(0,2).join('')+'</div>':'')+
   '<div class="ms-sb">'+(o.up?'<button class="on" onclick="msShOff()">Seguir</button>':fin?'<button class="on" onclick="msHome()">'+(M.card?'Abrir tu carta de hoy':'Ir a Inicio')+'</button>':'<button class="on" onclick="msNext('+nx+')">Siguiente: '+esc(N.t)+'</button><button onclick="msHome()">Ir a Inicio</button>')+'</div></div>'+
   (o.up?'':'<div class="ms-sm"><button class="on" onclick="'+(fin?'msHome()':'msNext('+nx+')')+'">'+(fin?(M.card?'Abrir tu carta de hoy':'Ir a Inicio'):'Siguiente: '+esc(N.t))+'</button><button onclick="msHome()"'+(fin?' hidden':'')+'>Inicio</button></div>');
  document.body.appendChild(e);document.body.classList.add('ms-pad');MS.sy=null;if(!o.up)msCount(e.querySelector('[data-xp]'));
  if(fin&&!o.up||up){setTimeout(()=>{sfx('win');confetti(fin&&!o.up?120:80)},450);msBuzz([16,50,24])}else{setTimeout(()=>sfx('ok'),350);msBuzz(14)}}
function msCount(b){const v=+(b&&b.dataset.xp)||0;if(v<2||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const t0=performance.now()+250,f=t=>{if(!b.isConnected)return;const k=Math.max(0,Math.min(1,(t-t0)/600));b.textContent='+'+Math.round(v*(1-Math.pow(1-k,3)))+' XP';if(k<1)requestAnimationFrame(f)};b.textContent='+0 XP';requestAnimationFrame(f)}
document.addEventListener('scroll',ev=>{const e=$('ms-sh');if(!e||e.classList.contains('min')||e.dataset.up||e.contains(ev.target))return;const t=ev.target===document?document.scrollingElement:ev.target,y=t.scrollTop||0;if(!MS.sy||MS.sy.t!==t)MS.sy={t,y};else if(Math.abs(y-MS.sy.y)>90)e.classList.add('min')},{capture:true,passive:true});
{const _s=show;show=function(v){if(!MS.go){msShOff();if(MS.act&&(v==='home'||v==='menu'||NAVG[v]))MS.act=null}if(MS.ov&&!MS.go)msOff();const r=_s.apply(this,arguments);return r}}
/* ---- pantallas propias: tu búho, tus cartas y las dos prácticas cortas ---- */
function msOpen(k,title,body){let e=$('ms-ov');if(!e){e=document.createElement('div');e.id='ms-ov';e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');document.body.appendChild(e);try{if(!(history.state&&history.state.nv)){history.pushState({nv:1},'');nvUrl=location.href}}catch(x){}MS.fc=document.activeElement}
  MS.ov=k;e.setAttribute('aria-label',title);e.innerHTML='<div class="ms-ot"><h2>'+title+'</h2><button onclick="msBack()" aria-label="Cerrar">'+ic('x',22)+'</button></div><div class="ms-oc">'+body+'</div>';e.scrollTop=0;document.body.classList.add('ms-lk');const b=e.querySelector('.ms-ot button');if(b)b.focus({preventScroll:true})}
function msBack(){if(MS.ov==='album'){msMe();const b=document.querySelector('.ms-ab');if(b)b.scrollIntoView({block:'center',behavior:'instant'});return}if(MS.ov==='rep'||MS.ov==='word'){const t=MS.x&&MS.x.end;msOff();if(!t)MS.act=null;else msShOff();if(NV.v==='home')renderHome();return}msOff();if(NV.v==='home')renderHome()}
function msOff(){MS.ov='';msMic(1);try{stopSay()}catch(e){}const e=$('ms-ov');if(e)e.remove();document.body.classList.remove('ms-lk');try{if(MS.fc&&MS.fc.isConnected)MS.fc.focus({preventScroll:true})}catch(x){}}
{const _n=nvBack;nvBack=function(){if(MS.ov){msBack();return}return _n.apply(this,arguments)}}
window.addEventListener('popstate',()=>{if(MS.ov&&NV.v==='home')msBack()});
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(MS.ov)msBack();else if($('ms-sh'))msShMin()});
function msMe(){const r=msRank(),s=msS(),R=s.rec,n=Object.keys(s.cards).length,sh=msShield(),tot=MS.C?MS.C.cards.length:138,rc=Object.keys(MS_RC).filter(k=>R[k]);
  msOpen('me','Tu búho','<div class="ms-m1">'+msOwl(r.i,168,'tk')+'<div class="grow"><h3>'+r.t+'</h3><p>'+MS_RK[r.i][2]+'.</p>'+msBar(r.p)+'<p class="ms-m2"><b>'+r.x.toLocaleString('es')+' XP</b><span>Te faltan '+r.l.toLocaleString('es')+' para '+r.nx+'</span></p></div></div>'+
   '<ol class="ms-ld">'+MS_RK.map((k,i)=>'<li class="'+(i<r.i?'y':i===r.i?'t':'')+'">'+msOwl(i,64)+'<b>'+(i<=r.i+1?k[0]:'···')+'</b><small>'+k[1].toLocaleString('es')+' XP</small></li>').join('')+'</ol>'+
   '<p class="ms-nt">Ganas XP por tus aciertos y por el tiempo que practicas. Cada paso de la misión suma 10 más, y si los haces seguidos, hasta 15.</p>'+
   '<h3>Tu racha</h3><p class="ms-nt">'+(S.stats.streak?'Llevas '+S.stats.streak+(S.stats.streak===1?' día':' días')+'. ':'')+'Por cada 5 días de práctica ganas un protector, hasta 2. Si un día no puedes, se usa solo y la racha sigue. '+(sh?'Ahora tienes '+sh+'.':'Ahora no tienes ninguno: el próximo llega en '+Math.max(1,5-(s.c||0))+(5-(s.c||0)>1?' días':' día')+' de práctica.')+'</p>'+
   '<h3>Tus récords</h3>'+(rc.length?'<dl class="ms-rc">'+rc.map(k=>'<div><dt>'+MS_RC[k][0]+'</dt><dd>'+MS_RC[k][1](R[k].v)+'</dd></div>').join('')+'</dl>':'<p class="ms-nt">Aquí verás tus mejores marcas: la conversación más larga, el día con más minutos y el texto más largo que superes. La primera práctica pone la primera marca.</p>')+
   (TL()==='en'?'<h3 class="ms-ab">Tus cartas</h3><p class="ms-nt">'+(n?'Tienes '+n+' de '+tot+'. Llega una cada día que completas la misión.':'Cada día que completas la misión llega una carta con una expresión o una curiosidad del inglés. Se guardan aquí.')+'</p>'+(n?'<button class="ms-wd" onclick="msAlbum()">Ver mis cartas</button>':''):''))}
async function msAlbum(){try{await msCards()}catch(e){return toast('Sin conexión')}const g=msS().cards,L=MS.C.cards.filter(c=>g[c.id]).sort((a,b)=>g[b.id]-g[a.id]);
  msOpen('album','Tus cartas','<p class="ms-nt">'+L.length+' de '+MS.C.cards.length+'. Toca una para verla entera.</p><div class="ms-al">'+L.map((c,i)=>'<details'+(i?'':' open')+'><summary><span><b lang="en-GB">'+esc(c.en)+'</b><small>'+esc(c.es)+'</small></span></summary><div class="ms-cv">'+msCardIn(c)+'</div></details>').join('')+'</div>')}
/* tiempo de estas prácticas: solo se suma lo que nadie más haya contado ya */
function msTime(x,sk,sec){const k=dayKey(),d=S.daily[k]=S.daily[k]||{sec:0,xp:0,n:0},el=Math.min(420,Math.round((Date.now()-x.t0)/1000)),a=Math.max(0,el-((d.sec||0)-x.s0)),b=Math.max(0,el-(((d.sk||{})[sk]||0)-x.k0));d.sec=(d.sec||0)+a;d.sk=d.sk||{};d.sk[sk]=(d.sk[sk]||0)+b;const o=window._sec;window._sec=sec;try{bumpStats(x.pct)}finally{window._sec=o}}
const msT0=sk=>{const d=S.daily[dayKey()]||{};return{t0:Date.now(),s0:d.sec||0,k0:(d.sk||{})[sk]||0}};
const msDots=(i,n)=>'<div class="ms-dt" role="img" aria-label="'+Math.min(i+1,n)+' de '+n+'">'+Array.from({length:n},(_,k)=>'<i class="'+(k<i?'y':k===i?'t':'')+'"></i>').join('')+'</div>';
(window.SG_SRC||[]).push(()=>(MS.ov==='rep'||MS.ov==='word')&&MS.x&&!MS.x.end?{sk:MS.ov==='rep'?'speaking':'vocab'}:null);
/* --- repite 5 frases --- */
async function msRep(){try{await msCards()}catch(e){MS.act=null;return toast('No se pudo abrir. Revisa tu conexión.')}const lv=LEVELS.includes(S.level)?S.level:'B1',A=MS.C.rep[lv],s=msS(),n=(s.rp||0)%2;s.rp=(s.rp||0)+1;
  MS.x=Object.assign({q:A.slice(n*5,n*5+5),i:0,r:[]},msT0('speaking'));msRepDraw();setTimeout(()=>{if(MS.ov==='rep')say(MS.x.q[0][0])},350)}
function msRepDraw(){const x=MS.x,q=x.q[x.i],f=x.f,last=x.i===x.q.length-1;msOpen('rep','Repite en voz alta',msDots(x.i,x.q.length)+'<div class="ms-rp"><p class="ms-rq" lang="en-GB">'+(f&&f.html||esc(q[0]))+'</p><p class="ms-re">'+esc(q[1])+'</p><p class="ms-rh" id="ms-rh" aria-live="polite">'+(f?(f.pct==null?'Bien. Decirla en voz alta es lo que cuenta.':f.pct>=85?'Se entendió todo.':f.pct>=60?'Se entendió casi todo. En rojo, lo que no se oyó claro.':'En rojo, lo que no se oyó claro. Escúchala y prueba otra vez, o sigue.'):SR?'Escucha, toca el micrófono y repite.':'Escucha y repítela en voz alta.')+'</p></div>'+
   '<div class="ms-rb"><button onclick="say(MS.x.q[MS.x.i][0])">🔊 Escuchar</button><button onclick="say(MS.x.q[MS.x.i][0],.6)">🐢 Lento</button>'+(f?(SR&&f.pct!=null?'<button onclick="msMic()" id="ms-mc">🎙 Repetir otra vez</button>':'')+'<button class="on ms-big" onclick="msRepNx()">'+(last?'Terminar':'Siguiente frase')+'</button>':SR?'<button class="on ms-big" onclick="msMic()" id="ms-mc">🎙 Repetir la frase</button><button class="ms-wd" onclick="msSaid()">Ya la dije, sin micrófono</button>':'<button class="on ms-big" onclick="msSaid()">Ya la dije</button>')+'</div>')}
function msSaid(){msMic(1);MS.x.f={pct:null};sfx('ok');msRepDraw()}
function msMic(off){if(MS.rc){const r=MS.rc;if(off){MS.rc=null;try{r.abort()}catch(e){}}else try{r.stop()}catch(e){}return}if(off)return;const x=MS.x,q=x.q[x.i][0],b=$('ms-mc'),h=$('ms-rh');try{stopSay()}catch(e){}let t='';const r=MS.rc=new SR();r.lang='en-GB';r.interimResults=true;r.onresult=e=>{t=[...e.results].map(z=>z[0].transcript).join(' ').trim();if($('ms-rh'))$('ms-rh').textContent=t};
  r.onerror=e=>{if(h&&h.isConnected)h.textContent=e.error==='not-allowed'?'El micrófono está bloqueado. Permítelo en el navegador o sigue sin él.':e.error==='no-speech'?'No se oyó nada. Acércate un poco y prueba otra vez.':'La voz no está disponible ahora. Puedes seguir sin micrófono.'};
  r.onend=()=>{if(MS.rc!==r)return;MS.rc=null;if(MS.ov!=='rep')return;if(!t){const c=$('ms-mc');if(c){c.classList.remove('rec');c.textContent='🎙 Repetir la frase'}return}const c=cmp(q.split(/\s+/),t.split(/\s+/));x.f=c;x.best=Math.max(x.best||0,c.pct);sfx(c.pct>=60?'ok':'tap');msBuzz(12);msRepDraw()};
  try{r.start();if(b){b.classList.add('rec');b.textContent='Te escucho…'}}catch(e){MS.rc=null}}
function msRepNx(){const x=MS.x;msMic(1);x.r.push(x.f.pct==null?null:Math.max(x.best||0,x.f.pct));x.f=null;x.best=0;x.i++;if(x.i<x.q.length){msRepDraw();return say(x.q[x.i][0])}
  const v=x.r.filter(n=>n!=null);x.pct=v.length?Math.round(v.reduce((a,b)=>a+b,0)/v.length):80;x.end=1;msOpen('rep','Repite en voz alta','<div class="ms-en"><h3>Dijiste 5 frases en inglés</h3><ul>'+x.q.map((q,i)=>'<li><span><b lang="en-GB">'+esc(q[0])+'</b><small>'+esc(q[1])+'</small></span>'+(x.r[i]==null?'':'<em class="'+(x.r[i]>=60?'ok':'')+'">'+x.r[i]+' %</em>')+'</li>').join('')+'</ul><button class="ms-wd" onclick="msRep()">Otras 5 frases</button></div>');
  msTime(x,'speaking','speak');sfDone({sk:'speaking',pct:x.pct,pass:x.pct>=60,id:'rep',t:'Repite 5 frases'})}
/* --- 5 palabras nuevas --- */
function msWords(lv){const A=[],i0=Math.max(0,LEVELS.indexOf(lv));for(let i=i0;i<LEVELS.length&&A.length<5;i++)for(const u of COURSE[LEVELS[i]]||[])for(const w of u||[]){if(A.length>=5)break;if(!S.vocab[w[0]]&&!A.some(x=>x[0]===w[0]))A.push(w)}return A}
function msWord(){const q=msWords(S.level),pool=(COURSE[S.level]||COURSE.B1).flat().map(w=>w[1]);MS.x=Object.assign({q,i:0,st:'l',ok:{},Q:null,k:0,pool},msT0('vocab'));msWordDraw();setTimeout(()=>{if(MS.ov==='word')say(q[0][0])},350)}
function msWordDraw(){const x=MS.x,N=x.q.length;if(x.st==='l'){const w=x.q[x.i];return msOpen('word','5 palabras nuevas',msDots(x.i,N*2)+'<div class="ms-rp"><button class="ms-wo" onclick="say(MS.x.q[MS.x.i][0])" aria-label="Escuchar '+esc(w[0])+'"><b lang="en-GB">'+esc(w[0])+'</b><span>🔊</span></button><p class="ms-re">'+esc(w[1])+'</p><p class="ms-cx"><span lang="en-GB">'+esc(w[2])+'</span></p></div><div class="ms-rb"><button class="on ms-big" onclick="msWordNx()">'+(x.i<N-1?'Siguiente palabra':'Comprobar si las recuerdo')+'</button></div>')}
  const c=x.Q[x.k],w=c.w;msOpen('word','5 palabras nuevas',msDots(N+Math.min(N-1,x.k),N*2)+'<div class="ms-rp"><button class="ms-wo" onclick="say(MS.x.Q[MS.x.k].w[0])" aria-label="Escuchar '+esc(w[0])+'"><b lang="en-GB">'+esc(w[0])+'</b><span>🔊</span></button><p class="ms-rh">¿Qué significa?</p></div><div class="ms-op">'+c.o.map((o,i)=>'<button class="'+(c.p==null?'':o===w[1]?'ok':i===c.p?'no':'')+'"'+(c.p==null?'':' disabled')+' onclick="msWordPk('+i+')">'+esc(o)+'</button>').join('')+'</div><div class="ms-rb">'+(c.p==null?'':'<button class="on ms-big" onclick="msWordNx()">'+(x.k<x.Q.length-1?'Siguiente':'Terminar')+'</button>')+'</div>')}
function msWordPk(i){const x=MS.x,c=x.Q[x.k];if(c.p!=null)return;c.p=i;const ok=c.o[i]===c.w[1];if(!c.re)x.ok[c.w[0]]=ok;if(!ok&&!c.re)x.Q.push(msQ(c.w,1));sfx(ok?'ok':'bad');msWordDraw();const b=document.querySelector('#ms-ov .ms-big');if(b)b.focus({preventScroll:true})}
const msQ=(w,re)=>({w,re,p:null,o:shuffle([w[1],...shuffle([...new Set(MS.x.pool.filter(t=>t!==w[1]))]).slice(0,2)])});
function msWordNx(){const x=MS.x;if(x.st==='l'){if(++x.i<x.q.length){msWordDraw();return say(x.q[x.i][0])}x.st='q';x.Q=shuffle(x.q.slice()).map(w=>msQ(w));x.k=0;msWordDraw();return say(x.Q[0].w[0])}
  if(++x.k<x.Q.length){msWordDraw();return say(x.Q[x.k].w[0])}
  const n=x.q.filter(w=>x.ok[w[0]]).length;x.pct=Math.round(100*n/x.q.length);x.end=1;x.q.forEach(w=>{if(gSaveOne({w:w[0],es:w[1],ex:w[2],ipa:w[3],lv:S.level})){const v=S.vocab[w[0]];v.box=x.ok[w[0]]?1:0;v.due=Date.now()+72e6}});save();
  msOpen('word','5 palabras nuevas','<div class="ms-en"><h3>'+(n===x.q.length?'Las recordaste todas':'Recordaste '+n+' de '+x.q.length+' a la primera')+'</h3><p class="ms-nt">Quedan en tus Palabras y mañana te las preguntamos.</p><ul>'+x.q.map(w=>'<li><span><b lang="en-GB">'+esc(w[0])+'</b><small>'+esc(w[1])+'</small></span><em class="'+(x.ok[w[0]]?'ok':'')+'">'+(x.ok[w[0]]?'A la primera':'Mañana otra vez')+'</em></li>').join('')+'</ul></div>');
  msTime(x,'vocab','vocab');sfDone({sk:'vocab',pct:x.pct,pass:x.pct>=60,id:'w5',t:'5 palabras nuevas'})}
/* ---- unión entre equipos: de cada cosa, lo mejor; nada se pierde ---- */
function msMerge(a,b){a=a&&typeof a==='object'?a:{};b=b&&typeof b==='object'?b:{};if(!a.v)return JSON.parse(JSON.stringify(b));if(!b.v)return JSON.parse(JSON.stringify(a));const J=x=>JSON.parse(JSON.stringify(x||{})),o=Object.assign({},J(a),J(b));
  ['sv','gn','dn'].forEach(k=>o[k]=Object.assign({},a[k],b[k]));o.cards=J(a.cards);Object.entries(b.cards||{}).forEach(([k,t])=>o.cards[k]=o.cards[k]?Math.min(o.cards[k],t):t);
  o.rec=J(a.rec);Object.entries(b.rec||{}).forEach(([k,r])=>{if(!o.rec[k]||r.v>o.rec[k].v)o.rec[k]=J(r)});['c','rk','rp'].forEach(k=>o[k]=Math.max(a[k]||0,b[k]||0));o.nt=(a.nt||{}).d>(b.nt||{}).d?a.nt:b.nt||a.nt;
  const A=a.wk,B=b.wk;o.wk=!A?B:!B?A:A.w!==B.w?(A.w>B.w?A:B):A.k===B.k?Object.assign(J(A),{p:Math.max(A.p||0,B.p||0)},A.ok||B.ok?{ok:A.ok||B.ok}:{}):(B.p||0)/B.n>(A.p||0)/A.n?B:A;
  o.m={};new Set([...Object.keys(a.m||{}),...Object.keys(b.m||{})]).forEach(l=>{const x=(a.m||{})[l],y=(b.m||{})[l];if(!x||!y||x.d!==y.d){o.m[l]=J(!x?y:!y?x:x.d>y.d?x:y);return}
    const n=m=>m.st.filter(s=>s.dn).length,[p,q]=n(y)>n(x)||n(y)===n(x)&&y.ts<x.ts?[y,x]:[x,y],r=J(p);r.st.forEach(s=>{if(!s.dn){const z=q.st.find(z=>z.dn&&(z.k===s.k||z.sk===s.sk));if(z)Object.assign(s,{dn:z.dn,xp:z.xp})}});r.ok=p.ok||q.ok||undefined;r.card=p.card||q.card;r.cf=p.cf||q.cf;if(r.st.every(s=>s.dn)&&!r.ok)r.ok=Date.now();o.m[l]=r});return o}
SF_MERGE.push((m,cl,lo)=>{cl=cl||{};lo=lo||{};m.mis=msMerge(cl.mis,lo.mis);if(!m.mis.v)delete m.mis;
  /* la racha es la del último día practicado en cualquiera de los dos; los días de uno pueden completar los del otro */
  const A=cl.stats||{},B=lo.stats||{},tm=x=>{const t=x.day?new Date(x.day).setHours(12,0,0,0):0;return isNaN(t)?0:t},ta=tm(A),tb=tm(B),M=m.stats=Object.assign({},A,B,m.stats);['xp','done'].forEach(k=>M[k]=Math.max(+A[k]||0,+B[k]||0));if(!ta&&!tb)return;
  const N=ta>tb?A:B,O=ta>tb?B:A;let st=ta===tb?Math.max(+A.streak||0,+B.streak||0):+N.streak||0,k=dayKey(Math.max(ta,tb)),c=0;const D=m.daily||{},sv=(m.mis||{}).sv||{},ac=z=>D[z]&&((D[z].xp||0)>0||(D[z].n||0)>0);if(ta!==tb&&Math.round(Math.abs(ta-tb)/864e5)===1&&+O.streak)st=Math.max(st,+O.streak+1);
  for(let i=0;i<4000;i++,k=msD(-1,k)){if(ac(k))c++;else if(!sv[k])break}M.day=N.day;M.streak=N.streak===0&&c===0?0:Math.max(st,c)});
/* el recorrido con ventanas encima ya no hace falta en Inicio: la explicación va en la propia pantalla */
delete TUT.home;
/* ==== fin módulo:inicio ==== */


/* acceso fijo a «Repite en voz alta» en Inicio (antes solo salía si la misión de hoy lo elegía) */
function msRepHome(){const el=$('home');if(!el)return;const old=$('rp-home');if(old)old.remove();if(TL()!=='en')return;
  el.insertAdjacentHTML('beforeend','<button id="rp-home" class="rp-home" onclick="msRep()"><span class="rp-ic" aria-hidden="true">🎙</span><span class="rp-tx"><b>Repite una frase en voz alta</b><small>Escuchas, la dices y te digo qué se entendió</small></span><span class="cr-ar" aria-hidden="true">→</span></button>')}
{const _rh=renderHome;renderHome=function(){const r=_rh.apply(this,arguments);try{msRepHome()}catch(e){}return r}}

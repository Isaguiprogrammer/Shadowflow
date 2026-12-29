/* ==== módulo:bienvenida ==== */

/* ==== fin módulo:bienvenida ==== */

/* ==== módulo:mapa ==== */
/* Tu nivel real por habilidad. lvSkill(sk) → {lv,pct,next,why,any,ev,go}
   lv = nivel SUPERADO con una prueba de la app, nunca el elegido en la cabecera ni una impresión de la IA.
   Superar un nivel vale también por los de abajo. Sin pruebas superadas, lv es null; sin ningún dato, además any es 0 («Sin medir aún»).
   Qué cuenta como superado:
   - reading:   Level Check (3 textos aprobados, o 2 con más de 85; B1+ cuenta como B1), examen de lectura antiguo (rpx.passed) o Test de nivel, parte Reading.
   - listening: Level Check con la misma regla (S.lt.p[id].l), los 5 audios del nivel aprobados en la ruta de siempre (best >= 70) o Test de nivel, parte Listening.
   - writing:   solo el examen final (14/20). El Test de nivel no cuenta: ahí la app mira requisitos, no la calidad del texto. Sale como orientación.
   - speaking:  examen del nivel (B12, I06, I12, AD06) o el reto completo del último ciclo del nivel. Que la IA diga «suenas a B2» no cuenta. No se mide C2.
   - grammar:   prueba de Use of English del nivel (60 %, la nota que ya usa la app), examen de gramática (70 %), los 6 exámenes mensuales, o Test de nivel, parte Use of English.
   Las prácticas hacen avanzar pct, pero ninguna certifica: sin la prueba, pct no pasa de 95. No modifica nada de S. */
const LVM_L=['A1','A2','B1','B2','C1','C2'],LVM_X={A2:'B12',B1:'I06',B2:'I12',C1:'AD06'},LVM={open:null,lc:0,p:null,sk:[['speaking','🎙','Speaking'],['writing','✍','Writing'],['listening','🎧','Listening'],['reading','📖','Reading'],['grammar','🧩','Use of English']]};
const lvmO=x=>x&&typeof x==='object'?x:{},lvmI=l=>LVM_L.indexOf(l),lvmPl=(n,a,b)=>n+' '+(n===1?a:b),lvmCy=l=>['01','02','03','04','05','06'].map((n,i)=>({A1:'B0'+(i+1),A2:'B'+String(i+7).padStart(2,'0'),B1:'I0'+(i+1),B2:'I'+String(i+7).padStart(2,'0'),C1:'AD0'+(i+1)})[l]);
/* Level Check: los id empiezan por su nivel (a1-…, b1p-… es B1+) */
function lvmLc(P,lv){const h=lv.toLowerCase().replace('+','p')+'-',T=Object.keys(lvmO(P)).filter(k=>k.startsWith(h)).map(k=>lvmO(P[k]).l).filter(Boolean),L=T.filter(x=>x.ok),hi=L.filter(x=>x.b>85).length;return {n:L.length,t:T.length,hi,ok:L.length>=3||hi>=2,p:Math.max(L.length/3,hi/2)}}
const lvmLcT=(z,l)=>!z.n?'Aprueba 3 Level Checks de '+l+', o 2 con más de 85 %.':z.n===1?(z.hi?'Aprueba 1 Level Check más de '+l+' con más de 85 %, u otros 2 con menos.':'Aprueba 2 Level Checks más de '+l+'.'):'Aprueba 1 Level Check más de '+l+'.';
/* avance de un ciclo de Speaking, de 0 a 1: el reto (3 dificultades) o sus prácticas, lo que vaya más adelantado */
function lvmCyP(id){const s=lvmO(S.spk),st=lvmO(lvmO(lvmO(s.pf)[id]).st),r=['e','m','h'].filter(d=>st[d]).length;let p=0;try{const L=ES.d[id]||[],Q=(ES.L[id]||{q:[]}).q,e=lvmO(s.es),n=L.length+Q.length;if(n)p=(L.filter(x=>lvmO(e[id+x.id]).b>=OK_N).length+Q.filter((q,i)=>lvmO(e['L'+id+i]).b>=pfMin()).length)/n}catch(e){}return {r,p,v:r===3||p===1?1:Math.max(r/3,p)*.9}}
function lvSkill(sk){const R={lv:null,pct:0,next:null,why:'',any:0,ev:[],go:null};if(TL()!=='en'||!LVM.sk.some(x=>x[0]===sk))return R;
  const top={},pr={},pt=lvmO(lvmO(lvmO(S.placement).sk)[{reading:'reading',listening:'listening',writing:'writing',grammar:'use'}[sk]]),
    win=(l,t)=>{if(lvmI(l)<0)return;top[l]=1;R.any=1;R.ev.push([1,t,l])},see=(l,p,t)=>{if(p>0||t){R.any=1;pr[l]=Math.max(pr[l]||0,p)}if(t)R.ev.push([0,t,l])};
  let max='C2',need=()=>'',go=()=>null;
  if(pt.lv&&sk!=='writing'){if(lvmI(pt.lv)>=0)win(pt.lv,'Test de nivel: '+pt.lv);else see('A1',0,'Test de nivel: todavía por debajo de A1')}
  if(sk==='reading'||sk==='listening'){const rd=sk==='reading',P=rd?lvmO(S.rm).p:lvmO(S.lt).p;
    (rd?RM_LV:LVM_L).forEach(l=>{const z=lvmLc(P,l),b=l.slice(0,2);if(z.ok)win(b,'Level Check de '+l+': '+(rd?lvmPl(z.n,'texto aprobado','textos aprobados'):lvmPl(z.n,'audio aprobado','audios aprobados')));else if(z.n)see(l==='B1+'?'B2':l,z.p*(l==='B1+'?.4:1),'Level Check de '+l+': '+z.n+' de 3 aprobados');else if(z.t)see(l==='B1+'?'B2':l,0,'Level Check de '+l+': '+lvmPl(z.t,'intento','intentos')+', ninguno aprobado');if(l==='B1+'&&z.ok)pr.B2=Math.max(pr.B2||0,.4)});
    if(rd)LVM_L.forEach(l=>{const x=lvmO(lvmO(S.rpx)[l]);if(x.passed)win(l,'Examen de lectura de '+l+': '+x.best+' %')});
    else LVM_L.forEach(l=>{const o=lvmO(lvmO(S.lsp)['en|'+l]),n=Object.values(o).filter(x=>x&&x.best>=70).length;if(n>=5)win(l,'Ruta de Listening, '+l+': '+n+' audios aprobados');else if(n)see(l,n/5,'Ruta de Listening, '+l+': '+n+' de 5 audios aprobados')});
    const lc=rd||LVM.lc||!!S.lt;need=l=>lc?lvmLcT(lvmLc(P,l),l):(n=>n?'Te '+(n===4?'falta 1 audio':'faltan '+(5-n)+' audios')+' por aprobar en '+l+'.':'Aprueba los 5 audios de '+l+'.')(Object.values(lvmO(lvmO(S.lsp)['en|'+l])).filter(x=>x&&x.best>=70).length);
    go=l=>rd?['Ir a la Ruta de lectura',()=>{S.rpLv=l;mnGo('reading','path')}]:['Ir a la Ruta de Listening',()=>{LS.lv=l;mnGo('study','path')}]}
  else if(sk==='writing'){const W=l=>lvmO(lvmO(S.wp)[l]),dn=l=>[...Array(10).keys()].filter(i=>lvmO(W(l)['t'+i]).best>=12).length;
    LVM_L.forEach(l=>{const x=lvmO(W(l).x).best||0,n=dn(l);if(x>=14)win(l,'Examen final de '+l+': '+x+'/20');else if(x)see(l,Math.max(x/14*.9,n/10),'Examen final de '+l+': '+x+'/20, se aprueba con 14');if(n&&x<14)see(l,n/10,lvmPl(n,'tarea aprobada','tareas aprobadas')+' de 10 en '+l)});
    if(pt.lv)R.ev.push([0,'Test de nivel: '+pt.lv+'. Solo orienta: ahí no se corrige la calidad del texto']);
    need=l=>{const x=lvmO(W(l).x).best||0;return 'Aprueba el examen final de '+l+' con 14/20'+(x?' (tu mejor nota es '+x+').':'.')};go=l=>['Ir a Tareas y examen',()=>{S.wpLv=l;mnGo('writing','path');wtGo('tar')}]}
  else if(sk==='speaking'){max='C1';const xm=lvmO(lvmO(S.spk).xm);LVM_L.slice(0,5).forEach(l=>{const C=lvmCy(l).map(lvmCyP),e=lvmO(xm[LVM_X[l]]);let k=-1;C.forEach((c,i)=>{if(c.v===1)k=i});const b=Math.max(0,...C.slice(k+1).map(c=>c.v));
      if(e.ok)win(l,'Examen '+LVM_X[l]+' aprobado: '+(e.best||OK_N)+'/100');else if(e.best)see(l,(k+1)/6*.9,'Examen '+LVM_X[l]+': '+e.best+'/100, se aprueba con '+OK_N);
      if(C[5].r===3)win(l,'Reto completo de '+lvmCy(l)[5]+', el último ciclo de '+l);else if(k>=0||b)see(l,Math.min(1,(k+1+b)/6),k>=0?'Ciclos de '+l+': llegaste al '+(k+1)+' de 6':'Ciclos de '+l+': prácticas empezadas')});
    need=l=>{const id=lvmCy(l)[5],r=lvmCyP(id).r;return (LVM_X[l]?'Aprueba el examen '+LVM_X[l]+' con '+OK_N+', o completa':'Completa')+' el reto de '+id+(r?' (llevas '+r+' de 3).':'.')};
    go=l=>{const z=lvmCy(l).slice(0,5).every((c,i)=>i<4||lvmCyP(c).v===1);return z&&LVM_X[l]?['Ir al examen '+LVM_X[l],()=>{spS().xs=SP.xs=LVM_X[l];mnGo('speak','exa')}]:z?['Ir al reto',()=>mnGo('speak','ret')]:['Ir a mi ciclo',()=>mnGo('speak','esq')]}}
  else{const u=lvmO(S.ue),g=lvmO(S.gram),xl=l=>{let i=({A1:2,A2:3,B1:4,B2:6,C1:6})[l];try{i=UE.d[l].t.findIndex(t=>t.x)}catch(e){}return lvmO(lvmO(u.x)[l+'_'+i])};
    LVM_L.forEach(l=>{const x=xl(l),ex=Math.max(0,...(g.ex||[]).filter(e=>e.lv===l).map(e=>e.score||0)),mo=[1,2,3,4,5,6].filter(m=>lvmO(lvmO(g.mex)[l+':'+m]).pass).length;let a=0,an=0,T=GRAM.filter(t=>t.lv===l),c=T.filter(t=>lvmO(lvmO(g.p)[t.id]).stars>=2).length;try{an=UE.d[l].a.length;a=UE.d[l].a.filter(z=>lvmO(lvmO(u.a)[z.id]).b>=70).length}catch(e){}
      if(x.b>=60)win(l,'Prueba de Use of English de '+l+': '+x.b+' %');else if(x.b)see(l,0,'Prueba de Use of English de '+l+': '+x.b+' %, se aprueba con 60');
      if(ex>=70)win(l,'Examen de gramática de '+l+': '+ex+' %');else if(ex)see(l,0,'Examen de gramática de '+l+': '+ex+' %, se aprueba con 70');
      if(mo===6)win(l,'Los 6 exámenes mensuales de '+l);else if(mo)see(l,mo/6,'Exámenes mensuales de '+l+': '+mo+' de 6');
      if(a)see(l,a/an,'Temas de práctica de '+l+': '+a+' de '+an+' con 70 % o más');if(c)see(l,c/T.length,'Clases de '+l+': '+c+' de '+T.length+' dominadas')});
    need=l=>{if(l==='C2')return 'Aprueba la parte Use of English del Test de nivel hasta C2.';const b=xl(l).b;return 'Aprueba la prueba final de '+l+' con 60 %'+(b?' (tu mejor nota es '+b+').':'.')};
    go=l=>l==='C2'?['Ir al Test de nivel',()=>mnGo('test','test')]:['Ir a la práctica de '+l,()=>{ueS().lv=l;mnGo('use','use')}]}
  R.lv=LVM_L.filter(l=>top[l]).pop()||null;const i=lvmI(R.lv);
  /* de lo ya superado solo interesan las pruebas; de lo demás, lo que falta */
  R.ev=R.ev.filter(e=>e[0]?lvmI(e[2])>=i-1:!e[2]||lvmI(e[2])>i);
  if(R.lv===max){R.pct=100;R.why=max==='C1'?'Llegaste al final del programa de Speaking.':'Llegaste al nivel más alto.';R.go=go(max);return R}
  const E=LVM_L.filter((l,j)=>j>i&&j<=lvmI(max)&&pr[l]!=null).pop(),me=LVM_L[Math.min(lvmI(max),Math.max(0,lvmI(S.level)))];R.next=R.lv?LVM_L[i+1]:E||me;
  R.pct=Math.round(Math.min(.95,Math.max(0,pr[R.next]||0))*100);R.why=need(R.next);R.go=go(R.next);
  if(!R.any&&['reading','listening','grammar'].includes(sk)){R.alt=R.why;R.why='Mídelo con el Test de nivel.';R.go=['Ir al Test de nivel',()=>mnGo('test','test')]}
  return R}
/* lo que hace falta para medir bien el avance; el nivel superado no depende de esto */
const lvReady=()=>LVM.p=LVM.p||Promise.all([spLoad().catch(()=>0),ueLoad().catch(()=>0),fetch('content/listen_en.json',{method:'HEAD'}).then(r=>LVM.lc=r.ok?1:0).catch(()=>0)]).then(()=>{if(!SP.d||!UE.d)LVM.p=null});
/* ---- tarjeta de Perfil ---- */
function lvmCells(r,sk){const i=lvmI(r.lv),n=lvmI(r.next);return '<span class="lvm-t" aria-hidden="true">'+LVM_L.map((l,j)=>'<i class="'+(j<=i?'f':sk==='speaking'&&l==='C2'?'x':'')+(l===S.level?' me':'')+'">'+(j>i&&j===n&&r.pct?'<b style="width:'+Math.max(8,r.pct)+'%"></b>':'')+'</i>').join('')+'</span>'}
function lvmSum(A){const M=A.filter(a=>a.r.lv),N=A.filter(a=>!a.r.lv),nm=L=>L.map(a=>a.n).join(L.length>2?', ':' y ').replace(/, ([^,]+)$/,' y $1'),ix=M.map(a=>lvmI(a.r.lv)),hi=Math.max(...ix),lo=Math.min(...ix);
  if(!M.length)return 'Todavía no hay ningún nivel comprobado. Cuando apruebes una prueba, aparecerá aquí.';
  const H=M.filter(a=>lvmI(a.r.lv)===hi),L=M.filter(a=>lvmI(a.r.lv)===lo),s=hi===lo?(M.length>1?nm(M)+' van a la par, en '+LVM_L[hi]+'.':'Tienes comprobado '+M[0].n+', en '+LVM_L[hi]+'.'):'Vas más adelante en '+nm(H)+' ('+LVM_L[hi]+'). '+nm(L)+(L.length>1?' se quedaron':' se quedó')+' atrás ('+LVM_L[lo]+').';
  return s+(N.length?' '+(N.length>1?'Faltan':'Falta')+' por comprobar '+nm(N)+'.':'')}
/* ¿el nivel elegido va con los datos? Hacen falta dos habilidades comprobadas; se compara con la de en medio (la más baja de las dos, si son pares) */
function lvmFit(A){const X=A.filter(a=>a.r.lv).map(a=>lvmI(a.r.lv)).sort((a,b)=>a-b),me=lvmI(S.level);if(X.length<2||me<0)return null;const m=X[Math.floor((X.length-1)/2)],to=me<m?m:me>m+1?m+1:-1;if(to<0)return null;const k=S.level+'>'+LVM_L[to];return lvmO(lvmO(S.lvm).no)[k]?null:{k,to:LVM_L[to],m:LVM_L[m],up:me<m}}
function lvmDraw(){const el=$('lvm');if(!el)return;if(TL()!=='en'){el.innerHTML='';return}const A=LVM.sk.map(x=>({k:x[0],i:x[1],n:x[2],r:lvSkill(x[0])})),F=lvmFit(A);
  el.innerHTML='<h2>Tu nivel por habilidad</h2><p class="lvm-s">'+lvmSum(A)+'</p><div class="lvm-ax" role="group" aria-label="Tu nivel: toca para cambiarlo"><span>'+LVM_L.map(l=>'<button type="button" class="'+(l===S.level?'me':'')+'" aria-pressed="'+(l===S.level)+'" onclick="lvmSet(\''+l+'\')">'+l+'</button>').join('')+'</span></div><div class="lvm-l">'+A.map(a=>{const r=a.r,o=LVM.open===a.k,t=r.lv||(r.any?'Sin nivel aún':'Sin medir aún');
    return '<div class="lvm-r'+(o?' op':'')+'" data-sk="'+a.k+'"><button aria-expanded="'+o+'" aria-controls="lvm-d-'+a.k+'" onclick="lvmTog(\''+a.k+'\')"><span class="lvm-n"><span class="ue-ic">'+a.i+'</span><b>'+a.n+'</b></span>'+lvmCells(r,a.k)+'<span class="lvm-v'+(r.lv?'':' no')+'">'+t+'</span><span class="lvm-w">'+(r.next&&r.pct?'<b>'+r.pct+' % de '+r.next+'.</b> ':'')+esc(r.why)+'</span></button><div id="lvm-d-'+a.k+'" class="lvm-d'+(o?'':' hide')+'">'+(o?lvmDet(a):'')+'</div></div>'}).join('')+'</div>'+
    '<p class="lvm-k"><span><i class="f"></i>Superado</span><span><i class="h"></i>En camino</span><span><i class="m"></i>Tu nivel elegido</span></p>'+
    (F?'<div class="lvm-f"><p>'+(F.up?'Tienes elegido <b>'+S.level+'</b>, y tus resultados ya muestran <b>'+F.m+'</b> en la mayoría de lo que has comprobado.':'Tienes elegido <b>'+S.level+'</b>. Por ahora tus resultados muestran <b>'+F.m+'</b>, así que <b>'+F.to+'</b> puede ayudarte más.')+' Si cambias, cambia en toda la app, también tu ciclo de Speaking.</p><div class="row"><button class="on" onclick="lvmSet(\''+F.to+'\')">Cambiar a '+F.to+'</button><button onclick="lvmNo(\''+F.k+'\')">Seguir en '+S.level+'</button></div></div>':'')}
function lvmDet(a){const r=a.r,E=r.ev;return '<h4>Lo que se tuvo en cuenta</h4>'+(E.length?'<ul>'+E.map(e=>'<li class="'+(e[0]?'ok':'')+'"><span aria-hidden="true">'+(e[0]?'✓':'·')+'</span>'+esc(e[1])+'</li>').join('')+'</ul>':'<p>Todavía nada. '+(a.k==='speaking'||a.k==='writing'?'Practicar ayuda, pero el nivel solo lo da una prueba aprobada.':'El Test de nivel es la forma más rápida de saberlo.')+'</p>')+(r.next?'<h4>'+(r.alt?'Cómo medirlo':'Qué falta para '+r.next)+'</h4><p>'+(r.alt?'Con una parte del Test de nivel. Otra forma: '+esc(r.alt.charAt(0).toLowerCase()+r.alt.slice(1)):esc(r.why))+'</p>':'')+(a.k==='speaking'?'<p class="msg">Speaking se mide hasta C1. La opinión de la IA en tus conversaciones no cuenta para el nivel.</p>':'')+(r.go?'<button class="on ue-go" onclick="lvmGo(\''+a.k+'\')">'+r.go[0]+'</button>':'')}
function lvmTog(k){LVM.open=LVM.open===k?null:k;lvmDraw();const b=document.querySelector('[aria-controls="lvm-d-'+k+'"]');if(b)b.focus({preventScroll:true})}
function lvmGo(k){const g=lvSkill(k).go;if(!g)return;g[1]();save()}
async function lvmSet(l){try{await spLoad()}catch(e){}setLevel(l);lvmDraw();toast('Tu nivel ahora es '+l)}
function lvmNo(k){const o=S.lvm=lvmO(S.lvm);o.no=Object.assign({},o.no,{[k]:Date.now()});save();lvmDraw()}
/* orden de Resumen en inglés: nivel, racha y totales, cuenta (con tu nombre) y las tarjetas */
{const _r=renderProfile;renderProfile=function(){_r.apply(this,arguments);const p=$('pf'),en=TL()==='en';if(!p)return;let m=$('lvm'),w=$('lvm-id');if(!m){p.insertAdjacentHTML('beforebegin','<section id="lvm"></section>');p.insertAdjacentHTML('afterend','<div id="lvm-id"></div>')}w=$('lvm-id');w.innerHTML='';$('ptab-res').classList.toggle('lvm-on',en);if(en){const h=p.querySelector('.phead');if(h)w.appendChild(h)}lvmCheck();lvmDraw();if(en&&!(SP.d&&UE.d&&LVM.p))lvReady().then(()=>{if(window._v==='progress')lvmDraw()})}}
/* ---- celebrar una subida, una sola vez: S.lvm.b guarda lo ya celebrado ---- */
const lvmNow=()=>{const o={};LVM.sk.forEach(x=>{const l=lvSkill(x[0]).lv;if(l)o[x[0]]=l});return o};
/* sin save(): solo apunta desde dónde se parte; se guarda con lo siguiente que hagas */
function lvmBase(){if(TL()!=='en')return;const o=S.lvm=lvmO(S.lvm);if(!o.b)o.b=lvmNow()}
/* tres o más de golpe no es una subida: son datos importados */
function lvmCheck(){if(TL()!=='en')return;const o=lvmO(S.lvm);if(!o.b)return lvmBase();const N=lvmNow(),U=LVM.sk.filter(x=>N[x[0]]&&lvmI(N[x[0]])>lvmI(o.b[x[0]]));if(!U.length)return;U.forEach(x=>o.b[x[0]]=N[x[0]]);persistNow();save();if(U.length<3)setTimeout(()=>lvmParty(U.map(x=>[x[1],x[2],N[x[0]]])),700)}
function lvmParty(U){let e=$('lvm-up');if(!e){e=document.createElement('div');e.id='lvm-up';e.setAttribute('role','status');document.body.appendChild(e)}
  e.innerHTML='<span class="ue-ic">'+U[0][0]+'</span><p>'+U.map(u=>'<b>'+u[1]+' sube a '+u[2]+'</b>').join('')+'<small>Ya está en tu Perfil.</small></p><button aria-label="Cerrar" onclick="this.parentNode.classList.remove(\'on\')">✕</button>';e.classList.add('on');clearTimeout(LVM.t);LVM.t=setTimeout(()=>e.classList.remove('on'),8000);try{sfx('win')}catch(x){}try{confetti(140)}catch(x){}}
document.addEventListener('sf:done',()=>setTimeout(()=>{try{lvmCheck();if(window._v==='progress')lvmDraw()}catch(e){console.warn('nivel',e)}},60));
/* unión: vale lo más alto ya celebrado; lo que llega superado de otro equipo no se celebra aquí. Va la última para ver los datos ya unidos */
setTimeout(()=>SF_MERGE.push((m,nube,local)=>{const a=lvmO(lvmO(nube).lvm),b=lvmO(lvmO(local).lvm),x=Object.assign({},a.b),up=(k,v)=>{if(lvmI(v)>lvmI(x[k]))x[k]=v};Object.entries(lvmO(b.b)).forEach(e=>up(...e));
  if(TL()==='en'){const L=lvmNow(),me=S;let N={};try{S=m;N=lvmNow()}finally{S=me}Object.keys(N).forEach(k=>{if(lvmI(N[k])>lvmI(L[k]))up(k,N[k])})}
  m.lvm={b:x,no:Object.assign({},a.no,b.no)}}),0);
idbReady.then(()=>setTimeout(lvmBase,1500)).catch(()=>{});
/* ==== fin módulo:mapa ==== */


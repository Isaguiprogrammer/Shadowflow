/* ===================== v44: niveles por meses (M1–M6), clase en blanco y examen final de cada mes ===================== */
/* Cada nivel = 6 meses. Cada mes = 4 clases de gramática + 6 listas de vocabulario + examen final (100 pts, aprueba con 75).
   Las situaciones reales quedan como extra dentro de su mes. Nada se borra: las clases siguen en GRAM con su id y su progreso. */
const MON_PASS=75;const EXRX={};
const MON={en:{
 A1:[['be','pron','alph','num'],['fam','have','there','art'],['dem','qw','pres','dodoes'],['routine','imp','can','prepplace'],['adjs','gen','prep','time'],['pastbe','letsug','th','stress']],
 A2:[['past','pastq','irr','ed'],['comp','adv','too','count'],['weather','freq','seq','conj'],['fut','plans','verbing','weak'],['ppexp','mod1','mustnt','indef'],['refl','prepm','house','contr']],
 B1:[['pp','ppc','still','red1'],['usedto','cond1','sonei','inton'],['gerinf','adjing','prepadj','quant'],['pas1','rel','subjq','indq'],['phr','tags','modded','shoulda'],['futcont','make','con1','red2']],
 B2:[['perf','cond2','wish','link'],['compadv','gradable','pas2','caus'],['rep','reportq','ded','flap'],['better','relred','artadv','both'],['ever','getuses','phr2','beused'],['con2','gerinf2','linkpurp','pal']],
 C1:[['futp','futpast','inv','inv2'],['cleft','part','hedge','modpast'],['nomin','compound','front','advpos'],['likely','condalt','pas3','reportv'],['con3','phr3','collc1','prepc1'],['c1w','quantc1','idiomc1','slang']],
 C2:[['subj','futc2','emph','concess'],['nuance','modc2','ellip','compc2'],['reg','acad','causc2','parenth'],['disc','vague','neg2','verbpat'],['wform','colloc2','phr4','prepc2'],['idiom','proverb','humour','litdev']]}};
const MON_X={en:{A1:[['sit_hi'],[],['sit_cafe'],['sit_shop'],['sit_dir'],[]],A2:[['sit_trans'],[],['sit_phone'],['sit_plans'],['sit_doc'],['sit_hotel']],
 B1:[['sit_small'],['sit_op'],[],['sit_job'],['sit_email'],['sit_comp']],B2:[['sit_meet'],['sit_pres'],[],['sit_neg'],['sit_cust'],['sit_essay']],
 C1:[['sit_graph'],['sit_deb'],[],['sit_feed'],['sit_apol'],[]],C2:[[],[],['sit_rep'],[],[],['sit_speech']]}};
function monOn(){return !!MON[TL()]}
function monLv(lv){return (MON[TL()]||{})[lv]||null}
function monLvs(){return LX_ALL.filter(l=>monLv(l)&&tlLvOk(l))}
function monCls(lv,m){return ((monLv(lv)||[])[m]||[]).map(lxT).filter(Boolean)}
function monOrder(lv){return (monLv(lv)||[]).flat().map(lxT).filter(Boolean)}
function monOf(id){const P=MON[TL()];if(!P)return null;for(const lv in P)for(let m=0;m<P[lv].length;m++){const k=P[lv][m].indexOf(id);if(k>=0)return {lv,m,k,n:m*4+k}}return null}
function monExtras(lv,m){const X=((MON_X[TL()]||{})[lv]||[])[m]||[],ids=X.slice(),stub=GRAM.filter(t=>new RegExp('^'+TL()+'_s'+lv+'\\d').test(t.id));
  stub.forEach((t,i)=>{if(i%6===m)ids.push(t.id)});return ids.map(lxT).filter(t=>t&&t.q&&t.q.length)}
function monVoc(lv,m){const n=(SYL[lv]||[]).length;return [0,1,2,3,4,5].map(k=>m*6+k).filter(u=>u<n)}
function monDone(t){const p=lxP(t.id);return (p.prac||0)>0||(p.stars||0)>=1}
function monEx(lv,m){const g=lxS();g.mex=g.mex||{};return g.mex[lv+':'+(m+1)]||null}
function monStat(lv,m){const cs=monCls(lv,m),D=cDone(lv),vs=monVoc(lv,m),e=monEx(lv,m);
  const c=cs.filter(monDone).length,v=vs.filter(u=>D[u]!=null).length;return {c,cn:cs.length,v,vn:vs.length,e,pct:Math.round(((c/Math.max(1,cs.length))*0.5+(v/Math.max(1,vs.length))*0.2+(e&&e.pass?0.3:e?0.15:0))*100)}}
function monLvStat(lv){const P=monLv(lv)||[];let pass=0,pct=0;P.forEach((_,m)=>{const s=monStat(lv,m);if(s.e&&s.e.pass)pass++;pct+=s.pct});return {pass,n:P.length,pct:Math.round(pct/Math.max(1,P.length))}}
function monCur(lv){const P=monLv(lv)||[];for(let m=0;m<P.length;m++){const e=monEx(lv,m);if(!(e&&e.pass))return m}return Math.max(0,P.length-1)}

/* ---------- navegación: Niveles → Meses → Mes ---------- */
const _lxFolders0=lxFolders,_lxFoldCls0=lxFoldCls,_lxFold0=lxFold,_renderLearn44=renderLearn;
lxFolders=function(){if(!monOn())return _lxFolders0();const cur=LX_ALL.includes(S.level)?S.level:'A1';
  let h='<div class="lf-head"><h2>Tu curso de '+TLS[TL()].n.toLowerCase()+'</h2><p class="msg">Cada nivel dura 6 meses. Cada mes trae 4 clases de gramática, sus listas de vocabulario y un examen final para saber cuánto avanzaste.</p></div><div class="lf-grid">';
  monLvs().forEach((l,i)=>{const st=monLvStat(l),lk=lxLvLocked(l),me=l===cur,C=2*Math.PI*22,free=!isPrem()&&FREE_N[l];
    h+='<button class="lf-card'+(me?' me':'')+(lk?' lk':'')+'" style="--i:'+i+'" onclick="lxFold(\''+l+'\')"><div class="lf-tab"></div><div class="lf-row"><span class="lf-code">'+l+'</span><svg class="lf-ring" width="54" height="54"><circle cx="27" cy="27" r="22" class="b"/><circle cx="27" cy="27" r="22" class="f" stroke-dasharray="'+C.toFixed(1)+'" stroke-dashoffset="'+(C*(1-st.pct/100)).toFixed(1)+'"/></svg><span class="lf-pct">'+st.pct+'%</span></div>'
     +'<b class="lf-name">'+(LVINFO[l]||[''])[0]+'</b><small>'+LVF[l]+'</small><div class="lf-meta"><span>6 meses</span><span>'+st.pass+'/6 exámenes aprobados</span>'+(me?'<span class="lf-me">Tu nivel</span>':'')+(lk?'<span class="pw-badge sm">PREMIUM</span>':free?'<span class="lf-free">M1 gratis</span>':'')+'</div></button>'});
  return h+'</div>'};
lxFold=function(f){lxS().mon=null;return _lxFold0(f)};
function lxMon(m){const g=lxS();g.mon=m==null?null:m+1;LX=null;save();renderLearn();window.scrollTo({top:0,behavior:'smooth'})}
lxFoldCls=function(l){if(!monOn()||!monLv(l))return _lxFoldCls0(l);const g=lxS();if(g.mon)return lxMonHtml(l,g.mon-1);
  const st=monLvStat(l),cur=monCur(l);
  let h='<div class="lf-hero"><div class="grow"><div class="hm-k">Nivel '+l+' · MCER · 6 meses</div><h2>'+(LVINFO[l]||[''])[0]+'</h2><p class="msg">'+LVF[l]+'</p><div class="lf-pbar"><i style="width:'+st.pct+'%"></i></div><small class="msg">'+st.pass+' de 6 meses aprobados · '+st.pct+'% del nivel</small></div><button class="og-cta hm-go" onclick="lxMon('+cur+')">'+ic('play',18)+' Ir a M'+(cur+1)+'</button></div><div class="mo-grid">';
  (monLv(l)||[]).forEach((_,m)=>{const s=monStat(l,m),cs=monCls(l,m),e=s.e;
    h+='<button class="mo-card'+(m===cur?' cur':'')+(e&&e.pass?' ok':'')+'" style="--i:'+m+'" onclick="lxMon('+m+')"><div class="mo-top"><span class="mo-m">M'+(m+1)+'</span><span class="mo-pct">'+s.pct+'%</span></div>'
     +'<div class="mo-list">'+cs.map(t=>'<span class="'+(monDone(t)?'d':'')+'">'+(monDone(t)?'✓ ':'')+esc(t.t)+'</span>').join('')+'</div>'
     +'<div class="mo-meta"><span>📘 '+s.c+'/'+s.cn+' clases</span><span>📗 '+s.v+'/'+s.vn+' listas</span></div>'
     +'<div class="mo-ex '+(e?e.pass?'ok':'no':'')+'">'+(e?(e.pass?'✓ Aprobado':'✗ No aprobado')+' · <b>'+e.best+'/100</b>'+(e.d?' <small>'+new Date(e.d).toLocaleDateString('es',{day:'numeric',month:'short'})+'</small>':''):'🎯 Examen final pendiente')+'</div></button>'});
  return h+'</div>'};
function lxMonHtml(l,m){const s=monStat(l,m),cs=monCls(l,m),X=monExtras(l,m),vs=monVoc(l,m),D=cDone(l),e=s.e,nx=cs.find(t=>!monDone(t));
  let h='<div class="lf-hero"><div class="grow"><div class="hm-k">Nivel '+l+' · Mes '+(m+1)+' de 6</div><h2>M'+(m+1)+'</h2><p class="msg">4 clases de gramática, '+vs.length+' listas de vocabulario y el examen final del mes.</p><div class="lf-pbar"><i style="width:'+s.pct+'%"></i></div><small class="msg">'+s.c+' de '+s.cn+' clases · '+s.v+' de '+s.vn+' listas · '+(e?'examen: '+e.best+'/100':'examen pendiente')+'</small></div>'+(nx?'<button class="og-cta hm-go" onclick="lxGo(\''+nx.id+'\')">'+ic('play',18)+' '+(lxP(nx.id).seen?'Continuar':'Empezar')+' clase '+(cs.indexOf(nx)+1)+'</button>':'<button class="og-cta hm-go" onclick="lxMexStart(\''+l+'\','+m+')">🎯 Dar el examen</button>')+'</div>';
  h+='<div class="mo-sec">📘 Gramática · 4 clases</div><div class="lf-path">';
  cs.forEach((t,i)=>{const p=lxP(t.id),fr=lxFree(t),dn=monDone(t);
    h+='<button class="lf-cls '+(dn?'done':p.seen?'go':'new')+(fr?'':' lk')+(nx===t?' nx':'')+'" style="--i:'+i+'" onclick="lxGo(\''+t.id+'\')"><span class="lf-num">'+(fr?(dn?ic('check',18):i+1):'🔒')+'</span><span class="lf-ic">'+t.ic+'</span><div class="grow"><small>Clase '+(i+1)+'</small><b>'+esc(t.t)+'</b><span class="lf-f">'+esc(t.f)+'</span></div><span class="lf-st">'+(fr?(dn?'<span class="lf-pill go">✓ Completada'+(p.prac?' · '+p.prac+'%':'')+'</span>':p.seen?'<span class="lf-pill go">En curso</span>':'<span class="lf-pill">Nueva</span>'):'<span class="pw-badge sm">PREMIUM</span>')+'</span></button>'});
  h+='</div><div class="mo-sec">📗 Vocabulario · '+vs.length+' listas</div><div class="mo-voc">';
  vs.forEach(u=>{const t=SYL[l][u];h+='<button class="mo-vu'+(D[u]!=null?' d':'')+'" onclick="lxMVoc(\''+l+'\','+u+')"><span>'+t[0]+'</span><div class="grow"><b>'+esc(t[2])+'</b><small>'+esc(t[1])+'</small></div>'+(D[u]!=null?'<i class="lx-stars">'+'★'.repeat(D[u])+'</i>':'<small>Lista '+(u+1)+'</small>')+'</button>'});
  h+='</div>';
  if(X.length){h+='<div class="mo-sec">💬 Extra · situaciones reales</div><div class="lf-path">'+X.map((t,i)=>'<button class="lf-cls '+(monDone(t)?'done':'new')+'" onclick="lxGo(\''+t.id+'\')"><span class="lf-num">'+(monDone(t)?ic('check',18):'★')+'</span><span class="lf-ic">'+t.ic+'</span><div class="grow"><small>Extra</small><b>'+esc(t.t)+'</b></div></button>').join('')+'</div>'}
  h+='<button class="lf-exam mo-exam'+(e&&e.pass?' ok':'')+'" onclick="lxMexStart(\''+l+'\','+m+')"><span class="hm-ti" style="--c:#fbbf24">🎯</span><div class="grow"><b>Examen final de M'+(m+1)+'</b><small>6 bloques · 100 puntos · se aprueba con '+MON_PASS+(e?' · tu mejor nota: '+e.best+'/100 ('+(e.pass?'aprobado':'no aprobado')+')':'')+'</small></div>'+ic('back',18).replace('class="ic"','class="ic flip"')+'</button>';
  return h}
function lxMVoc(l,u){const g=lxS();g.area='voc';S.course.lv=l;S.course.view='map';save();renderLearn();setTimeout(()=>cOpen(u),30)}
function lxGo(id){const t=lxT(id);if(!t)return;lxBoard(id)}
renderLearn=function(){const g=lxS();if(monOn()&&g.tab==='lv'&&g.fold&&monLv(g.fold)&&g.sub!=='cls')g.sub='cls';
  if(!LX)lwMode(false);const r=_renderLearn44.apply(this,arguments);
  if(monOn()&&!LX&&g.tab==='lv'&&g.fold&&monLv(g.fold)){const bar=document.querySelector('#lnav .lf-bar');if(bar){const sg=bar.querySelector('.lf-seg');if(sg)sg.remove();const bk=bar.querySelector('button');if(bk)bk.setAttribute('onclick',g.mon?'lxMon(null)':'lxFold(null)');const b=bar.querySelector('.grow b');if(b&&g.mon)b.textContent=g.fold+' · Mes '+g.mon}}
  return r};
/* el orden del curso sigue los meses */
{const _cls=lxCls,_free=lxFree,_next=lxNext;
 lxCls=function(t){const o=t&&monOf(t.id);return o?o.n+1:_cls(t)};
 lxFree=function(t){if(!t||isPrem())return true;const o=monOf(t.id);if(!o)return _free(t);return o.n<(FREE_N[o.lv]||0)};
 lxNext=function(){if(!monOn())return _next();const lv=LX_ALL.includes(S.level)&&monLv(S.level)?S.level:'A1',o=monOrder(lv);return o.find(t=>!monDone(t)&&lxFree(t))||o[0]||_next()}}
function lxNextT(id){const o=monOf(id);if(!o){const i=GRAM.findIndex(x=>x.id===id);return GRAM[i+1]||null}const cs=monCls(o.lv,o.m);return cs[o.k+1]||null}

/* ---------- la clase: fondo blanco, pantalla completa, todo visible ---------- */
function lxVocT(t){const out=[];(t.v||[]).forEach(w=>out.push(w));(t.c||[]).forEach(c=>(c[4]||[]).forEach(w=>{if(!out.some(x=>x[0]===w[0]))out.push(w)}));return out}
lxSlides=function(t){const sl=[{k:'intro'}];if((t.vt&&t.vt.rows)||lxVocT(t).length)sl.push({k:'voc'});(t.c||[]).forEach((c,i)=>{sl.push({k:'r',c,i});if(lwPP(t,i).length)sl.push({k:'p',c,i})});sl.push({k:'end'});return sl};
/* práctica corta después de cada regla: ¿cómo dirías…?, completa, ¿qué significa? */
const LWPP={};
function lwToks(s){return String(s).replace(/[.!?]+$/,'').split(/\s+/).filter(Boolean)}
function lwPP(t,i){const key=TL()+':'+t.id+':'+i;if(LWPP[key])return LWPP[key];const c=t.c[i],X=c[5]||{},out=[];
  if(X.p&&X.p.length){X.p.forEach(x=>{if(x[0]==='b')out.push({ty:'b',es:x[1],en:x[2]});else if(x[0]==='c')out.push({ty:'c',st:x[1],o:x[2],a:x[3]});else if(x[0]==='m')out.push({ty:'m',en:x[1],o:x[2],a:x[3]})});return LWPP[key]=out}
  if(TLCJK())return LWPP[key]=out;
  const ex=(c[2]||[]).filter(e=>e[0]&&e[1]).map(e=>/→/.test(e[0])?[e[0].split('→').pop().trim(),e[1]]:e).filter(e=>e[0]),clean=w=>String(w).toLowerCase().replace(/[’]/g,"'").replace(/^[^a-z0-9'à-ÿ]+|[^a-z0-9'à-ÿ]+$/g,'');
  const slots=String(c[1]||'').split(/\s+·\s+/).map(a=>a.split(/\s+\+\s+/).map(sl=>sl.split(/\s*\/\s*/).map(clean).filter(Boolean)));
  const builds=ex.filter(e=>{const n=lwToks(e[0]).length;return n>=3&&n<=9});
  builds.slice(0,2).forEach(e=>out.push({ty:'b',es:e[1].replace(/\s*\([^)]*\)\s*$/,''),en:e[0]}));
  let blank=null;for(const e of ex){const tk=lwToks(e[0]);for(let k=tk.length-1;k>=0&&!blank;k--){const w=clean(tk[k]);for(const alt of slots)for(let si=0;si<alt.length&&!blank;si++){if(!alt[si].includes(w))continue;let opts=new Set(alt[si]);slots.forEach(a2=>(a2[si]||[]).forEach(x=>opts.add(x)));opts=[...opts].filter(x=>x&&x!==w&&!/[.…]/.test(x)).slice(0,2);if(opts.length)blank={e,k,w,opts}}}if(blank)break}
  if(blank){const tk=lwToks(blank.e[0]);const o=shuffle([blank.w].concat(blank.opts));out.push({ty:'c',st:tk.map((x,k)=>k===blank.k?'___':x).join(' '),o,a:o.indexOf(blank.w),es:blank.e[1]})}
  else if(ex.length>=1){const all=t.c.flatMap(cc=>(cc[2]||[]).map(e=>e[1])).filter(x=>x&&x!==ex[0][1]);const o=shuffle([ex[0][1]].concat(shuffle(all).slice(0,2)));if(o.length>=2)out.push({ty:'m',en:ex[0][0],o,a:o.indexOf(ex[0][1])})}
  return LWPP[key]=out}
function lwPA(i,j){LX.pa=LX.pa||{};return LX.pa[i+':'+j]||(LX.pa[i+':'+j]={})}
function lwPick(i,j,v){const A=lwPA(i,j);if(A.done)return;A.v=v;A.done=true;const it=LX._pp[j];A.ok=v===it.a;try{sfx(A.ok?'ok':'bad')}catch(e){}lwRe()}
function lwTile(i,j,from,k){const A=lwPA(i,j);if(A.done)return;const it=LX._pp[j];A.pool=A.pool||shuffle(lwToks(it.en).map((w,n)=>({w,n})));A.line=A.line||[];if(from==='p'){A.line.push(A.pool.splice(k,1)[0])}else{A.pool.push(A.line.splice(k,1)[0])}lwRe()}
function lwBuild(i,j,reset){const A=lwPA(i,j),it=LX._pp[j];if(reset){A.pool=null;A.line=null;A.done=false;return lwRe()}if(!A.line||!A.line.length)return toast('Toca las palabras en orden');A.done=true;A.ok=A.line.map(x=>x.w).join(' ').toLowerCase()===lwToks(it.en).join(' ').toLowerCase();try{sfx(A.ok?'ok':'bad')}catch(e){}lwRe()}
function lwRe(){const el=$('learn'),st=el.scrollTop;el.innerHTML=lxLearnHtml();el.scrollTop=st}
function lwPItem(i,j,it){const A=lwPA(i,j),done=A.done,ok=A.ok;let h='<div class="mx-q'+(done?ok?' ok':' no':'')+'"><div class="mx-qh"><span class="n">'+(j+1)+'.</span><span class="st">';
  if(it.ty==='b'){A.pool=A.pool||shuffle(lwToks(it.en).map((w,n)=>({w,n})));A.line=A.line||[];
    h+='¿Cómo dirías: «'+esc(it.es)+'»?</span></div><div class="lw-line">'+(A.line.length?A.line.map((x,k)=>'<button class="lw-tile on" '+(done?'disabled':'')+' onclick="lwTile('+i+','+j+',\'l\','+k+')">'+esc(x.w)+'</button>').join(''):'<span class="lw-mut">Toca las palabras en orden…</span>')+'</div><div class="lw-pool">'+A.pool.map((x,k)=>'<button class="lw-tile" '+(done?'disabled':'')+' onclick="lwTile('+i+','+j+',\'p\','+k+')">'+esc(x.w)+'</button>').join('')+'</div>'
     +(done?'':'<div class="lw-prow"><button class="lw-btn" onclick="lwBuild('+i+','+j+',1)">↺ Borrar</button><button class="lw-btn go" onclick="lwBuild('+i+','+j+')">✔ Comprobar</button></div>')}
  else{h+=(it.ty==='c'?'Completa: '+lxBlank(it.st):'¿Qué significa «'+esc(it.en)+'»?')+'</span></div><div class="mx-opts">'+it.o.map((o,k)=>'<button class="'+(done&&k===it.a?'right':'')+(done&&k===A.v&&!ok?' sel':'')+'" '+(done?'disabled':'')+' onclick="lwPick('+i+','+j+','+k+')">'+esc(o)+'</button>').join('')+'</div>'}
  if(done)h+='<div class="mx-fix" style="color:'+(ok?'#059669':'#b91c1c')+'">'+(ok?'✓ ¡Bien!':'✗ Era: ')+(ok?'':'<b>'+esc(it.ty==='b'?it.en:it.o[it.a])+'</b>')+(it.ty==='c'&&it.es?' <span class="lw-mut">· '+esc(it.es)+'</span>':'')+'</div>';
  return h+'</div>'}
function lwHi(s,map){let h=esc(s);(map||[]).forEach(r=>{const v=r[1],cl=r[2]||'';h=h.replace(new RegExp('\\b('+v.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')\\b','g'),'<span class="lw-'+cl+'">$1</span>')});return h.replace(/→/g,'<b>→</b>')}
function lwSay(s){return '<button class="lw-say" data-say="'+esc(String(s).replace(/\s*→.*$/,'').replace(/…/g,''))+'" title="Escuchar">🔊</button>'}
lxLearnHtml=function(){const t=lxT(LX.id);LX.sl=lxSlides(t);const sl=LX.sl,n=sl.length,i=Math.min(LX.ci||0,n-1),s=sl[i],nr=(t.c||[]).length,o=monOf(t.id),V=lxVocT(t);
  const lab=(o?o.lv+' · M'+(o.m+1)+' · Clase '+(o.k+1):t.lv+' · Clase '+lxCls(t));
  let h='<div class="lw"><div class="lw-top"><div class="lw-t">'+t.ic+' '+esc(t.t)+' <small>'+lab+'</small></div><div class="lw-steps"><span class="on">1 Entiende</span><span>2 Practica</span></div><button class="lw-x" onclick="lxClose()" title="Salir de la clase">✕</button></div><div class="lw-bar"><i style="width:'+Math.round((i+1)/n*100)+'%"></i></div><div class="lw-body">';
  const step=k=>'Paso '+k+' de '+(n-2);
  if(s.k==='intro'){const nq=(t.q||[]).length,nv=V.length+((t.vt&&t.vt.rows)||[]).length;
    h+='<div class="lw-kick">'+lab+(t.lv==='A1'?' · Desde cero':'')+'</div><h1>'+esc(t.t)+'</h1><p class="lw-lead">'+esc(t.why||'')+'</p><div class="lw-stats">'+(nv?'<div><b>'+nv+'</b>palabras clave</div>':'')+'<div><b>'+nr+'</b>reglas</div><div><b>'+nq+'</b>ejercicios</div><div><b>~'+Math.max(6,Math.round(nr*2.5+nq*0.5))+'</b>minutos</div></div>'
     +'<h2>Cómo es esta clase</h2><div class="lw-how"><div><b>1</b><span>'+((t.vt&&t.vt.rows)||V.length?'Primero, las palabras que vas a necesitar.':'Una regla a la vez, con ejemplos y audio.')+'</span></div><div><b>2</b><span>Aprendes una regla con sus ejemplos y la practicas al momento: «¿cómo dirías…?», completar y elegir.</span></div><div><b>3</b><span>Al final, los errores típicos y la práctica completa de la clase. Al terminarla queda marcada como completada en tu mes.</span></div></div>'}
  else if(s.k==='voc'){const T=t.vt;
    h+='<div class="lw-kick">'+step(1)+' · Lo que necesitas antes de empezar</div><h1>'+esc((T&&T.h)||'Palabras clave')+'</h1><div class="lw-cols">';
    if(T&&T.rows)h+='<div><table class="lw-tab"><tr><th>'+esc(TLS[TL()].n)+'</th><th>Se dice</th><th>Español</th></tr>'+T.rows.map(r=>'<tr><td class="en">'+lwSay(r[0])+esc(r[0])+'</td><td class="pr">'+esc(r[1]||'')+'</td><td>'+esc(r[2]||'')+(r[3]?' <small>('+esc(r[3])+')</small>':'')+'</td></tr>').join('')+'</table></div>';
    if(V.length)h+='<div>'+(T&&T.rows?'<h2 style="margin-top:0">Palabras de la clase</h2>':'')+'<p class="lw-mut">Son las palabras que vas a ver en los ejemplos y en la práctica. Toca 🔊 para escucharlas.</p><div class="lw-chips">'+V.map(w=>'<span class="lw-chip">'+lwSay(w[0])+'<b>'+esc(w[0])+'</b>'+(w[1]?'<i>'+esc(w[1])+'</i>':'')+esc(w[2]||'')+'</span>').join('')+'</div>'+(t.vn?'<div class="lw-box"><b>Ojo:</b> '+esc(t.vn)+'</div>':'')+'</div>';
    h+='</div>'}
  else if(s.k==='r'){const [ti,fo,ex,no,,x]=s.c,X=x||{},map=X.map;
    h+='<div class="lw-kick">'+step(i)+' · Regla '+(s.i+1)+' de '+nr+'</div><h1>'+esc(ti)+'</h1>'+(X.lead?'<p class="lw-lead">'+esc(X.lead)+'</p>':'')+'<div class="lw-cols">';
    h+='<div>'+(map?'<div class="lw-map">'+map.map(r=>'<div class="l">'+esc(r[0])+'</div><div>→</div><div><span class="lw-verb lw-'+(r[2]||'')+'">'+esc(r[1])+'</span></div>').join('')+'</div>':'<div class="lw-formula">'+String(fo).split(/\s+·\s+/).map(a=>'<div>'+a.split(/\s+\+\s+/).map(p=>'<span>'+esc(p)+'</span>').join('<em>+</em>')+'</div>').join('')+'</div>')
      +(no?'<div class="lw-box">💡 '+esc(no)+'</div>':'')+'</div>';
    h+='<div>'+(ex||[]).map(e=>'<div class="lw-ex">'+lwSay(e[0])+'<div><div class="en">'+lwHi(e[0],map)+'</div>'+(e[2]?'<div class="pr">'+esc(e[2])+'</div>':'')+'<div class="es">'+esc(e[1])+'</div></div></div>').join('')
      +(X.err?'<div class="lw-box bad"><b>Error típico:</b> <s>'+esc(X.err[0])+'</s> → <b class="ok">'+esc(X.err[1])+'</b> '+esc(X.err[2]||'')+'</div>':'')+'</div></div>'}
  else if(s.k==='p'){const P=lwPP(t,s.i);LX._pp=P;const nd=P.filter((_,j)=>lwPA(s.i,j).done).length,nok=P.filter((_,j)=>lwPA(s.i,j).ok).length;
    h+='<div class="lw-kick">'+step(i)+' · Practica la regla '+(s.i+1)+'</div><h1>Ahora tú: '+esc(s.c[0])+'</h1><p class="lw-lead">Responde sin mirar atrás. Si te equivocas, verás la respuesta correcta al momento.'+(nd===P.length?' <b>'+nok+' de '+P.length+' bien.</b>':'')+'</p><div style="max-width:900px">'+P.map((it,j)=>lwPItem(s.i,j,it)).join('')+'</div>'}
  else{const R=lxReal(t);
    h+='<div class="lw-kick">'+step(n-2)+' · Antes de practicar</div><h1>Errores típicos y frases reales</h1><div class="lw-cols"><div><h2 style="margin-top:0">Lo que NO se dice</h2>'+(t.e||[]).map(e=>'<div class="lw-box bad"><s>'+esc(e[0])+'</s> → <b class="ok">'+esc(e[1])+'</b><br><small>'+esc(e[2]||'')+'</small></div>').join('')
     +((t.k||[]).length?'<h2>Para recordarlo</h2>'+t.k.map(k=>'<div class="lw-box">🧠 '+esc(k)+'</div>').join(''):'')+'</div><div><h2 style="margin-top:0">Así se usa en la vida real</h2>'+R.map(x=>'<div class="lw-ex">'+lwSay(x.en)+'<div><small class="lw-mut">'+esc(x.c)+'</small><div class="en">'+esc(x.en)+'</div><div class="es">'+esc(x.es)+'</div></div></div>').join('')+'</div></div>'}
  h+='</div><div class="lw-foot">'+(i?'<button class="lw-btn" onclick="lxWb(-1)">◀ Atrás</button>':'<span class="lw-mut">Cada pantalla muestra todo de una vez. Toca 🔊 para escuchar.</span>')
   +(s.k==='intro'&&(t.q||[]).length?'<button class="lw-btn ghost" onclick="lxStart(\'prac\')">Ir directo a practicar</button>':'')
   +(s.k==='end'?'<button class="lw-btn go" onclick="lxStart(\'prac\')">✍️ Practicar ahora ('+(t.q||[]).length+' ejercicios) ▶</button>':'<button class="lw-btn go" onclick="lxWb(1)">'+(s.k==='intro'?'Empezar la clase':sl[i+1].k==='end'?'Siguiente: errores típicos':sl[i+1].k==='p'?'Practicar esta regla':'Siguiente regla: '+esc(sl[i+1].c?sl[i+1].c[0]:''))+' ▶</button>')+'</div></div>';
  return h};

/* la práctica, los resultados y el examen también van en blanco y a pantalla completa */
function lwMode(on){const el=$('learn');if(el)el.classList.toggle('lwon',on);document.body.classList.toggle('lwbody',on)}
function lwKey(){return LX?[LX.kind,LX.id,LX.step,LX.ci,LX.b,LX.k,!!LX.res].join('|'):''}
{const _r=lxRender;lxRender=function(){lwMode(!!LX&&LX.kind!=='hub');const el0=$('learn'),k=lwKey();if(el0&&LX&&LX._key!==k){LX._key=k;setTimeout(()=>{el0.scrollTop=0},0)}if(LX&&LX.kind==='mex')return $('learn').innerHTML=mexHtml();return _r.apply(this,arguments)}}

/* ---------- examen final de cada mes ---------- */
function mexNorm(s){return String(s||'').toLowerCase().replace(/[’`]/g,"'").replace(/[.!?¿¡,;:]+/g,' ').replace(/\s+/g,' ').trim()}
function mexItems(lv,m,cls){const it=[];cls.forEach(t=>(t.q||[]).forEach((q,i)=>it.push({tid:t.id,i,q})));return it}
function mexStartable(lv,m){const cs=monCls(lv,m);return cs.length&&lxFree(cs[0])}
function lxMexStart(lv,m){const cs=monCls(lv,m);if(!cs.length)return toast('Este mes todavía no tiene clases.');if(!lxFree(cs[0]))return pwShow(lv);
  const prev=[];for(let k=0;k<m;k++)prev.push(...monCls(lv,k));
  const A=mexItems(lv,m,cs.slice(0,2)),B=mexItems(lv,m,cs.slice(2)),ALL=mexItems(lv,m,cs),P=mexItems(lv,m,prev),used=new Set();
  const take=(pool,f,n)=>{const r=[];for(const x of shuffle(pool.filter(f)))if(r.length<n&&!used.has(x.tid+':'+x.i)){used.add(x.tid+':'+x.i);r.push(x)}return r};
  const gram=pool=>{let r=take(pool,x=>x.q[0]==='mc'||x.q[0]==='gap',10);if(r.length<10)r=r.concat(take(ALL.concat(P),x=>x.q[0]==='mc'||x.q[0]==='gap',10-r.length));return r};
  const bank=((EXRX[TL()]||{})[lv])||(EXR[lv]||EXR.B1),isL=m%2===1,txts=(isL?bank.lis:bank.read)||[],tx=txts[Math.floor(m/2)%Math.max(1,txts.length)]||txts[0]||{t:'',txt:'',q:[]};
  const blocks=[];
  blocks.push({k:isL?'ls':'rd',t:isL?'Comprensión auditiva':'Comprensión de lectura',ins:isL?'Escucha el audio (puedes repetirlo) y elige la respuesta correcta.':'Lee el texto y elige la respuesta correcta.',tx,items:tx.q.slice(0,3).map(q=>({ty:'rq',q}))});
  blocks.push({k:'g1',t:'Gramática · '+cs.slice(0,2).map(t=>t.t).join(' y '),ins:'Elige la opción correcta o escribe la palabra que falta.',items:gram(A).map(x=>({ty:x.q[0],q:x.q,tid:x.tid,i:x.i}))});
  if(cs.length>2)blocks.push({k:'g2',t:'Gramática · '+cs.slice(2).map(t=>t.t).join(' y '),ins:'Elige la opción correcta o escribe la palabra que falta.',items:gram(B).map(x=>({ty:x.q[0],q:x.q,tid:x.tid,i:x.i}))});
  blocks.push({k:'voc',t:'Vocabulario del mes',ins:'Elige el significado correcto de cada palabra o expresión.',items:mexVoc(lv,m)});
  let fx=take(ALL.concat(P),x=>x.q[0]==='fix'&&lxFixSpan(x.q)[0]>=0,5);
  blocks.push({k:'fix',t:'Corrige el error',ins:'Cada frase tiene un error. Toca la palabra incorrecta.',items:fx.map(x=>({ty:'fix',q:x.q,tid:x.tid,i:x.i}))});
  let od=take(ALL.concat(P),x=>x.q[0]==='ord'&&lxTok(x.q[1]).length>=3,5);
  blocks.push({k:'ord',t:'Ordena la frase',ins:'Escribe la frase con las palabras en el orden correcto.',items:od.map(x=>({ty:'ord',q:x.q,tid:x.tid,i:x.i,sh:shuffle(lxTok(x.q[1]))}))});
  const B2=blocks.filter(b=>b.items.length);mexPts(B2);
  LX={kind:'mex',lv,m,blocks:B2,b:0,a:{},res:null,plays:0};lxRender();window.scrollTo({top:0})}
function mexPts(B){const W={rd:15,ls:15,g1:20,g2:20,voc:20,fix:15,ord:10};let tot=B.reduce((a,b)=>a+W[b.k],0);
  B.forEach(b=>{b.pts=Math.round(W[b.k]*100/tot)});let s=B.reduce((a,b)=>a+b.pts,0);B[1].pts+=100-s;B.forEach(b=>{b.each=b.pts/b.items.length})}
function mexVoc(lv,m){const U=cUnits(lv),G=(TL()!=='en'&&S.gvoc&&S.gvoc[TL()])||null;let words=[];monVoc(lv,m).forEach(u=>{const it=G?(((G[lv+':'+u]||{}).items)||(U[u]&&U[u].items)||[]):((U[u]&&U[u].items)||((COURSE[lv]||[])[u]||[]).map(([w,es])=>({w,es})));words.push(...it.filter(x=>x.w&&x.es))});
  if(words.length<10){if(G){Object.keys(G).filter(k=>k.indexOf(lv+':')===0).forEach(k=>((G[k]||{}).items||[]).forEach(x=>{if(x.w&&x.es)words.push({w:x.w,es:x.es})}))}else(COURSE[lv]||[]).forEach(a=>(a||[]).forEach(([w,es])=>words.push({w,es})))}
  words=words.filter((x,i,a)=>a.findIndex(y=>y.w===x.w)===i);const pick=shuffle(words).slice(0,10);
  return pick.map(x=>{const wr=shuffle(words.filter(y=>y.es!==x.es)).slice(0,2).map(y=>y.es),o=shuffle([x.es].concat(wr));return {ty:'vq',q:['vq','“'+x.w+'” significa…',o,o.indexOf(x.es),x.w+' = '+x.es]}})}
function mexGo(d){LX.b+=d;mexPaint();$('learn').scrollTop=0}
function mexAns(b,k,v){LX.a[b+':'+k]=v;mexPaint()}
function mexPaint(){const el=$('learn'),st=el.scrollTop;LX._key=lwKey();el.innerHTML=mexHtml();el.scrollTop=st}
function mexOk(it,v){if(v==null||v==='')return false;const q=it.q;
  if(it.ty==='rq')return v===q[2];if(it.ty==='mc'||it.ty==='vq')return v===q[3];
  if(it.ty==='gap'){const n=mexNorm(v);return q[2].map(mexNorm).some(a=>a===n||a===n.replace(/^(i|we|you|they|he|she|it) /,''))}
  if(it.ty==='fix'){const sp=lxFixSpan(q);return v>=sp[0]&&v<=sp[1]}
  if(it.ty==='ord')return mexNorm(v)===mexNorm(q[1]);return false}
function mexRight(it){const q=it.q;if(it.ty==='rq')return q[1][q[2]];if(it.ty==='mc'||it.ty==='vq')return q[2][q[3]];if(it.ty==='gap')return q[2][0];if(it.ty==='fix')return q[2]+' → '+q[3];if(it.ty==='ord')return q[1];return ''}
function mexQ(it,b,k){const v=LX.a[b+':'+k],q=it.q,done=!!LX.res,ok=done&&mexOk(it,v),mark=done?(ok?' ok':' no'):'';
  let h='<div class="mx-q'+mark+'"><div class="mx-qh"><span class="n">'+(k+1)+'.</span><span class="st">';
  if(it.ty==='rq')h+=esc(q[0])+'</span>';else if(it.ty==='vq')h+=esc(q[1])+'</span>';else if(it.ty==='mc'||it.ty==='gap')h+=lxBlank(q[1])+'</span>';
  else if(it.ty==='fix')h+='Toca la palabra incorrecta</span>';else h+='<i>'+esc(q[2])+'</i></span>';
  h+='<span class="pts">'+(Math.round(LX.blocks[b].each*10)/10)+' pts</span></div>';
  const opts=it.ty==='rq'?q[1]:(it.ty==='mc'||it.ty==='vq')?q[2]:null;
  if(opts)h+='<div class="mx-opts">'+opts.map((o,j)=>'<button class="'+(v===j?'sel':'')+(done&&j===(it.ty==='rq'?q[2]:q[3])?' right':'')+'" '+(done?'disabled':'')+' onclick="mexAns('+b+','+k+','+j+')">'+esc(o)+'</button>').join('')+'</div>';
  else if(it.ty==='gap')h+='<input class="mx-in" '+(done?'disabled':'')+' value="'+esc(v||'')+'" placeholder="Escribe aquí…" oninput="LX.a[\''+b+':'+k+'\']=this.value">';
  else if(it.ty==='fix')h+='<div class="mx-opts">'+q[1].split(/\s+/).map((w,j)=>'<button class="'+(v===j?'sel':'')+'" '+(done?'disabled':'')+' onclick="mexAns('+b+','+k+','+j+')">'+esc(w)+'</button>').join('')+'</div>';
  else if(it.ty==='ord')h+='<div class="mx-pool">'+it.sh.map(w=>'<span>'+esc(w)+'</span>').join('')+'</div><input class="mx-in" '+(done?'disabled':'')+' value="'+esc(v||'')+'" placeholder="Escribe la frase ordenada…" oninput="LX.a[\''+b+':'+k+'\']=this.value">';
  if(done&&!ok)h+='<div class="mx-fix">✓ '+esc(mexRight(it))+'</div>';
  return h+'</div>'}
function mexHtml(){const L=LX,B=L.blocks,lv=L.lv,m=L.m;
  let h='<div class="lw"><div class="lw-top"><div class="lw-t">🎯 Examen final '+lv+' · M'+(m+1)+' <small>'+monCls(lv,m).map(t=>t.t).join(' · ')+'</small></div><div class="lw-steps">'+(L.res?'<span class="on">Resultado</span>':'<span class="on">Bloque '+(L.b+1)+' de '+B.length+'</span>')+'</div><button class="lw-x" onclick="lxQuit()" title="Salir">✕</button></div><div class="lw-bar"><i style="width:'+(L.res?100:Math.round(L.b/B.length*100))+'%"></i></div><div class="lw-body">';
  if(L.res){const r=L.res,pass=r.tot>=MON_PASS;
    h+='<div class="lw-cols"><div><div class="lw-kick">Resultado</div><div class="mx-score">'+r.tot+'<span>/100</span></div><span class="mx-pass'+(pass?'':' no')+'">'+(pass?'✓ Aprobado · M'+(m+1)+' superado':'✗ No aprobado · necesitas '+MON_PASS)+'</span><div class="mx-meter"><i style="width:'+r.tot+'%"></i><u style="left:'+MON_PASS+'%"></u></div><div class="mx-lbl"><span>0</span><span>aprueba con '+MON_PASS+'</span><span>100</span></div>'
     +'<p class="lw-lead" style="font-size:16px;margin-top:16px">'+(pass?'Se guardó en tu avance. Ya puedes seguir con '+(m<5?'M'+(m+2):'el siguiente nivel')+'. Lo que fallaste queda en tu repaso.':'Se guardó tu nota. Puedes seguir avanzando igual, pero te conviene repasar los bloques más bajos y volver a intentarlo.')+'</p></div>'
     +'<div><h2 style="margin-top:0">Puntaje por bloque</h2><table class="lw-tab mx-res"><tr><th>Bloque</th><th>Aciertos</th><th style="text-align:right">Puntos</th></tr>'+B.map((b,i)=>'<tr><td>'+(i+1)+' · '+esc(b.t.split(' · ')[0])+'</td><td>'+r.bl[i].ok+' de '+b.items.length+'</td><td style="text-align:right"><b>'+r.bl[i].p+' / '+b.pts+'</b></td></tr>').join('')+'<tr><td><b>Total</b></td><td></td><td style="text-align:right"><b>'+r.tot+' / 100</b></td></tr></table>'
     +(r.low?'<div class="lw-box bad" style="margin-top:14px"><b>Para reforzar:</b> '+esc(r.low)+'</div>':'')+'</div></div>';
    if(L.fix)h+='<h2>Correcciones</h2>'+B.map((b,bi)=>'<div class="mx-bh">Bloque '+(bi+1)+' · '+esc(b.t)+'</div>'+b.items.map((it,k)=>mexQ(it,bi,k)).join('')).join('');
    h+='</div><div class="lw-foot">'+(L.fix?'':'<button class="lw-btn" onclick="LX.fix=1;mexPaint()">🔍 Ver correcciones</button>')+'<button class="lw-btn" onclick="lxMexStart(\''+lv+'\','+m+')">↻ Repetir examen</button><button class="lw-btn go" onclick="LX=null;lxMon('+(pass&&m<5?m+1:m)+')">'+(pass&&m<5?'Seguir con M'+(m+2):'Volver a M'+(m+1))+' ▶</button></div></div>';return h}
  const b=B[L.b];
  h+='<div class="mx-blocks">'+B.map((x,i)=>'<div class="mx-blk'+(i===L.b?' on':i<L.b?' done':'')+'"><small>Bloque '+(i+1)+' · '+x.pts+' pts</small><b>'+esc(x.t.split(' · ')[0])+'</b><span>'+x.items.length+' preguntas'+(i<L.b?' ✓':'')+'</span></div>').join('')+'</div>';
  h+='<h1 style="font-size:40px">Bloque '+(L.b+1)+' · '+esc(b.t)+'</h1><div class="lw-box" style="margin:0 0 16px"><b>Instrucciones:</b> '+esc(b.ins)+' Cada respuesta vale '+(Math.round(b.each*10)/10)+' puntos ('+b.pts+' en total). Puedes cambiar tus respuestas antes de pasar al siguiente bloque.</div>';
  if(b.k==='rd')h+='<div class="mx-text"><b>'+esc(b.tx.t)+'</b><p>'+esc(b.tx.txt).replace(/\n/g,'<br>')+'</p></div>';
  if(b.k==='ls')h+='<div class="mx-text mx-lis"><b>🎧 '+esc(b.tx.t)+'</b><div class="row"><button class="lw-btn go" onclick="LX.plays++;try{say('+esc(JSON.stringify(b.tx.txt))+')}catch(e){}">▶ Escuchar</button><button class="lw-btn" onclick="LX.plays++;try{say('+esc(JSON.stringify(b.tx.txt))+',0.75)}catch(e){}">🐢 Más lento</button><span class="lw-mut">Puedes escucharlo las veces que quieras.</span></div></div>';
  h+=b.items.map((it,k)=>mexQ(it,L.b,k)).join('');
  const nAns=b.items.filter((_,k)=>{const v=L.a[L.b+':'+k];return v!=null&&v!==''}).length;
  h+='</div><div class="lw-foot">'+(L.b?'<button class="lw-btn" onclick="mexGo(-1)">◀ Bloque anterior</button>':'')+'<span class="lw-mut">Respondidas '+nAns+' de '+b.items.length+' en este bloque</span>'+(L.b<B.length-1?'<button class="lw-btn go" onclick="mexGo(1)">Terminar bloque '+(L.b+1)+' ▶</button>':'<button class="lw-btn go" onclick="mexFinish()">Terminar examen ▶</button>')+'</div></div>';
  return h}
function mexFinish(){const L=LX,B=L.blocks;const left=B.reduce((a,b,bi)=>a+b.items.filter((_,k)=>{const v=L.a[bi+':'+k];return v==null||v===''}).length,0);
  if(left&&!L.warned){L.warned=1;toast('Te faltan '+left+' respuestas. Toca «Terminar examen» otra vez para entregar así.');return}
  const bl=B.map((b,bi)=>{const ok=b.items.filter((it,k)=>mexOk(it,L.a[bi+':'+k])).length;return {ok,p:Math.round(ok*b.each)}});
  let tot=bl.reduce((a,x)=>a+x.p,0);if(bl.every((x,i)=>x.ok===B[i].items.length))tot=100;tot=Math.min(100,tot);
  const lowI=bl.map((x,i)=>[x.p/B[i].pts,i]).sort((a,b)=>a[0]-b[0])[0],low=lowI&&lowI[0]<0.7?B[lowI[1]].t:'';
  L.res={tot,bl,low};
  B.forEach((b,bi)=>b.items.forEach((it,k)=>{if(it.tid&&!mexOk(it,L.a[bi+':'+k]))try{lxAddRev(it.tid,it.i)}catch(e){}}));
  const g=lxS();g.mex=g.mex||{};const key=L.lv+':'+(L.m+1),o=g.mex[key]||{n:0,best:0};o.n++;o.last=tot;o.best=Math.max(o.best||0,tot);o.pass=o.best>=MON_PASS;if(tot>=o.best)o.d=Date.now();g.mex[key]=o;
  try{lxLog({k:'mex',lv:L.lv,m:L.m+1,s:tot})}catch(e){}save();try{bumpStats(tot,true)}catch(e){}try{sfx(tot>=MON_PASS?'ok':'bad')}catch(e){}
  mexPaint();$('learn').scrollTop=0}

{const _ah=lxAreaHtml;lxAreaHtml=function(){return monOn()?'':_ah()}}
{const _rc44=renderCourse;renderCourse=function(){const g=lxS();if(monOn()&&g.area==='voc'&&(!S.course.view||S.course.view==='map')&&!(G&&G.on&&G.host==='course')){g.area='gram';g.tab='lv';save();return renderLearn()}return _rc44.apply(this,arguments)}}

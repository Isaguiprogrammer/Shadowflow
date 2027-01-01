/* ===================== PALABRAS CON IMAGEN =====================
   content/imagenes_en.json (lo arma tools/content_src/imagenes_build.py): m = palabra → dibujo, L = sets por nivel. Dibujos en content/img/w/ (Mulberry Symbols, CC BY-SA 4.0).
   wiH(palabra,clase) devuelve el dibujo, o nada si esa palabra no tiene. Notas en S.hx.q['fig:set'] (reconocer) y ['fge:set'] (escribir). */
const WI={d:null,p:null},WI_V='1';
function wiLoad(){return WI.d?Promise.resolve(WI.d):WI.p=WI.p||fetch('content/imagenes_en.json?'+WI_V).then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>WI.d=d).catch(e=>{WI.p=null;throw e})}
setTimeout(()=>wiLoad().catch(()=>{}),1800);
function wiOf(w){if(!WI.d)return '';const m=WI.d.m,k=String(w||'').toLowerCase().replace(/[’‘]/g,"'").replace(/^(an?|the|to) /,'').replace(/[.,!?;:…()]/g,'').trim(),g=x=>Object.hasOwn(m,x)?m[x]:'';
  if(!k)return '';let r=g(k);if(r)return r;if(k.includes(' ')||k.length<4)return '';
  for(const [a,b] of [[/ies$/,'y'],[/ves$/,'f'],[/(s|x|z|ch|sh)es$/,'$1'],[/([^s])s$/,'$1'],[/([^aeiou])\1ing$/,'$1'],[/ing$/,''],[/ing$/,'e']])if(a.test(k)&&(r=g(k.replace(a,b))))return r;return ''}
const wiSrc=f=>'content/img/w/'+f+'.webp',wiImg=(f,c)=>'<img class="wi'+(c?' '+c:'')+'" src="'+wiSrc(f)+'" alt="" width="192" height="192" loading="lazy" decoding="async" onerror="this.remove()">',wiH=(w,c)=>{const f=wiOf(w);return f?wiImg(f,c):''};
/* ---- práctica: mirar, reconocer y escribir ---- */
const fgL=()=>WI.d.L[ejLv()]||[],fgB=(k,s)=>(ejQ(k+':'+s.id)||{}).b||0;
ejDef('fig',{sk:'vocab',t:'Palabras con imagen',st(){if(!WI.d)return '';const L=fgL();return L.filter(s=>fgB('fig',s)>=80).length+'/'+L.length},async draw(){await wiLoad();if(!ejOn('fig'))return;if(EJ.s)return EJ.s.m==='w'?fgWr():fgSee();const L=fgL();
  ejPut(ejHead('Palabras con imagen','Mira el dibujo, escucha la palabra y luego reconócela sin ayuda. Diez palabras por tema.')+ejLvs()+ejCt(L.filter(s=>fgB('fig',s)>=80).length,L.length)+'<div class="fg-l">'+L.map((s,i)=>{const a=ejPill('fig:'+s.id);return '<button onclick="fgOpen('+i+')"><span class="fg-m">'+s.w.slice(0,4).map(w=>wiImg(w[2])).join('')+'</span><b>'+esc(s.t)+'</b><small>'+(a||'10 palabras')+'</small></button>'}).join('')+'</div>',0)}});
function fgOpen(i){const s=fgL()[i];EJ.q=null;EJ.s={m:'v',i,n:0,L:s};ejDraw();fgSay()}
const fgSay=()=>setTimeout(()=>{const s=EJ.s;if(s&&s.m==='v')try{say(s.L.w[s.n][0])}catch(e){}},250);
function fgSee(){const s=EJ.s,w=s.L.w[s.n],n=s.L.w.length;
  ejPut(ejTop((s.n+1)/n*100,(s.n+1)+'/'+n)+'<div class="fg-v">'+wiImg(w[2],'xl')+'<h3 lang="en">'+esc(w[0])+'</h3><p class="fg-e">'+esc(w[1])+'</p><button onclick="fgSay()">🔊 Escuchar</button><p class="fg-x" lang="en">'+wordify(w[3])+'</p><p class="msg">'+esc(w[4])+'</p></div><div class="vx-ft">'+(s.n?'<button onclick="fgMv(-1)">Anterior</button>':'')+'<button class="on" onclick="'+(s.n<n-1?'fgMv(1)':'fgQz('+s.i+')')+'">'+(s.n<n-1?'Siguiente':'Ahora, sin ayuda')+'</button>'+(s.n<n-1?'<button onclick="fgQz('+s.i+')">Ya las sé</button>':'')+'</div>')}
function fgMv(d){EJ.s.n+=d;ejDraw();fgSay()}
function fgQz(i){const s=fgL()[i],A=shuffle(s.w),op=x=>shuffle([x].concat(shuffle(s.w.filter(y=>y!==x)).slice(0,3)));EJ.s=null;ejStop();
  const q1=x=>{const O=op(x);return {h:'<h3 class="vx-t">¿Qué es?</h3>'+wiImg(x[2],'xl'),o:O.map(y=>esc(y[0])),a:O.indexOf(x),w:fgW(x),end:g=>fgN(x,g)}},
   q2=x=>{const O=op(x);return {h:'<h3 class="vx-t">Escucha y toca el dibujo</h3><p><button class="fg-s" data-w="'+esc(x[0])+'" onclick="say(this.dataset.w)" aria-label="Escuchar la palabra">'+ic('head',30)+'</button></p>',o:O.map((y,j)=>wiImg(y[2])+'<span class="sr">Dibujo '+(j+1)+'</span>'),a:O.indexOf(x),w:fgW(x),go:()=>{try{say(x[0])}catch(e){}},end:g=>fgN(x,g)}};
  ejQuiz({key:'fig:'+s.id,t:'Con imagen: '+s.t,re:()=>fgQz(i),nx:['Escribirlas de memoria',()=>fgWo(i)],L:A.map((x,j)=>j%2?q2(x):q1(x)).concat(shuffle(A).map((x,j)=>A.indexOf(x)%2?q1(x):q2(x)))})}
const fgW=x=>'<p><b lang="en">'+esc(x[0])+'</b> = '+esc(x[1])+'</p><p lang="en">'+esc(x[3])+'</p>';
function fgN(x,g){const W=hxS().w,o=W[x[0]]||{n:0,ok:0};W[x[0]]={n:o.n+1,ok:g?o.ok+1:0,ts:Date.now()};save()}
/* escribir la palabra viendo solo el dibujo */
function fgWo(i){const s=fgL()[i];EJ.q=null;EJ.s={m:'w',i,n:0,ok:0,L:{t:s.t,id:s.id,w:shuffle(s.w)},f:null};ejDraw()}
const fgNm=t=>String(t).toLowerCase().replace(/[’‘]/g,"'").replace(/^(an?|the|to) /,'').replace(/[^a-z' ]/g,' ').replace(/\s+/g,' ').trim();
function fgWr(){const s=EJ.s,n=s.L.w.length,x=s.L.w[s.n];if(!x)return fgWe();
  ejPut(ejTop(s.n/n*100,(s.n+1)+'/'+n)+'<form class="fg-v" onsubmit="fgCk();return false"><h3 class="vx-t">Escríbela en inglés</h3>'+wiImg(x[2],'xl')+'<p class="fg-e">'+esc(x[1])+'</p>'+(s.f?'<div class="vx-fb '+(s.f.g?'ok':'no')+'" role="status"><b>'+(s.f.g?'¡Bien!':'Era así')+'</b><div><b lang="en">'+esc(x[0])+'</b>'+(s.f.g?'':s.f.v?' · escribiste «'+esc(s.f.v)+'»':'')+'</div></div><button type="button" class="on" id="fg-n" onclick="fgNx()">'+(s.n<n-1?'Siguiente':'Ver resultado')+'</button>':'<input id="fg-i" lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Palabra en inglés" placeholder="'+esc(x[0].replace(/^(to|an?) /,'').replace(/[A-Za-z]/g,(c,j)=>j?'·':c))+'"><div class="row"><button class="on">Comprobar</button><button type="button" onclick="fgCk(1)">No la sé</button></div>')+'</form>');
  const e=$(s.f?'fg-n':'fg-i');if(e)e.focus({preventScroll:true})}
function fgCk(no){const s=EJ.s,x=s.L.w[s.n],v=no?'':$('fg-i').value.trim();if(s.f||!no&&!v)return;const g=!no&&fgNm(v)===fgNm(x[0]);if(g)s.ok++;s.f={g,v};fgN(x,g);try{sfx(g?'ok':'bad')}catch(e){}setTimeout(()=>{if(EJ.s===s&&s.f)try{say(x[0])}catch(e){}},350);ejDraw()}
function fgNx(){EJ.s.n++;EJ.s.f=null;ejDraw()}
function fgWe(){const s=EJ.s,n=s.L.w.length,p=Math.round(s.ok/n*100),i=s.i;if(!s.end){s.end=1;ejDone('fge:'+s.L.id,'vocab',p,'Escritas de memoria: '+s.L.t)}
  const L=fgL(),nx=ejSig(L.length,i,j=>fgB('fig',L[j])>=80);ejPut(ejTop(100)+ejRes(p,s.ok+' de '+n+' bien escritas')+'<div class="vx-ft">'+(nx>=0&&nx!==i?'<button class="on" onclick="fgOpen('+nx+')">Siguiente tema: '+esc(L[nx].t)+'</button>':'')+'<button onclick="fgKeep(this,'+i+')">Guardar las palabras</button><button onclick="fgWo('+i+')">Otra vez</button><button onclick="ejBack()">Volver</button></div>')}
function fgKeep(b,i){const s=fgL()[i];let n=0;s.w.forEach(x=>{const k=x[0].toLowerCase();if(S.vocab[k])return;n++;S.vocab[k]={w:k,lv:ejLv(),ipa:ipaOf(k)||'',es:x[1],def:'',ex:x[3],ctx:'',vid:null,vtitle:s.t,time:0,added:Date.now(),box:0,due:Date.now()}});save();b.disabled=true;b.textContent=n?'Guardadas en Palabras':'Ya las tenías'}
/* propuesta para la misión de Inicio */
HOY_SRC.push(()=>{if(TL()!=='en'||!WI.d)return null;const L=WI.d.L[mtLv()]||[],s=L.find(s=>fgB('fig',s)<80);return s&&!mzToday('fig:'+s.id)?{k:'fig',sk:'vocab',t:'10 palabras con imagen',s:s.t,w:48,m:5,go:()=>{hxS().lv=mtLv();ejOpen('fig');fgOpen(L.indexOf(s))}}:null});

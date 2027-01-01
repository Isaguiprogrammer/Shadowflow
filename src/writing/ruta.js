/* ===== Ruta de escritura ===== */
let WP={};
async function wpLoad(){const k=TL();if(WP[k])return WP[k];try{const r=await fetch('content/wp_'+(TL_ACTIVE.includes(k)?k:'en')+'.json?'+LIBCV,{cache:'no-cache'});if(r.ok)WP[k]=await r.json();else if(r.status===404)WP[k]={}}catch(e){}return WP[k]||null}
function wpP(lv){S.wp=S.wp||{};const k=rpKey(lv);return S.wp[k]=S.wp[k]||{}}
function wpPass(x){return x?14:12}
function wpStat(lv,n){const p=wpP(lv);let done=0,sum=0,cnt=0;for(let i=0;i<(n||10);i++){const x=p['t'+i];if(x){cnt++;sum+=x.best;if(x.best>=12)done++}}return{done,avg:cnt?Math.round(sum/cnt*10)/10:0,cnt}}
function wpCert(){let c=null;rpLvs().forEach(l=>{const x=wpP(l).x;if(x&&x.best>=14)c=l});return c}
function wpMarkRules(text){
  const P=S.wr.path,x=P&&P.exam;let r='Be balanced: if the meaning is clear, small slips (a missing article, one spelling or accent mistake) cost little, so do not collapse the score for them; but be firm with repeated or meaning-changing errors, texts that are off-topic, too short, in the wrong text type or in the wrong language, and language clearly below the target level. Use the whole 0-4 range: 2 = acceptable, 3 = good, 4 = nearly flawless (never 4 with several errors). ';
  if(x)r+='This is a FINAL EXAM: apply the level standard strictly; 3 requires consistently accurate language for the level. ';
  const sp=(S.wr.sampleP||[]);if(sp.length&&wpCopy(text,sp.join(' '))>.5)r+='WARNING: the student text copies the model answer, so give task=0 or 1, say so in the summary. ';
  return r}
function wpCopy(a,b){const g=t=>{const w=String(t).toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean),o=new Set;for(let i=0;i+3<w.length;i++)o.add(w.slice(i,i+4).join(' '));return o},A=g(a),B=g(b);if(!A.size)return 0;let n=0;A.forEach(x=>{if(B.has(x))n++});return n/A.size}
function wrSync(){
  let v=S.wrv||'free';if(v==='task'&&!S.wr.path)v=S.wrv='free';const en=TL()==='en';if(v==='esq'&&!en)v=S.wrv='free';$('wv-esq').classList.toggle('hide',!en);$('wv-esq').classList.toggle('on',v==='esq');$('w-esq').classList.toggle('hide',v!=='esq');if(v==='esq'&&!$('w-esq').innerHTML)weDraw();
  const sec=$('v-writing');sec.classList.toggle('wr-list',v==='path'||v==='esq');sec.classList.toggle('wr-saved',v==='saved');$('w-hist').classList.toggle('hide',v!=='saved');if(v==='saved')renderWrHist();sec.classList.toggle('wr-task',v==='task');
  $('wv-free').classList.toggle('on',v==='free');$('wv-path').classList.toggle('on',v==='path'||v==='task');
  $('w-path').classList.toggle('hide',v!=='path');$('w-pbar').innerHTML=v==='task'&&S.wr.path?wpBar():'';
  if(v==='path'&&!$('w-path').innerHTML)wpRender();
}
function wrView(v){setTimeout(()=>{try{wrLvFix()}catch(e){}},0);
  S.wrv=v;
  if(v==='free'&&S.wr.path){Object.assign(S.wr,{task:'',points:[],useful:[],sample:'',sampleP:[],text:'',analysis:null,view:false,checked:'',note:'',path:null});renderWr()}
  if(v==='path'){$('w-path').innerHTML='';PA.id=null}if(v==='esq'){$('w-esq').innerHTML='';WE.v='home';WE.more=0;SP.tx=null}
  wrSync();save();
}
/* cuántas tareas tiene el nivel; el examen cambia de tema en cada intento */
const wpN=lv=>(((WP[TL()]||{})[lv])||{length:10}).length,wpXm=(D,lv)=>{const A=[D.x&&D.x[lv]].concat((D.xm||{})[lv]||[]).filter(Boolean);return A[((wpP(lv).x||{}).tries||0)%A.length]};
function wpBar(){const P=S.wr.path;return '<div class="row" style="margin-bottom:10px"><button onclick="wrView(\'path\')">🎯 Volver a Textos</button><span class="msg">'+(P.exam?'🎓 Examen final '+esc(P.lv)+' · sin boceto · aprueba con 14/20':'Tarea '+(P.i+1)+' de '+wpN(P.lv)+' · '+esc(P.lv)+' · aprueba con 12/20')+'</span></div>'}
async function wpRender(){
  const el=$('w-path');el.innerHTML=skl(5,1);const D=await wpLoad();
  if(!D){el.innerHTML='<p class="msg">No se pudo cargar la ruta. Revisa tu conexión.</p>';return}
  const LV=rpLvs();let lv=S.wpLv&&LV.includes(S.wpLv)?S.wpLv:(LV.includes(S.level)?S.level:LV[0]);
  const chips=LV.map(l=>{const st=wpStat(l,(D[l]||[]).length),has=(D[l]||[]).length;return '<button class="'+(l===lv?'on':'')+'" onclick="S.wpLv=\''+l+'\';save();wpRender()">'+l+(has?' <small>'+st.done+'/'+has+'</small>':' <small>·</small>')+'</button>'}).join('');
  let h='<div class="al-head"><div class="grow"><h2>Textos por nivel</h2><p class="msg">'+(TL()==='en'?'Elige tu nivel, aprende cómo se arma cada texto y luego practica con tareas.':'Tareas por nivel con boceto modelo y corrección. Aprueba con 12/20 o más.')+'</p>'+(wpCert()?'<p class="msg"><b>🎓 Tu nivel de escritura certificado: '+wpCert()+'</b></p>':'')+'</div></div><div class="row seg">'+chips+'</div>';
  const arr=D[lv]||[];
  if(!arr.length){el.innerHTML=h+'<div class="sheet"><p class="msg">Las tareas del nivel '+lv+' se están preparando.</p></div>';return}
  const p=wpP(lv),st=wpStat(lv,arr.length);
  h+='<div class="sheet"><div class="row"><b class="grow">Nivel '+lv+' · '+st.done+' de '+arr.length+' tareas aprobadas</b><span class="msg">Promedio '+st.avg+'/20</span></div><div style="height:8px;border-radius:6px;background:var(--p2);margin-top:8px;overflow:hidden"><div style="height:100%;width:'+Math.round(st.done/arr.length*100)+'%;background:var(--a)"></div></div></div>';
  let nx=false;
  arr.forEach((t,i)=>{const x=p['t'+i],ok=x&&x.best>=12,rec=!ok&&!nx;if(rec)nx=true;
    h+='<button class="sheet rp-card" style="display:block;width:100%;text-align:left;margin-top:8px" onclick="wpOpen(\''+lv+'\','+i+')"><div class="row"><b class="grow">'+(i+1)+'. '+esc(t.title)+'</b>'+(ok?'<span class="badge" style="background:#4ade80;color:#000">✔ '+x.best+'/20</span>':x?'<span class="badge">Mejor '+x.best+'/20</span>':rec?'<span class="badge" style="background:var(--a);color:var(--on)">Siguiente</span>':'')+'</div><span class="msg">'+esc(t.type)+' · '+(t.points||[]).length+' párrafos'+(x?' · '+x.tries+' intento'+(x.tries>1?'s':''):'')+'</span></button>'});
  const X=D.x&&D.x[lv],xp=p.x;
  h+='<button class="sheet rp-card" style="display:block;width:100%;text-align:left;margin-top:14px;border:1px solid var(--a)" onclick="wpOpen(\''+lv+'\',-1)"><div class="row"><b class="grow">🎓 Examen final de escritura '+lv+'</b>'+(xp&&xp.best>=14?'<span class="badge" style="background:#4ade80;color:#000">✔ Aprobado · '+xp.best+'/20</span>':xp?'<span class="badge">Mejor '+xp.best+'/20</span>':'')+'</div><span class="msg">'+(X?'Sin boceto · cada intento trae otro tema · aprueba con 14/20'+(xp?' · '+xp.tries+' intento'+(xp.tries>1?'s':''):''):'Se está preparando')+'</span></button>';
  el.innerHTML=h;
}
async function wpOpen(lv,i){
  const D=await wpLoad();const ex=i<0,t=ex?(D&&wpXm(D,lv)):(D&&D[lv]&&D[lv][i]);if(!t){toast('Se está preparando');return}
  const sm=ex?[]:t.sample.slice();
  Object.assign(S.wr,{level:lv,type:t.type,task:t.task,points:t.points.slice(),useful:(t.useful||[]).slice(),sample:sm.join('\n\n'),sampleP:sm,showSample:true,words:[],text:'',analysis:null,view:false,checked:'',note:'',path:{lv:lv,i:ex?0:i,exam:ex?1:0}});
  save();wrView('task');renderWr();window.scrollTo&&window.scrollTo(0,0);
}
function wpSave(lv,key,total){const p=wpP(lv),o=p[key]||{best:0,tries:0};p[key]={best:Math.max(o.best||0,total),last:total,tries:(o.tries||0)+1,d:Date.now()};save()}
function wpAfter(A){
  const P=S.wr.path;if(!P)return;const x=!!P.exam,need=wpPass(x);
  wpSave(P.lv,x?'x':'t'+P.i,A.total);const pass=A.total>=need;
  const nxt=!x?(P.i<wpN(P.lv)-1?'<button class="on" onclick="wpOpen(\''+P.lv+'\','+(P.i+1)+')">Siguiente tarea ▶</button>':'<button class="on" onclick="wpOpen(\''+P.lv+'\',-1)">🎓 Ir al examen final</button>'):'';
  const b='<div class="sheet" style="margin-top:10px;border:1px solid '+(pass?'var(--g)':'var(--r)')+'"><b>'+(pass?(x?'🎓 ¡Aprobado! Tu nivel de escritura '+esc(P.lv)+' está certificado.':'✔ Tarea aprobada ('+A.total+'/20)'):'Necesitas '+need+'/20 para aprobar (tienes '+A.total+'). Revisa los errores, reescribe y vuelve a revisar.')+'</b><div class="row" style="margin-top:8px"><button onclick="wrView(\'path\')">🎯 Volver a la ruta</button>'+'</div></div>';
  const a=$('w-analysis');if(a)a.insertAdjacentHTML('afterbegin',b);
  if(pass&&typeof confetti==='function'&&(x||A.total>=16))confetti(x?150:70)}



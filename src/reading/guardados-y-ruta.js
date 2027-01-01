/* ===================== 23. READING: TEXTOS GUARDADOS ===================== */

/* ===== Ruta de lectura: 10 textos por nivel, 10 preguntas cada uno ===== */
let RP={};
const RP_LV={en:['A1','A2','B1','B2','C1','C2'],pt:['A1','A2','B1','B2','C1'],fr:['A1','A2','B1','B2','C1'],de:['A1','A2','B1','B2','C1'],ja:['A1','A2','B1','B2'],zh:['A1','A2','B1','B2']};
function rpLvs(){return RP_LV[TL()]||['A1','A2','B1','B2']}
function rpKey(lv){return TL()==='en'?lv:TL()+'_'+lv}
async function rpLoad(){const k=TL();if(RP[k])return RP[k];try{const r=await fetch('content/rp_'+(TL_ACTIVE.includes(k)?k:'en')+'.json?'+LIBCV,{cache:'no-cache'});if(r.ok)RP[k]=await r.json();else if(r.status===404)RP[k]={}}catch(e){}return RP[k]||null}
function rpProg(lv){S.rp=S.rp||{};const k=rpKey(lv);return S.rp[k]=S.rp[k]||{}}
function rpSave(lv,i,ok,n,nt){const p=rpProg(lv),k='t'+i,pc=Math.round(ok/n*100),o=p[k]||{best:0,tries:0};p[k]={nota:Math.max(o.nota!=null?o.nota:Math.round((o.best||0)/5),nt!=null?nt:Math.round(pc/5)),best:Math.max(o.best||0,pc),last:pc,tries:(o.tries||0)+1,d:Date.now()};save()}
function rpStat(lv){const p=rpProg(lv);let done=0,sum=0,cnt=0;for(let i=0;i<10;i++){const x=p['t'+i];if(x){cnt++;sum+=x.best;if(x.best>=70)done++}}return{done,avg:cnt?Math.round(sum/cnt):0,cnt}}
async function rpRender(){
  const el=$('rd-path');if(!el)return;
    el.innerHTML=skl(5,1);const D=await rpLoad();
  if(!D){el.innerHTML='<p class="msg">No se pudo cargar la ruta. Revisa tu conexión e inténtalo de nuevo.</p>';return}
  const LV=rpLvs();let lv=S.rpLv||(LV.includes(S.level)?S.level:'A1');if(!LV.includes(lv))lv='A1';if(!(D[lv]||[]).length&&!S.rpLv)lv=LV.find(l=>(D[l]||[]).length)||'A1';
  const chips=LV.map(l=>{const st=rpStat(l),has=(D[l]||[]).length;return '<button class="'+(l===lv?'on':'')+'" onclick="S.rpLv=\''+l+'\';save();rpRender()">'+l+(has?' <small>'+st.done+'/10</small>':' <small>·</small>')+'</button>'}).join('');
  const arr=D[lv]||[],st=rpStat(lv),p=rpProg(lv);
  let h='<div class="al-head"><div class="grow"><h2>Ruta de lectura</h2><p class="msg">10 textos por nivel con 10 preguntas cada uno. El vocabulario es del nivel (como mucho un nivel más y dos menos). Aprueba un texto con 14 de 20 o más. Al final de cada nivel hay un examen final (8/10 para aprobar).</p>'+(rpCert()?'<p class="msg"><b>🎓 Tu nivel de lectura certificado: '+rpCert()+'</b></p>':'')+'</div></div><div class="row seg">'+chips+'</div>';
  if(!arr.length){el.innerHTML=h+'<div class="sheet"><p class="msg">Los textos del nivel '+lv+' se están preparando. Pronto estarán aquí.</p></div>';return}
  h+='<div class="sheet"><div class="row"><b class="grow">Nivel '+lv+' · '+st.done+' de '+arr.length+' textos aprobados</b><span class="msg">Promedio '+rdN20(null,st.avg)+'</span></div><div style="height:8px;border-radius:6px;background:var(--p2);margin-top:8px;overflow:hidden"><div style="height:100%;width:'+Math.round(st.done/arr.length*100)+'%;background:var(--a)"></div></div>'+(st.done===arr.length?'<p class="msg" style="margin-top:8px">🏆 ¡Nivel '+lv+' completado! Puedes pasar al siguiente.</p>':'')+'</div>';
  let nextDone=false;
  arr.forEach((t,i)=>{const x=p['t'+i],ok=x&&x.best>=70,rec=!ok&&!nextDone;if(rec)nextDone=true;
    const wc=t.paragraphs.join(' ').split(/\s+/).length;
    h+='<button class="sheet rp-card" style="display:block;width:100%;text-align:left;margin-top:8px" onclick="rpOpen(\''+lv+'\','+i+')"><div class="row"><b class="grow">'+(i+1)+'. '+esc(t.title)+'</b>'+(x?rdBadge(ok,x.nota,x.best):rec?'<span class="badge" style="background:var(--a);color:var(--on)">Siguiente</span>':'')+'</div><span class="msg">'+esc(t.topic||'')+' · '+wc+' palabras · '+t.qs.length+' preguntas'+(x?' · '+x.tries+' intento'+(x.tries>1?'s':''):'')+'</span></button>'});
  const X=await rpxLoad(),xp=rpxP(lv),hasX=X&&X[lv];
  h+='<button class="sheet rp-card" style="display:block;width:100%;text-align:left;margin-top:14px;border:1px solid var(--a)" onclick="rpxOpen(\''+lv+'\')"><div class="row"><b class="grow">🎓 Examen final del nivel '+lv+'</b>'+(xp?rdBadge(xp.passed,xp.nota,xp.best,'Aprobado'):'')+'</div><span class="msg">'+(hasX?'Texto largo y difícil · 10 preguntas · aprueba con 8 de 10 para certificar tu nivel de lectura '+lv+(xp?' · '+xp.tries+' intento'+(xp.tries>1?'s':''):''):'Se está preparando')+'</span></button>';
  el.innerHTML=h;
}
async function rpOpen(lv,i){
  const D=await rpLoad();const t=D&&D[lv]&&D[lv][i];if(!t){toast('No se pudo abrir el texto');return}
  try{ttsStop()}catch(e){}
  const qs=normQs(t.qs.map(q=>Object.assign({why:['','','','']},q)),t.qs.length);
  S.rd.level=lv;S.rd.story={title:t.title,level:lv,paragraphs:t.paragraphs.slice(),questions:qs,path:{lv:lv,i:i}};
  S.rd.answers=[];S.rd.graded=false;S.rd.sol=false;S.rdPm=1;save();rdView('main');renderReading();window.scrollTo&&window.scrollTo(0,0);
}
let RPX={};
async function rpxLoad(){const k=TL();if(RPX[k])return RPX[k];try{const r=await fetch('content/rpx_'+k+'.json?'+LIBCV,{cache:'no-cache'});if(r.ok)RPX[k]=await r.json();else if(r.status===404)RPX[k]={}}catch(e){}return RPX[k]||null}
function rpxP(lv){S.rpx=S.rpx||{};return S.rpx[rpKey(lv)]||null}
function rpxSave(lv,ok,n,nt){S.rpx=S.rpx||{};const k=rpKey(lv),o=S.rpx[k]||{best:0,tries:0},pc=Math.round(ok/n*100);S.rpx[k]={nota:Math.max(o.nota!=null?o.nota:Math.round((o.best||0)/5),nt!=null?nt:Math.round(pc/5)),best:Math.max(o.best||0,pc),last:pc,tries:(o.tries||0)+1,passed:!!o.passed||ok>=8,d:Date.now()};save()}
function rpCert(){let c=null;rpLvs().forEach(l=>{const x=rpxP(l);if(x&&x.passed)c=l});return c}
async function rpxOpen(lv){
  const D=await rpxLoad();const t=D&&D[lv];if(!t){toast('El examen de '+lv+' se está preparando');return}
  try{ttsStop()}catch(e){}
  const qs=normQs(t.qs.map(q=>Object.assign({why:['','','','']},q)),t.qs.length);
  S.rd.level=lv;S.rd.story={title:'🎓 Examen final '+lv+': '+t.title,level:lv,paragraphs:t.paragraphs.slice(),questions:qs,path:{lv:lv,exam:1}};
  S.rd.answers=[];S.rd.graded=false;S.rd.sol=false;S.rdPm=1;save();rdView('main');renderReading();window.scrollTo&&window.scrollTo(0,0);
}
function rdLector(){const st=S.rd.story;if(st&&st.path){S.rd.story=null;S.rd.answers=[];S.rd.graded=false;S.rd.sol=false}S.rdPm=0;save();rdView('main');renderReading()}
function rdView(v){
  if(v==='books')v='main';S.rdview=v;if(v==='books')setTimeout(renderBkHome,0);
  ['main','books','saved','path'].forEach(x=>{$('rd-'+x).classList.toggle('hide',x!==v);$('rv-'+x).classList.toggle('on',x===v)});
  if(v==='path')rpRender();
  $('rd-n').textContent=S.rdsaved.length;
  if(v==='saved')renderRdSaved();
  if(v!=='main')ttsPause();
}
function rdSaveText(){
  const st=S.rd.story;if(!st){toast('Primero genera o carga un texto');return}
  const id=st.savedId||('t'+Date.now());st.savedId=id;
  const it={id,title:st.title,level:st.level,own:!!st.own,book:st.book||null,paragraphs:st.paragraphs,questions:st.questions||[],answers:(S.rd.answers||[]).slice(),graded:!!S.rd.graded,saved:Date.now()};
  const i=S.rdsaved.findIndex(x=>x.id===id);if(i>=0)S.rdsaved[i]=it;else S.rdsaved.unshift(it);
  save();$('rd-n').textContent=S.rdsaved.length;toast(i>=0?'Texto actualizado 💾':'Texto guardado 💾');renderReading();
}
function rdAutoSave(){const st=S.rd.story;if(st&&st.savedId&&S.rdsaved.some(x=>x.id===st.savedId))rdSaveText()}
function renderRdSaved(){
  const el=$('rd-saved');
  el.innerHTML='<h2>Guardados</h2>'+(S.rdsaved.length?S.rdsaved.map(x=>{const n=(x.questions||[]).length,ok=x.graded?x.questions.filter((q,i)=>x.answers[i]===q.answer).length:null,wds=x.paragraphs.join(' ').split(/\s+/).length;
    return '<div class="doc"><div class="grow"><b>'+(x.book?'📚 ':'📄 ')+esc(x.title)+'</b> <span class="badge">'+esc(x.book?'Libro':x.level)+'</span><div class="msg">'+wds+' palabras · '+(n?n+' preguntas'+(x.graded?' · nota '+ok+'/'+n:' · sin calificar'):'sin preguntas')+' · '+esc(new Date(x.saved).toLocaleString())+'</div></div><button class="on" data-a="open" data-id="'+x.id+'">▶ Abrir</button><button data-a="del" data-id="'+x.id+'">🗑 Borrar</button></div>'}).join(''):'<p class="msg">Aún no hay textos guardados. Pulsa 💾 Guardar texto debajo de cualquier lectura.</p>');
}
$('rd-saved').addEventListener('click',e=>{
  const b=e.target.closest('button[data-a]');if(!b)return;const id=b.dataset.id,x=S.rdsaved.find(t=>t.id===id);if(!x)return;
  if(b.dataset.a==='del'){if(!confirm('¿Borrar «'+x.title+'» de Textos guardados?'))return;S.rdsaved=S.rdsaved.filter(t=>t.id!==id);if(S.rd.story&&S.rd.story.savedId===id)delete S.rd.story.savedId;save();renderRdSaved();$('rd-n').textContent=S.rdsaved.length;return}
  ttsStop();
  S.rd.story={title:x.title,level:x.level,own:x.own,book:x.book,paragraphs:x.paragraphs.slice(),questions:(x.questions||[]).slice(),savedId:x.id};
  S.rd.answers=(x.answers||[]).slice();S.rd.graded=!!x.graded;S.rd.sol=false;save();
  rdView('main');renderReading();$('r-msg').textContent='Texto guardado abierto.';
});
async function rdMakeQs(){
  const st=S.rd.story;if(!st)return;
  rdRead();const n=rdN(),msg=$('r-msg'),lv=S.rd.level;
  msg.textContent='⏳ Creando '+n+' pregunta'+(n>1?'s':'')+' nivel '+lv+'...';
  const ps=st.paragraphs.slice(0,14);
  const u='Student chose CEFR level '+lv+' for this text. Paragraphs:\n'+ps.map((p,i)=>'['+(i+1)+'] '+p).join('\n').slice(0,16000)+'\n\n'+qspec(n,lv)+' Base everything ONLY on this text.\nReturn JSON: {"questions":['+QJSON+']}';
  try{
    const j=await aiJSON(TEACHER,u,3500+n*600,120000);
    st.questions=normQs(j.questions,n);S.rd.answers=[];S.rd.graded=false;S.rd.sol=false;save();
    msg.textContent=st.questions.length<n?'⚠ La IA devolvió '+st.questions.length+' de '+n+' preguntas válidas.':'';renderQs();rdAutoSave();
  }catch(e){aiErr(msg,e)}
}


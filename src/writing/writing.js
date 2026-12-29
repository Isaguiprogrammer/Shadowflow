/* ===================== 14. WRITING ===================== */
const WR_RANGE={A1:[25,50],A2:[50,90],B1:[100,150],B2:[140,190],C1:[220,260],C2:[280,320]};
const WR_BASIC=['people','good','bad','think','thing','things','very','nice','really','stuff','get','got','big','a lot','lots of'];
const WR_CONN=['however','moreover','furthermore','in addition','on the other hand','therefore','nevertheless','although','even though','despite','in spite of','in contrast','as a result','for instance','for example','firstly','secondly','finally','in conclusion','to sum up','whereas','while','consequently','besides','what is more','on the whole','as far as i am concerned','in my opinion','not only','as well as','unless','otherwise','that is why','owing to','due to'];
const STOP=new Set('that this with have from they their would there about which been were will your what when then than them these those because also just more most some such into over only other very much many even still while where being does done make made like'.split(' '));
const RUB=[['task','Task achievement'],['organisation','Organización'],['vocabulary','Vocabulario'],['language','Language use'],['mechanics','Mechanics']];
const wrWords=t=>window._tlx?tlTokens(t).filter(w=>/[\p{L}\p{N}]/u.test(w)).length:(t.match(/[A-Za-z0-9'’-]+/g)||[]).length;
function wrRead(){S.wr.level=$('w-level').value;S.wr.type=$('w-type').value;save()}
function wrPick(){
  const k=Object.keys(S.vocab);
  if(!k.length){toast('No tienes palabras guardadas: usa 🔎 para escribir las tuyas');return}
  S.wr.words=shuffle(k).slice(0,3);save();renderWrWords();
}
function pkOpen(t){
  const p=$(t+'-pick');if(!p)return;
  if(!p.classList.contains('hide')){p.classList.add('hide');return}
  p.classList.remove('hide');
  p.innerHTML='<input id="'+t+'-q" class="grow" style="width:100%" placeholder="Buscar en mis palabras guardadas (inglés o español)…"><div id="'+t+'-plist" class="row" style="flex-wrap:wrap;margin-top:8px"></div><div class="row" style="margin-top:6px"><span class="msg grow" id="'+t+'-pn"></span><button data-clr="1">Quitar todas</button><button class="on" data-ok="1">Listo</button></div>';
  $(t+'-q').oninput=()=>pkList(t);
  p.onclick=e=>{const b=e.target.closest('[data-w]');if(b){pkToggle(t,b.dataset.w);return}
    if(e.target.closest('[data-clr]')){S[t].words=[];save();pkAfter(t);return}
    if(e.target.closest('[data-ok]'))p.classList.add('hide')};
  pkList(t);$(t+'-q').focus();
}
function pkList(t){
  const box=$(t+'-plist');if(!box)return;S[t].words=S[t].words||[];
  const q=(($(t+'-q')&&$(t+'-q').value)||'').trim().toLowerCase();
  const all=Object.keys(S.vocab);
  const list=all.filter(w=>!q||w.toLowerCase().includes(q)||String((S.vocab[w]&&S.vocab[w].es)||'').toLowerCase().includes(q)).sort((x,y)=>(S[t].words.includes(y)-S[t].words.includes(x))||x.localeCompare(y)).slice(0,80);
  box.innerHTML=!all.length?'<span class="msg">Aún no tienes palabras guardadas. Toca palabras en Listening o Reading para guardarlas. Igual puedes generar sin palabras.</span>':list.length?list.map(w=>'<button data-w="'+esc(w)+'" class="'+(S[t].words.includes(w)?'on':'')+'">'+esc(w)+(S.vocab[w]&&S.vocab[w].es?' · '+esc(S.vocab[w].es):'')+'</button>').join(''):'<span class="msg">Sin coincidencias para “'+esc(q)+'”.</span>';
  const n=$(t+'-pn');if(n)n.textContent='Elegidas: '+S[t].words.length+' de 10 · '+all.length+' guardadas';
}
function pkToggle(t,w){
  const L=S[t].words=S[t].words||[],i=L.indexOf(w);
  if(i>=0)L.splice(i,1);else if(L.length>=10){toast('Máximo 10 palabras');return}else L.push(w);
  save();pkAfter(t);
}
function pkAfter(t){if(t==='wr')renderWrWords();else renderRdWords();pkList(t)}
function renderRdWords(){
  const el=$('rd-words');if(!el)return;S.rd.words=S.rd.words||[];
  el.innerHTML=S.rd.words.length?S.rd.words.map(w=>'<span class="badge">'+esc(w)+'</span>').join(' ')+' <span class="msg">← la historia usará estas palabras</span>':'';
}
function renderWrWords(){
  $('w-words').innerHTML=S.wr.words.map(w=>'<span class="badge">'+esc(w)+(S.vocab[w]&&S.vocab[w].es?' · '+esc(S.vocab[w].es):'')+'</span>').join(' ')||'<span class="msg">Sin palabras seleccionadas (opcional).</span>';
}
function cineToggle(on){
  const b=document.body,v=on==null?!b.classList.contains('cine'):on;b.classList.toggle('cine',v);
  let h=$('cinehint');if(!h){h=document.createElement('div');h.id='cinehint';document.body.appendChild(h)}
  h.textContent=v?'Video ampliado · toca ✕ o Esc para volver':'Tamaño normal';try{$('cinebtn').classList.toggle('on',v)}catch(e){}h.style.opacity=1;clearTimeout(h._t);h._t=setTimeout(()=>h.style.opacity=0,1800);
}
(function(){const x=document.createElement('button');x.id='cinex';x.textContent='✕ Salir de ampliar';x.onclick=()=>cineToggle(false);document.body.appendChild(x)})();
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('cine'))cineToggle(false)});
function wrToggleSample(){S.wr.showSample=!S.wr.showSample;save();renderWrGuide()}
async function wrGuide(){
  wrRead();S.wr.path=null;
  const box=$('w-guide');
  if(!hasG()){if(window._tlx){wrLocalTaskX();return}wrLocalTask();return}
  box.innerHTML='<div class="sheet" style="margin-bottom:12px"><p class="msg">⏳ Creando la tarea y el boceto modelo...</p></div>';
  const lv=S.wr.level,ty=S.wr.type,[lo,hi]=WR_RANGE[lv],sl={A1:'35-45',A2:'65-80',B1:'110-130',B2:'160-180',C1:'230-250',C2:'290-310'}[lv]||'160-180';
  const u='Create a Cambridge-style writing task.\nLevel: '+lv+'. Text type: '+ty+'. Target length: '+lo+'-'+hi+' words.\n'+(S.wr.words.length?'The student must naturally include these words: '+S.wr.words.join(', ')+'.\n':'')+
   'The answer must have EXACTLY '+wrParas(lv)+' paragraphs, one idea per paragraph. The model answer must be a REAL, complete answer of about '+wrTarget(lv)+' words in total (about '+Math.round(wrTarget(lv)/wrParas(lv))+' words per paragraph, never fewer than '+lo+' words in total), with vocabulary and grammar typical of a strong '+lv+' candidate.\nReturn JSON: {"task":"the exam question in English (2-3 sentences with a clear situation and what to include; mention the length '+lo+'-'+hi+' words)","points":["EXACTLY '+wrParas(lv)+' items in Spanish, one per paragraph, each a SHORT title (max 8 words) of the ONE idea that paragraph must contain'+(S.wr.words.length?', and where to use each required word':'')+'; do not number them"],"paragraphs":["EXACTLY '+wrParas(lv)+' model paragraphs in English at level '+lv+', paragraph i develops point i fully (about '+Math.round(wrTarget(lv)/wrParas(lv))+' words each, '+wrTarget(lv)+' words in total)'+(S.wr.words.length?', using the required words naturally':'')+'"],"useful":["6-8 useful English phrases or connectors for this type and level"],"sample":"a model answer of about '+sl+' words in English at level '+lv+(S.wr.words.length?' that uses the required words naturally':'')+'"}';
  try{
    const j=await aiJSON(TEACHER,u,2500,70000);
    const pts=(j.points||[]).map(x=>String(x).replace(/^\s*(?:\d+[.)-]\s*)+/,'').trim()).filter(Boolean);let pars=(Array.isArray(j.paragraphs)?j.paragraphs:[]).map(String).filter(Boolean);
    const tgt=wrTarget(lv),tot=pars.reduce((a,x)=>a+wrWords(x),0);
    if(pars.length&&tot<Math.min(lo,tgt)*0.9){
      box.innerHTML='<p class="msg">⏳ Ampliando el boceto a ~'+tgt+' palabras...</p>';
      try{const k=await aiJSON(TEACHER,'These '+pars.length+' model paragraphs for a CEFR '+lv+' '+ty+' are too short ('+tot+' words). Rewrite and EXPAND them to about '+tgt+' words in total (about '+Math.round(tgt/pars.length)+' words per paragraph), keeping the same ideas, order and required words, with natural '+lv+' vocabulary and connectors.\nParagraphs:\n'+pars.map((x,i)=>(i+1)+'. '+x).join('\n')+'\nReturn JSON: {"paragraphs":["",""]}',3500,70000);const np=(k.paragraphs||[]).map(String).filter(Boolean);if(np.length===pars.length)pars=np}catch(e){}
    }
    Object.assign(S.wr,{task:String(j.task||''),points:pts,useful:(j.useful||[]).map(String),sample:pars.length?pars.join('\n\n'):String(j.sample||''),sampleP:pars,analysis:null,view:false,checked:''});
    save();renderWr();
  }catch(e){wrLocalTask(e.message==='NOKEY'?'':'La IA no respondió ('+e.message+'). Te dejo una tarea sin boceto modelo.')}
}
function renderWrGuide(){
  const w=S.wr;try{libQueue(uniqWords((w.sampleP||[]).join(' ')).slice(0,250))}catch(e){}
  wrAiBadge();
  if(!w.task){$('w-guide').innerHTML=wrEmptyGuide();$('w-sbtn').classList.add('hide');return}
  const ES=!!w.es&&NAT()!==tlCode(),tE=x=>ES&&S.trmap[trK(x)]||'';
  let h='<div class="sheet" style="margin-bottom:10px"><div class="sh">Task · '+esc(w.level)+' '+esc(w.type)+(NAT()!==tlCode()?' <button class="wres-b'+(ES?' on':'')+'" onclick="wrEs()" title="Ver la tarea traducida a tu idioma">🌐 '+(ES?'Ocultar traducción':'Ver en español')+'</button>':'')+'</div><p>'+esc(w.task)+'</p>'+(tE(w.task)?'<p class="wres">'+esc(tE(w.task))+'</p>':(ES?'<p class="wres">Traduciendo…</p>':''));
  const [lo,hi]=WR_RANGE[w.level]||WR_RANGE.B2;
  h+='<div class="msg">📏 Extensión '+esc(w.level)+': <b>'+lo+'–'+hi+' palabras</b> · recomendado <b>'+wrRec(w.level)+'</b> · boceto de ~'+wrTarget(w.level)+' · '+(w.points.length||wrParas(w.level))+' párrafos</div>';
  h+='<div class="sh" style="margin-top:10px">Guía · un párrafo por punto</div><div class="wpts">'+w.points.map((p,i)=>'<div class="wpt"><span>'+(i+1)+'</span><div>'+esc(p.replace(/^\s*(?:\d+[.)-]\s*)+/,''))+(tE(p)?'<div class="wres">'+esc(tE(p))+'</div>':'')+'</div></div>').join('')+'</div>';
  if(w.useful.length)h+='<div class="sh" style="margin-top:10px">Frases útiles</div><div class="row">'+w.useful.map(x=>'<span class="badge" style="background:#10303f;color:var(--a)">'+esc(x)+'</span>').join('')+'</div>';
  if(w.note)h+='<div class="wrnote">'+esc(w.note)+'</div>';
  if(w.sample){const P=(w.sampleP&&w.sampleP.length)?w.sampleP:w.sample.split(/\n\s*\n/);
    h+='<div class="sh" style="margin-top:10px">Boceto modelo · '+P.length+' párrafos · '+P.reduce((a,x)=>a+wrWords(x),0)+' palabras</div>'+(w.showSample?'<div class="wsample">'+P.map((p,i)=>'<div class="wpar"><div class="wpl">Párrafo '+(i+1)+(w.points[i]?' · '+esc(w.points[i].replace(/^\s*(?:\d+[.)-]\s*)+/,'')):'')+'</div><p>'+cwHtml(p)+'</p><div class="kbd">'+wrWords(p)+' palabras</div></div>').join('')+'</div>':'<p class="msg">Oculto. Pulsa "Mostrar boceto".</p>')}
  else h+='<div class="msg" style="margin-top:10px">✍ Boceto modelo: '+(hasG()?'pulsa “Crear tarea” otra vez para generar uno con IA.':'disponible cuando la IA esté conectada.')+'</div>';
  $('w-guide').innerHTML=h+'</div>';
  $('w-sbtn').textContent=w.showSample?'👁 Ocultar boceto':'👁 Mostrar boceto';$('w-sbtn').classList.toggle('hide',!w.sample);
}
async function wrEs(){const w=S.wr;w.es=!w.es;save();renderWrGuide();if(!w.es)return;
  const L=[w.task].concat((w.points||[]).map(p=>p.replace(/^\s*(?:\d+[.)-]\s*)+/,'')));
  let bad=0;for(const x of L){if(!x||S.trmap[trK(x)])continue;try{await gtc(x)}catch(e){bad++}if(!S.wr.es)return}
  renderWrGuide();if(bad)toast('No se pudo traducir ahora. Revisa tu conexión e inténtalo otra vez.')}
function cwHtml(t){return String(t).split(/([A-Za-z][A-Za-z'’-]*)/).map((x,i)=>i%2?'<span class="cw'+(S.vocab[clean(x)]?' sv':'')+'">'+esc(x)+'</span>':esc(x)).join('')}
document.addEventListener('click',e=>{const w=e.target.closest&&e.target.closest('.cw');if(!w)return;const k=clean(w.textContent);if(!k)return;const p=w.closest('p');let ctx=p?p.textContent:'';const m=ctx.match(new RegExp('[^.!?]*\\b'+reEsc(w.textContent)+'\\b[^.!?]*[.!?]?'));if(m)ctx=m[0].trim();openWord(k,ctx,0,'write')});
function wrParas(lv){return {A1:3,A2:4}[lv]||5}
function wrTarget(lv){const [lo,hi]=WR_RANGE[lv]||WR_RANGE.B2,l=S.wr.len||'rec';return l==='min'?lo:l==='max'?hi:wrRec(lv)}
function wrLenOpts(){const e=$('w-len');if(!e)return;const lv=$('w-level').value||S.level,[lo,hi]=WR_RANGE[lv]||WR_RANGE.B2,r=wrRec(lv),l=S.wr.len||'rec';e.innerHTML=[['min','📏 Corto · '+lo+' palabras'],['rec','📏 Recomendado · '+r+' palabras'],['max','📏 Largo · '+hi+' palabras']].map(([k,t])=>'<option value="'+k+'"'+(k===l?' selected':'')+'>'+t+'</option>').join('')}
function wrRec(lv){const [lo,hi]=WR_RANGE[lv]||WR_RANGE.B2;return Math.round((lo+hi)/2/5)*5}
function wrCount(){
  const lv=$('w-level').value,t=$('w-text').value,n=wrWords(t),[lo,hi]=WR_RANGE[lv]||WR_RANGE.B2,rec=wrRec(lv),paras=t.split(/\n\s*\n/).filter(x=>x.trim()).length;
  const col=n<lo?'var(--r)':n>hi?'var(--hl)':'var(--g)',pct=Math.min(100,Math.round(n/hi*100));
  const st=n===0?'Empieza a escribir':n<lo?'Faltan '+(lo-n)+' palabras para el mínimo':n>hi?'Te pasaste por '+(n-hi)+' palabras':'✔ Extensión correcta';
  $('w-count').innerHTML='<div class="wmeter"><i style="width:'+pct+'%;background:'+col+'"></i><b style="left:'+Math.round(lo/hi*100)+'%"></b><b class="rc" style="left:'+Math.round(rec/hi*100)+'%"></b></div><span style="color:'+col+';font-weight:800">'+n+'</span> palabras · '+lv+': '+lo+'–'+hi+' · recomendado '+rec+' · '+paras+'/'+wrParas(lv)+' párrafos · <span style="color:'+col+'">'+st+'</span>';
}
$('w-text').addEventListener('input',()=>{S.wr.text=$('w-text').value;save();wrCount()});
$('w-level').addEventListener('change',()=>{wrRead();wrLenOpts();wrCount();renderWrGuide()});
$('w-type').addEventListener('change',wrRead);
function renderWr(){
  {const hn=$('w-hn');if(hn)hn.textContent=S.wrhist.length;}
  $('w-level').value=S.wr.level;$('w-type').value=S.wr.type;
  $('w-text').value=S.wr.text||'';
  wrLenOpts();wrTypeBtns();renderWrWords();renderWrGuide();wrCount();
  if(S.wr.analysis&&S.wr.view&&S.wr.checked)renderWrAnalysis();
  else{$('w-text').classList.remove('hide');$('w-view').classList.add('hide');$('w-edit').classList.add('hide');$('w-legend').classList.add('hide');
    if(!S.wr.analysis)$('w-analysis').innerHTML=wrEmptyAnalysis()}
  try{wrSync()}catch(e){}
}
function wrEdit(){S.wr.view=false;save();$('w-text').classList.remove('hide');$('w-view').classList.add('hide');$('w-edit').classList.add('hide');$('w-legend').classList.add('hide')}
function normAnalysis(j){
  const sc={};let total=0;
  RUB.forEach(([k])=>{const x=(j.scores&&j.scores[k])||{};const v=Math.max(0,Math.min(4,Math.round(+x.score||0)));sc[k]={score:v,comment:String(x.comment||'')};total+=v});
  const arr=a=>Array.isArray(a)?a:[];
  return{level:String(j.level||'—'),summary:String(j.summary||''),scores:sc,total,strengths:arr(j.strengths).map(String),errors:arr(j.errors).filter(e=>e&&e.text).filter((e,i,A)=>A.findIndex(x=>clN(x.text)===clN(e.text)&&clN(x.fix)===clN(e.fix))===i).slice(0,14),connectors:arr(j.connectors_used).map(String),transformations:arr(j.transformations).filter(t=>t&&t.original),tips:arr(j.tips).map(String)};
}
async function wrCheck(){
  wrRead();
  const text=$('w-text').value.trim();S.wr.text=text;save();
  const n=wrWords(text);
  if(n<15){toast('Escribe un poco más (mínimo ~15 palabras)');return}
  const out=$('w-analysis');
  const lv=S.wr.level,[lo,hi]=WR_RANGE[lv];
  if(!hasG()){wrSaveAnalysis(window._tlx?wrLocalCheckX(text,lv):wrLocalCheck(text,lv),text,lv);return}
  out.innerHTML='<p class="msg">⏳ El profesor está revisando tu texto...</p>';
  const u='Mark this student text like a fair but firm Cambridge examiner. '+wpMarkRules(text)+'\nTarget level: '+lv+'. Text type: '+S.wr.type+'.\nTask: '+(S.wr.task||'(free topic, judge coherence of the text itself)')+'\nRequired words (should appear naturally): '+(S.wr.words.join(', ')||'none')+'\nWord count: '+n+' (target '+lo+'-'+hi+').\nStudent text:\n"""\n'+text+'\n"""\n\n'+
   'Scoring: 5 criteria, each an integer 0-4 (4 = almost flawless for the level; be demanding). task = content/task achievement and word count; organisation = paragraphing, cohesion, connectors; vocabulary = range and precision; language = grammar range and accuracy; mechanics = spelling, punctuation, capitalisation. If far under the minimum words, task max 2.\n'+
   'Return JSON: {"level":"A2|B1|B2|C1","summary":"2-3 sentences in Spanish, strict teacher tone","scores":{"task":{"score":0,"comment":"1 sentence in Spanish"},"organisation":{"score":0,"comment":""},"vocabulary":{"score":0,"comment":""},"language":{"score":0,"comment":""},"mechanics":{"score":0,"comment":""}},"strengths":["3-4 items in Spanish"],"errors":[{"text":"EXACT short substring copied from the student text (max 8 words)","fix":"corrected version","type":"grammar|spelling|punctuation|word choice","why":"explanation in Spanish, max 25 words"}],"connectors_used":["connectors found in the text"],"transformations":[{"original":"basic or repeated phrase copied exactly from the student text","b2":"better B2 version","c1":"C1 version with more advanced vocabulary and structure","note":"short Spanish note on what was upgraded"}],"tips":["3 short teacher tips in Spanish"]}\nGive up to 12 errors (most important first) and 3-5 transformations.';
  try{
    wrSaveAnalysis(normAnalysis(await aiJSON(TEACHER,u,3800,90000)),text,lv);
  }catch(e){const A=wrLocalCheck(text,lv);A.summary='La IA no respondió, así que hice una revisión rápida. '+A.summary;wrSaveAnalysis(A,text,lv)}
}
function wrSaveAnalysis(A,text,lv){
  {
    S.wr.analysis=A;S.wr.checked=text;S.wr.view=true;
    S.hist.wr.push({d:Date.now(),level:lv,type:S.wr.type,total:A.total});S.hist.wr=S.hist.wr.slice(-30);
    S.wrhist.unshift({id:'w'+Date.now(),d:Date.now(),level:lv,type:S.wr.type,task:S.wr.task||'',words:S.wr.words.slice(),text,analysis:A});S.wrhist=S.wrhist.slice(0,60);{const hn=$('w-hn');if(hn)hn.textContent=S.wrhist.length}
    save();bumpStats(Math.round(A.total/20*100));renderWrAnalysis();try{wpAfter(A)}catch(e){}
  }
}
function annotate(text,errs,conns){
  const n=text.length,cls=new Array(n).fill(''),eid=new Array(n).fill(-1),low=text.toLowerCase();
  const paint=(a,b,c,e)=>{for(let i=a;i<b&&i<n;i++){cls[i]=c;eid[i]=e===undefined?-1:e}};
  WR_BASIC.forEach(w=>{const re=new RegExp('\\b'+reEsc(w).replace(/ /g,'\\s+')+'\\b','gi');let m;while((m=re.exec(text)))paint(m.index,m.index+m[0].length,'hy')});
  const cnt={};
  [...text.matchAll(/[A-Za-z']+/g)].forEach(m=>{const w=m[0].toLowerCase();if(w.length>=4&&!STOP.has(w))(cnt[w]=cnt[w]||[]).push(m)});
  Object.values(cnt).forEach(a=>{if(a.length>=3)a.forEach(m=>paint(m.index,m.index+m[0].length,'hy'))});
  WR_CONN.concat(conns||[]).forEach(c=>{c=String(c).trim();if(c.length<2)return;const re=new RegExp('\\b'+reEsc(c).replace(/\s+/g,'\\s+')+'\\b','gi');let m;while((m=re.exec(text)))paint(m.index,m.index+m[0].length,'hb')});
  const occ=new Array(n).fill(false);
  errs.forEach((e,k)=>{
    const t=String(e.text||'').trim();if(!t)return;
    const lt=t.toLowerCase();let from=0,idx;
    while((idx=low.indexOf(lt,from))>=0){let free=true;for(let i=idx;i<idx+t.length;i++)if(occ[i]){free=false;break}if(free)break;from=idx+1}
    if(idx>=0){for(let i=idx;i<idx+t.length;i++)occ[i]=true;paint(idx,idx+t.length,'hr',k)}
  });
  let h='',i=0;
  while(i<n){let j=i;while(j<n&&cls[j]===cls[i]&&eid[j]===eid[i])j++;
    const seg=esc(text.slice(i,j));
    h+=cls[i]?'<span class="'+cls[i]+'"'+(eid[i]>=0?' data-e="'+eid[i]+'"':'')+'>'+seg+'</span>':seg;i=j}
  return h;
}
$('w-view').addEventListener('click',e=>{
  const sp=e.target.closest('.hr');if(!sp)return;
  const c=$('e-'+sp.dataset.e);if(c){c.scrollIntoView({behavior:'smooth',block:'center'});c.classList.add('flash');setTimeout(()=>c.classList.remove('flash'),1500)}
});
function renderWrAnalysis(){
  const A=S.wr.analysis,txt=S.wr.checked;if(!A)return;
  $('w-text').classList.add('hide');$('w-view').classList.remove('hide');
  $('w-view').innerHTML=annotate(txt,A.errors,A.connectors);
  $('w-edit').classList.remove('hide');$('w-legend').classList.remove('hide');
  let h='<div class="sh">'+(A.local?'Revisión rápida sin IA · orientativa':'Cambridge-style result · orientativo, no oficial')+'</div><div class="row"><span class="big">'+A.total+'<small>/20</small></span>'+(A.local?'':'<span class="badge" style="font-size:1rem">Nivel estimado: '+esc(A.level)+'</span>')+'</div>';
  const last=S.hist.wr.slice(-6,-1).map(x=>x.total);
  if(last.length)h+='<div class="msg">Notas anteriores: '+last.join(' · ')+'</div>';
  h+='<p style="margin:8px 0">'+esc(A.summary)+'</p>';
  h+='<div class="sh" style="margin-top:10px">Rúbrica (cada criterio sobre 4)</div>';
  RUB.forEach(([k,l])=>{const x=A.scores[k];h+='<div class="rub"><b>'+l+'</b><b>'+x.score+'/4</b><div class="bar"><i style="width:'+(x.score*25)+'%"></i></div><div class="msg" style="grid-column:1/3">'+esc(x.comment)+'</div></div>'});
  h+='<div class="row" style="justify-content:space-between;border-top:1px solid var(--b);padding-top:6px"><b>TOTAL</b><b style="color:var(--a)">'+A.total+'/20</b></div>';
  if(S.wr.words.length){h+='<div class="sh" style="margin-top:10px">Palabras guardadas</div><div class="row">'+S.wr.words.map(w=>{const used=new RegExp('\\b'+reEsc(w),'i').test(txt);return'<span class="badge" style="background:'+(used?'var(--g)':'var(--r)')+'">'+(used?'✓ ':'✗ ')+esc(w)+'</span>'}).join(' ')+'</div>'}
  h+='<div class="sh" style="margin-top:12px">Strengths</div>'+(A.strengths.map(x=>'<div>✓ '+esc(x)+'</div>').join('')||'<p class="msg">—</p>');
  h+='<div class="sh" style="margin-top:12px">Errors &amp; Fixes</div>';
  h+=A.errors.map((e,k)=>'<div class="ef" id="e-'+k+'"><span class="bad">'+esc(e.text)+'</span> → <span class="good">'+esc(e.fix||'')+'</span><div class="msg">'+esc(e.type||'')+' · '+esc(e.why||'')+'</div></div>').join('')||'<p class="msg">Sin errores marcados.</p>';
  h+='<div class="sh" style="margin-top:12px">Transformaciones B2 / C1</div>';
  h+=A.transformations.map(t=>'<div class="tf"><div class="msg">Tu frase:</div><div>“'+esc(t.original)+'”</div><div style="margin-top:4px"><span class="badge">B2</span> '+esc(t.b2||'')+'</div><div style="margin-top:4px"><span class="badge" style="background:var(--hl)">C1</span> '+esc(t.c1||'')+'</div><div class="msg">'+esc(t.note||'')+'</div></div>').join('')||'<p class="msg">—</p>';
  if(A.tips.length)h+='<div class="sh" style="margin-top:12px">Teacher tips</div>'+A.tips.map(x=>'<div>💡 '+esc(x)+'</div>').join('');
  $('w-analysis').innerHTML=h;
}


/* ---- Writing sin IA: tareas y revisión local ---- */
const WR_TYPES=[['Essay','📝','Ensayo'],['Email','✉','Email'],['Review','⭐','Reseña'],['Story','📖','Historia']];
const WR_TOP={
 Essay:['Students should wear a school uniform','Social media does more harm than good','Everyone should learn a second language','It is better to live in a city than in the countryside','Homework should be banned','Video games can be good for young people','People should work four days a week','Cars should not be allowed in city centres','Online classes are as good as classes at school','Tourism is good for small towns'],
 Email:['Your English friend is going to visit your city next month and asks what to do there.','You bought a pair of headphones online and they stopped working after a week.','A friend invited you to a party but you cannot go.','You want to join a sports club and need information about prices and times.','Your cousin is starting at your school and asks for advice.','You lost your jacket on a bus and want the company to help you find it.'],
 Review:['a film you watched recently','a restaurant or café in your town','a video game you have played','a book you enjoyed (or did not enjoy)','a mobile app you use every day','a concert or event you went to'],
 Story:['When I opened the door, I could not believe my eyes.','It was the last bus of the night, and I was the only passenger.','The message on my phone said: "Don\'t go home."','Nobody in my family knew about the old box in the attic.','I had never been so late in my life.','The dog would not stop barking at the empty chair.']};
const WR_PTS={
 Essay:['Introducción: presenta el tema y di tu opinión','Primera razón, con un ejemplo','Segunda razón, con un ejemplo','La otra opinión y por qué no la compartes','Conclusión: resume y repite tu opinión'],
 Email:['Saludo y motivo del email','Primer detalle o explicación','Segundo detalle o explicación','Tu pregunta o petición','Despedida amable'],
 Review:['Qué es, dónde y cuándo lo viste o usaste','Lo que más te gustó','Lo que no te gustó','Para quién lo recomiendas y por qué','Valoración final'],
 Story:['Comienzo: personajes, lugar y momento','El problema o algo inesperado','Qué pasó después','El momento más intenso','Final: cómo terminó y cómo se sintió']};
const WR_USE={
 Essay:{A:['I think that…','First,…','Also,…','Because…','In conclusion,…'],B:['In my opinion,…','Firstly,…','On the other hand,…','For example,…','To sum up,…','What is more,…'],C:['It could be argued that…','Admittedly,…','Nevertheless,…','A case in point is…','All things considered,…','This is not to say that…']},
 Email:{A:['Hi …,','Thanks for your email.','Can you…?','See you soon,'],B:['Dear …,','I am writing to…','I was wondering if…','I look forward to hearing from you.','Best wishes,'],C:['I am writing with regard to…','I would be grateful if…','Please do not hesitate to…','I trust this will be resolved promptly.','Kind regards,']},
 Review:{A:['I liked…','It was very…','The best part was…','I recommend it.'],B:['What I liked most was…','The only thing I didn\'t like was…','It is definitely worth…','I would recommend it to…'],C:['What sets it apart is…','My only reservation is…','It falls short when it comes to…','Whether you are … or …, it is well worth…']},
 Story:{A:['One day,…','Then…','Suddenly,…','In the end,…'],B:['As soon as…','A few minutes later,…','To my surprise,…','Finally,…','I will never forget…'],C:['No sooner had … than…','Little did I know that…','Out of nowhere,…','It was only then that I realised…']}};
function wrPtsFor(ty,n){const P=WR_PTS[ty]||WR_PTS.Essay;return n>=5?P.slice():n===4?[P[0],P[1],P[2],P[4]]:[P[0],P[1]+' y '+P[2].toLowerCase(),P[4]]}
function wrLocalTask(note){
  wrRead();const lv=S.wr.level,ty=S.wr.type,[lo,hi]=WR_RANGE[lv],L=WR_TOP[ty]||WR_TOP.Essay;
  let t;do{t=L[Math.floor(Math.random()*L.length)]}while(L.length>1&&t===S.wr._lt);S.wr._lt=t;
  const w=S.wr.words.length?' Use these words: '+S.wr.words.join(', ')+'.':'';
  const task=ty==='Essay'?'Your teacher has asked you to write an essay: "'+t+'". Do you agree or disagree? Give reasons and examples.'+w+' Write '+lo+'–'+hi+' words.'
   :ty==='Email'?t+' Write an email of '+lo+'–'+hi+' words.'+w
   :ty==='Review'?'A website is asking readers to review '+t+'. Describe it, say what you liked and did not like, and who you would recommend it to.'+w+' Write '+lo+'–'+hi+' words.'
   :'Write a story that begins with this sentence: "'+t+'"'+w+' Write '+lo+'–'+hi+' words.';
  const g=/^A/.test(lv)?'A':/^B/.test(lv)?'B':'C';
  Object.assign(S.wr,{task,points:wrPtsFor(ty,wrParas(lv)),useful:(WR_USE[ty]||WR_USE.Essay)[g],sample:'',sampleP:[],analysis:null,view:false,checked:'',note:note||''});
  save();renderWr();
}
function wrAiBadge(){const e=$('w-ai');if(!e)return;const on=hasG();e.className='wrai '+(on?'on':'off');e.textContent=on?'🤖 IA conectada':'⚡ Sin IA: tareas y revisión básica';e.title=on?'La IA crea bocetos modelo y corrige como un examinador.':'Funciona igual: tareas listas y revisión de ortografía, extensión, conectores y errores comunes. Con la IA conectada tendrás boceto modelo y corrección completa.'}
function wrTypeBtns(){const e=$('w-types');if(!e)return;e.innerHTML=WR_TYPES.map(([k,ic,n])=>'<button data-ty="'+k+'" class="'+(S.wr.type===k?'on':'')+'"><i>'+ic+'</i>'+n+'</button>').join('');const tl=$('w-tlabel');if(tl)tl.textContent='Tu '+({Essay:'ensayo',Email:'email',Review:'reseña',Story:'historia'})[S.wr.type||'Essay']}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#w-types [data-ty]');if(!b)return;$('w-type').value=b.dataset.ty;wrRead();wrTypeBtns()});
function wrEmptyGuide(){
  return '<div class="wrempty"><div class="ic">📝</div><b>Pulsa “✨ Crear tarea” para empezar</b><div class="msg">Te daré una consigna tipo examen, la guía párrafo por párrafo y frases útiles. También puedes escribir sobre lo que quieras, sin tarea.</div>'+
   '<div class="wrtips"><div>✅ Un párrafo por idea, con una línea en blanco entre párrafos.</div><div>🔗 Usa conectores:'+tlTip(0)+'…</div><div>📏 Respeta la extensión del nivel.</div><div>🔁 Evita repetir'+tlTip(1)+'…</div></div></div>';
}
function wrEmptyAnalysis(){return '<p class="msg">Escribe tu texto y pulsa <b>✔ Revisar</b>. Verás tus errores marcados en el texto, la nota por criterios y cómo mejorar tus frases.</p>'}
const WR_SP={writting:'writing',becouse:'because',beacuse:'because',beatiful:'beautiful',untill:'until',wich:'which',alot:'a lot',recieve:'receive',definately:'definitely',goverment:'government',enviroment:'environment',tomorow:'tomorrow',begining:'beginning',sucess:'success',succes:'success',freind:'friend',beleive:'believe',realy:'really',finaly:'finally',diferent:'different',dificult:'difficult',adress:'address',acommodation:'accommodation',accomodation:'accommodation',neccesary:'necessary',necesary:'necessary',wierd:'weird',thier:'their',truely:'truly',familly:'family',hapy:'happy',studing:'studying',arround:'around',allways:'always',exemple:'example',opinon:'opinion',dont:"don't",doesnt:"doesn't",didnt:"didn't",cant:"can't",wont:"won't",isnt:"isn't",im:"I'm",ive:"I've",thats:"that's",whats:"what's"};
const WR_GR=[
 [/(^|[.!?,]\s+)(Is|Was) (so|very|too|really|not|a|an|the|important|necessary|difficult|easy|good|bad)\b[^.!?,]*/g,m=>m.replace(/(Is|Was)/,x=>'It '+x.toLowerCase()),'grammar','En inglés la frase necesita sujeto: “It is…”, no solo “Is…”.'],
 [/\bpeople is\b/gi,()=>'people are','grammar','“People” es plural: people are.'],
 [/\bmore (better|worse|easier|bigger|smaller|faster)\b/gi,(m,a)=>a,'grammar','No uses “more” con comparativos que ya terminan en -er.'],
 [/\bexplain me\b/gi,()=>'explain to me','grammar','Se dice “explain to me” (o “explain something to me”).'],
 [/\bdepends? of\b/gi,m=>m.replace(/of/i,'on'),'grammar','Se dice “depend on”.'],
 [/\bdiscuss about\b/gi,()=>'discuss','grammar','“Discuss” no lleva “about”.'],
 [/\bin the other hand\b/gi,()=>'on the other hand','word choice','La expresión es “on the other hand”.'],
 [/\bI have (\d+) years\b/gi,(m,n)=>'I am '+n+' years old','grammar','La edad se dice con “be”: I am 20 years old.'],
 [/\bI am agree\b/gi,()=>'I agree','grammar','“Agree” es un verbo: I agree.'],
 [/\bsince (\d+|two|three|four|five|ten) (years|months|days|weeks)\b/gi,m=>m.replace(/since/i,'for'),'grammar','Para duraciones usa “for”: for 3 years.'],
 [/\b(he|she|it) (have|do|go|want|like|need)\b/gi,(m,a,b)=>a+' '+(b==='have'?'has':b==='do'?'does':b==='go'?'goes':b+'s'),'grammar','Con he/she/it el verbo lleva -s.'],
 [/\b(he|she|it) don't\b/gi,(m,a)=>a+" doesn't",'grammar',"Con he/she/it se usa doesn't."],
 [/\bmake (a )?homework\b/gi,()=>'do homework','word choice','Se dice “do homework”.'],
 [/\bassist(ed)? to\b/gi,m=>/ed/.test(m)?'attended':'attend','word choice','“Asistir a” es “attend”.'],
 [/\s,/g,()=>',','punctuation','No dejes espacio antes de la coma.'],
 [/\bi\b(?!['’])\s+[a-z]+/g,m=>'I'+m.slice(1),'mechanics','“I” siempre va en mayúscula.']];
const WR_UP={'very good':['excellent','outstanding'],'very bad':['terrible','awful'],'very big':['huge','enormous'],'very small':['tiny','minute'],'very important':['essential','crucial'],'very difficult':['challenging','extremely demanding'],'very happy':['delighted','thrilled'],'very tired':['exhausted','worn out'],'a lot of':['plenty of','a great deal of'],'good':['positive','beneficial'],'bad':['harmful','negative'],'nice':['pleasant','delightful'],'thing':['aspect','issue'],'things':['aspects','issues'],'big':['significant','considerable'],'think':['believe','consider'],'get':['obtain','receive']};
function wrLocalCheck(text,lv){
  const [lo,hi]=WR_RANGE[lv]||WR_RANGE.B2,n=wrWords(text),paras=text.split(/\n\s*\n/).filter(x=>x.trim()),np=paras.length,need=wrParas(lv);
  const errs=[],seen=new Set();const add=(t,fix,type,why)=>{const k=t.toLowerCase();if(seen.has(k)||errs.length>=14)return;seen.add(k);errs.push({text:t,fix,type,why})};
  (text.match(/[A-Za-z’']+/g)||[]).forEach(w=>{const f=WR_SP[w.toLowerCase()];if(f&&!(w==='Im'&&false))add(w,f,'spelling','Ortografía: se escribe “'+f+'”.')});
  WR_GR.forEach(([re,fx,type,why])=>{const r=new RegExp(re.source,re.flags);let m;while((m=r.exec(text))){const raw=m[0].replace(/^[.!?,]\s+/,'').trim();if(!raw)continue;const t=raw.split(/\s+/).slice(0,8).join(' ');add(t,String(fx(raw,...m.slice(1))).split(/\s+/).slice(0,10).join(' '),type,why);if(!r.global)break}});
  const sents=text.split(/(?<=[.!?])\s+/).map(x=>x.trim()).filter(Boolean);let lower=0,longS=0;
  sents.forEach(x=>{if(/^[a-z]/.test(x)){lower++;add(x.split(/\s+/).slice(0,4).join(' '),x[0].toUpperCase()+x.split(/\s+/).slice(0,4).join(' ').slice(1),'mechanics','Empieza cada oración con mayúscula.')}if(wrWords(x)>35)longS++});
  if(text.trim()&&!/[.!?]["'”)]?\s*$/.test(text.trim()))add(text.trim().split(/\s+/).slice(-3).join(' '),text.trim().split(/\s+/).slice(-3).join(' ')+'.','punctuation','Termina el texto con un punto.');
  const low=text.toLowerCase(),conns=WR_CONN.filter(c=>new RegExp('\\b'+reEsc(c)+'\\b').test(low)),simpleC=['first','also','but','because','then','finally','for example','so','in conclusion','to sum up','in my opinion'].filter(c=>new RegExp('\\b'+c+'\\b').test(low));
  const cnt={};(low.match(/[a-z']+/g)||[]).forEach(w=>{if(w.length>=4&&!STOP.has(w))cnt[w]=(cnt[w]||0)+1});const rep=Object.entries(cnt).filter(x=>x[1]>=3).sort((a,b)=>b[1]-a[1]);
  const words=(low.match(/[a-z']+/g)||[]),variety=words.length?new Set(words).size/words.length:0;
  let basic=Object.keys(WR_UP).filter(k=>new RegExp('\\b'+reEsc(k)+'\\b').test(low));basic=basic.filter(k=>!basic.some(o=>o!==k&&o.includes(' ')&&new RegExp('\\b'+reEsc(k)+'\\b').test(o)&&!new RegExp('\\b'+reEsc(k)+'\\b').test(low.replace(new RegExp('\\b'+reEsc(o)+'\\b','g'),''))));
  const req=S.wr.words||[],used=req.filter(w=>new RegExp('\\b'+reEsc(w),'i').test(text));
  const cl=x=>Math.max(0,Math.min(4,Math.round(x)));
  const sTask=cl((n>=lo&&n<=hi*1.15?3:n>=lo*0.75?2:n>=lo*0.5?1:0)+(req.length&&used.length===req.length?1:!req.length&&n>=lo&&np>=need-1?1:0));
  const sOrg=cl((np>=need?2:np>=2?1:0)+(conns.length+simpleC.length>=4?2:conns.length+simpleC.length>=2?1:0));
  const sVoc=cl(1+(variety>0.55?1:0)+(variety>0.65?1:0)+(basic.length<=1?1:0)-(rep.length>=3?1:0));
  const gramE=errs.filter(e=>e.type==='grammar'||e.type==='word choice').length,mechE=errs.length-gramE;
  const sLang=cl(4-gramE-(longS?1:0)),sMech=cl(4-Math.ceil(mechE/2));
  const sc={task:{score:sTask,comment:n<lo?'Te faltan '+(lo-n)+' palabras para el mínimo ('+lo+').':n>hi*1.15?'Te pasaste de la extensión ('+hi+' máx.).':'Extensión correcta ('+n+' palabras).'},
   organisation:{score:sOrg,comment:np+' párrafo(s) de '+need+' recomendados · '+(conns.length+simpleC.length)+' conector(es).'},
   vocabulary:{score:sVoc,comment:rep.length?'Repites: '+rep.slice(0,3).map(x=>x[0]+' ('+x[1]+')').join(', ')+'.':'Buena variedad de palabras.'},
   language:{score:sLang,comment:gramE?gramE+' error(es) de gramática detectados.':'No encontré errores gramaticales comunes.'},
   mechanics:{score:sMech,comment:mechE?mechE+' detalle(s) de ortografía, mayúsculas o puntuación.':'Ortografía y puntuación correctas en lo revisado.'}};
  const total=Object.values(sc).reduce((a,x)=>a+x.score,0);
  const strengths=[];if(n>=lo)strengths.push('Cumples la extensión mínima.');if(np>=need)strengths.push('Organizas el texto en párrafos.');if(conns.length)strengths.push('Usas buenos conectores: '+conns.slice(0,3).join(', ')+'.');if(variety>0.6)strengths.push('Vocabulario variado.');if(!errs.length)strengths.push('No encontré errores comunes.');if(!strengths.length)strengths.push('¡Buen comienzo! Sigue escribiendo.');
  const tips=[];if(np<need)tips.push('Divide tu texto en '+need+' párrafos (deja una línea en blanco entre ellos).');if(conns.length+simpleC.length<3)tips.push('Añade conectores como “However”, “For example” o “In conclusion”.');if(n<lo)tips.push('Desarrolla cada idea con un ejemplo para llegar a '+lo+' palabras.');if(basic.length)tips.push('Cambia palabras básicas por otras más precisas (mira “Transformaciones”).');if(req.length&&used.length<req.length)tips.push('Te faltó usar: '+req.filter(w=>!used.includes(w)).join(', ')+'.');tips.push('Conecta la IA para una corrección completa tipo examen y un boceto modelo.');
  const transformations=basic.slice(0,5).map(k=>{const m=text.match(new RegExp('(?:\\S+\\s+){0,4}\\b'+reEsc(k)+'\\b(?:\\s+\\S+){0,5}','i'));const o=m?m[0].trim():k;return{original:o,b2:o.replace(new RegExp('\\b'+reEsc(k)+'\\b','i'),WR_UP[k][0]),c1:o.replace(new RegExp('\\b'+reEsc(k)+'\\b','i'),WR_UP[k][1]),note:'“'+k+'” es muy básico: prueba “'+WR_UP[k].join('” o “')+'”.'}});
  return{local:true,level:'—',summary:'Revisé extensión, párrafos, conectores, ortografía, mayúsculas, repeticiones y errores típicos de hispanohablantes. Nota: '+total+'/20.',scores:sc,total,strengths,errors:errs,connectors:conns.concat(simpleC),transformations,tips};
}


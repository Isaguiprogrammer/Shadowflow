/* ===================== 15. READING ===================== */
function rdRead(){S.rd.level=$('r-level').value;S.rd.topic=$('r-topic').value.trim();S.rd.useSaved=$('r-saved').checked;save()}
const QT={main_idea:['Idea principal / propósito','var(--a)'],inference:['Inferencia','var(--hl)'],vocabulary:['Significado en contexto','#9fb0d8'],reference:['Referencia','#fb923c'],tone:['Tono / actitud','#d79aa8'],detail:['Detalle','#cbd5e1'],literal:['Detalle (literal)','#cbd5e1']};
const RD_LV={A1:'A1: very short and explicit questions; the answer is stated almost word for word in one sentence; only very common words in stems and options; no tone or subtle reference questions.',A2:'A2: simple and explicit; answers in one or two nearby sentences; everyday vocabulary; distractors are clearly wrong when the sentence is read; at most a very simple inference.',C2:'C2: highly sophisticated; irony, understatement and implied criticism; options differ in fine nuance; vocabulary items test low-frequency or figurative language; distractors are partially true and very plausible.',B1:'B1: clues are explicit or in one nearby sentence; everyday vocabulary in stems and options; tone options are simple adjectives (e.g. worried, enthusiastic); distractors are wrong once the relevant sentence is read carefully.',B2:'B2: options paraphrase the text (the correct answer should not copy its words); inference needs combining two or more sentences; vocabulary items test idioms, phrasal verbs or words with several meanings; distractors are subtle.',C1:'C1: dense, implicit meaning; the correct answer is never a word-for-word match; tone/attitude options differ by fine shades (e.g. sceptical vs dismissive, wry vs bitter); reference items have complex antecedents; distractors are partially true or mix ideas from different paragraphs.'};
function rdN(){return Math.max(1,Math.min(10,Math.round(+S.rd.n||5)))}
function normQs(arr,n){
  n=n||5;const out=[];
  (arr||[]).forEach(q=>{
    if(out.length>=n||!q||!Array.isArray(q.options)||q.options.length!==4||!q.q)return;
    const ans=+q.answer;if(!(ans>=0&&ans<4))return;
    const idx=shuffle([0,1,2,3]);
    out.push({type:QT[q.type]?String(q.type):'detail',paragraph:+q.paragraph||0,q:String(q.q),options:idx.map(i=>String(q.options[i])),why:idx.map(i=>String(Array.isArray(q.why)&&q.why[i]||'')),explain:String(q.explain||''),answer:idx.indexOf(ans)});
  });
  if(!out.length)throw new Error('La IA no devolvió preguntas válidas. Pulsa de nuevo.');
  return out;
}
function qspec(n,lv){
  const mix=(lv==='A1'||lv==='A2')?'Use mostly detail and main_idea questions, plus at most '+Math.max(1,Math.floor(n/3))+' simple inference or vocabulary (very common words) questions; no tone questions':n>=5?'Use a VARIED mix of types: include at least one main_idea, one inference, one vocabulary and one reference or tone, and never use the same type more than '+Math.ceil(n/3)+' times':n>=2?'Use a different type for each question, preferring inference, main_idea, vocabulary, reference and tone':'Use one inference or main_idea question';
  return 'Then write EXACTLY '+n+' Cambridge-style multiple-choice reading question'+(n>1?'s':'')+' with options A-D of BALANCED length (similar number of words). Question types ("type"): "main_idea" (main idea or writer\'s purpose, e.g. "The text is mainly about...", "The writer\'s main purpose is to..."), "inference" (e.g. "The phrase \'...\' implies that...", "What can be inferred about...?"), "vocabulary" (meaning of an expression or phrase in context, e.g. "In paragraph 2, \'...\' is closest in meaning to..."), "reference" (e.g. "In paragraph 3, \'it\' refers to..." or "Which sentence would most naturally follow the last paragraph?"), "tone" (writer\'s tone or attitude, e.g. "The writer\'s attitude towards ... can best be described as..."), "detail". '+mix+'. Vary the wording of the stems. Calibrate density and subtlety to '+lv+': '+RD_LV[lv]+' Distractors must be plausible traps: a distorted key word from the text, extreme words (always, never, only, completely), an invented intention or purpose, or a mix of ideas from different parts of the text. Tie each question to ONE paragraph ("paragraph": 1-based number, or 0 for the whole text). For EACH option write in "why" a Spanish explanation (max 18 words) saying why it is correct or which trap it is; in "explain" write a clear Spanish explanation (max 35 words) of the correct answer citing the key clue. "answer" is the 0-based index of the correct option.';
}
const QJSON='{"type":"main_idea|inference|vocabulary|reference|tone|detail","paragraph":1,"q":"","options":["","","",""],"answer":0,"why":["","","",""],"explain":""}';
async function rdGen(){
  rdRead();
  const lv=S.rd.level,n=rdN(),msg=$('r-msg');msg.textContent='⏳ Generando texto nivel '+lv+' con '+n+' pregunta'+(n>1?'s':'')+'...';
  const saved=(S.rd.words&&S.rd.words.length)?S.rd.words.slice(0,10):S.rd.useSaved?shuffle(Object.keys(S.vocab)).slice(0,5):[];
  const spec={A1:'Exactly 4 short paragraphs of about 25-35 words each (about 120 words in total); present simple, very short sentences and the most common words',A2:'Exactly 4 paragraphs of about 40-50 words each (about 180 words in total); present, past and future simple, everyday vocabulary',C2:'Exactly 5 paragraphs of about 95-105 words each (about 500 words in total); sophisticated, idiomatic, literary or academic style with subtle irony and low-frequency vocabulary',B1:'Exactly 5 paragraphs of about 55-60 words each (about 280 words in total); mostly simple tenses and everyday vocabulary',B2:'Exactly 5 paragraphs of about 70-75 words each (about 360 words in total); varied tenses, some phrasal verbs and idioms',C1:'Exactly 5 paragraphs of about 85-90 words each (about 440 words in total); complex sentences, nuanced and less common vocabulary'}[lv];
  const u='Write an engaging short story or article for CEFR level '+lv+' about: '+(S.rd.topic||'any interesting topic you choose')+'.\n'+spec+'. Make every paragraph rich in concrete details (names, numbers, reasons, contrasts). Include at least one idiomatic expression or phrasal verb, a pronoun that refers back to an earlier idea, and a clear attitude or opinion from the writer, so that Cambridge-style questions are possible.\n'+(saved.length?'Naturally include these words (inflected forms allowed): '+saved.join(', ')+'.\n':'')+qspec(n,lv)+'\nReturn JSON: {"title":"","paragraphs":["","","","",""],"questions":['+QJSON+']}';
  try{
    const j=await aiJSON(TEACHER,u,4500+n*600,120000);
    const ps=(j.paragraphs||[]).map(String).filter(Boolean);if(!ps.length)throw new Error('La IA no devolvió texto. Pulsa de nuevo.');
    const qs=normQs(j.questions,n);
    ttsStop();
    S.rd.story={title:String(j.title||'Story'),level:lv,paragraphs:ps,questions:qs,own:false};
    S.rd.answers=[];S.rd.graded=false;S.rd.sol=false;save();
    msg.textContent=qs.length<n?'⚠ La IA devolvió '+qs.length+' de '+n+' preguntas válidas.':'';renderReading();
  }catch(e){aiErr(msg,e)}
}
async function rdOwn(){
  rdRead();
  const raw=$('r-owntext').value.trim(),msg=$('r-msg'),n=rdN();
  if(raw.split(/\s+/).length<40){toast('Pega un texto de al menos ~40 palabras');return}
  const ps=raw.split(/\n+/).map(x=>x.trim()).filter(Boolean).slice(0,12);
  msg.textContent='⏳ Analizando tu texto y creando '+n+' pregunta'+(n>1?'s':'')+'...';
  const u='Student chose CEFR level '+S.rd.level+' for this text. Paragraphs:\n'+ps.map((p,i)=>'['+(i+1)+'] '+p).join('\n')+'\n\n'+qspec(n,S.rd.level)+' Base everything ONLY on this text.\nReturn JSON: {"level_estimate":"A2|B1|B2|C1","title":"short title","questions":['+QJSON+']}';
  try{
    const j=await aiJSON(TEACHER,u,3500+n*600,120000);
    const qs=normQs(j.questions,n);
    ttsStop();
    S.rd.story={title:String(j.title||'Mi texto'),level:String(j.level_estimate||S.rd.level),paragraphs:ps,questions:qs,own:true};
    S.rd.answers=[];S.rd.graded=false;S.rd.sol=false;save();
    msg.textContent=qs.length<n?'⚠ La IA devolvió '+qs.length+' de '+n+' preguntas válidas.':'';$('r-own').classList.add('hide');renderReading();
  }catch(e){aiErr(msg,e)}
}
function wordify(p){if(TLCJK())return wordifyCJK(p);
  const sents=String(p).match(/[^.!?…]+[.!?…]*\s*/g)||[String(p)];
  return sents.map(s=>'<span class="sn">'+s.split(/([\p{L}][\p{L}\p{M}'’-]*)/u).map((t,i)=>i%2?((window._tlx?/^\p{L}/u:/^[A-Za-z][A-Za-z'’-]*$/).test(t)?'<span class="rw" data-k="'+esc(clean(t))+'">'+esc(t)+'</span>':esc(t)):esc(t)).join('')+'</span>').join('');
}
function refreshSaved(){document.querySelectorAll('.rw').forEach(e=>e.classList.toggle('saved',!!S.vocab[e.dataset.k]))}
document.addEventListener('click',e=>{
  const w=e.target.closest('.rw');if(!w||!w.dataset.k)return;
  const sn=w.closest('.sn'),host=w.closest('[data-src]');
  if(host&&host.dataset.src==='read')ttsPause();
  openWord(w.dataset.k,sn?sn.textContent.trim():'',0,host?host.dataset.src:'read');
});
function renderReading(){
  try{const st=S.rd.story;if(st&&st.paragraphs)libQueue(uniqWords(st.paragraphs.join(' ')).slice(0,300))}catch(e){}
  $('r-level').value=S.rd.level;$('r-topic').value=S.rd.topic;$('r-saved').checked=S.rd.useSaved;renderRdWords();$('r-n').value=String(rdN());
  const st=S.rd.story;
  $('rd-main').classList.toggle('rd-pathmode',!!(S.rdPm&&st&&st.path));
  if(!st){$('r-text').classList.add('hide');$('r-ttsbar').classList.add('hide');$('r-qs').innerHTML='';return}
  $('r-text').classList.remove('hide');$('r-ttsbar').classList.remove('hide');
  const hasBk=!!(st.book&&BOOK&&BOOK.id===st.book.id);$('bk-prev').classList.toggle('hide',!hasBk||st.book.part<=0);$('bk-next').classList.toggle('hide',!hasBk||st.book.part>=BOOK.parts.length-1);{const sb=$('bk-star');if(sb){sb.classList.toggle('hide',!hasBk);const e=hasBk&&S.books.find(b=>b.key===BOOK.id);sb.textContent=e&&e.saved?'★ Libro guardado':'☆ Guardar libro'}}if(st.book&&!BOOK&&!bkRestoring)bkRestore(st.book);{const cs=$('bk-ch');if(cs){const on=hasBk&&BOOK.chapters&&BOOK.chapters.length>1;cs.classList.toggle('hide',!on);if(on){cs.innerHTML=BOOK.chapters.map((c,i)=>'<option value="'+i+'">📑 '+(i+1)+'. '+esc(c.label.slice(0,60))+'</option>').join('');cs.value=String(BOOK.parts[st.book.part]?BOOK.parts[st.book.part].ch:0)}}}
  $('r-text').innerHTML='<button id="rd-tts" class="ttsbtn" onclick="ttsToggle()" title="Escuchar el texto">🔊</button><div class="row" style="padding-right:50px"><b class="grow" style="font-size:1.3rem">'+esc(st.title)+'</b><span class="badge" style="font-size:1rem">'+(st.book?'📚 Libro · Gutenberg':'Nivel '+esc(st.level)+(st.own?' (estimado)':''))+'</span>'+(st.savedId?' <span class="msg">💾 guardado</span>':'')+(st.book?'<div class="msg" style="width:100%">'+esc(st.book.author||'')+' · '+esc(st.book.label||'')+'</div>':'')+'</div><div class="msg" style="margin-bottom:8px">Toca cualquier palabra para ver pronunciación, significado y guardarla. Las ya guardadas están en verde. 🔊 lee el texto en voz alta.</div>'+st.paragraphs.map((p,i)=>'<p class="rdp" data-p="'+i+'"><span class="msg">['+(i+1)+']</span> '+wordify(p)+'</p>').join('');
  refreshSaved();ttsUpdBtn();renderQs();
}
function rdSol(){S.rd.sol=!S.rd.sol;save();renderQs()}
function renderQs(){
  const st=S.rd.story;if(!st)return;$('r-qs').parentNode.classList.toggle('two',!!(st.questions&&st.questions.length));
  if(!st.questions||!st.questions.length){$('r-qs').innerHTML='<div class="row" style="margin-top:12px"><button class="on" onclick="rdMakeQs()">✨ Generar '+rdN()+' pregunta'+(rdN()>1?'s':'')+' sobre este texto</button><span class="msg">(usa el número de preguntas y el nivel de arriba)</span></div>';return}
  const g=S.rd.graded,sol=g||S.rd.sol,L='ABCD',qs=st.questions;
  let h='<div class="sh" style="margin-top:14px">'+qs.length+' pregunta'+(qs.length>1?'s':'')+' · estilo Cambridge · '+esc(st.level)+'</div>';
  qs.forEach((q,i)=>{
    const a=S.rd.answers[i],tl=QT[q.type]||QT.detail;
    h+='<div class="qcard"><div class="row"><span class="badge" style="background:'+tl[1]+';color:#000">'+tl[0]+'</span><span class="msg">'+(q.paragraph?'Párrafo '+q.paragraph:'Todo el texto')+'</span>'+(g?'<b style="margin-left:auto;color:'+(a===q.answer?'var(--g)':'var(--r)')+'">'+(a===q.answer?'✔ Correcta':'✘ Incorrecta')+'</b>':'')+'</div><div style="margin:4px 0 6px"><b>'+(i+1)+'. '+esc(q.q)+'</b></div>';
    q.options.forEach((o,k)=>{
      let c='opt';if(sol&&k===q.answer)c+=' ok';else if(g&&k===a)c+=' no';else if(k===a)c+=' sel';
      h+='<button class="'+c+'" data-q="'+i+'" data-o="'+k+'">'+L[k]+') '+esc(o)+(sol&&k===q.answer?' ✔':(g&&k===a?' ✘':''))+'</button>'+(sol&&q.why[k]?'<div class="why">'+(k===q.answer?'Correcta: ':'Incorrecta: ')+esc(q.why[k])+'</div>':'');
    });
    if(sol&&q.explain)h+='<div class="why" style="color:var(--t);margin-top:4px">💡 '+esc(q.explain)+'</div>';
    h+='</div>';
  });
  if(!g)h+='<div class="row"><button class="on" onclick="rdGrade()">✔ Calificar</button><button onclick="rdSol()">'+(S.rd.sol?'🙈 Ocultar solución':'👁 Ver solución / explicación')+'</button></div>';
  else{
    const n=qs.length,by={};let ok=0;
    qs.forEach((q,i)=>{const c=S.rd.answers[i]===q.answer;if(c)ok++;const t=QT[q.type]?q.type:'detail';(by[t]=by[t]||[0,0])[1]++;if(c)by[t][0]++});
    const pct=Math.round(ok/n*100),nota=rdNota(qs.map(q=>q.type),qs.map((q,i)=>S.rd.answers[i]===q.answer)),lab=pct===100?'Excelente':pct>=80?'Muy bien':pct>=60?'Aceptable':'Necesitas repasar';
    const TIP={main_idea:'Idea principal: lee la primera y la última oración de cada párrafo y descarta opciones que solo cubren un detalle.',inference:'Inferencia: busca la pista en el párrafo indicado y descarta lo que el texto no respalda, aunque suene lógico.',vocabulary:'Significado en contexto: sustituye cada opción en la frase y mira cuál mantiene el sentido del párrafo.',reference:'Referencia: busca hacia atrás el sustantivo o la idea más cercana que encaje en número y sentido.',tone:'Tono/actitud: fíjate en adjetivos, adverbios y conectores que muestran la opinión del autor.',detail:'Detalle: localiza la información exacta y desconfía de palabras extremas (always, never, only).',literal:'Detalle: localiza la información exacta y desconfía de palabras extremas (always, never, only).'};
    const weak=Object.keys(by).find(t=>by[t][0]<by[t][1]);
    h+='<div class="sheet"><div class="sh">Tu nota</div><div class="row"><span class="big">'+nota+'<small>/20</small></span><span class="badge" style="font-size:1rem">'+lab+'</span><span class="msg">'+ok+' de '+n+' correctas · '+Object.keys(by).map(t=>(QT[t]||QT.detail)[0]+' '+by[t][0]+'/'+by[t][1]).join(' · ')+'</span></div>'+
      '<p class="msg" style="margin-top:6px">'+(weak?'Tip · '+TIP[weak]:'Excelente lectura: dominaste todos los tipos de pregunta.')+'</p>'+
      '<div class="row"><button onclick="rdRetry()">↻ Reintentar</button><button onclick="rdSol()">'+(S.rd.sol?'🙈 Ocultar explicaciones':'👁 Ver explicaciones')+'</button>'+(st.path?'':'<button class="on" onclick="rdGen()">✨ Nueva historia</button>')+'</div></div>';
  }
  if(st.path){const P=st.path;
    if(P.exam&&g){const okn=st.questions.filter((q,i)=>S.rd.answers[i]===q.answer).length,pass=okn>=8;h+='<div class="sheet" style="margin-top:10px;border:1px solid '+(pass?'var(--g)':'var(--r)')+'"><b>'+(pass?'🎓 ¡Aprobado! Tu nivel de lectura '+esc(P.lv)+' está certificado.':'Necesitas 8/10 para aprobar el examen. Repasa los textos del nivel y vuelve a intentarlo.')+'</b></div>'}
    h+='<div class="row" style="margin-top:10px"><button onclick="rdView(\'path\')">🎯 Volver a la ruta</button>'+'</div>'}
  $('r-qs').innerHTML=h;
}
$('r-qs').addEventListener('click',e=>{
  const b=e.target.closest('.opt');if(!b||S.rd.graded)return;
  S.rd.answers[+b.dataset.q]=+b.dataset.o;save();renderQs();
});
function rdGrade(){
  const st=S.rd.story,n=st.questions.length;
  for(let i=0;i<n;i++)if(S.rd.answers[i]==null){toast('Responde las '+n+' pregunta'+(n>1?'s':''));return}
  S.rd.graded=true;
  const ok=st.questions.filter((q,i)=>S.rd.answers[i]===q.answer).length;
  S.hist.rd.push({d:Date.now(),level:st.level,ok,n});S.hist.rd=S.hist.rd.slice(-30);
  if(st.path){const nt=rdNota(st.questions.map(q=>q.type),st.questions.map((q,i)=>S.rd.answers[i]===q.answer));if(st.path.exam)rpxSave(st.path.lv,ok,n,nt);else rpSave(st.path.lv,st.path.i,ok,n,nt)}
  save();bumpStats(Math.round(ok/n*100));renderQs();rdAutoSave();
}
function rdRetry(){S.rd.answers=[];S.rd.graded=false;S.rd.sol=false;save();renderQs();$('r-qs').scrollIntoView({behavior:'smooth'})}



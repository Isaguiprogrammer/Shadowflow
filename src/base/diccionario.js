/* ===================== 7. PRONUNCIACIÓN, TRADUCCIÓN, DICCIONARIO ===================== */
const MAPI={"i'm":'aɪm',"it's":'ɪts',"don't":'doʊnt',"can't":'kænt',"you're":'jʊr',"that's":'ðæts',"i'll":'aɪl',"i've":'aɪv',"we're":'wɪr',"they're":'ðɛr',"isn't":'ˈɪzənt',"wasn't":'ˈwʌzənt',"won't":'woʊnt',"didn't":'ˈdɪdənt',"let's":'lɛts',"what's":'wʌts',"there's":'ðɛrz',"he's":'hiz',"she's":'ʃiz',"i'd":'aɪd',"you'll":'jul',"you've":'juv',"doesn't":'ˈdʌzənt',"wouldn't":'ˈwʊdənt',"couldn't":'ˈkʊdənt',"we'll":'wil',"we've":'wiv',"they'll":'ðeɪl',"aren't":'ɑrnt',"haven't":'ˈhævənt'};
const ipaOf=k=>window._tlx?((S.dict[dk(k)]&&S.dict[dk(k)].ipa)||tlRom(k)):(MAPI[k]||((S.dict[k]&&S.dict[k].ipa)||''));
const ipaQ=[],pend=new Set();let ipaRun=0;
function need(k){if(!k||!/[a-z]/.test(k)||MAPI[k]||S.dict[k]!==undefined||pend.has(k))return;pend.add(k);ipaQ.push(k);pump()}
function pump(){while(ipaRun<4&&ipaQ.length){const k=ipaQ.shift();ipaRun++;fetchWord(k).finally(()=>{ipaRun--;pend.delete(k);pump()})}}
function compact(j){
  const ph=j.flatMap(e=>e.phonetics||[]);
  const pt=ph.find(p=>p.text&&/-us/.test(p.audio||''))||ph.find(p=>p.text);
  const ipa=((pt&&pt.text)||j[0].phonetic||'').replace(/^\/|\/$/g,'');
  const au=(ph.find(p=>p.audio&&/-us/.test(p.audio))||ph.find(p=>p.audio)||{}).audio||'';
  const meanings=j.flatMap(e=>e.meanings||[]).slice(0,3).map(m=>({p:m.partOfSpeech,d:m.definitions.slice(0,2).map(f=>({d:f.definition,e:f.example||''}))}));
  return{ipa,audio:au,meanings};
}
const fwPend={};
function fetchWord(k){return fwPend[k]||(fwPend[k]=fetchWord0(k).finally(()=>{delete fwPend[k]}))}
async function fetchWord0(k){
  try{
    if(window._tlx)return;const r=await tfetch('https://api.dictionaryapi.dev/api/v2/entries/en/'+encodeURIComponent(k),5000);
    if(r.status===404){S.dict[k]=null;save();return}
    if(!r.ok)return;
    S.dict[k]=compact(await r.json());save();
    const v=ipaOf(k);document.querySelectorAll('.ipa[data-k="'+k+'"]').forEach(e=>e.textContent=v?'/'+v+'/':'');
  }catch(e){}
}
function prefetch(i){
  ipaQ.forEach(k=>pend.delete(k));ipaQ.length=0;
  for(let n=Math.max(0,i-1);n<Math.min(subs.length,i+10);n++)subs[n].t.split(/\s+/).forEach(w=>need(clean(w)));
}
async function gt(t){
  t=t.slice(0,500);
  const tries=[
    async()=>{const r=await tfetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl='+tlG()+'&tl='+NAT()+'&dt=t&q='+encodeURIComponent(t),8000);const j=await r.json();return j[0].map(a=>a[0]).join('')},
    async()=>{const r=await tfetch('https://api.mymemory.translated.net/get?langpair='+tlCode()+'%7C'+NAT().slice(0,2)+'&q='+encodeURIComponent(t),8000);const j=await r.json();const x=j.responseData&&j.responseData.translatedText;if(!x)throw 0;return decode(x)}
  ];
  if(workerBase())tries[S.worker?'unshift':'push'](async()=>{const r=await tfetch(W('https://translate.googleapis.com/translate_a/single?client=gtx&sl='+tlG()+'&tl='+NAT()+'&dt=t&q='+encodeURIComponent(t)),8000);const j=await r.json();return j[0].map(a=>a[0]).join('')});
  for(const f of tries){try{const x=await f();if(x)return x}catch(e){}}
  throw new Error('traducción no disponible');
}
async function gtc(t){if(S.trmap[trK(t)])return S.trmap[trK(t)];const x=await gt(t);S.trmap[trK(t)]=x;save();return x}
const trTried=new Set();let trRun=false;
function nextTr(){const n=subs.length,st=Math.max(act,0);for(let j=0;j<n;j++){const k=(st+j)%n,t=subs[k].t;if(!S.trmap[trK(t)]&&!trTried.has(t)&&/[a-zA-Z]/.test(t))return k}return -1}
async function trKick(){
  if(trRun)return;trRun=true;let fails=0;
  try{while(fails<3){
    const i=nextTr();if(i<0)break;const t=subs[i].t;trTried.add(t);
    try{const tx=await gtc(t);subs.forEach(x=>{if(x.t===t&&x.trEl)x.trEl.textContent=tx})}catch(e){fails++}
  }}finally{trRun=false}
}

/* ===================== 8. VENTANA DE PALABRA ===================== */
let PW=null;
function closePop(){$('pop').classList.add('hide')}
function sayWord(k){say(k)}
async function openWord(k,ctx,time,src){
  if(!k)return;
  pauseP();
  PW={k,ctx:ctx||'',time:time||0,src:src||'',es:'',def:'',ex:'',ipa:''};gtWarm(k);
  const pc=$('popc');pc.innerHTML=pvTabs(k)+'<h2>'+esc(k)+'</h2>'+skl(2);$('pop').classList.remove('hide');
  if(S.dict[dk(k)]===undefined){const fp=fetchWord(k);await Promise.race([fp,sleep(window._tlx?700:2000)]);if(S.dict[dk(k)]===undefined)fp.then(()=>{if(PW&&PW.k===k&&S.dict[dk(k)]&&!PW.def&&!$('pop').classList.contains('hide'))openWord(k,PW.ctx,PW.time,PW.src)})}
  const d=S.dict[dk(k)];PW.ipa=ipaOf(k);
  if(d&&d.meanings.length){PW.def=d.meanings[0].d[0].d;PW.ex=d.meanings[0].d[0].e}
  let h=pvTabs(k)+'<div class="pwh">'+wiH(k)+'<h2>'+esc(k)+' <button id="pw-say">🔊</button></h2>'+(window._tlx?'<span class="pw-tl">'+tlFlag(TL(),14)+' '+TLS[TL()].n+(tlFreqLv(k)?'<span class="pw-lvb lv-'+tlFreqLv(k)+'" title="Palabra n.º '+tlRank(k)+' más usada">'+tlFreqLv(k)+'</span>':'')+'</span><select id="pw-lv" hidden></select>':lvSelect('pw-lv',wLevel(k),true))+'</div>';
  if(PW.ipa)h+='<div class="pi">/'+esc(PW.ipa)+'/</div>';
  h+='<div class="es" id="pes">…</div>';
  if(d&&d.meanings.length)d.meanings.forEach(m=>{h+='<div class="pos">'+esc(m.p)+'</div>';m.d.forEach(x=>{h+='<div>• '+esc(x.d)+'</div>';if(x.e)h+='<div class="ex">“'+esc(x.e)+'”</div>'})});
  const nd=!(d&&d.meanings.length);if(nd)h+='<div id="pw-nd">'+(S.wai&&S.wai[dk(k)]?'<div class="xout">'+esc(S.wai[dk(k)])+'</div>':hasG()?'<p class="msg" role="status">Buscando el significado con IA…</p>':'<p class="msg">Esta palabra no está en el diccionario.</p>')+'</div>';
  h+='<div class="pos">Sinónimos</div><div id="pw-syn" class="syn"><span class="msg">…</span></div>';
  h+='<div class="row" style="margin-top:12px"><button class="on" id="pw-save">⭐ Guardar en vocabulario</button>'+(nd&&hasG()?'':'<button id="pw-ai">💬 Explicar</button>')+'<button onclick="closePop()">Cerrar</button></div><div class="xout" id="pw-out"></div>';
  pc.innerHTML=h;
  $('pw-say').onclick=()=>sayWord(k,d&&d.audio);
  $('pw-save').onclick=addWordFromPop;
  $('pw-lv').onchange=e=>setWordLv(k,e.target.value,true);
  if($('pw-ai'))$('pw-ai').onclick=async()=>{$('pw-out').textContent='Preparando la explicación…';const t=await explainText('word',k,PW.ctx);if(PW&&PW.k===k&&$('pw-out'))$('pw-out').textContent=t};
  if(nd&&hasG()&&!(S.wai&&S.wai[dk(k)]))setTimeout(async()=>{if(!PW||PW.k!==k||!$('pw-nd'))return;const t=await explainText('word',k,PW.ctx),ok=t&&!/^⚠/.test(t);if(ok){const A=S.wai=S.wai||{};A[dk(k)]=t;const K=Object.keys(A);if(K.length>200)delete A[K[0]];save()}const e=$('pw-nd');if(PW&&PW.k===k&&e){e.innerHTML='<div class="xout">'+esc(ok?t:'La IA no pudo responder ahora. Cierra y toca la palabra otra vez.')+'</div>'}},S.dict[dk(k)]===undefined?1500:0);
  $('pw-syn').onclick=e=>{const b=e.target.closest('button[data-w]');if(b)openWord(b.dataset.w,'',0,PW.src)};
  gtc(k).then(t=>{PW.es=t;const e=$('pes');if(e)e.innerHTML='<small class="pw-trl">Traducción</small> '+esc(t)}).catch(()=>{const e=$('pes');if(e)e.textContent=''});
  const _wm=wordMeta(k);renderSyn(k);_wm.then(()=>{if(PW&&PW.k===k){renderSyn(k);const s=$('pw-lv');if(s){s.value=wLevel(k)||'';lvColor(s)}}});
}
function renderSyn(k){
  const el=$('pw-syn');if(!el)return;const m=S.wmeta[k];
  if(m&&m.syn&&m.syn.length)el.innerHTML=m.syn.map(x=>'<button data-w="'+esc(clean(x.w)||x.w)+'">'+esc(x.w)+(x.es?'<small>'+esc(x.es)+'</small>':'')+'</button>').join('');
  else if(m&&m.err)el.innerHTML='<span class="msg">'+esc(m.err)+'</span>';
  else if(m&&m.syn)el.innerHTML='<span class="msg">Sin sinónimos comunes.</span>';
  else el.innerHTML=true?'<span class="msg">⏳ Buscando sinónimos...</span>':'<span class="msg">Agrega tu API Key de Gemini en ⚙ para ver sinónimos y el nivel estimado.</span>';
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closePop()});


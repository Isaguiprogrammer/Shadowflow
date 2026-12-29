/* ===================== 22. NIVELES CEFR (palabras, frases, videos) ===================== */
const LEVELS=['A1','A2','B1','B2','C1','C2'];
const FUNCW=new Set('the a an and or but if of to in on at by for with from as is are was were be been am do does did have has had i you he she it we they me him her us them my your his its our their this that these those not no so too very just can will would could should may might must there here what who when where why how all any some up out then than'.split(' '));
const lvTag=l=>LEVELS.includes(l)?'<span class="lv lv-'+l+'">'+l+'</span>':'<span class="lv">?</span>';
function lvColor(sel){if(!sel||!sel.classList||!sel.classList.contains('lvsel'))return;LEVELS.forEach(l=>sel.classList.remove('lv-'+l));if(LEVELS.includes(sel.value))sel.classList.add('lv-'+sel.value)}
function lvSelect(id,cur,allowNone,attrs){
  return '<select class="lvsel'+(LEVELS.includes(cur)?' lv-'+cur:'')+'"'+(id?' id="'+id+'"':'')+(attrs?' '+attrs:'')+' title="Nivel (toca para cambiarlo)">'+(allowNone?'<option value=""'+(cur?'':' selected')+'>?</option>':'')+LEVELS.map(l=>'<option'+(cur===l?' selected':'')+'>'+l+'</option>').join('')+'</select>';
}
function wLevel(k){const m=S.wmeta[k];if(m&&m.manual&&LEVELS.includes(m.lv))return m.lv;const v=S.vocab[k];if(v&&LEVELS.includes(v.lv))return v.lv;const c=cefrOf(k);if(c)return c;return m&&LEVELS.includes(m.lv)?m.lv:estLv(k)}
/* palabra fuera de la lista con nivel: estimado por frecuencia de uso (lib/lvl/en.js); lo muy raro es C2 */
let LVLM=null;
function estLv(k){const w=String(k||'').toLowerCase().replace(/[’‘]/g,"'").trim().replace(/'s$/,'');if(TL()!=='en'||!/^[a-z]+(['-][a-z]+)*$/.test(w)||!window.SF_LVL)return '';if(!LVLM){LVLM=new Map();Object.entries(SF_LVL).forEach(([l,t])=>t.split(' ').forEach(x=>LVLM.set(x,l)))}return LVLM.get(w)||'C2'}
/* frases: el nivel de su palabra más difícil */
function phLv(p){if(p&&LEVELS.includes(p.lv))return p.lv;let top='';(String(p&&p.t||'').toLowerCase().match(/[a-z]+(['’-][a-z]+)*/g)||[]).forEach(w=>{const l=wLevel(w);if(LEVELS.indexOf(l)>LEVELS.indexOf(top))top=l});return top}
function setWordLv(k,l,manual){
  if(!S.wmeta[k])S.wmeta[k]={};
  S.wmeta[k].lv=l;if(manual)S.wmeta[k].manual=true;
  if(S.vocab[k])S.vocab[k].lv=l;
  save();
}
const metaPend={};
async function synDatamuse(k){try{const r=await tfetch('https://api.datamuse.com/words?rel_syn='+encodeURIComponent(k)+'&max=6',2500);const j=await r.json();return j.map(x=>x.word).filter(w=>/^[a-z][a-z' -]*$/i.test(w)&&w!==k).slice(0,6)}catch(e){return []}}
async function trList(ws){if(!ws.length)return [];const key=trK('§'+ws.join('|'));if(S.trmap[key])return S.trmap[key].split('|');try{const t=await gt(ws.join(' | '));const a=t.split('|').map(x=>x.trim());if(a.length===ws.length){S.trmap[key]=a.join('|');return a}}catch(e){}return ws.map(()=>'')}
function levelAI(k){if(!hasG()||metaPend['lv:'+k])return;metaPend['lv:'+k]=1;aiJSON('You are an expert English lexicographer. Reply with ONE valid JSON object only.','English word or expression: "'+k+'". Return JSON {"level":"A1|A2|B1|B2|C1|C2"}: the CEFR level of its most common meaning (Oxford 3000/5000, English Vocabulary Profile).',100,30000).then(j=>{const lv=String(j.level||'').toUpperCase().trim();if(LEVELS.includes(lv)){const c=S.wmeta[k]||(S.wmeta[k]={});if(!c.manual){c.lv=lv;save();if(PW&&PW.k===k){const s=$('pw-lv');if(s){s.value=lv;lvColor(s)}}}}}).catch(()=>{}).finally(()=>{delete metaPend['lv:'+k]})}
function wordMeta(k){
  const m=S.wmeta[k];
  if(m&&m.syn&&(m.v===2||m.syn.some(x=>x.es)))return Promise.resolve(m);
  if(metaPend[k])return metaPend[k];
  const loc=synLocal(k);
  if(loc.length){S.wmeta[k]=Object.assign(S.wmeta[k]||{},{syn:loc.map(w=>({w,es:''}))});delete S.wmeta[k].err}
  metaPend[k]=(async()=>{
    const ws=loc.length?loc:await synDatamuse(k);
    const es=await trList(ws);
    S.wmeta[k]=Object.assign(S.wmeta[k]||{},{syn:ws.map((w,i)=>({w,es:es[i]||''})),v:2,ts:Date.now()});delete S.wmeta[k].err;save();
    libQueue(ws);if(!wLevel(k))levelAI(k);
    return S.wmeta[k];
  })().finally(()=>{delete metaPend[k]});
  return metaPend[k];
}
async function classifyMissing(){
  const miss=Object.keys(S.vocab).filter(k=>!wLevel(k)).slice(0,80),m=$('cls-msg');
  if(!miss.length)return;
  if(m)m.textContent='⏳ Clasificando '+miss.length+' palabras...';
  try{
    const j=await aiJSON('You are an expert English lexicographer. Reply with ONE valid JSON object only.','Give the CEFR level (A1-C2, like Oxford 3000/5000 and English Vocabulary Profile) of each English word in its most common meaning.\nWords: '+miss.join(', ')+'\nReturn JSON: {"levels":{"word":"B1"}}',2500,60000);
    let n=0;Object.entries(j.levels||{}).forEach(([w,l])=>{const k=clean(w);l=String(l).toUpperCase();if(S.vocab[k]&&!wLevel(k)&&LEVELS.includes(l)){setWordLv(k,l,false);n++}});
    save();renderVocab();toast(n+' palabras clasificadas');
  }catch(e){if(m)m.textContent=errText(e)}
}
/* Nivel del video / audio */
const vlvPend={};
function renderVidLv(){
  const sel=$('vlv');if(!sel||!cur)return;$('vch').textContent=cur.ch||'';
  const v=S.vlv[cur.id];
  sel.classList.toggle('hide',!(v&&v.lv));sel.innerHTML=LEVELS.map(l=>'<option value="'+l+'"'+(v&&v.lv===l?' selected':'')+'>Nivel '+l+'</option>').join('')+'<option value="auto">Calcular otra vez</option>';
  sel.value=v&&v.lv||'';lvColor(sel);
}
function setVidLv(l){
  if(!cur)return;
  if(l==='auto'){delete S.vlv[cur.id];save();vidLevelEnsure(cur.id,true,true);renderVidLv();return}
  if(!l){delete S.vlv[cur.id];save();renderVidLv();return}
  S.vlv[cur.id]={lv:l,src:'manual',ts:Date.now()};save();renderVidLv();toast('Nivel del video: '+l);
}
function heurLevel(arr){
  const ws=arr.map(x=>x.t).join(' ').toLowerCase().match(/[a-z']+/g)||[];if(ws.length<30)return '';
  const lng=ws.filter(w=>w.length>=8).length/ws.length,uniq=new Set(ws).size/ws.length,avg=arr.reduce((a,x)=>a+(x.t.match(/\S+/g)||[]).length,0)/arr.length;
  const sc=lng*100+uniq*20+avg*0.6;
  return sc<14?'A2':sc<18?'B1':sc<22?'B2':sc<26?'C1':'C2';
}
async function vidLevelEnsure(id,haveSubs,force){
  if(!cur||cur.id!==id)return;
  const v=S.vlv[id];
  if(v&&(v.src==='manual'||(v.src==='ai'&&!force&&(v.withSubs||!haveSubs))))return;
  if(vlvPend[id])return;
  const lines=(subs&&subs.length?subs:[]).slice(0,60).map(x=>x.t);
  if(!hasG()){const h=heurLevel(subs||[]);if(h&&!(v&&v.src==='ai')){S.vlv[id]={lv:h,src:'est',ts:Date.now()};save();renderVidLv()}return}
  vlvPend[id]=true;renderVidLv();
  try{
    const u='Estimate the CEFR listening level (A1, A2, B1, B2, C1 or C2) that a learner needs to follow this '+(cur.type==='yt'?'YouTube video':'audio/video')+'.\nTitle: "'+(cur.title||'')+'"'+(cur.ch?'\nChannel: '+cur.ch:'')+(lines.length?'\nFirst lines of its transcript:\n'+lines.join('\n').slice(0,3000):'\n(No transcript available: estimate from the title and the kind of content; typical TED talks are B2-C1, news C1, kids songs A1-A2, pop songs B1.)')+'\nReturn JSON: {"level":"B2","reason":"short Spanish reason"}';
    const j=await aiJSON('You are an expert CEFR assessor. Reply with ONE valid JSON object only.',u,300,40000);
    const l=String(j.level||'').toUpperCase().trim();
    if(LEVELS.includes(l)&&!(S.vlv[id]&&S.vlv[id].src==='manual')){S.vlv[id]={lv:l,src:'ai',withSubs:!!lines.length,why:String(j.reason||''),ts:Date.now()};save()}
  }catch(e){const h=heurLevel(subs||[]);if(h&&!S.vlv[id]){S.vlv[id]={lv:h,src:'est',ts:Date.now()};save()}}
  delete vlvPend[id];
  if(cur&&cur.id===id)renderVidLv();
}


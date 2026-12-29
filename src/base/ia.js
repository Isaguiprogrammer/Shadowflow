/* ===================== 13. IA (JSON) ===================== */
const TEACHER='You are a strict but fair Cambridge English examiner and teacher for Spanish-speaking learners. Do not inflate marks. Reply with ONE valid JSON object only: no markdown and no text outside the JSON.';
function parseLoose(t){
  t=String(t||'').replace(/```json|```/gi,'');
  const a=t.indexOf('{'),b=t.lastIndexOf('}');
  if(a<0||b<=a)throw new Error('bad');
  return JSON.parse(t.slice(a,b+1));
}
let _gn;
let LASTTAP=0;addEventListener('pointerdown',()=>{LASTTAP=Date.now()},true);const GQ={until:0};
function gemNote(t){const e=$('gembar');if(!e)return;if(!t){e.classList.add('hide');return}e.textContent=t;e.classList.remove('hide')}
/* Petición a Gemini con hasta 2 reintentos (1.5 s y 3 s) si hay saturación temporal (503 / 429 / "high demand") */
async function gemRequest(model,bodyObj,ms,quiet){
  if(!(bodyObj.generationConfig&&bodyObj.generationConfig.responseModalities)){
    if(NAT()!=='es')bodyObj=natify(bodyObj);
    bodyObj=JSON.parse(JSON.stringify(bodyObj));const rule=' When you write English texts, stories, scripts, example sentences or word lists for the learner, use common, high-frequency English vocabulary (among the ~15,000 most frequent words) suitable for the level; avoid rare, archaic or obscure words.';
    if(bodyObj.systemInstruction&&bodyObj.systemInstruction.parts&&bodyObj.systemInstruction.parts[0])bodyObj.systemInstruction.parts[0].text+=rule;else bodyObj.systemInstruction={parts:[{text:rule.trim()}]};
    bodyObj=tlPromptify(bodyObj);if(window._tlx){const L=TLS[TL()];bodyObj.systemInstruction.parts[0].text+=' IMPORTANT: the learner is studying '+L.en+', NOT English. Every text, example, task, model answer, question, option, word list, story, dialogue or transcript in the target language must be written in '+L.en+'. Everything addressed to the learner (instructions, explanations, feedback, tips, translations) must be in the learner\'s native language (code: '+(TL()==='es'&&NAT()==='es'?'en':NAT())+'). In fields named ipa or pronunciation give the pronunciation'+(TL_ROMX.includes(TL())?' as a simple romanization':'')+'.'}
  }
  const body=JSON.stringify(bodyObj);
  const url='https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(model)+':generateContent';
  if(GQ.until>Date.now()){const e=new Error('La IA de Gemini no tiene cuota disponible ahora. Se renueva cada día (3:00 a. m. en Lima).');e.quota=true;throw e}
  const hd={'content-type':'application/json'},waits=[1500,3000];if(S.gkey)hd['x-goog-api-key']=S.gkey;
  try{
    for(let n=0;;n++){
      let r,viaW=false;
      try{if(!S.gkey)viaW=true;r=await tfetch(S.gkey?url:W(url),ms,{method:'POST',headers:hd,body})}
      catch(e){
        if(e.name==='AbortError')throw new Error('La IA tardó demasiado. Inténtalo de nuevo.');
        if(S.gkey&&workerBase()){viaW=true;try{r=await tfetch(W(url),ms,{method:'POST',headers:hd,body})}catch(e2){throw new Error('No se pudo contactar a Gemini ('+e.message+'). Revisa tu conexión.')}}
        else throw new Error('No se pudo contactar a Gemini ('+e.message+'). Revisa tu conexión.');
      }
      let j=null;try{j=await r.json()}catch(e){}
      const er=j&&j.error,code=r.status||(er&&er.code);
      const busy=code===503||code===429||(er&&(er.code===503||er.code===429||/high demand|overloaded/i.test(er.message||'')));
      const qm=String((er&&er.message)||'');if(code===429&&/quota|exhaust|per ?day|limit/i.test(qm)){GQ.until=Date.now()+(/day/i.test(qm)?30*60e3:60e3);const e=new Error('La IA de Gemini no tiene cuota disponible ahora. Se renueva cada día (3:00 a. m. en Lima).');e.quota=true;throw e}
      if(busy&&n<waits.length){
        if(!quiet&&Date.now()-LASTTAP<5000)gemNote('⏳ La IA está ocupada, reintentando…');
        await sleep(waits[n]);continue;
      }
      if(!j&&viaW&&(r.status===403||r.status===400))throw new Error('La conexión directa con Gemini falló y tu Worker rechazó la petición (HTTP '+r.status+'). Vuelve a desplegar el código del Worker que está en ⚙ (incluye Gemini y tu dominio) o revisa tu conexión.');
      if(!j)throw new Error('Respuesta inválida de Gemini (HTTP '+r.status+')'+(busy?' tras 3 intentos; prueba de nuevo en unos minutos':'')+'.');
      if(er)throw new Error('Gemini: '+er.message+(busy?' (sigue saturado tras 3 intentos; prueba de nuevo en unos minutos)':''));
      return j;
    }
  }finally{if(!quiet)gemNote('')}
}
const LANGS=[['es','Español','🇪🇸','Spanish'],['pt','Português','🇧🇷','Portuguese'],['fr','Français','🇫🇷','French'],['it','Italiano','🇮🇹','Italian'],['de','Deutsch','🇩🇪','German'],['ru','Русский','🇷🇺','Russian'],['uk','Українська','🇺🇦','Ukrainian'],['pl','Polski','🇵🇱','Polish'],['nl','Nederlands','🇳🇱','Dutch'],['tr','Türkçe','🇹🇷','Turkish'],['ar','العربية','🇸🇦','Arabic'],['hi','हिन्दी','🇮🇳','Hindi'],['zh-CN','中文','🇨🇳','Chinese (Simplified)'],['ja','日本語','🇯🇵','Japanese'],['ko','한국어','🇰🇷','Korean'],['vi','Tiếng Việt','🇻🇳','Vietnamese'],['id','Bahasa Indonesia','🇮🇩','Indonesian']];
/* Idioma del usuario: fijo en español. Para reactivar otros idiomas base, poner NAT_PICK=true (selector, paso de bienvenida y tutorial vuelven solos). */
const NAT_PICK=false;
function NAT(){return NAT_PICK?(S.nat||'es'):'es'}
function natL(){return LANGS.find(l=>l[0]===NAT())||LANGS[0]}
function natFlag(){return natL()[2]}
const trK=t=>NAT()==='es'?t:NAT()+'|'+t;
function natify(o){
  const L=natL()[3],fix=t=>String(t).replace(/\bSpanish\b/g,L).replace(/hispanohablantes?/gi,'hablantes de '+L).replace(/\ben español\b/gi,'en '+L).replace(/\bespañol\b/gi,L);
  o=JSON.parse(JSON.stringify(o));
  (o.contents||[]).forEach(c=>(c.parts||[]).forEach(p=>{if(typeof p.text==='string')p.text=fix(p.text)}));
  const note=' IMPORTANT: the learner\'s native language is '+L+'. Write every translation, explanation, tip, title and feedback meant for the learner in '+L+' (never in Spanish).';
  if(o.systemInstruction&&o.systemInstruction.parts&&o.systemInstruction.parts[0])o.systemInstruction.parts[0].text=fix(o.systemInstruction.parts[0].text)+note;else o.systemInstruction={parts:[{text:note.trim()}]};
  return o;
}
async function aiJSON(system,user,maxTok,ms){
  if(!hasG())throw new Error('NOKEY');
  const model=S.gmodel||'gemini-3.5-flash-lite';
  const gc={maxOutputTokens:(maxTok||3500)+(/gemini-2\.5-flash/.test(model)?0:3000),temperature:0.4,responseMimeType:'application/json'};
  if(/gemini-2\.5-flash/.test(model))gc.thinkingConfig={thinkingBudget:0};
  const j=await gemRequest(model,{systemInstruction:{parts:[{text:system}]},contents:[{role:'user',parts:[{text:user}]}],generationConfig:gc},ms||90000);
  const c=j.candidates&&j.candidates[0];
  if(!c)throw new Error(j.promptFeedback&&j.promptFeedback.blockReason?'Gemini bloqueó la petición ('+j.promptFeedback.blockReason+').':'Gemini no devolvió respuesta. Pulsa de nuevo.');
  if(c.finishReason==='MAX_TOKENS')throw new Error('La respuesta de la IA se cortó por ser muy larga. Pulsa de nuevo.');
  const t=((c.content&&c.content.parts)||[]).map(x=>x.text||'').join('');
  try{return parseLoose(t)}catch(e){throw new Error('Gemini devolvió un formato inválido. Pulsa de nuevo.')}
}
function aiErr(el,e){
  el.innerHTML=e.message==='NOKEY'?'<span class="err">La IA todavía no está conectada'+(isOwner()?': agrega la clave de Gemini en ⚙.':'.')+'</span>'+(isOwner()?' <button onclick="show(\'settings\')">Ir a ⚙</button>':''):'<span class="err">'+esc(e.message)+'</span>';
}
const reEsc=t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');


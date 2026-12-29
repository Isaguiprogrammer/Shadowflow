/* ===================== 26. FRASES DESDE CADA LÍNEA ===================== */
function phraseSaved(t){return S.phrases.some(p=>p.t===t&&p.vid===(cur&&cur.id))}
function togglePhrase(t,time){
  const i=S.phrases.findIndex(p=>p.t===t&&p.vid===(cur&&cur.id));
  if(i>=0){S.phrases.splice(i,1);save();toast('Frase quitada de Vocabulario');return}
  addPhrase(t,time);
}

/* ===================== 27. ESCALA DE TIEMPO (slowed / sped up) ===================== */
function setScale(v){if(!cur)return;v=Math.max(0.5,Math.min(2,+v||1));if(Math.abs(v-1)<0.005)delete S.tscale[cur.id];else S.tscale[cur.id]=Math.round(v*1000)/1000;save();applyOff();toast('Escala de la letra ×'+v.toFixed(2))}
function autoScale(){
  if(!cur||!subs.length||subs[0].s0==null){toast('Primero carga una letra con tiempos');return}
  const d=getDur();if(!d){toast('Espera a que cargue el video');return}
  const m=/\((\d+):(\d{2})\)\s*$/.exec(S.src[cur.id]||'');
  const L=m?(+m[1]*60+ +m[2]):Math.max(...subs.map(x=>x.e0||0))+3;
  if(!L){toast('No sé la duración original de la letra');return}
  setScale(d/L);
}

/* ===================== 28. GEMINI TTS (voz natural) ===================== */
const GVOICES=['Achernar','Achird','Algenib','Algieba','Alnilam','Aoede','Autonoe','Callirrhoe','Charon','Despina','Enceladus','Erinome','Fenrir','Gacrux','Iapetus','Kore','Laomedeia','Leda','Orus','Puck','Pulcherrima','Rasalgethi','Sadachbia','Sadaltager','Schedar','Sulafat','Umbriel','Vindemiatrix','Zephyr','Zubenelgenubi'];
function pcmToWav(u8,rate){
  const buf=new ArrayBuffer(44+u8.length),v=new DataView(buf),wr=(o,t)=>{for(let i=0;i<t.length;i++)v.setUint8(o+i,t.charCodeAt(i))};
  wr(0,'RIFF');v.setUint32(4,36+u8.length,true);wr(8,'WAVE');wr(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);wr(36,'data');v.setUint32(40,u8.length,true);
  new Uint8Array(buf,44).set(u8);return new Blob([buf],{type:'audio/wav'});
}
async function gemTTS(text,speakers,_alt){
  if(!hasG())throw new Error('NOKEY');
  const model=_alt||S.ttsModel||'gemini-3.8-flash-tts';
  const vName=sp=>/^m/i.test(sp.gender||'')?(S.gvoiceM||'Puck'):(S.gvoiceF||'Kore');
  const sc=speakers&&speakers.length===2?{multiSpeakerVoiceConfig:{speakerVoiceConfigs:speakers.map(sp=>({speaker:sp.name,voiceConfig:{prebuiltVoiceConfig:{voiceName:vName(sp)}}}))}}:{voiceConfig:{prebuiltVoiceConfig:{voiceName:speakers&&speakers[0]?vName(speakers[0]):(S.gvoiceF||'Kore')}}};
  sc.languageCode='en-US';
  let j;
  try{j=await gemRequest(model,{contents:[{role:'user',parts:[{text}]}],generationConfig:{responseModalities:['AUDIO'],speechConfig:sc}},180000,true)}
  catch(e){const alt=['gemini-3.8-flash-tts','gemini-3.8-flash-lite-tts'].find(m=>m!==model);if(!_alt&&alt&&/not found|not supported|404|unknown|invalid model/i.test(e.message))return gemTTS(text,speakers,alt);throw e}
  const c=j.candidates&&j.candidates[0],part=c&&c.content&&(c.content.parts||[]).find(x=>x.inlineData&&x.inlineData.data);
  if(!part)throw new Error('Gemini TTS no devolvió audio'+(j.promptFeedback&&j.promptFeedback.blockReason?' ('+j.promptFeedback.blockReason+')':'')+'.');
  const mt=part.inlineData.mimeType||'',bin=atob(part.inlineData.data),u8=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i);
  if(/wav|wave/i.test(mt)||(u8[0]===0x52&&u8[1]===0x49&&u8[2]===0x46&&u8[3]===0x46))return new Blob([u8],{type:'audio/wav'});
  if(/mpeg|mp3|ogg|aac|flac/i.test(mt))return new Blob([u8],{type:mt});
  const rm=/rate=(\d+)/i.exec(mt);return pcmToWav(u8,rm?+rm[1]:24000);
}
const sayCache=new Map();let sayAudio=null;
const ttsPend=new Map();
async function gemAudioUrl(t,style){
  const key='v2|'+(S.ttsModel||'')+'|'+(S.gvoiceF||'Kore')+'|'+(style||'')+'|'+t;
  if(sayCache.has(key))return sayCache.get(key);
  if(ttsPend.has(key))return ttsPend.get(key);
  const pr=(async()=>{
    let b=null;
    try{await idbReady;if(IDB.ok)b=await idbGet('blob','tts:'+key)}catch(e){}
    if(!b){b=await gemTTS(t,null);try{if(IDB.ok)idbPut('blob','tts:'+key,b).catch(()=>{})}catch(e){}}
    const url=URL.createObjectURL(b);sayCache.set(key,url);return url;
  })().finally(()=>ttsPend.delete(key));
  ttsPend.set(key,pr);return pr;
}
function gemPrefetch(t,style){if(isWord(t))return;if(S.ttsChosen&&S.ttsEng==='gemini'&&hasG()&&t)gemAudioUrl(String(t).trim().slice(0,400),style).catch(()=>{})}
async function gemSay(t,rate){
  t=String(t||'').trim().slice(0,400);if(!t)return;
  stopSay();const tok=sayTok;
  const url=await gemAudioUrl(t);if(tok!==sayTok)return;
  sayAudio=new Audio(url);sayAudio.preservesPitch=true;sayAudio.playbackRate=sayR(rate);await sayAudio.play();
}
function fillVoice(){
  $('s-eng').value=S.ttsChosen?(S.ttsEng||'browser'):'gemini';$('s-vrate').value=String(S.vrate||1);$('s-tmodel').value=S.ttsModel||'gemini-3.8-flash-tts';
  const opt=(a,cur)=>a.map(n=>'<option'+(n===cur?' selected':'')+'>'+n+'</option>').join('');
  $('s-gvf').innerHTML=opt(GVOICES,S.gvoiceF||'Kore');$('s-gvm').innerHTML=opt(GVOICES,S.gvoiceM||'Puck');
  const fill=()=>{let vs=[];try{vs=(speechSynthesis.getVoices()||[]).filter(v=>/^en/i.test(v.lang))}catch(e){}
    $('s-voice').innerHTML='<option value="">Automática (inglés)</option>'+vs.map(v=>'<option value="'+esc(v.name)+'"'+(v.name===S.voice?' selected':'')+'>'+esc(v.name)+' · '+esc(v.lang)+'</option>').join('')};
  fill();try{speechSynthesis.onvoiceschanged=fill}catch(e){}
}
async function testVoice(){
  saveSettings();const o=$('v-test');o.className='msg';o.textContent='⏳ Probando...';
  const t='Hello! This is how I sound. Practice makes perfect.';
  if(S.ttsEng==='gemini'){
    try{await gemSay(t);o.className='msg good';o.textContent='✔ Gemini TTS funciona ('+(S.ttsModel)+').'}
    catch(e){o.className='msg err';o.textContent='Gemini TTS falló: '+errText(e)+' Se usará la voz del navegador.';sayBrowser(t)}
  }else{sayBrowser(t);o.textContent='▶ Voz del navegador'+(S.voice?': '+S.voice:'')}
}

/* ===================== 29. EVALUAR PRONUNCIACIÓN (Gemini escucha tu voz) ===================== */
async function evalPron(){
  const box=$('pron');if(!box)return;
  if(!P.recBlob){box.innerHTML='<p class="msg err">Primero graba tu voz.</p>';return}
  if(!hasG()){box.innerHTML='<p class="msg err">Agrega tu API Key de Google Gemini en ⚙.</p>';return}
  const target=chunks[P.k]&&chunks[P.k].t;if(!target)return;
  box.innerHTML='<p class="msg">⏳ Gemini está escuchando tu grabación...</p>';
  try{
    const f=new File([P.recBlob],'voz.webm',{type:P.recBlob.type||'audio/webm'});
    const {pcm,sr}=await decodeMono16k(f);
    if(pcm.length<sr*0.4)throw new Error('La grabación es muy corta.');
    const b64=wavB64(pcm.subarray(0,Math.min(pcm.length,sr*45)),sr);
    const prompt='A Spanish-speaking English learner (level '+S.level+') tried to say this sentence out loud:\n"'+target+'"\nListen to the recording and evaluate the PRONUNCIATION strictly but fairly (not the accent itself, but intelligibility, individual sounds, word stress, linking and rhythm).\nReturn JSON: {"score":0-100,"heard":"what you actually heard, in English","words":[{"w":"each word of the target sentence in order","ok":true,"tip":"if not ok: short Spanish tip about the sound to fix, e.g. la th de think se pronuncia con la lengua entre los dientes"}],"tips":["2-3 short Spanish tips, most important first"]}\nIf the recording is silent or unrelated, set score 0 and explain in tips.';
    const j=await gemRequest(S.gmodel||'gemini-3.5-flash-lite',{systemInstruction:{parts:[{text:'You are an expert English pronunciation coach for Spanish speakers. Reply with ONE valid JSON object only.'}]},contents:[{role:'user',parts:[{inlineData:{mimeType:'audio/wav',data:b64}},{text:prompt}]}],generationConfig:{temperature:0.2,maxOutputTokens:4000,responseMimeType:'application/json'}},90000);
    const c=j.candidates&&j.candidates[0],txt=((c&&c.content&&c.content.parts)||[]).map(x=>x.text||'').join('');
    const r=parseLoose(txt),score=Math.max(0,Math.min(100,Math.round(+r.score||0)));
    const ws=Array.isArray(r.words)?r.words:[];
    const html=ws.length?ws.map(w=>'<span class="'+(w.ok===false?'bad':'good')+'"'+(w.tip?' title="'+esc(w.tip)+'"':'')+'>'+esc(w.w)+'</span>').join(' '):esc(target);
    const fixes=ws.filter(w=>w.ok===false&&w.tip).slice(0,6);
    box.innerHTML='<div class="sheet pron" style="margin-top:8px"><div class="row"><span class="big">'+score+'<small>/100</small></span><span class="badge" style="font-size:.9rem">'+(score>=85?'Excelente':score>=70?'Muy bien':score>=50?'Se entiende':'Practica más')+'</span></div><div class="tgt">'+html+'</div>'+(r.heard?'<div class="msg">Gemini escuchó: “'+esc(r.heard)+'”</div>':'')+(fixes.length?fixes.map(w=>'<div class="why"><b>'+esc(w.w)+'</b>: '+esc(w.tip)+'</div>').join(''):'')+(Array.isArray(r.tips)&&r.tips.length?r.tips.map(x=>'<div>💡 '+esc(x)+'</div>').join(''):'')+'<p class="msg">Evaluación orientativa de IA. Vuelve a grabar para mejorar tu nota.</p></div>';
    finish(score);
  }catch(e){box.innerHTML='<p class="msg err">'+esc(errText(e))+'</p>'}
}


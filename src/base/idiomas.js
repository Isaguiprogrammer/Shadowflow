/* ===================== v36: idiomas, intro con pose, rapidez y “qué se puede tocar” ===================== */
const TLS={
 en:{n:'Inglés',f:'🇬🇧',en:'English',tts:'en-US',g:'en',yt:'english',ex:'Cambridge English',use:'El idioma de internet, la ciencia y los negocios. Abre puertas en cualquier trabajo.'},
 pt:{n:'Portugués',f:'🇧🇷',en:'Portuguese',tts:'pt-BR',g:'pt',yt:'português',ex:'CELPE-Bras / CAPLE Portuguese',use:'Brasil y Portugal: más de 260 millones de hablantes. El más fácil para hispanohablantes.'},
 fr:{n:'Francés',f:'🇫🇷',en:'French',tts:'fr-FR',g:'fr',yt:'français',ex:'DELF/DALF French',use:'Francia, Canadá y media África. Diplomacia, gastronomía, moda y becas.'},
 de:{n:'Alemán',f:'🇩🇪',en:'German',tts:'de-DE',g:'de',yt:'deutsch',ex:'Goethe-Zertifikat German',use:'Alemania, Austria y Suiza. Ingeniería, universidades gratuitas y trabajo en Europa.'},
 ja:{n:'Japonés',f:'🇯🇵',en:'Japanese',tts:'ja-JP',g:'ja',yt:'日本語',ex:'JLPT Japanese',sc:{A1:'N5',A2:'N4',B1:'N3',B2:'N2',C1:'N1',C2:'N1+'},use:'Anime, videojuegos y tecnología. Tres escrituras: hiragana, katakana y kanji.'},
 zh:{n:'Chino mandarín',f:'🇨🇳',en:'Mandarin Chinese',tts:'zh-CN',g:'zh-CN',yt:'中文',ex:'HSK Mandarin Chinese',sc:{A1:'HSK 1-2',A2:'HSK 3',B1:'HSK 4',B2:'HSK 5',C1:'HSK 6',C2:'HSK 7-9'},use:'El idioma más hablado del mundo. Comercio, negocios y viajes por Asia. Tiene tonos y caracteres.'}};
/* Catálogo activo. Los demás idiomas de TLS siguen en el código y con sus datos: salen como «Próximamente». */
/* Omega 13: solo inglés. Lo avanzado en otro idioma se queda guardado en S.L y vuelve si se reactiva (audios y cursos: rama «copia-todos-los-idiomas») */
const TL_ACTIVE=['en'],TL_PREP={};
function tlOn(k){return TL_ACTIVE.includes(k)||k===TL()}
function tlList(){return TL_ACTIVE.filter(k=>TLS[k]).concat(Object.keys(TLS).filter(k=>!TL_ACTIVE.includes(k)&&k===TL()))}
function tlSoon(){return Object.keys(TLS).filter(k=>!tlOn(k))}
function tlTag(k){return k===TL()?' <span class="lf-pill go">Actual</span>':TL_PREP[k]?' <span class="lf-pill">En preparación</span>':(S.L&&S.L[k])?' <span class="lf-pill">Con progreso</span>':''}
const TL_KEYS=['gram','vocab','phrases','level','course','rd','wr','hist','exq','ex','favs','lastVid','wrhist','phr'];
function TL(){return TLS[S.tl]?S.tl:'en'}
function TLN(){return TLS[TL()].en}
function TLCJK(){return TL()==='ja'||TL()==='zh'}
function lvLabel(l){const sc=TLS[TL()].sc;return sc&&sc[l]?l+' · '+sc[l]:l}
const GRAM_EN=GRAM.slice();const COURSES={en:GRAM_EN};
function tlApplyGram(){const c=COURSES[TL()]||GRAM_EN;GRAM.length=0;c.forEach(t=>GRAM.push(t))}
function tlSwitch(code,quiet){setTimeout(tpAll,4000);if(!TLS[code])return;const from=TL();if(code===from&&!quiet)return;
  S.L=S.L||{};const snap={};TL_KEYS.forEach(k=>{if(S[k]!==undefined)snap[k]=JSON.parse(JSON.stringify(S[k]))});S.L[from]=snap;
  const nx=S.L[code]||{};TL_KEYS.forEach(k=>{if(nx[k]!==undefined)S[k]=JSON.parse(JSON.stringify(nx[k]));else if(k==='level')S.level=code==='en'?(S.level||'B1'):'A1';else if(['vocab','exq'].includes(k))S[k]={};else if(['phrases','favs','wrhist'].includes(k))S[k]=[];else delete S[k]});
  try{['rd','wr','hist','course','ex'].forEach(k=>{if(S[k]===undefined)S[k]=DEF&&DEF[k]?JSON.parse(JSON.stringify(DEF[k])):S[k]})}catch(e){}sNorm();
  S.tl=code;tlApplyGram();LX=null;save();tlLibs();tlHdr();try{setLevel(S.level)}catch(e){}
  if(!quiet){toast('✓ Ahora estudias '+TLS[code].n.toLowerCase()+'. Tu progreso de cada idioma se guarda por separado.');try{const v=document.querySelector('main section:not(.hide)');show(v?v.id.replace('v-',''):'home')}catch(e){show('home')}}}
function tlHdr(){const b=$('tlbtn');if(b){b.textContent=TLS[TL()].f;b.title='Estás aprendiendo '+TLS[TL()].n+' · toca para cambiar'}}
function tlPicker(){let el=$('tlpk');if(!el){el=document.createElement('div');el.id='tlpk';document.body.appendChild(el)}
  el.innerHTML='<div class="pw-bg" onclick="tlPickClose()"></div><div class="tl-card"><div class="row"><h3 class="grow" style="margin:0">¿Qué idioma quieres aprender?</h3><button class="og-ico" onclick="tlPickClose()">'+ic('x')+'</button></div><p class="msg">La app sigue en español. Cada idioma tiene sus propias clases, vocabulario y progreso: cambiar de idioma no borra nada.</p><div class="tl-list">'
   +tlList().map(k=>{const L=TLS[k];return '<button class="tl-opt'+(k===TL()?' on':'')+'" onclick="tlPickClose();tlSwitch(\''+k+'\')"><span class="tl-f">'+tlFlag(k,22)+'</span><div class="grow"><b>'+L.n+tlTag(k)+'</b><small>'+L.use+'</small></div>'+ic('back',16).replace('class="ic"','class="ic flip"')+'</button>'}).join('')
   +(tlSoon().length?'<div class="tl-sep">Próximamente</div>'+tlSoon().map(k=>'<button class="tl-opt soon" disabled><span class="tl-f">'+tlFlag(k,22)+'</span><div class="grow"><b>'+TLS[k].n+' <span class="lf-pill">Próximamente</span></b></div></button>').join(''):'')+'</div></div>';
  el.classList.add('on');document.body.classList.add('obopen')}
function tlPickClose(){const el=$('tlpk');if(el)el.classList.remove('on');document.body.classList.remove('obopen')}
/* bibliotecas: pinyin (chino) y romaji (japonés) */
let TLLIB={};
function tlLibs(){const c=TL();
  if(c==='zh'&&!TLLIB.zh){TLLIB.zh='loading';const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/pinyin-pro@3.26.0/dist/index.js';s.onload=()=>{TLLIB.zh=window.pinyinPro||'x';tlRubyRefresh()};s.onerror=()=>{TLLIB.zh=null};document.head.appendChild(s)}
  if(c==='ja'&&!TLLIB.ja){TLLIB.ja='loading';const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/wanakana@5.3.1/umd/wanakana.min.js';s.onload=()=>{TLLIB.ja=window.wanakana||'x';tlRubyRefresh()};s.onerror=()=>{TLLIB.ja=null};document.head.appendChild(s)}}
function tlRom(w){try{const c=TL();if(c==='zh'&&TLLIB.zh&&TLLIB.zh.pinyin&&/\p{Script=Han}/u.test(w))return TLLIB.zh.pinyin(w);if(c==='ja'&&TLLIB.ja&&TLLIB.ja.toRomaji&&/[぀-ヿ]/.test(w)&&!/\p{Script=Han}/u.test(w))return TLLIB.ja.toRomaji(w)}catch(e){}return ''}
function tlRubyRefresh(){document.querySelectorAll('.rw[data-k],.ipa[data-k]').forEach(e=>{if(e.classList.contains('ipa')){const r=tlRom(e.dataset.k);if(r)e.textContent=r}else{if(!e.dataset.rb){const r=tlRom(e.dataset.k);if(r){e.dataset.rb=r}}}})}
function tlTokens(t){t=String(t||'');if(TLCJK()&&window.Intl&&Intl.Segmenter){try{return [...new Intl.Segmenter(TL()==='zh'?'zh':'ja',{granularity:'word'}).segment(t)].map(s=>s.segment).filter(s=>s.trim())}catch(e){}}return t.split(/\s+/).filter(Boolean)}
/* textos para la IA: “English” → idioma que estudias */
function tlPromptify(o){if(TL()==='en')return o;try{const L=TLS[TL()];let s=JSON.stringify(o);s=s.replace(/Cambridge English/g,L.ex).replace(/\bEnglish-speaking\b/g,L.en+'-speaking').replace(/\bEnglish\b/g,L.en).replace(/inglés/g,L.n.toLowerCase()).replace(/Inglés/g,L.n).replace(/CEFR level/g,'CEFR level'+(L.sc?' ('+Object.values(L.sc).join('/')+' scale)':''));return JSON.parse(s)}catch(e){return o}}
const LVQL={pt:['português para iniciantes','música brasileira com letra','podcast em português','séries brasileiras cenas'],fr:['français pour débutants','chanson française paroles','podcast français facile','film français extrait'],de:['deutsch für anfänger','deutsche lieder mit text','easy german','deutsch lernen podcast'],ja:['日本語 初心者','japanese for beginners','anime japanese lesson','日本語 ポッドキャスト'],zh:['中文 初级','chinese for beginners','mandarin podcast','中文歌曲 歌词']};
function tlLVQ(lv){return TL()==='en'?(LVQ[lv]||LVQ.B1):LVQL[TL()]}

/* ---------- velocidad: texto progresivo, preguntas al instante y Whisper sin bloquear ---------- */
async function alAutoRun(){if(alAutoBusy||!S.ex||!S.ex.name||S.ex.ai)return;alAutoBusy=true;
  try{let a=exArr();
    if(!a&&exFile&&hasG()){alProg('Transcribiendo… el texto aparece en segundos',null,1);a=await exTranscribe()}
    else if(!a&&exFile){alAutoBusy=false;alProgOff();await alWhisper(false);alAutoBusy=true;a=exArr()}
    alProgOff();
    if(a&&!(S.ex.qs&&S.ex.qs.length)&&hasG()){alProg('Creando las preguntas…',null,3);await exGen();alProgOff()}
    else if(a&&!hasG())exMsg('✓ Transcripción lista. Para crear preguntas automáticas se necesita la IA (Gemini).');
    if(exFile&&!S.ex.wsync&&alWhFast())setTimeout(()=>alWhisper(true),200)}
  catch(e){}finally{alAutoBusy=false;alProgOff()}}
function alWhFast(){return !!navigator.gpu&&!/Android|iPhone|iPad/i.test(navigator.userAgent)}
function alPill(t){const e=$('al-wpill');if(!e)return;if(!t){e.classList.add('hide');return}e.textContent=t;e.classList.remove('hide')}

/* ---------- ayuda visual: lo que se puede tocar ---------- */
setTimeout(()=>{try{if(!S.tapHint&&S.onboarded){S.tapHint=1;save();if(!(S.onb&&S.onb.nv))toast('💡 En los textos, toca cualquier palabra para ver su traducción.')}}catch(e){}},9000);


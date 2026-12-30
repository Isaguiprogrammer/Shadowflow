/* ===================== 3. NAVEGACIÓN ===================== */
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>show(b.dataset.v));
/* tres grupos: Output (producir), Input (recibir) y Use of English. Cada grupo abre lo último que usaste y arriba deja cambiar de apartado.
   Los nombres viejos ('hub', 'pt') siguen valiendo: grpTo los traduce */
const NAVG={output:{writing:['pen','Writing'],speak:['mic','Speaking']},input:{study:['head','Listening'],reading:['book','Reading']},english:{use:['check','Práctica'],learn:['cap','Gramática'],vocab:['cards','Vocabulario'],test:['spark','Test de nivel']}};
const NAV_EN=['speak','use','test'];
const navMod=v=>({search:'study',files:'study',vhist:'study',listening:'study',favs:'study',pt:'test'})[v]||v,navGrp=v=>Object.keys(NAVG).find(g=>NAVG[g][navMod(v)])||v;
const navL=g=>Object.keys(NAVG[g]).filter(m=>TL()==='en'||!NAV_EN.includes(m));
/* cada grupo abre un menú con todas sus opciones; dentro de una opción solo queda «Volver» */
const MNU={output:{writing:[['free','✍','Escribir libre','Tu propio tema, con corrección'],['path','🎯','Textos por nivel','Patrones, tareas y examen final'],['esq','💬','Conversaciones','Chatea con la IA en una situación real','en'],['saved','⭐','Guardados','Lo que marcaste para volver'],['prog','📊','Mi progreso','Si vas mejorando y en qué fallas']],
  speak:[['esq','🎙','Mi ciclo','Los 4 pasos de tu ciclo'],['rst','⏱','Resistencia','Habla cada vez más tiempo sin parar'],['frs','🗣','Repetir frases','Escucha, dila y mira qué se entendió. De fácil a difícil','en'],['lib','💬','Conversación libre','Habla de lo que quieras'],['ret','🏆','Reto','Comprueba si puedes pasar de nivel'],['exa','🎓','Examen','Prepara tu examen del Británico'],['saved','⭐','Guardados','Lo que marcaste para volver'],['prog','📊','Mi progreso','Si vas mejorando y en qué fallas']]},
 input:{study:[['search','🔎','YouTube','Videos con subtítulos y traducción'],['path','🎯','Ruta de Listening','Audios y preguntas por nivel'],['listening','🎧','Audios locales','Sube un audio o crea uno con IA'],['vhist','🕘','Historial','Lo último que viste'],['saved','⭐','Guardados','Lo que marcaste para volver'],['prog','📊','Mi progreso','Si vas mejorando y en qué fallas']],
  reading:[['path','🎯','Ruta de lectura','10 textos por nivel y Level Check','','10 textos por nivel con preguntas'],['main','✨','Crear o traer un texto','Con IA o pegando el tuyo'],['saved','⭐','Guardados','Lo que marcaste para volver'],['prog','📊','Mi progreso','Si vas mejorando y en qué fallas']]},
 english:{use:[['use','✏','Práctica por temas','Cada tipo de pregunta de tu nivel'],['err','🔧','Mis errores','Practica con tus propias frases']],test:[['test','🧭','Test de nivel','Mide tus habilidades una por una']],
  learn:[['lv','🎓','Clases por nivel','Todas las clases y sus exámenes'],['rev','🔁','Repaso','Lo que fallaste vuelve aquí'],['cal','📈','Progreso','Tu calendario y tus temas']],
  vocab:[['cls','📒','Mis clases','Lo que ves con tu profesor','en'],['words','📚','Palabras','Las que guardaste'],['phrases','💬','Frases','Las que guardaste'],['pv','🧩','Phrasal verbs','Todos explicados, y añade los tuyos','en'],['review','🔁','Repasar','Las que toca repasar hoy'],['games','🎮','Juegos','Practica jugando'],['tutor','🤖','Tutor','Pregúntale a la IA']]}};
const MN_T={output:'Hablar y escribir',input:'Escuchar y leer',english:'Gramática y palabras'},mnT=g=>g==='english'&&TL()!=='en'?'Aprender':MN_T[g];
function mnGo(m,k){const en=window._mg;if((k==='saved'||k==='prog')&&MIO_SK[m])return mioOpen(MIO_SK[m],k);if(m==='writing'){if(k==='saved0')k='saved';S.wrv=k;if(k==='path')WT='';show('writing');wrView(k)}else if(m==='speak'){SP.v='home';SP.so=0;spS().tab=k;show('speak')}
  else if(m==='study'){if(k==='search'||k==='path'){S.lsview=k;show('search');lsView(k)}else show(k)}else if(m==='reading'){S.rdview=k;show('reading');if(k==='main')rdLector();else rdView(k)}
  else if(m==='use'){UE.back=0;UE.v=k==='err'?'err':'home';UE.r=null;if(k==='err'){ER.v='home';ER.r=null}show('use')}else if(m==='test')show('test');else if(m==='learn'){const g=lxS();g.tab=k;g.fold=null;LX=null;CR=null;show('learn')}else if(m==='vocab'){vtab=k;show('vocab');setVtab(k)}window._mg=en}
function mnDraw(){const g=window._mg||'output',e=$('mnv'),en=TL()==='en',L=navL(g),card=(m,x)=>{const n=x[0]==='saved'&&MIO_SK[m]?mioN(MIO_SK[m]):m==='vocab'?{words:Object.keys(S.vocab||{}).length,phrases:(S.phrases||[]).length}[x[0]]:0;
    return '<button class="ue-it" data-sk="'+mnSk(m,x[0])+'" onclick="mnGo(\''+m+'\',\''+x[0]+'\')"><span class="ue-ic">'+x[1]+'</span><span class="ue-tx"><b>'+x[2]+'</b><small>'+(!en&&x[5]||x[3])+'</small></span>'+(n?'<span class="ue-p">'+n+'</span>':'')+'</button>'};
  const grp=(t,H,k)=>H?'<section data-sk="'+k+'"><h3 class="ue-h">'+t+'</h3><div class="ue-list es-m">'+H+'</div></section>':'',cards=m=>(L.includes(m)?MNU[g][m]:[]).filter(x=>x[4]!=='en'||en).map(x=>card(m,x)).join('');
  e.innerHTML='<h2>'+mnT(g)+'</h2>'+(g==='english'?mnBlocks(card,L,en):Object.keys(MNU[g]).map(m=>grp(NAVG[g][m][1],(m==='study'&&cur?'<button class="ue-it" onclick="show(\'study\')"><span class="ue-ic">▶</span><span class="ue-tx"><b>Volver al video</b><small>'+esc(cur.title||'')+'</small></span></button>':'')+cards(m),mnSk(m))).join(''))}
/* Use of English: un bloque con título por cada cosa. En la PC van en 4 columnas verticales; cada lista interior es una columna */
const MN_B=[[['Práctica','use',['use','err']],['Test','test',['test']]],[['Gramática','learn',['lv','rev','cal']]],[['Vocabulario','vocab',['words','phrases','pv','review']]],[['Mis clases','vocab',['cls']],['Juegos','vocab',['games']],['Tutor','vocab',['tutor']]]];
function mnBlocks(card,L,en){return '<div class="mn-bk">'+MN_B.map(C=>{const h=C.map(([t,m,K])=>{const H=(L.includes(m)?MNU.english[m]:[]).filter(x=>K.includes(x[0])&&(x[4]!=='en'||en)).map(x=>card(m,x)).join('');return H?'<section data-sk="'+mnSk(m,K[0])+'"><h3 class="ue-h">'+t+'</h3><div class="ue-list es-m">'+H+'</div></section>':''}).join('');return h?'<div class="mn-col">'+h+'</div>':''}).join('')+'</div>'}
/* de qué apartado es cada opción: de ahí sale su color */
function mnSk(m,k){return m==='speak'?'speaking':m==='study'?'listening':m==='use'?'practice':m==='learn'?'grammar':m==='vocab'?{cls:'clases',games:'games',tutor:'tutor'}[k]||'vocab':m}
function grpTo(v){if(v==='hub')v='english';if(v==='pt')return 'test';if(!NAVG[v])return v;window._mg=v;return 'menu'}
function navSub(v){if(navMod(v)!=='speak')document.body.classList.remove('sprun');const t=document.querySelector('.tab[data-v="english"] .nvl');if(t)t.textContent=TL()==='en'?'Gramática':'Aprender'}
function show(v){sNorm();if(v==='files'){show('listening');try{exlSub('cur')}catch(e){}return}if(document.body.classList.contains('cine')&&v!=='study')document.body.classList.remove('cine');
  if(v==='study'&&!cur)v='search';
  const sec=v==='listening'?'reading':v==='test'?'pt':v,grp=v==='menu'?window._mg:navGrp(v),lis=navMod(v)==='study';
  ['menu','home','search','study','reading','writing','learn','progress','favs','vocab','settings','files','vhist','pt','use','speak','mio'].forEach(x=>$('v-'+x).classList.toggle('hide',x!==sec));
  document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('on',b.dataset.v===grp));navSub(v);
  if(lis)renderVbar(v);
  if(v==='files')renderFiles();
  if(v==='vhist')renderVHist();
  if(v==='favs')renderFavs();
  {const _wp=S.wr.path?S.wr.level:null,_rp=S.rd.story&&S.rd.story.path?S.rd.level:null;S.wr.level=S.rd.level=S.level;syncLevels();if(_wp){S.wr.level=_wp;try{$('w-level').value=_wp}catch(e){}}if(_rp)S.rd.level=_rp}
  window._sec=sec;window._v=v;$('v-reading').dataset.sk=v==='listening'?'listening':'reading';
  if(sec==='reading'){renderReading();exSub(v==='listening'?'listen':'read');if(v==='reading')rdView(S.rdview||'main')}
  if(v==='progress'){renderProfile();renderProgress();pTab(window._ptab||'res')}
  if(v==='home')renderHome();
  if(v==='mio')mioDraw();
  if(v==='menu')mnDraw();
  if(v==='use')renderUse();
  if(v==='speak')renderSpeak();else if(typeof SP!=='undefined'&&SP.x)spQuit();
  if(v==='test')renderTestTab();else if(typeof PT!=='undefined'&&PT.au){try{PT.au.pause()}catch(e){}}
  if(v==='learn')renderLearn();
  if(v!=='learn'&&v!=='vocab')gStopAudio();
  if(v==='search'){renderSChips();$('s-dur').value=S.sdur||'all'}
  try{window.scrollTo({top:0})}catch(e){}
  if(sec!=='reading'){ttsStop();ltPause()}
  if(v==='writing')renderWr();
  if(v==='vocab')renderVocab();
  if(v==='settings')fillSettings();
  if(v!=='study'&&cur)pauseP();
}
function updHdr(){const s=S.stats;$('hdr').innerHTML='<span title="Racha">🔥 '+s.streak+'</span><span title="XP">⚡ '+s.xp+'</span>'}


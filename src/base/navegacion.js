/* ===================== 3. NAVEGACIÓN ===================== */
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>show(b.dataset.v));
/* tres grupos: Output (producir), Input (recibir) y Use of English. Cada grupo abre lo último que usaste y arriba deja cambiar de apartado.
   Los nombres viejos ('hub', 'pt') siguen valiendo: grpTo los traduce */
const NAVG={output:{writing:['pen','Writing'],speak:['mic','Speaking']},input:{study:['head','Listening'],reading:['book','Reading']},english:{use:['check','Práctica'],learn:['cap','Gramática'],vocab:['cards','Vocabulario'],test:['spark','Test de nivel']}};
const NAV_EN=['speak','use','test'];
const navMod=v=>({search:'study',files:'study',vhist:'study',listening:'study',favs:'study',pt:'test'})[v]||v,navGrp=v=>Object.keys(NAVG).find(g=>NAVG[g][navMod(v)])||v;
const navL=g=>Object.keys(NAVG[g]).filter(m=>TL()==='en'||!NAV_EN.includes(m));
/* cada grupo abre un menú con todas sus opciones; dentro de una opción solo queda «Volver» */
const MNU={output:{writing:[['free','✍','Escribir libre','Tu propio tema, con corrección'],['path','🎯','Textos por nivel','Patrones, tareas y examen final'],['pat','🧩','Patrones','Cómo se arma cada tipo de texto','en'],['wvo','📚','Vocabulario para escribir','Palabras y expresiones de tu nivel','en'],['tar','🎯','Tareas con nota','Correos, ensayos, historias y reseñas','en'],['ref','⚡','Ejercicios cortos','Unir ideas, abrir y cerrar','en'],['men','✉','Mensajes reales','WhatsApp, correos y reclamos','en'],['dia','📖','Mi diario','De 3 a 5 frases al día, sin nota','en'],['wex','🎓','Examen final','Un texto sin ayuda para aprobar tu nivel','en'],['esq','💬','Conversaciones','Chatea con la IA en una situación real','en'],['saved','⭐','Guardados','Lo que marcaste para volver'],['prog','📊','Mi progreso','Si vas mejorando y en qué fallas']],
  speak:[['sha','🎧','Shadowing','Podcasts cortos: escuchas, repites y hablas encima','en'],['esq','🎙','Mi ciclo','Estructuras, temas y conversaciones'],['rst','⏱','Resistencia','Habla cada vez más tiempo sin parar'],['frs','🗣','Dilo tú','Palabras, frases y sonidos: dilo y mira qué se te entendió','en'],['img','🖼','Describe una imagen','Compara dos escenas durante un minuto','en'],['lib','💬','Conversación libre','Habla de lo que quieras'],['ret','🏆','Reto','Comprueba si puedes pasar de nivel'],['exa','🎓','Examen','Prepara tu examen del Británico'],['saved','⭐','Guardados','Lo que marcaste para volver'],['prog','📊','Mi progreso','Si vas mejorando y en qué fallas']]},
 input:{study:[['search','🔎','YouTube','Videos con subtítulos y traducción'],['path','🎯','Ruta de Listening','Audios de tu nivel con preguntas'],['listening','🎧','Tus audios','Sube uno o créalo con IA'],['oid','👂','Oído fino','Lo que se junta y desaparece al hablar','en'],['not','📒','Completa las notas','Escribe lo que falta mientras oyes','en'],['qui','👥','¿Quién lo dijo?','Cuatro personas, cinco ideas','en'],['dic','✏','Dictado','Escribe la frase que oyes','en'],['ace','🌎','Acentos','Estados Unidos, Reino Unido y más','en'],['llc','🏆','Prueba de nivel','Dos escuchas, como en un examen','en'],['vhist','🕘','Historial','Lo último que viste'],['saved','⭐','Guardados','Lo que marcaste para volver'],['prog','📊','Mi progreso','Si vas mejorando y en qué fallas']],
  reading:[['path','🎯','Ruta de lectura','Textos de tu nivel con preguntas'],['main','✨','Trae tu texto','Pégalo o créalo con IA'],['his','📖','Historias','Por capítulos y sin examen','en'],['tru','💡','Trucos para leer mejor','16 estrategias con práctica','en'],['gap','🧩','Pon la frase que falta','Textos con frases quitadas','en'],['mat','👥','¿Quién lo dice?','Relaciona textos con preguntas','en'],['voc','📚','Palabras del texto','Las de las historias que lees','en'],['vel','⏱','Mi velocidad','Cuántas palabras lees por minuto','en'],['rlc','🏆','Prueba de nivel','Un texto sin ayuda','en'],['saved','⭐','Guardados','Lo que marcaste para volver'],['prog','📊','Mi progreso','Si vas mejorando y en qué fallas']]},
 english:{use:[['use','✏','Práctica por temas','Cada tipo de pregunta de tu nivel'],['err','🔧','Mis errores','Practica con tus propias frases']],test:[['test','🧭','Test de nivel','Mide tus habilidades una por una']],
  learn:[['cero','🎯','Desde cero','Empieza aquí si no sabes nada: letras, sonidos, palabras y frases','en'],['lv','🎓','Clases por nivel','Todas las clases y sus exámenes'],['rev','🔁','Repaso','Lo que fallaste vuelve aquí'],['cal','📈','Progreso','Tu calendario y tus temas'],['chu','📒','Chuletas','Listas completas: días, verbos, conectores…','en']],
  vocab:[['cls','📒','Mis clases','Lo que ves con tu profesor','en'],['fig','🖼','Palabras con imagen','Mira el dibujo, escucha y recuerda','en'],['words','📚','Palabras','Las que guardaste'],['phrases','💬','Frases','Las que guardaste'],['pv','🧩','Phrasal verbs','Todos explicados, y añade los tuyos','en'],['review','🔁','Repasar','Las que toca repasar hoy'],['games','🎮','Juegos','Practica jugando'],['tutor','🤖','Tutor','Pregúntale a la IA']]}};
const MN_T={output:'Hablar y escribir',input:'Escuchar y leer',english:'Gramática y palabras'},mnT=g=>g==='english'&&TL()!=='en'?'Aprender':MN_T[g];
function mnGo(m,k){const en=window._mg;if(EJ.D[k]&&k!=='path')return ejOpen(k);if(k==='rlc'||k==='llc')return mzLc(m);
  {const w={pat:'pat',wvo:'voc',tar:'tar',ref:'ref',wex:'tar'}[k];if(m==='writing')WTM=w?1:0;if(m==='writing'&&w){S.wrv='path';show('writing');wrView('path');wtGo(w);window._mg=en;return}}if((k==='saved'||k==='prog')&&MIO_SK[m])return mioOpen(MIO_SK[m],k);if(m==='writing'){if(k==='saved0')k='saved';S.wrv=k;if(k==='path')WT='';show('writing');wrView(k)}else if(m==='speak'){SP.v='home';SP.so=0;spS().tab=k;show('speak')}
  else if(m==='study'){if(k==='search'||k==='path'){S.lsview=k;show('search');lsView(k)}else show(k)}else if(m==='reading'){S.rdview=k;show('reading');if(k==='main')rdLector();else rdView(k)}
  else if(m==='use'){UE.back=0;UE.v=k==='err'?'err':'home';UE.r=null;if(k==='err'){ER.v='home';ER.r=null}show('use')}else if(m==='test')show('test');else if(m==='learn'){const g=lxS();g.tab=k;g.fold=null;LX=null;CR=null;show('learn')}else if(m==='vocab'){vtab=k;show('vocab');setVtab(k)}window._mg=en}
/* menú de las cuatro habilidades: lo de hoy, cuatro bloques iguales y lo secundario al pie */
const mnMs=g=>{const M=Object.keys(MNU[g]),k=window._ms&&window._ms[g];return M.includes(k)?k:M[0]};
function mnTab(g,m){(window._ms=window._ms||{})[g]=m;mnDraw()}
function mnDraw(){const g=window._mg||'output',e=$('mnv'),en=TL()==='en',L=navL(g),card=(m,x)=>{const n=x[0]==='saved'&&MIO_SK[m]?mioN(MIO_SK[m]):m==='vocab'?{words:Object.keys(S.vocab||{}).length,phrases:(S.phrases||[]).length}[x[0]]:0,p=en&&(mtPill(m,x[0])||EJ.D[x[0]]&&EJ.D[x[0]].st&&EJ.D[x[0]].st())||'';
    return '<button class="mz-r" data-sk="'+mnSk(m,x[0])+'" onclick="mnGo(\''+m+'\',\''+x[0]+'\')"><span class="ue-ic">'+x[1]+'</span><span class="ue-tx"><b>'+x[2]+'</b><small>'+(!en&&x[5]||x[3])+'</small></span>'+(n?'<span class="ue-p">'+n+'</span>':p?'<span class="ue-p">'+p+'</span>':'')+'</button>'};
  if(g==='english'){e.innerHTML='<h2>'+mnT(g)+'</h2>'+mnBlocks(card,L,en);return}
  const m=L.includes(mnMs(g))?mnMs(g):L[0],I=k=>(MNU[g][m]||[]).find(x=>x[0]===k&&(x[4]!=='en'||en)),h=en?mzHoy(m):null,B=en?MZ[m]:{G:MNU[g][m].filter(x=>x[4]!=='en'&&!['saved','prog','vhist'].includes(x[0])).map(x=>x[0])};
  e.innerHTML='<h2>'+mnT(g)+'</h2>'+(L.length>1?'<div class="mz-t" role="group" aria-label="Habilidad">'+L.map(k=>'<button data-sk="'+mnSk(k)+'" aria-pressed="'+(k===m)+'" onclick="mnTab(\''+g+'\',\''+k+'\')">'+ic(NAVG[g][k][0],20)+NAVG[g][k][1]+'</button>').join('')+'</div>':'')+
   '<div data-sk="'+mnSk(m)+'" class="mz">'+(m==='study'&&cur?'<button class="mz-v" onclick="show(\'study\')">▶ Volver al video<small>'+esc(cur.title||'')+'</small></button>':'')+
   (h?'<button class="mz-h" onclick="mzGo(\''+m+'\')"><span class="mz-i">'+ic(NAVG[g][m][0],30)+'</span><span class="grow"><small>Para hoy</small><b>'+esc(h.t)+'</b><span>'+esc(h.s)+'</span></span><span class="mz-g">Empezar</span></button>':'')+
   (en?mtBar(m):'')+'<div class="mz-b">'+Object.keys(B).map(k=>{const H=B[k].map(I).filter(Boolean).map(x=>card(m,x)).join('');return H?'<section>'+(en?'<h3>'+MZ_N[k]+'</h3>':'')+H+'</section>':''}).join('')+'</div>'+
   (en?'<button class="mz-4" onclick="ejOpen(\'c4\')"><b>Un texto, cuatro pasos</b><span>Léelo, escúchalo, cuéntalo y escríbelo</span></button>':'')+
   '<div class="mz-f">'+MZ_F[m].map(I).filter(Boolean).map(x=>{const n=x[0]==='saved'&&MIO_SK[m]?mioN(MIO_SK[m]):0;return '<button data-k="'+x[0]+'" onclick="mnGo(\''+m+'\',\''+x[0]+'\')">'+x[1]+' '+x[2]+(n?' ('+n+')':'')+'</button>'}).join('')+'</div></div>'}
/* prueba de nivel: el siguiente texto o audio sin aprobar */
async function mzLc(m){const rd=m==='reading';mnGo(m,'path');try{const D=rd?await rmLoad():await lmLoad(),lv=rd?(RM_LV.includes(S.level)?S.level:'A1'):lmLv(),P=(rd?rmS():lmS()).p,A=((rd?RM.d:LMX.d)||D).levels[lv],t=A.find(t=>!((P[t.id]||{}).l||{}).ok)||A[0];rd?rmOpen(t.id,'l'):lmOpen(t.id,'l')}catch(e){toast('No se pudo cargar. Revisa tu conexión.')}}
/* Use of English: un bloque con título por cada cosa. En la PC van en 4 columnas verticales; cada lista interior es una columna */
const MN_B=[[['Práctica','use',['use','err']],['Test','test',['test']]],[['Gramática','learn',['cero','lv','chu','rev','cal']]],[['Vocabulario','vocab',['fig','words','phrases','pv','review']]],[['Mis clases','vocab',['cls']],['Juegos','vocab',['games']],['Tutor','vocab',['tutor']]]];
function mnBlocks(card,L,en){return '<div class="mn-bk">'+MN_B.map(C=>{const h=C.map(([t,m,K])=>{const H=(L.includes(m)?MNU.english[m]:[]).filter(x=>K.includes(x[0])&&(x[4]!=='en'||en)).map(x=>card(m,x)).join('');return H?'<section data-sk="'+mnSk(m,K[0])+'"><h3 class="ue-h">'+t+'</h3><div class="mz-l">'+H+'</div></section>':''}).join('');return h?'<div class="mn-col">'+h+'</div>':''}).join('')+'</div>'}
/* de qué apartado es cada opción: de ahí sale su color */
function mnSk(m,k){return m==='speak'?'speaking':m==='study'?'listening':m==='use'?'practice':m==='learn'?'grammar':m==='vocab'?{cls:'clases',games:'games',tutor:'tutor'}[k]||'vocab':m}
function grpTo(v){if(v==='hub')v='english';if(v==='pt')return 'test';if(!NAVG[v])return v;window._mg=v;return 'menu'}
function navSub(v){if(navMod(v)!=='speak')document.body.classList.remove('sprun');const t=document.querySelector('.tab[data-v="english"] .nvl');if(t)t.textContent=TL()==='en'?'Gramática':'Aprender'}
function show(v){sNorm();if(v==='files'){show('listening');try{exlSub('cur')}catch(e){}return}if(document.body.classList.contains('cine')&&v!=='study')document.body.classList.remove('cine');
  if(v==='study'&&!cur)v='search';
  const sec=v==='listening'?'reading':v==='test'?'pt':v,grp=v==='menu'||v==='ej'?window._mg:navGrp(v),lis=navMod(v)==='study';
  ['menu','home','search','study','reading','writing','learn','progress','favs','vocab','settings','files','vhist','pt','use','speak','mio','ej'].forEach(x=>$('v-'+x).classList.toggle('hide',x!==sec));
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
  if(v==='ej')ejDraw();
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


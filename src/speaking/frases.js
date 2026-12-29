/* ===================== SPEAKING · REPETIR FRASES: escucha, dilas y mira qué se entendió ===================== */
/* 6 frases por nivel, de fácil a difícil. Son fijas: no cambian ni gastan IA. */
const FRS_LV=['A1','A2','B1','B2','C1','C2'];
const FRS={
A1:[['Hello, my name is Ana.','Hola, me llamo Ana.'],['I am from Peru.','Soy de Perú.'],['I like dogs.','Me gustan los perros.'],['This is my house.','Esta es mi casa.'],['I have two cats.','Tengo dos gatos.'],['Thank you very much.','Muchas gracias.']],
A2:[['I usually get up at seven.','Normalmente me levanto a las siete.'],['Can you help me, please?','¿Me ayudas, por favor?'],['We went to the park yesterday.','Ayer fuimos al parque.'],['It is raining, so I am staying home.','Llueve, así que me quedo en casa.'],['I have never been to London.','Nunca he estado en Londres.'],['She is taller than her brother.','Ella es más alta que su hermano.']],
B1:[['I have been learning English for two years.','Llevo dos años aprendiendo inglés.'],['If I had more time, I would travel more.','Si tuviera más tiempo, viajaría más.'],['The meeting was moved to next week.','La reunión se pasó para la próxima semana.'],['I am used to waking up early.','Estoy acostumbrado a levantarme temprano.'],['She asked me where I had bought my bag.','Me preguntó dónde había comprado mi bolso.'],['Despite the rain, we enjoyed the trip.','A pesar de la lluvia, disfrutamos el viaje.']],
B2:[['Had I known about the delay, I would have left earlier.','Si lo hubiera sabido del retraso, habría salido antes.'],['The results, which surprised everyone, came out yesterday.','Los resultados, que sorprendieron a todos, salieron ayer.'],['I would rather you did not mention it to her.','Preferiría que no se lo mencionaras.'],['They are said to have finished the project early.','Dicen que terminaron el proyecto antes de tiempo.'],['Not only did he apologise, but he also offered to help.','No solo se disculpó, sino que también ofreció ayudar.'],['Unless we act now, the problem will get worse.','A menos que actuemos ya, el problema empeorará.']],
C1:[['The more I think about it, the less convinced I become.','Cuanto más lo pienso, menos convencido estoy.'],['It is high time we rethought our whole approach.','Ya es hora de que repensemos todo nuestro enfoque.'],['Scarcely had she sat down when the phone rang.','Apenas se había sentado cuando sonó el teléfono.'],['Her argument hinges on a few questionable assumptions.','Su argumento depende de unas pocas suposiciones cuestionables.'],['Far from being a setback, the failure proved instructive.','Lejos de ser un revés, el fracaso resultó instructivo.'],['Whichever option we choose, someone is bound to object.','Elijamos la opción que elijamos, alguien va a protestar.']],
C2:[['Notwithstanding the mounting evidence, the committee remained unpersuaded.','Pese a las pruebas crecientes, el comité siguió sin convencerse.'],['The ramifications of that decision are only now becoming apparent.','Las consecuencias de esa decisión apenas ahora se hacen visibles.'],['He has a propensity for overcomplicating even the simplest matters.','Tiene la tendencia a complicar incluso los asuntos más sencillos.'],['Had the government acted sooner, the crisis might have been averted.','Si el gobierno hubiera actuado antes, la crisis quizá se habría evitado.'],['Such is the ubiquity of the technology that few people question it.','Tan omnipresente es la tecnología que pocos la cuestionan.'],['Her reticence betrayed profound anxiety rather than indifference.','Su reserva delataba una profunda ansiedad, no indiferencia.']]
};
const FRS_ST=()=>{const s=spS();s.frs=s.frs&&typeof s.frs==='object'?s.frs:{};s.frs.lv=FRS_LV.includes(s.frs.lv)?s.frs.lv:(FRS_LV.includes(S.level)?S.level:'A1');s.frs.best=s.frs.best||{};return s.frs};
const FRS_K=(lv,i)=>lv+':'+i;
const FRS_RUN={on:null,i:0,f:null};
function frsHome(){const F=FRS_ST(),lv=F.lv,L=FRS[lv];
  const done=L.filter((_,i)=>F.best[FRS_K(lv,i)]>=60).length;
  let h='<div class="frs"><div class="frs-lv" role="group" aria-label="Nivel">'+FRS_LV.map(l=>'<button class="'+(l===lv?'on':'')+'" aria-pressed="'+(l===lv)+'" onclick="frsLv(\''+l+'\')">'+l+'</button>').join('')+'</div>'
   +'<p class="msg">Nivel '+lv+': '+done+' de '+L.length+' frases bien dichas (60 % o más). Empieza por la 1.</p><ol class="frs-l">';
  L.forEach((x,i)=>{const b=F.best[FRS_K(lv,i)];h+='<li><button class="frs-it'+(b>=60?' ok':'')+'" onclick="frsOpen('+i+')"><span class="frs-n">'+(i+1)+'</span><span class="frs-tx"><b lang="en-GB">'+esc(x[0])+'</b><small>'+esc(x[1])+'</small></span><span class="frs-p">'+(b==null?'—':b+' %')+'</span></button></li>'});
  return h+'</ol></div>'}
function frsLv(l){FRS_ST().lv=l;save();renderSpeak()}
function frsOpen(i){const F=FRS_ST();FRS_RUN.on=F.lv;FRS_RUN.i=i;FRS_RUN.f=null;renderSpeak();setTimeout(()=>{try{say(FRS[F.lv][i][0])}catch(e){}},200)}
function frsExit(){try{stopSay()}catch(e){}frsStop();FRS_RUN.on=null;renderSpeak()}
function frsStop(){if(FRS_RUN.rc){const r=FRS_RUN.rc;FRS_RUN.rc=null;try{r.abort()}catch(e){}}}
function frsRun(){const lv=FRS_RUN.on,i=FRS_RUN.i,L=FRS[lv],q=L[i],f=FRS_RUN.f,last=i===L.length-1;
  let h='<div class="frs"><div class="frs-top"><button onclick="frsExit()">← Frases</button><span class="msg">Nivel '+lv+' · '+(i+1)+' de '+L.length+'</span></div>'
   +'<div class="frs-card"><p class="frs-q" lang="en-GB">'+(f&&f.html?f.html:esc(q[0]))+'</p><p class="msg">'+esc(q[1])+'</p>'
   +'<p class="frs-h" id="frs-h" aria-live="polite">'+(f?(f.pct>=85?'Se entendió todo.':f.pct>=60?'Se entendió casi todo. En rojo, lo que no se oyó claro.':'En rojo, lo que no se oyó claro. Escúchala y prueba otra vez.'):(SR?'Escucha, toca el micrófono y repítela.':'Escucha y repítela en voz alta.'))+'</p></div>'
   +'<div class="frs-b"><button onclick="say(FRS[FRS_RUN.on][FRS_RUN.i][0])">🔊 Escuchar</button><button onclick="say(FRS[FRS_RUN.on][FRS_RUN.i][0],.6)">🐢 Lento</button>';
  if(f) h+=(SR?'<button onclick="frsMic()" id="frs-mc">🎙 Otra vez</button>':'')+'<button class="on frs-big" onclick="frsNext()">'+(last?'Terminar':'Siguiente frase')+'</button>';
  else h+=(SR?'<button class="on frs-big" onclick="frsMic()" id="frs-mc">🎙 Repetir la frase</button>':'')+'<button class="'+(SR?'':'on frs-big ')+'" onclick="frsSaid()">Ya la dije'+(SR?' sin micrófono':'')+'</button>';
  return h+'</div></div>'}
function frsSaid(){frsStop();FRS_RUN.f={pct:null,html:null};sfx('ok');renderSpeak()}
function frsMic(){if(FRS_RUN.rc){frsStop();return}
  const q=FRS[FRS_RUN.on][FRS_RUN.i][0];try{stopSay()}catch(e){}let t='';const r=FRS_RUN.rc=new SR();r.lang='en-GB';r.interimResults=true;
  r.onresult=e=>{t=[...e.results].map(z=>z[0].transcript).join(' ').trim();const h=$('frs-h');if(h)h.textContent=t};
  r.onerror=e=>{const h=$('frs-h');if(h&&h.isConnected)h.textContent=e.error==='not-allowed'?'El micrófono está bloqueado. Permítelo en el navegador o sigue sin él.':e.error==='no-speech'?'No se oyó nada. Acércate un poco y prueba otra vez.':'La voz no está disponible ahora. Puedes seguir sin micrófono.'};
  r.onend=()=>{if(FRS_RUN.rc!==r)return;FRS_RUN.rc=null;if(!FRS_RUN.on)return;if(!t){renderSpeak();return}
    const c=cmp(q.split(/\s+/),t.split(/\s+/));FRS_RUN.f=c;const F=FRS_ST(),k=FRS_K(FRS_RUN.on,FRS_RUN.i);F.best[k]=Math.max(F.best[k]||0,c.pct);save();sfx(c.pct>=60?'ok':'tap');renderSpeak()};
  try{r.start();const b=$('frs-mc');if(b){b.classList.add('rec');b.textContent='Te escucho…'}}catch(e){FRS_RUN.rc=null}}
function frsNext(){frsStop();try{stopSay()}catch(e){}const L=FRS[FRS_RUN.on];if(FRS_RUN.i>=L.length-1){FRS_RUN.on=null;FRS_RUN.f=null;renderSpeak();return}FRS_RUN.i++;FRS_RUN.f=null;renderSpeak();setTimeout(()=>{try{say(L[FRS_RUN.i][0])}catch(e){}},200)}

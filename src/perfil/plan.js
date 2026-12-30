/* ===================== PLAN DIARIO, RECORDATORIOS Y ESTADÍSTICAS SEMANALES ===================== */
const PL_VIEWS={reading:['📖','Reading (Ruta de lectura)',"show('reading');rdView('path')"],writing:['✍','Writing (Textos por nivel)',"show('writing');wrView('path')"],learn:['🎓','Clase de gramática',"show('learn')"],vocab:['🗂','Repaso de vocabulario',"show('vocab');setVtab('review')"],study:['🎧','Video con subtítulos y shadowing',"show('search')"],search:['🎧','Video con subtítulos y shadowing',"show('search')"]};
const PL_WEEK={1:['learn','vocab'],2:['reading','vocab'],3:['writing','vocab'],4:['study','reading'],5:['learn','writing'],6:['study','vocab'],0:['reading','writing']};
const PL_SKN={reading:'Reading',writing:'Writing',learn:'Clases',vocab:'Vocabulario',study:'Videos / audio',search:'Videos / audio'};
function plS(){S.plan=S.plan||{t:[],rem:{on:false,time:'20:00'},nt:{},ad:{}};S.plan.t=S.plan.t||[];S.plan.rem=S.plan.rem||{on:false,time:'20:00'};S.plan.nt=S.plan.nt||{};S.plan.ad=S.plan.ad||{};return S.plan}
function plAuto(k){const d=new Date(k+'T12:00:00'),L=PL_WEEK[d.getDay()]||['reading','vocab'],a=[];
  let due=0;try{due=dueItems().length}catch(e){}
  const done=v=>{const b=(S.daily[k]||{}).by||{};return (b[v]||0)>0||(plS().ad[k+v])};
  const week=plBy(7);
  L.forEach(v=>a.push({id:v,ic:PL_VIEWS[v][0],t:PL_VIEWS[v][1],go:PL_VIEWS[v][2],done:done(v)}));
  if(due>0&&k===dayKey()&&!L.includes('vocab'))a.unshift({id:'vocab',ic:'🗂',t:'Repasa '+due+' tarjeta'+(due>1?'s':'')+' pendientes',go:PL_VIEWS.vocab[2],done:done('vocab')});
  if(k===dayKey()){const neg=['reading','writing','learn'].filter(v=>!(week[v]>0)&&!L.includes(v))[0];if(neg)a.push({id:neg,ic:'⚠',t:'Llevas 7 días sin '+PL_SKN[neg]+': dale 10 minutos',go:PL_VIEWS[neg][2],done:done(neg)})}
  return a}
function plBy(n){const o={};for(let i=0;i<n;i++){const k=dayKey(Date.now()-i*864e5),b=(S.daily[k]||{}).by||{};Object.keys(b).forEach(x=>o[x]=(o[x]||0)+b[x])}return o}
function plTasks(k){const P=plS(),wd=new Date(k+'T12:00:00').getDay();return P.t.filter(x=>x.d===k||(x.rep&&x.d<=k&&new Date(x.d+'T12:00:00').getDay()===wd))}
function plIsDone(x,k){return x.rep?!!(x.dn&&x.dn[k]):!!x.done}
function plToggle(id,k){const x=plS().t.find(t=>t.id===id);if(!x)return;if(x.rep){x.dn=x.dn||{};x.dn[k]=!x.dn[k]}else x.done=!x.done;save();try{sfx('ok')}catch(e){}renderPlan();try{if(!$('v-home').classList.contains('hide'))renderHome()}catch(e){}}
function plDel(id){const P=plS();P.t=P.t.filter(t=>t.id!==id);save();renderPlan()}
function plAdd(){const tx=$('pl-txt').value.trim(),d=$('pl-day').value||dayKey(),t=$('pl-time').value||'',rep=$('pl-rep').checked;if(!tx){toast('Escribe la tarea');return}
  plS().t.push({id:'p'+Date.now(),d,t,txt:tx,rep:rep?1:0});S.plSel=d;save();toast('📅 Tarea agregada');renderPlan();plNotifTick(true)}
function plAutoDone(k,v){const P=plS();P.ad[k+v]=!P.ad[k+v];save();renderPlan()}
function plWeekStats(){const cur=[],prev=[];for(let i=0;i<7;i++){cur.push(dayKey(Date.now()-i*864e5));prev.push(dayKey(Date.now()-(i+7)*864e5))}
  const sum=ks=>{let sec=0,xp=0,n=0,act=0,goalD=0,best=0;ks.forEach(k=>{const d=S.daily[k]||{};sec+=d.sec||0;xp+=d.xp||0;n+=d.n||0;if((d.sec||0)>=60||(d.xp||0)>0)act++;if((d.sec||0)>=(S.goal||10)*60)goalD++;best=Math.max(best,Math.round((d.sec||0)/60))});return{min:Math.round(sec/60),xp,n,act,goalD,best}};
  return{c:sum(cur),p:sum(prev),by:plBy(7)}}
function plAdvice(W){const A=[],c=W.c,p=W.p,T=sgTime(7),N=sgActs(W.by),K=sgSks(),y=L=>L.length>1?L.slice(0,-1).join(', ')+' y '+L[L.length-1]:L[0],dn=c.act===1?'1 día':c.act+' días';
  if(c.act===0)return ['Esta semana aún no has practicado. Empieza hoy con algo corto de 10 minutos: lo importante es volver a la rutina.'];
  if(c.act>=6)A.push('Practicaste '+c.act+' de 7 días. Mantén el ritmo.');else if(c.act>=4)A.push('Buena constancia: '+c.act+' de 7 días. Intenta sumar un día más la próxima semana.');else A.push('Practicaste '+dn+'. Elige una hora fija: unos minutos cada día rinden más que una sesión larga.');
  const no=K.filter(k=>T[k]<60&&!N[k]),mk=K.slice().sort((a,b)=>T[b]-T[a]),sum=K.reduce((a,k)=>a+T[k],0);
  if(no.length&&no.length<K.length)A.push('Te falta practicar: '+y(no.map(k=>SG_NM[k]))+'. Empieza por '+SG_NM[no[0]]+' con 10 minutos.');else if(!no.length&&sum>=1200&&T[mk[0]]/sum>.5)A.push('Más de la mitad de tu tiempo fue '+SG_NM[mk[0]]+'. Dale 10 minutos a '+SG_NM[mk[mk.length-1]]+', lo que menos practicaste.');
  if(p.min>=10){const d=Math.round((c.min-p.min)/p.min*100);if(d>=10)A.push('Practicaste un '+d+' % más que la semana pasada.');else if(d<=-10)A.push('Practicaste un '+Math.abs(d)+' % menos que la semana pasada. Con 5 minutos más al día lo recuperas.')}
  if(c.goalD<3)A.push('Cumpliste tu meta diaria '+(c.goalD===1?'1 día':c.goalD?c.goalD+' días':'ningún día')+'. Si te cuesta, bájala a 5 minutos y súbela cuando sea un hábito.');
  return A}
function plSelDay(k){S.plSel=k;save();renderPlan()}
function renderPlan(){
  const el=$('plan');if(!el)return;const P=plS(),tk=dayKey(),sel=S.plSel||tk;
  const wd=['dom','lun','mar','mié','jue','vie','sáb'];let strip='';
  for(let i=-2;i<=4;i++){const t=Date.now()+i*864e5,k=dayKey(t),d=new Date(t),n=plTasks(k).length,a=((S.daily[k]||{}).sec>=60||(S.daily[k]||{}).xp>0);
    strip+='<button class="'+(k===sel?'on':'')+'" onclick="plSelDay(\''+k+'\')"><small>'+wd[d.getDay()]+'</small><b>'+d.getDate()+'</b><i>'+(a?'🔥':n?'•':'')+'</i></button>'}
  const au=plAuto(sel),us=plTasks(sel).sort((a,b)=>(a.t||'99').localeCompare(b.t||'99'));
  let h='<div class="sheet" style="margin-bottom:12px"><div class="al-head"><div class="grow"><h2>Mi plan</h2><p class="msg">Qué hacer cada día, tus tareas con hora y avisos.</p></div></div><div class="row seg plstrip">'+strip+'</div>';
  h+='<div class="sh" style="margin-top:10px">'+new Date(sel+'T12:00:00').toLocaleDateString('es',{weekday:'long',day:'numeric',month:'long'})+(sel===tk?' · hoy':'')+'</div><div class="msg" style="margin-bottom:4px">Recomendado para este día</div>';
  h+=au.map(x=>'<div class="row" style="margin:4px 0"><button class="'+(x.done?'on':'')+'" onclick="plAutoDone(\''+sel+'\',\''+x.id+'\')" title="Marcar como hecho">'+(x.done?'✔':'○')+'</button><span class="grow">'+x.ic+' '+esc(x.t)+'</span>'+(sel===tk?'<button onclick="'+x.go+'">Ir ›</button>':'')+'</div>').join('');
  h+='<div class="msg" style="margin:10px 0 4px">Mis tareas</div>'+(us.length?us.map(x=>'<div class="row" style="margin:4px 0"><button class="'+(plIsDone(x,sel)?'on':'')+'" onclick="plToggle(\''+x.id+'\',\''+sel+'\')">'+(plIsDone(x,sel)?'✔':'○')+'</button><span class="grow">'+(x.t?'<b>'+x.t+'</b> · ':'')+esc(x.txt)+(x.rep?' <small class="msg">(cada semana)</small>':'')+'</span><button onclick="plDel(\''+x.id+'\')" title="Borrar">🗑</button></div>').join(''):'<p class="msg">Nada programado. Agrega una abajo.</p>');
  h+='<div class="row" style="margin-top:10px;flex-wrap:wrap"><input id="pl-txt" class="al-in grow" style="min-width:160px" placeholder="Ej: Escribir la tarea 3 de Writing" maxlength="80"><input id="pl-day" type="date" value="'+sel+'"><input id="pl-time" type="time"><label class="msg" style="display:flex;gap:6px;align-items:center"><input id="pl-rep" type="checkbox"> cada semana</label><button class="on" onclick="plAdd()">＋ Agregar</button></div></div>';
  // recordatorios
  const nSup=('Notification' in window),perm=nSup?Notification.permission:'no';
  h+='<div class="sheet" style="margin-bottom:12px"><div class="sh">🔔 Recordatorios</div><div class="row"><label class="msg" style="display:flex;align-items:center;gap:8px"><span class="sw"><input type="checkbox" id="pl-rem" '+(P.rem.on?'checked':'')+' onchange="plRem()"><i></i></span> Aviso diario a las</label><input id="pl-rt" type="time" value="'+P.rem.time+'" onchange="plRem()"></div>'
   +'<p class="msg" style="margin-top:6px">'+(nSup?(perm==='granted'?'✔ Avisos del navegador activados (funcionan mientras la app esté abierta o instalada).':perm==='denied'?'Bloqueaste los avisos en el navegador; actívalos en los ajustes del sitio.':'<button onclick="plPerm()">Activar avisos del navegador</button>'):'Tu navegador no admite avisos.')+'</p>'
   +'<p class="msg">Para que te avisen aunque la app esté cerrada, añade el recordatorio a tu calendario del teléfono: <button onclick="plIcs()">📲 Descargar recordatorio diario (.ics)</button></p></div>';
  el.innerHTML=h;
  // semana
  const wk=$('pwk');if(wk)wk.innerHTML=sgWeek();
}
function plRem(){const P=plS();P.rem.on=$('pl-rem').checked;P.rem.time=$('pl-rt').value||'20:00';save();if(P.rem.on)plPerm(true);toast(P.rem.on?'🔔 Aviso diario a las '+P.rem.time:'Aviso desactivado')}
async function plPerm(silent){try{if(!('Notification' in window))return;if(Notification.permission==='default')await Notification.requestPermission();if(!silent)renderPlan()}catch(e){}}
function plIcs(){const P=plS(),[hh,mm]=(P.rem.time||'20:00').split(':'),pad=n=>String(n).padStart(2,'0'),d=new Date(),dt=d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate());
  const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//ShadowFlow//ES','BEGIN:VEVENT','UID:shadowflow-daily@shadowflow','DTSTAMP:'+dt+'T000000Z','DTSTART:'+dt+'T'+hh+mm+'00','DURATION:PT15M','RRULE:FREQ=DAILY','SUMMARY:Replay Me: tu práctica de hoy','DESCRIPTION:Abre ShadowFlow y haz tu plan del día (10 minutos bastan).','BEGIN:VALARM','TRIGGER:PT0M','ACTION:DISPLAY','DESCRIPTION:Replay Me: tu práctica de hoy','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.download='shadowflow-recordatorio.ics';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);toast('Abre el archivo para añadirlo a tu calendario')}
function plNotify(title,body){try{if('Notification' in window&&Notification.permission==='granted'){if(navigator.serviceWorker&&navigator.serviceWorker.ready)navigator.serviceWorker.ready.then(r=>r.showNotification(title,{body,icon:'icon-192.png',tag:'sf-'+title})).catch(()=>new Notification(title,{body}));else new Notification(title,{body})}else toast('🔔 '+title+' — '+body)}catch(e){}}
function plNotifTick(){try{const P=plS(),now=new Date(),k=dayKey(),hm=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
  if(P.rem.on&&hm>=P.rem.time&&P.nt['d'+k]!==1){P.nt['d'+k]=1;const au=plAuto(k).filter(x=>!x.done),us=plTasks(k).filter(x=>!plIsDone(x,k));const n=au.length+us.length,v=TL()==='en'&&typeof vxDue==='function'&&PV.d?vxDue().length:0;if(v)plNotify('Replay Me · toca repasar','Tienes '+v+(v===1?' phrasal verb':' phrasal verbs')+' por repasar hoy.');else if(n)plNotify('Replay Me · tu práctica de hoy','Te quedan '+n+' cosas: '+(us[0]?us[0].txt:au[0].t));else plNotify('Replay Me','¡Hoy ya cumpliste tu plan! 🎉');save()}
  plTasks(k).forEach(x=>{if(x.t&&!plIsDone(x,k)&&hm>=x.t&&P.nt[x.id+k]!==1){P.nt[x.id+k]=1;plNotify('📅 '+x.t,x.txt);save()}});
  const ks=Object.keys(P.nt);if(ks.length>200){ks.slice(0,100).forEach(q=>delete P.nt[q])}}catch(e){}}
setInterval(plNotifTick,30000);setTimeout(()=>{plNotifTick();try{const P=plS(),k=dayKey();if(!P.nt['o'+k]&&S.onboarded){P.nt['o'+k]=1;const n=plAuto(k).filter(x=>!x.done).length+plTasks(k).filter(x=>!plIsDone(x,k)).length;if(n&&plTasks(k).length)toast('📅 Hoy tienes '+plTasks(k).length+(plTasks(k).length>1?' tareas tuyas':' tarea tuya')+' en el plan');save()}}catch(e){}},9000);



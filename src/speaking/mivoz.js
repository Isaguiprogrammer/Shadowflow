
/* ===================== MI VOZ (antes y hoy) y RETO A UN AMIGO ===================== */
/* La grabación se queda en este aparato (IndexedDB). En S solo va la lista. */
const MV={rec:null,au:null};
const mvList=()=>(Array.isArray(S.mv)?S.mv:[]).filter(x=>x&&x.tl===TL()).sort((a,b)=>a.ts-b.ts);
SF_MERGE.push((m,cl,lo)=>{const all=[].concat((cl&&cl.mv)||[],(lo&&lo.mv)||[]);if(all.length)m.mv=[...new Map(all.map(x=>[x.id,x])).values()]});
async function mvAdd(blob,t){const ts=Date.now(),id='mv:'+ts;await idbReady;if(!IDB.ok)throw new Error('sin almacén');await idbPut('blob',id,blob);S.mv=(Array.isArray(S.mv)?S.mv:[]).concat({id,ts,t,tl:TL()});save()}
/* la frase de la bienvenida es la primera grabación */
function mvFirst(blob,t){if(!mvList().length)mvAdd(blob,t).catch(()=>{})}
const mvPhrase=()=>{const L=mvList();return L.length?L[0].t:(TL()==='en'?(FRS[FRS_LV.includes(S.level)?S.level:'A1'][0][0]):'')};
async function mvRec(){if(MV.rec){MV.rec.stop();return}
  let st;try{st=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){toast('No pude usar el micrófono. Revisa el permiso del navegador.');return}
  const ch=[],t=mvPhrase();let m;try{m=new MediaRecorder(st)}catch(e){st.getTracks().forEach(x=>x.stop());toast('Este navegador no puede grabar.');return}
  MV.rec=m;m.ondataavailable=e=>{if(e.data.size)ch.push(e.data)};
  const tm=setTimeout(()=>{if(m.state!=='inactive')m.stop()},12000);
  m.onstop=async()=>{clearTimeout(tm);st.getTracks().forEach(x=>x.stop());MV.rec=null;if(ch.length)try{await mvAdd(new Blob(ch,{type:m.mimeType||'audio/webm'}),t);toast('Grabación guardada en este aparato')}catch(e){toast('No se pudo guardar la grabación.')}sfExtra()};
  m.start();sfExtra()}
async function mvPlay(id){try{if(MV.au)MV.au.pause();const b=await idbGet('blob',id);if(!b){toast('Ese audio está en otro aparato.');return}const u=URL.createObjectURL(b),a=MV.au=new Audio(u);a.volume=vol();a.onended=()=>URL.revokeObjectURL(u);await a.play()}catch(e){toast('No se pudo reproducir.')}}
function mvCard(){if(!window.MediaRecorder||!navigator.mediaDevices||!mvPhrase())return '';
  const L=mvList(),a=L[0],z=L[L.length-1],day=x=>new Date(x.ts).toLocaleDateString('es-PE',{day:'numeric',month:'short'}),two=L.length>1;
  const msg=!a?'Graba esta frase hoy. En unos días la repites y escuchas cuánto cambiaste.':!two&&dayKey()===dayKey(new Date(a.ts))?'Tu primera grabación está guardada. Vuelve en unos días y compárate.':two?'Escucha tu primera vez y la última.':'Ya pasaron unos días. Dila otra vez.';
  return '<section class="sf-mv"><h3>Escúchate</h3><p class="msg">'+msg+'</p><p class="sf-q" lang="'+(TL()==='en'?'en-GB':TL())+'">'+esc(mvPhrase())+'</p><div class="sf-b">'+
    (a?'<button onclick="mvPlay(\''+a.id+'\')">▶ Antes · '+day(a)+'</button>':'')+(two?'<button onclick="mvPlay(\''+z.id+'\')">▶ Ahora · '+day(z)+'</button>':'')+
    '<button class="'+(MV.rec?'rec':'on')+'" onclick="mvRec()">'+(MV.rec?'■ Parar':a?'🎙 Grabar otra vez':'🎙 Grabarme')+'</button></div></section>'}
/* ---- reto a un amigo: viaja en el enlace, sin servidor ---- */
const RT_K='sf_reto';
try{const q=new URLSearchParams(location.search),m=/^(A1|A2|B1|B2|C1|C2)\.([0-5])\.(\d{1,3})$/.exec(q.get('reto')||'');
  if(m){localStorage.setItem(RT_K,JSON.stringify({lv:m[1],i:+m[2],p:Math.min(100,+m[3])}));history.replaceState(null,'',location.pathname+location.hash)}}catch(e){}
const rtGet=()=>{try{const r=JSON.parse(localStorage.getItem(RT_K));return r&&FRS[r.lv]&&FRS[r.lv][r.i]?r:null}catch(e){return null}};
function rtDrop(){try{localStorage.removeItem(RT_K)}catch(e){}sfExtra()}
function rtCard(){const r=rtGet();if(!r||TL()!=='en')return '';return '<section class="sf-mv sf-rt"><h3>Un amigo te retó</h3><p class="msg">Di esta frase. A tu amigo se le entendió el '+(+r.p)+' %.</p><p class="sf-q" lang="en-GB">'+esc(FRS[r.lv][r.i][0])+'</p><div class="sf-b"><button class="on" onclick="rtGo()">Aceptar el reto</button><button onclick="rtDrop()">Ahora no</button></div></section>'}
async function rtGo(){const r=rtGet();if(!r)return;rtDrop();FRS_ST().lv=r.lv;await spLoad();show('speak');mnGo('speak','frs');frsOpen(r.i)}
async function rtShare(){const lv=FRS_RUN.on,i=FRS_RUN.i,p=FRS_RUN.f&&FRS_RUN.f.pct;if(!lv||p==null)return;
  const url=location.origin+location.pathname+'?reto='+lv+'.'+i+'.'+p,text='Dije «'+FRS[lv][i][0]+'» y se me entendió el '+p+' %. ¿Me ganas?';
  try{if(navigator.share){await navigator.share({title:'Reto de Replay Me',text,url});return}}catch(e){if(e&&e.name==='AbortError')return}
  window.open('https://wa.me/?text='+encodeURIComponent(text+' '+url),'_blank','noopener')}
{const _f=frsRun;frsRun=function(){let h=_f.apply(this,arguments);const f=FRS_RUN.f;if(f&&f.pct!=null)h=h.replace(/<\/div><\/div>$/,'<button class="sf-share" onclick="rtShare()">Retar a un amigo</button></div></div>');return h}}
/* ---- las dos tarjetas en Inicio ---- */
function sfExtra(){const el=$('home');if(!el)return;el.querySelectorAll('.sf-mv').forEach(x=>x.remove());if(!el.querySelector('.ms')||!S.onboarded)return;
  const r=rtCard(),m=mvCard();if(r)el.insertAdjacentHTML('afterbegin',r);if(m)el.insertAdjacentHTML('beforeend',m)}
{const _h=renderHome;renderHome=function(){const r=_h.apply(this,arguments);try{sfExtra()}catch(e){console.warn('inicio extra',e)}return r}}

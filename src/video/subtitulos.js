/* ===================== 6. SUBTÍTULOS, SINCRONÍA Y RENDER ===================== */
let chunks=[],pickSync=false;
function setSubs(arr){
  try{libQueue(uniqWords((arr||[]).slice(0,200).map(x=>x.t).join(' ')).slice(0,300))}catch(e){}
  subs=arr.map(x=>({s0:x.s,e0:x.e,s:x.s,e:x.e,t:x.t,est:x.est,w:x.w,a:x.a}));
  act=-1;paceSet();applyOff();buildChunks();render();try{preUI()}catch(e){}
}
function applyOff(){
  const o=(cur&&S.off[cur.id])||0,sc=(cur&&S.tscale[cur.id])||1;
  subs.forEach(x=>{if(x.s0!=null){x.s=x.s0*sc+o;x.e=x.e0*sc+o}});
  const t=(o>=0?'+':'')+o.toFixed(1)+'s';
  $('offlabel').textContent=t+(sc!==1?' ×'+sc.toFixed(2):'');const o2=$('offlabel2');if(o2)o2.textContent=t;const sl=$('scalelabel');if(sl)sl.textContent='×'+sc.toFixed(2);
}
function setOff(o){if(!cur)return;S.off[cur.id]=Math.round(o*10)/10;save();applyOff()}
function nudge(d){setOff((S.off[cur.id]||0)+d)}
const REACT=0.35;
function pickSyncStart(){if(!subs.length||subs[0].s0==null){toast('Primero carga subtítulos con tiempos');return}pickSync=true;setMode('read');toast('🎯 Ahora toca la línea que se está cantando/diciendo');}
function soundsNow(){
  if(!subs.length||subs[0].s0==null){toast('Primero carga subtítulos con tiempos');return}
  const i=act>=0?act:0,x=subs[i];setOff(now()-REACT-x.s0*((S.tscale[cur.id])||1));toast('Alineado con la línea '+(i+1)+': '+$('offlabel').textContent);
}
function relayoutPlain(){
  if(!subs.length||!subs[0].est||subs[0].s0!=null)return;
  const d=getDur()||dur;if(!d)return;
  const tot=subs.reduce((a,x)=>a+x.t.length,0);let c=0;
  subs.forEach(x=>{x.s0=c/tot*d;c+=x.t.length;x.e0=c/tot*d});
  applyOff();buildChunks();render();
}
/* tiempo de cada palabra dentro de la línea (segundos desde el inicio de la línea, sin escala) */
function sylN(w){w=w.toLowerCase().replace(/[^a-z]/g,'');if(!w)return 1;if(w.length<=3)return 1;w=w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/,'').replace(/^y/,'');const m=w.match(/[aeiouy]{1,2}/g);return Math.max(1,m?m.length:1)}
const wUnits=t=>t.split(/\s+/).map(tk=>.55+sylN(tk)*.45+(/[.!?]["')]?$/.test(tk)?1.1:/[,;:—-]["')]?$/.test(tk)?.6:0));
/* ritmo de quien habla o canta en ESTE video: segundos por unidad, medido en sus propias líneas (las que no tienen pausa larga) */
let PACE=0;
function paceSet(){const r=[];subs.forEach((x,i)=>{if(x.s0==null||x.a||x.w)return;const n=subs[i+1],e=n&&n.s0!=null&&n.s0>x.s0?Math.min(x.e0||n.s0,n.s0):x.e0,d=e-x.s0,k=x.t.split(/\s+/).length;if(k>=3&&d>.4&&d<15)r.push(d/wUnits(x.t).reduce((a,v)=>a+v,0))});
  r.sort((a,b)=>a-b);PACE=r.length>=4?Math.max(.15,Math.min(.8,r[Math.floor(r.length*.4)])):0}
function wordTimes(x){
  const toks=x.t.split(/\s+/),n=toks.length;if(!n)return [];
  if(x.a&&x.a.length===n&&x.s0!=null)return x.a.map(v=>v-x.s0);
  if(x.w&&x.w.length){ // YouTube: tiempos reales por segmento
    let pos=0;const marks=[];x.w.forEach(([o,txt])=>{marks.push([pos,o]);pos+=String(txt).length});
    const full=x.w.map(g=>g[1]).join('');let ci=0;const out=[];
    toks.forEach(tk=>{const at=full.indexOf(tk,ci);const c=at>=0?at:ci;ci=c+tk.length;let o=0;for(const [p,t] of marks){if(p<=c)o=t;else break}out.push(o)});
    for(let k=1;k<out.length;k++)if(out[k]<out[k-1])out[k]=out[k-1];
    return out;
  }
  const d=Math.max(.2,(x.e0!=null?x.e0-x.s0:x.e-x.s)||2);
  const wt=wUnits(x.t);
  const tot=wt.reduce((a,v)=>a+v,0);
  const span=PACE?Math.min(d*.97,Math.max(d*.5,tot*PACE)):Math.min(d,Math.max(d*.55,tot*.24+.25)); // no estirar una línea corta a toda la pausa
  let acc=0;return wt.map(v=>{const o=acc/tot*span;acc+=v;return o});
}
function render(){
  const box=$('subs');box.innerHTML='';trTried.clear();
  if(!subs.length){box.innerHTML=noSubsHtml();return}
  subs.forEach((x,i)=>{
    const d=document.createElement('div');d.className='line';d.id='l'+i;
    if(x.s!=null){const ts=document.createElement('span');ts.className='ts';ts.textContent=fmt(x.s);d.appendChild(ts)}
    const wl=document.createElement('div');wl.className='wl';x.words=[];
    tlTokens(x.t).forEach(w=>{
      const k=clean(w);
      const wd=document.createElement('span');wd.className='wd';
      const ip=document.createElement('span');ip.className='ipa';ip.dataset.k=k;
      const v=k&&ipaOf(k);if(v)ip.textContent='/'+v+'/';
      const ws=document.createElement('span');ws.className='w';ws.textContent=w;
      ws.onclick=e=>{e.stopPropagation();openWord(k,x.t,x.s)};
      wd.append(ip,ws);wl.appendChild(wd);x.words.push(ws);
    });
    d.appendChild(wl);x.wt=wordTimes(x);
    const tr=document.createElement('div');tr.className='tr';tr.textContent=S.trmap[trK(x.t)]||'';x.trEl=tr;d.appendChild(tr);
    const st=document.createElement('button');st.className='lstar';st.title='Guardar esta línea en Vocabulario → Frases';
    const upd=()=>{const on=phraseSaved(x.t);st.textContent=on?'★':'☆';st.classList.toggle('on',on)};upd();
    st.onclick=e=>{e.stopPropagation();togglePhrase(x.t,x.s0==null?0:x.s);upd()};d.appendChild(st);
    let lp=null,lpDone=false;
    d.addEventListener('pointerdown',ev=>{if(x.s0==null||ev.target.closest('.lstar'))return;lpDone=false;clearTimeout(lp);lp=setTimeout(()=>{lpDone=true;const prev=(S.off[cur.id])||0;setOff(now()-REACT-x.s0*((S.tscale[cur.id])||1));try{navigator.vibrate&&navigator.vibrate(30)}catch(e){}toastUndo('⏱ Letra alineada con esta línea',()=>setOff(prev))},550)});
    ['pointerup','pointerleave','pointercancel'].forEach(k=>d.addEventListener(k,()=>clearTimeout(lp)));
    d.addEventListener('contextmenu',ev=>{if(lpDone)ev.preventDefault()});
    d.onclick=()=>{
      if(lpDone){lpDone=false;return}
      if(x.s0==null)return;
      if(pickSync){pickSync=false;setOff(now()-REACT-x.s0*((S.tscale[cur.id])||1));toast('✔ Alineado ('+$('offlabel').textContent+'). Si aún va desfasado, usa Retrasar/Adelantar.');return}
      seek(x.s);
    };
    box.appendChild(d);
  });
  act=-1;prefetch(0);trKick();
}
/* ciclo de sincronía (50 ms) */
const AUTOSC={};
/* YouTube da la hora a saltos (hasta ¼ de segundo): entre salto y salto se calcula */
const CLK={v:-1,p:0};
function nowS(){const t=now();if(!cur||cur.type!=='yt')return t;const p=performance.now();if(t!==CLK.v){CLK.v=t;CLK.p=p;return t}
  let on=0,r=1;try{on=ytp.getPlayerState()===1;r=ytp.getPlaybackRate()||1}catch(e){}return on?t+Math.min(.3,(p-CLK.p)/1000)*r:t}
setInterval(()=>{
  if(!cur||!subs.length)return;
  if(subs[0].s==null){relayoutPlain();return}
  const t=nowS();
  if(!AUTOSC[cur.id]&&!S.tscale[cur.id]&&subs[0].s0!=null){const d=getDur();if(d){AUTOSC[cur.id]=1;const m=/\((\d+):(\d{2})\)\s*$/.exec(S.src[cur.id]||'');if(m){const L=+m[1]*60+ +m[2],r=d/L;if(L&&Math.abs(r-1)>0.06&&r>0.5&&r<2){S.tscale[cur.id]=Math.round(r*1000)/1000;save();applyOff();buildChunks();toast('⏱ Ajusté la letra a esta versión ('+(r<1?'más rápida':'más lenta')+')')}}}}
  if(mode!=='read'){practiceTick(t);return}
  let i=-1;
  for(let k=0;k<subs.length;k++){if(t>=subs[k].s&&t<subs[k].e){i=k;break}}
  if(i===-1)for(let k=subs.length-1;k>=0;k--)if(t>=subs[k].s){i=k;break}
  if(i!==act){
    if(act>=0&&subs[act]&&subs[act].words){const o=$('l'+act);o&&o.classList.remove('act');subs[act]._c=null;subs[act].words.forEach(w=>w.classList.remove('said','now'))}
    act=i;prefetch(Math.max(i,0));trKick();
    if(i>=0&&i===subs.length-1&&subs.length>=3)vlogMark();
    if(i>=0){const n=$('l'+i);if(n){n.classList.add('act');const b=$('subs');b.scrollTo({top:Math.max(0,n.offsetTop-b.clientHeight*.18),behavior:'smooth'})}}
  }
  if(i>=0){
    const x=subs[i],sc=(cur&&S.tscale[cur.id])||1,rel=(t-x.s)/sc,wt=x.wt||[];let c=-1;
    for(let k=0;k<wt.length;k++){if(rel>=wt[k]-0.04)c=k;else break}
    if(t>=x.e)c=x.words.length;
    if(c!==x._c){x._c=c;x.words.forEach((w,k)=>{w.classList.toggle('said',k<c);w.classList.toggle('now',k===c)})}
    if(loop&&t>=x.e-0.05)seek(x.s);
    else if(autoPause){
      if(t<x.e-0.5&&apLine===i)apLine=-1;
      if(t>=x.e-0.1&&apLine!==i){apLine=i;pauseP()}
    }
  }
},50);
function toastUndo(msg,fn){const e=$('toast');toast(msg+' · toca para deshacer');clearTimeout(_tt);_tt=setTimeout(()=>e.classList.add('hide'),4500);e.style.pointerEvents='auto';e.style.cursor='pointer';
  const h=()=>{e.onclick=null;fn();toast('Deshecho')};e.onclick=h;setTimeout(()=>{if(e.onclick===h){e.onclick=null;e.style.pointerEvents='';e.style.cursor=''}},4600)}
function skip(d){if(!cur)return;const D=getDur();let t=now()+d;if(D)t=Math.min(t,D-1);seek(t)}
function vPlaying(){try{return cur.type==='yt'?!!(ytp&&ytp.getPlayerState&&[1,3].includes(ytp.getPlayerState())):!$('locvid').paused}catch(e){return false}}
/* los botones sobre el video se atenúan al reproducir y vuelven al tocarlos o al pausar */
let vscT=0;['pointerdown','pointermove','focusin'].forEach(e=>$('vsc').addEventListener(e,()=>{vscT=Date.now();$('vsc').classList.remove('idle')}));
setInterval(()=>{if(cur&&!document.hidden&&window._sec==='study')$('vsc').classList.toggle('idle',vPlaying()&&Date.now()-vscT>3000)},500);
function step(d){if(mode!=='read'&&chunks.length)return nextChunk(d);if(!subs.length||subs[0].s==null)return;const n=Math.max(0,Math.min(subs.length-1,(act<0?0:act)+d));seek(subs[n].s)}
function replay(){if(act>=0&&subs[act].s!=null)seek(subs[act].s)}
function vidLoopToggle(){S.vidLoop=!S.vidLoop;save();vsSw()}
function toggleLoop(){loop=!loop;vsSw()}
function toggleAP(){autoPause=!autoPause;apLine=-1;vsSw()}
function vsSw(){[['loopbtn',loop],['apbtn',autoPause],['vidloopbtn',S.vidLoop]].forEach(([i,v])=>{$(i).classList.toggle('on',!!v);$(i).setAttribute('aria-pressed',!!v)});const v=$('speed').value,n=(loop?1:0)+(autoPause?1:0)+(S.vidLoop?1:0);$('drbtn').textContent='Más'+(v!=='1'?' · '+v+'x':n?' · '+n:'')}
/* el panel vive fuera de la sección para que quede fijo sobre la pantalla */
document.body.appendChild($('drawer'));
function drSet(o){const d=$('drawer'),w=d.classList.contains('open');if(w===o)return;d.classList.toggle('open',o);$('drbtn').setAttribute('aria-expanded',o);if(o){vsSw();d.scrollTop=0;d.querySelector('.vs-dh button').focus({preventScroll:true})}else $('drbtn').focus({preventScroll:true})}
function toggleDrawer(){drSet(!$('drawer').classList.contains('open'))}
function openDrawer(){drSet(true)}
document.addEventListener('pointerdown',e=>{if($('drawer').classList.contains('open')&&!e.target.closest('#drawer,#drbtn'))drSet(false)},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')drSet(false)});


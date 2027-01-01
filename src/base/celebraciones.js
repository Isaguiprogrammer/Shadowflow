/* ===================== 35. CELEBRACIONES (confeti, XP, sonidos) ===================== */
function sfx(k){
  if(S.sfx===false)return;
  try{
    const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
    const ac=sfx.ac||(sfx.ac=new AC());if(ac.state==='suspended')ac.resume();
    if(k==='click'||k==='clickp'){sfxClick(ac,k==='clickp');return}
    const V=vol(),t=ac.currentTime+.005,notes=k==='win'?[523,659,784,1047]:k==='ok'?[660,880]:k==='tap'?[520]:[260,200];
    notes.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),st=t+i*.085;o.type=k==='bad'?'triangle':'sine';o.frequency.value=f;g.gain.setValueAtTime(0,st);g.gain.linearRampToValueAtTime((k==='tap'?.05:.11)*V,st+.012);g.gain.exponentialRampToValueAtTime(.0001,st+.25);o.connect(g);g.connect(ac.destination);o.start(st);o.stop(st+.28)});
  }catch(e){}
}

let _scLast=-1,_scN=0;
function sfxClick(ac,primary){
  const t=ac.currentTime,PEN=[523.25,587.33,659.25,783.99,880,1046.5];
  let v;do{v=Math.random()*4|0}while(v===_scLast);_scLast=v;
  const V=Math.max(.0002,vol()),tone=(f,type,dur,am,f2,dt)=>{const st=t+(dt||0),o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,st);if(f2)o.frequency.exponentialRampToValueAtTime(f2,st+dur*.8);g.gain.setValueAtTime(0,st);g.gain.linearRampToValueAtTime(am*V,st+.004);g.gain.exponentialRampToValueAtTime(.0001,st+dur);o.connect(g);g.connect(ac.destination);o.start(st);o.stop(st+dur+.02)};
  if(primary){const n=PEN[(_scN++)%PEN.length];tone(n,'sine',.16,.07);tone(n*2,'sine',.12,.03,0,.03);return}
  if(v===0)tone(900,'sine',.07,.07,520);                       /* pop */
  else if(v===1){const n=PEN[(_scN++)%PEN.length];tone(n,'triangle',.13,.07);tone(n*2,'sine',.08,.025)}   /* marimba */
  else if(v===2){tone(1400,'square',.025,.025);tone(700,'sine',.06,.05,500,.01)}       /* tick suave */
  else{const n=PEN[(Math.random()*4|0)+1];tone(n,'sine',.09,.06);tone(n*1.5,'sine',.09,.04,0,.045)}    /* burbuja doble */
}
/* lo que ya suena (audios, micrófono) o da su propio sonido al marcar no lleva el clic encima */
const SFX_NO=/say|play|hear|listen|speak|toggle|mic\b|Mic\(|rec\(|unit\(|rep\(|apGo|lmSeek|Pick|uePick|gTile|gMem|gMatch|gRush|gTF|gFlash|gCheck|gFillCheck|ejNext|fgCk|diCk|ueSend|Ans\(|Voz\(/i;
document.addEventListener('click',e=>{try{const t=e.target.closest&&e.target.closest('button,[role=button],.tab,.btn,.chip,summary,label.sw');if(!t||t.disabled||t.closest('#v-settings,#splash')||SFX_NO.test(t.getAttribute('onclick')||''))return;sfx(t.matches('.on,.og-cta,.hm-go,.primary')?'clickp':'click')}catch(x){}},true);
function confetti(n){
  if(S.sfx===false||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  let c=$('fxc');if(!c){c=document.createElement('canvas');c.id='fxc';document.body.appendChild(c)}
  const dpr=Math.min(2,window.devicePixelRatio||1),W=innerWidth,H=innerHeight;c.width=W*dpr;c.height=H*dpr;c.style.width=W+'px';c.style.height=H+'px';
  const x=c.getContext&&c.getContext('2d');if(!x)return;x.scale(dpr,dpr);
  const ca=getComputedStyle(document.documentElement).getPropertyValue('--a').trim()||'#8db4dd',cols=[ca,ca,'#fde047','#4ade80','#d79aa8','#fb923c'];
  const ps=Array.from({length:n||110},()=>({x:W/2+(Math.random()-.5)*W*.3,y:H*.35,vx:(Math.random()-.5)*12,vy:-Math.random()*13-4,s:4+Math.random()*6,r:Math.random()*6,vr:(Math.random()-.5)*.4,c:cols[Math.random()*cols.length|0]}));
  const t0=performance.now();
  (function fr(t){const k=(t-t0)/1600;x.clearRect(0,0,W,H);ps.forEach(p=>{p.vy+=.38;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.globalAlpha=Math.max(0,1-k);x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()});if(k<1)requestAnimationFrame(fr);else x.clearRect(0,0,W,H)})(t0);
}
function xpPop(txt){
  const h=$('hdr').getBoundingClientRect(),e=document.createElement('div');e.className='xpop';e.textContent=txt;
  e.style.left=(h.width?h.left+h.width/2:innerWidth/2)+'px';e.style.top=(h.height?h.bottom+6:80)+'px';
  document.body.appendChild(e);setTimeout(()=>e.remove(),1300);
}
function fxReward(pct,review,gain){
  if(review){sfx('tap');return}
  if(gain)xpPop('+'+gain+' XP');
  if(pct>=80){sfx('win');confetti(pct>=100?150:90)}else if(pct>=50)sfx('ok');else sfx('bad');
}


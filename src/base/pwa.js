/* ===================== 33. PWA (app instalable) ===================== */
if('serviceWorker' in navigator&&location.protocol==='https:'){window.addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{})})}

idbReady.then(()=>{
  applyFs();setTimeout(wPing,1200);setTimeout(()=>{try{if(!(navigator.connection&&navigator.connection.saveData))pkAll()}catch(e){}},9000);setTimeout(()=>{try{libQueue(Object.keys(S.vocab).concat(S.course.saved.map(x=>x.w)))}catch(e){}},4000);if(!(S.vhist&&S.vhist.length)&&S.lastVid&&S.lastVid.id){S.vhist=[{type:'yt',id:S.lastVid.id,title:S.lastVid.title,thumb:S.lastVid.thumb,ch:S.lastVid.ch||'',ts:S.lastVid.at||Date.now()}]}
  if(!bvOld())showOnboarding();
  updHdr();renderFavs();updExN();
  const on=document.querySelector('.tab.on');if(on&&!cur)show(window._v||on.dataset.v);
  const hn=$('w-hn');if(hn)hn.textContent=S.wrhist.length;
});


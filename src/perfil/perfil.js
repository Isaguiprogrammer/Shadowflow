/* ===================== 40. PERFIL ===================== */
const AVS=['🦊','🐼','🦁','🐯','🐸','🐙','🦄','🐧','🦉','🐨','🚀','🎧'];
function renderProfile(){
  renderAcct();const el=$('pf');if(!el)return;
  const tsec=Object.values(S.daily||{}).reduce((a,d)=>a+(d.sec||0),0);
  const voc=Object.values(S.vocab),learned=voc.filter(v=>(v.box||0)>=3).length,td=S.daily[dayKey()]||{};
  let h='<div class="phead"><button class="pav" onclick="S.pav=AVS[(AVS.indexOf(S.pav)+1)%AVS.length];save();renderProfile()" title="Cambiar avatar">'+esc(S.pav||'🦊')+'</button><div class="grow"><input id="pf-name" class="pname" placeholder="Tu nombre" value="'+esc(S.pname||'')+'" oninput="S.pname=this.value;save()"></div></div>';
  const tile=(v,k)=>'<div class="sheet"><div class="v">'+v+'</div><div class="k">'+k+'</div></div>';
  h+='<div class="pgt">'+tile('🔥 '+S.stats.streak,'días de racha')+tile('⚡ '+S.stats.xp,'XP total')+tile(Math.round((td.sec||0)/60)+' min','hoy')+tile(Math.round(tsec/60)+' min','en total')+tile(voc.length,'palabras guardadas')+tile(learned,'palabras dominadas')+'</div>';
  el.innerHTML=h;
}
function pTab(t){const T=[['res','👤','Resumen'],['plan','📅','Plan'],['st','📊','Estadísticas']];if(!T.some(x=>x[0]===t))t='res';window._ptab=t;const n=$('pnav');if(n){n.className='ue-list es-m'+(t==='res'?'':' hide');n.innerHTML=[['plan','📅','Plan','Qué hacer cada día'],['st','📊','Estadísticas','Tus minutos y tus notas']].map(x=>'<button class="ue-it" onclick="pTab(\''+x[0]+'\')"><span class="ue-ic">'+x[1]+'</span><span class="ue-tx"><b>'+x[2]+'</b><small>'+x[3]+'</small></span></button>').join('')}T.forEach(x=>{const e=$('ptab-'+x[0]);if(e)e.classList.toggle('hide',x[0]!==t)})}


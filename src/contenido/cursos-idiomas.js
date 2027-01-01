/* ---------- ayudas de idioma. Los cursos de otros idiomas están en la rama «copia-todos-los-idiomas» ---------- */
function tlCode(){try{return TLS[TL()].g.slice(0,2)}catch(e){return 'en'}}
function tlG(){try{return TLS[TL()].g}catch(e){return 'en'}}
function tlTTS(){try{return TLS[TL()].tts}catch(e){return 'en-US'}}
function tlWh(){const c=tlCode();return c==='zh'?'chinese':c==='ja'?'japanese':c==='pt'?'portuguese':c==='fr'?'french':c==='de'?'german':'en'}
function wordifyCJK(p){return tlTokens(p).length?'<span class="sn cjk">'+(()=>{let out='',t=String(p);try{const seg=[...new Intl.Segmenter(TL()==='zh'?'zh':'ja',{granularity:'word'}).segment(t)];seg.forEach(s=>{out+=s.isWordLike?'<span class="rw" data-k="'+esc(s.segment)+'">'+esc(s.segment)+'</span>':esc(s.segment)})}catch(e){out=esc(t)}return out})()+'</span>':esc(p)}
function tlInit(){window._tlx=TL()!=='en';tlApplyGram();tlHdr();tlLibs();const st=$('s-tl');if(st)st.textContent=TLS[TL()].f+' '+TLS[TL()].n}
const _tlHdr0=tlHdr;tlHdr=function(){window._tlx=TL()!=='en';_tlHdr0();const st=$('s-tl');if(st)st.textContent=TLS[TL()].f+' '+TLS[TL()].n;document.documentElement.lang=TL()==='en'?'es':'es'};
function alPill(t){let e=$('al-wpill');if(!e){e=document.createElement('div');e.id='al-wpill';e.className='hide';document.body.appendChild(e)}if(!t){e.classList.add('hide');return}e.textContent=t;e.classList.remove('hide')}
tlInit();



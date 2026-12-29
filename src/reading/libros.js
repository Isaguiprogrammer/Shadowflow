/* ===================== 24. LIBROS (Project Gutenberg / Gutendex) ===================== */
let BOOK=null,BKRES=[];
async function getViaAny(url,ms,asJson){
  const tries=[()=>tfetch(url,ms)];
  if(workerBase())tries.push(()=>tfetch(W(url),ms));
  PROXIES.forEach(px=>tries.push(()=>tfetch(px(url),ms)));
  let last;
  for(const f of tries){try{const r=await f();if(!r.ok)throw new Error('HTTP '+r.status);const t=await r.text();if(asJson)return JSON.parse(t);if(t&&t.length>200)return t;throw new Error('vacío')}catch(e){last=e}}
  throw last||new Error('sin conexión');
}
const BK_SUG=[['A2',14838,'The Tale of Peter Rabbit','El cuento de Perico, el conejo travieso','Beatrix Potter'],['A2',11339,"Aesop's Fables",'Fábulas de Esopo','Aesop'],['A2',11757,'The Velveteen Rabbit','El conejo de terciopelo','Margery Williams'],['A2',501,'The Story of Doctor Dolittle','La historia del Doctor Dolittle','Hugh Lofting'],
 ['B1',11,"Alice's Adventures in Wonderland",'Alicia en el país de las maravillas','Lewis Carroll'],['B1',55,'The Wonderful Wizard of Oz','El maravilloso mago de Oz','L. Frank Baum'],['B1',16,'Peter Pan','Peter Pan','J. M. Barrie'],['B1',236,'The Jungle Book','El libro de la selva','Rudyard Kipling'],['B1',271,'Black Beauty','Azabache (Belleza negra)','Anna Sewell'],
 ['B2',1661,'The Adventures of Sherlock Holmes','Las aventuras de Sherlock Holmes','Arthur Conan Doyle'],['B2',120,'Treasure Island','La isla del tesoro','Robert Louis Stevenson'],['B2',43,'The Strange Case of Dr Jekyll and Mr Hyde','El extraño caso del Dr. Jekyll y Mr. Hyde','Robert Louis Stevenson'],['B2',35,'The Time Machine','La máquina del tiempo','H. G. Wells'],['B2',46,'A Christmas Carol','Cuento de Navidad','Charles Dickens'],
 ['C1',1342,'Pride and Prejudice','Orgullo y prejuicio','Jane Austen'],['C1',84,'Frankenstein','Frankenstein','Mary Shelley'],['C1',174,'The Picture of Dorian Gray','El retrato de Dorian Gray','Oscar Wilde'],['C1',345,'Dracula','Drácula','Bram Stoker'],
 ['C2',1400,'Great Expectations','Grandes esperanzas','Charles Dickens'],['C2',2701,'Moby Dick','Moby Dick','Herman Melville'],['C2',1260,'Jane Eyre','Jane Eyre','Charlotte Brontë']];
const bkNorm=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const pgUrls=(id,f)=>[f,'https://www.gutenberg.org/cache/epub/'+id+'/pg'+id+'.txt','https://www.gutenberg.org/files/'+id+'/'+id+'-0.txt','https://aleph.gutenberg.org/cache/epub/'+id+'/pg'+id+'.txt','https://www.gutenberg.org/files/'+id+'/'+id+'.txt'].filter(Boolean);
function pgBook(id,title,author,dl,f,cover){return {key:'pg:'+id,title,author:author||'',src:'Project Gutenberg',cover:cover||'https://www.gutenberg.org/cache/epub/'+id+'/pg'+id+'.cover.medium.jpg',urls:pgUrls(id,f),dl:dl||0}}
async function trToEn(q){
  const tries=[async()=>{const r=await tfetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=en&dt=t&q='+encodeURIComponent(q),3500);const j=await r.json();return j[0].map(a=>a[0]).join('')},
    async()=>{const r=await tfetch('https://api.mymemory.translated.net/get?langpair=es%7Cen&q='+encodeURIComponent(q),3500);const j=await r.json();return decode(j.responseData.translatedText||'')}];
  for(const f of tries){try{const x=(await f()).trim();if(x)return x}catch(e){}}return '';
}
async function srcGutendex(q){const j=await getViaAny('https://gutendex.com/books?languages='+tlCode()+'&search='+encodeURIComponent(q),9000,true);return (j.results||[]).filter(b=>bkTxtUrl(b)).map(b=>pgBook(b.id,b.title,(b.authors||[]).map(a=>a.name).join('; '),b.download_count,bkTxtUrl(b),b.formats['image/jpeg']))}
async function srcOL(q){
  const j=await getViaAny('https://openlibrary.org/search.json?q='+encodeURIComponent(q)+'&fields=key,title,author_name,id_project_gutenberg,ia,ebook_access,cover_i,language&limit=40',9000,true);
  const out=[];(j.docs||[]).forEach(d=>{const au=(d.author_name||[]).join('; '),cv=d.cover_i?'https://covers.openlibrary.org/b/id/'+d.cover_i+'-M.jpg':'';
    if(d.language&&d.language.length&&!d.language.includes('eng'))return;
    if(d.id_project_gutenberg&&d.id_project_gutenberg.length){const id=+d.id_project_gutenberg[0];if(id)out.push(Object.assign(pgBook(id,d.title,au,0,'',cv),{src:'Open Library · Gutenberg'}))}
    else if(false&&d.ebook_access==='public'&&d.ia&&d.ia.length){const ia=d.ia[0];out.push({key:'ia:'+ia,title:d.title,author:au,src:'Internet Archive',cover:cv||'https://archive.org/services/img/'+ia,urls:['https://archive.org/download/'+ia+'/'+ia+'_djvu.txt'],dl:0})}});
  return out;
}
function sugBook(x){return Object.assign(pgBook(x[1],x[2],x[4],0,''),{lv:x[0],es:x[3]})}
let bkSeq=0;
async function bkSearch(q0){
  const q=(typeof q0==='string'?q0:$('bk-q').value).trim(),m=$('bk-msg');if(!q){toast('Escribe un título o autor');return}
  const my=++bkSeq;$('bk-q').value=q;m.textContent='⏳ Buscando en Project Gutenberg y Open Library...';
  $('bk-res').innerHTML=Array(4).fill('<div class="bk skel" style="height:78px;margin:8px 0"></div>').join('');
  const nq=bkNorm(q),loc=BK_SUG.filter(x=>nq.split(' ').filter(w=>w.length>2).some(w=>bkNorm(x[2]+' '+x[3]+' '+x[4]).includes(w))).map(sugBook);
  const seen=new Set(),seenT=new Set(),all=[];
  const add=arr=>{arr.forEach(b=>{const t=bkNorm(b.title)+'|'+bkNorm(b.author).split(' ').slice(-1)[0];if(seen.has(b.key)||seenT.has(t))return;seen.add(b.key);seenT.add(t);all.push(b)})};
  const paint=(done)=>{if(my!==bkSeq)return;const l=all.filter(b=>b.lv),r=all.filter(b=>!b.lv).sort((a,b)=>(b.dl||0)-(a.dl||0));BKRES=l.concat(r).slice(0,30);
    if(BKRES.length)$('bk-res').innerHTML=BKRES.map((b,i)=>bkCard(b,'r',i)).join('');else if(done)$('bk-res').innerHTML='';
    m.textContent=BKRES.length?BKRES.length+' libros'+(done?'':' · sigo buscando...')+' · Toca 📖 Leer o ☆ para guardarlo.':done?'Sin resultados. Prueba otro título o autor, o elige una sugerencia de abajo.':'⏳ Buscando...'};
  add(loc);if(loc.length)paint(false);
  const run=x=>[srcGutendex(x),srcOL(x)].map(p=>p.then(r=>{add(r);paint(false)}).catch(()=>{}));
  const ps=run(q);
  const en=await trToEn(q);if(en&&bkNorm(en)!==nq)ps.push(...run(en));
  await Promise.race([Promise.all(ps),sleep(12000)]);
  paint(true);if(BKRES[0])bkText(BKRES[0]).catch(()=>{});
  renderBkHome();
}
function bkCard(b,kind,i){const sv=S.books.some(x=>x.key===b.key&&x.saved);return '<div class="bk">'+(b.cover?'<img src="'+esc(b.cover)+'" alt="" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement(\'span\'),{textContent:\'📕\',className:\'bkic\'}))">':'<span class="bkic">📕</span>')+'<div class="grow"><b>'+esc(b.title)+'</b>'+(b.lv?' '+lvTag(b.lv):'')+'<div class="msg">'+esc(b.author||'Autor desconocido')+' · <span class="bksrc">'+esc(b.src)+'</span>'+(b.dl?' · '+b.dl+' descargas':'')+(b.es&&NAT()==='es'?' · '+esc(b.es):'')+(b.part!=null&&kind==='s'?' · vas en el fragmento '+(b.part+1)+(b.np?'/'+b.np:''):'')+'</div></div><button title="Guardar en Mis libros" onclick="bkStar(\''+kind+'\','+i+')">'+(sv?'★':'☆')+'</button><button class="on" onclick="bkOpenK(\''+kind+'\','+i+')">📖 '+(kind==='s'&&b.part?'Seguir':'Leer')+'</button>'+(kind==='s'?'<button title="Quitar" onclick="bkDel('+i+')">🗑</button>':'')+'</div>'}
function bkList(kind){return kind==='r'?BKRES:kind==='s'?bkShelf():BK_SUG.map(sugBook)}
function bkShelf(){return S.books.slice().sort((a,b)=>(b.saved-a.saved)||(b.ts-a.ts))}
function bkOpenK(kind,i){const b=bkList(kind)[i];if(b)bkOpen(b)}
function bkUpsert(b,patch){let e=S.books.find(x=>x.key===b.key);if(!e){e={key:b.key,title:b.title,author:b.author,src:b.src,cover:b.cover,urls:b.urls,lv:b.lv||'',saved:false,part:null,ts:Date.now()};S.books.unshift(e)}Object.assign(e,patch||{});
  const rec=S.books.filter(x=>!x.saved);if(rec.length>12){const drop=rec.sort((a,b)=>a.ts-b.ts)[0];S.books=S.books.filter(x=>x!==drop);idbDel&&idbDel('blob','book:'+drop.key).catch(()=>{})}save();return e}
function bkStar(kind,i){const b=bkList(kind)[i];if(!b)return;const e=bkUpsert(b);e.saved=!e.saved;save();toast(e.saved?'⭐ Guardado en Mis libros':'Quitado de guardados');if(kind==='r')$('bk-res').innerHTML=BKRES.map((x,k)=>bkCard(x,'r',k)).join('');renderBkHome()}
function bkStarCur(){if(!BOOK)return;const e=bkUpsert(BOOK.meta||{key:BOOK.id,title:BOOK.title,author:BOOK.author});e.saved=!e.saved;save();toast(e.saved?'⭐ Libro guardado: retomas donde lo dejaste':'Quitado de guardados');renderReading()}
function bkDel(i){const b=bkShelf()[i];if(!b)return;S.books=S.books.filter(x=>x!==b);save();idbDel('blob','book:'+b.key).catch(()=>{});renderBkHome()}
function renderBkHome(){
  const el=$('bk-home');if(!el)return;const sh=bkShelf();
  let h='';
  if(sh.length)h+='<div class="sh" style="margin:14px 0 6px">📚 Mis libros</div>'+sh.map((b,i)=>bkCard(b,'s',i)).join('');
  const lv=S.level,ord=LEVELS.slice().sort((a,b)=>(a===lv?-1:b===lv?1:0));
  h+='<div class="sh" style="margin:16px 0 6px">✨ Sugerencias por nivel (se abren al instante)</div>';
  ord.forEach(l=>{const xs=BK_SUG.map((x,i)=>[x,i]).filter(([x])=>x[0]===l||(l==='A1'&&x[0]==='A2'&&false));if(!xs.length)return;h+='<div class="bksug"><span class="bklv">'+lvTag(l)+(l===lv?' <small>tu nivel</small>':'')+'</span>'+xs.map(([x,i])=>'<button onclick="bkOpenK(\'g\','+i+')" title="'+esc(x[4])+'"><b>'+esc(x[2])+'</b>'+(NAT()==='es'?'<small>'+esc(x[3])+'</small>':'<small>'+esc(x[4])+'</small>')+'</button>').join('')+'</div>'});
  h+='<div class="sh" style="margin:16px 0 6px">🔎 Búsquedas rápidas</div><div class="qchips">'+['Sherlock Holmes','Jane Austen','Charles Dickens','Mark Twain','Edgar Allan Poe','Oscar Wilde','Jules Verne','fairy tales','short stories','ghost stories','poetry','adventure'].map(q=>'<button onclick="bkSearch(\''+q+'\')">'+esc(q)+'</button>').join('')+'</div>';
  el.innerHTML=h;
}
$('bk-q').addEventListener('keydown',e=>{if(e.key==='Enter')bkSearch()});
function bkTxtUrl(b){const f=b.formats||{};const k=Object.keys(f).find(k=>/^text\/plain/.test(k)&&!/\.zip$/.test(f[k]));return k?f[k]:''}
function bkParse(raw){
  let t=raw.replace(/\r/g,'');
  const a=t.search(/\*\*\*\s*START OF (THE|THIS) PROJECT GUTENBERG[^\n]*\n/i);if(a>=0)t=t.slice(t.indexOf('\n',a)+1);
  const z=t.search(/\*\*\*\s*END OF (THE|THIS) PROJECT GUTENBERG/i);if(z>=0)t=t.slice(0,z);
  const blocks=t.split(/\n\s*\n/).map(x=>x.replace(/\s*\n\s*/g,' ').replace(/_/g,'').replace(/\s+/g,' ').trim()).filter(x=>x&&/[A-Za-z]/.test(x));
  const H1=/^(CHAPTER|Chapter|BOOK|Book|PART|Part|STAVE|Stave|ACT|Act|SCENE|Scene|LETTER|Letter|ADVENTURE|Adventure|CANTO|Canto)\s+([IVXLCDM]+|\d+|[A-Z][a-z]+|[A-Z]+)\b/;
  const H2=/^([IVXLC]{1,7}|\d{1,3})\.?(\s+[A-Z][^.!?]{0,70})?\.?$/;
  const FRONT=/^(contents|table of contents|illustrations|list of illustrations|preface|introduction|foreword|dedication|transcriber|editor|prefatory|author'?s note|note|bibliography|appendix|footnotes|index|glossary)\b/i;
  const isHead=x=>x.length<100&&(H1.test(x)||H2.test(x));
  const chs=[];let cur={label:'',ps:[],w:0};
  for(let i=0;i<blocks.length;i++){const x=blocks[i];
    if(isHead(x)||(FRONT.test(x)&&x.length<45)){
      if(cur.ps.length||cur.label)chs.push(cur);
      let label=x.replace(/\.$/,'');const nx=blocks[i+1];
      if(!FRONT.test(x)&&nx&&nx.length<80&&!/[.!?,;:]$/.test(nx)&&!isHead(nx)&&!FRONT.test(nx)){label+=' · '+nx;i++}
      cur={label,ps:[],w:0,front:FRONT.test(x)};continue}
    cur.ps.push(x.length>1400?x.slice(0,1400)+'…':x);cur.w+=x.split(' ').length;
  }
  chs.push(cur);
  let real=chs.filter(c=>c.label&&!c.front&&c.w>=120);
  if(real.length<2)real=chs.filter(c=>!c.front&&c.w>=120);
  if(!real.length)real=chs.filter(c=>c.ps.length);
  const parts=[];
  real.forEach((c,ci)=>{const pages=[];let pg=[],w=0;c.ps.forEach(p=>{const n=p.split(' ').length;if(w>=380&&pg.length){pages.push(pg);pg=[];w=0}pg.push(p);w+=n});if(pg.length)pages.push(pg);pages.forEach((ps,pi)=>parts.push({label:c.label||'Texto',ch:ci,pg:pi,np:pages.length,ps}))});
  const chapters=real.map((c,ci)=>({label:c.label||'Texto',first:parts.findIndex(p=>p.ch===ci)}));
  return {parts,start:0,chapters};
}
async function bkText(b){
  try{await idbReady;if(IDB.ok){const t=await idbGet('blob','book:'+b.key);if(t)return typeof t==='string'?t:await t.text()}}catch(e){}
  const urls=(b.urls||[]).filter(Boolean),ok=async r=>{if(!r.ok)throw new Error('HTTP '+r.status);const t=await r.text();if(!t||t.length<3000||/^\s*</.test(t))throw new Error('vacío');return t};
  const tries=[];
  if(workerBase())urls.forEach(u=>tries.push(tfetch(W(u),20000).then(ok)));
  urls.slice(0,2).forEach(u=>tries.push(tfetch(u,15000).then(ok)));
  let raw=null;try{raw=await Promise.any(tries)}catch(e){}
  if(!raw){for(const u of urls.slice(0,2)){try{raw=await getViaAny(u,20000,false);if(raw&&raw.length>3000)break;raw=null}catch(e){}}}
  if(!raw)throw new Error('la biblioteca no respondió; inténtalo otra vez en un momento');
  try{if(IDB.ok)idbPut('blob','book:'+b.key,raw).catch(()=>{})}catch(e){}
  return raw;
}
async function bkOpen(b,part){
  if(!b)return;const m=$('bk-msg');
  if(m)m.textContent='⏳ Abriendo «'+b.title+'»...';toast('⏳ Abriendo «'+b.title+'»...');
  try{
    const raw=await bkText(b);
    const PR=bkParse(raw),{parts,start}=PR;
    if(!parts.length)throw new Error('no encontré texto legible');
    const chapters=PR.chapters;BOOK={id:b.key,title:b.title,author:b.author||'',parts,chapters,meta:b};
    const old=S.books.find(x=>x.key===b.key),keep=old&&old.np===parts.length?old.part:null;
    const e=bkUpsert(b,{ts:Date.now(),np:parts.length,part:keep});
    if(m)m.textContent='✔ «'+b.title+'» cargado ('+parts.length+' fragmentos).';
    bkShow(part!=null?part:(e.part!=null?e.part:start));rdView('main');
  }catch(e){const t='No se pudo descargar «'+b.title+'» ('+(e.message||e)+'). Prueba otra edición de la lista u otra sugerencia.';if(m)m.innerHTML='<span class="err">'+esc(t)+'</span>';toast('No se pudo abrir el libro')}
}
let bkRestoring=false;
async function bkRestore(bk){bkRestoring=true;try{const e=S.books.find(x=>x.key===bk.id);if(!e)return;const raw=await bkText(e);const {parts}=bkParse(raw);if(parts.length){BOOK={id:e.key,title:e.title,author:e.author||'',parts,chapters:bkParse(raw).chapters,meta:e};renderReading()}}catch(e){}finally{bkRestoring=false}}
function bkShow(i){
  if(!BOOK)return;i=Math.max(0,Math.min(BOOK.parts.length-1,i));
  const pt=BOOK.parts[i];ttsStop();
  S.rd.story={title:BOOK.title,level:'Libro',own:true,book:{id:BOOK.id,title:BOOK.title,author:BOOK.author,part:i,label:(BOOK.chapters&&BOOK.chapters.length>1?'Capítulo '+(pt.ch+1)+'/'+BOOK.chapters.length+' · ':'')+pt.label+(pt.np>1?' · página '+(pt.pg+1)+'/'+pt.np:'')},paragraphs:pt.ps.slice(),questions:[]};
  {const e=S.books.find(x=>x.key===BOOK.id);if(e){e.part=i;e.np=BOOK.parts.length;e.ts=Date.now()}}
  S.rd.answers=[];S.rd.graded=false;S.rd.sol=false;save();$('r-msg').textContent='';renderReading();
}
function bkGo(d){const st=S.rd.story;if(!st||!st.book||!BOOK||BOOK.id!==st.book.id)return;bkShow(st.book.part+d);window.scrollTo&&window.scrollTo(0,0)}


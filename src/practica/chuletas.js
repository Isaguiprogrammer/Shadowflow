/* ===================== CHULETAS: listas completas para consultar, y «Antes de…»: qué saber antes de entrar a cada habilidad =====================
   Contenido: tools/content_src/chuletas/*.txt → content/chuletas_en.json {l:[{id,t,lv,a:[temas],d,s:[[subtítulo,[[inglés,español,ejemplo,nota]]]]}]}. Salen en su tema de Ejercicios cortos y Práctica por temas, y todas juntas en Gramática → Chuletas */
const CH_LET={A:'eh',B:'bee',C:'see',D:'dee',E:'ee',F:'ef',G:'gee',H:'aitch',I:'eye',J:'jay',K:'kay',L:'el',M:'em',N:'en',O:'oh',P:'pea',Q:'cue',R:'are',S:'ess',T:'tea',U:'you',V:'vee',W:'double you',X:'ex',Y:'why',Z:'zee'};
/* lo que se oye al tocar: sin paréntesis, flechas ni fórmulas; '' = no se lee en voz alta */
function chSay(t){if(CH_LET[t])return CH_LET[t];if(/ \+ |participio|…\)|^@|^\W/.test(t))return '';return t.replace(/\s*\([^)]*\)/g,'').replace(/^-\w+: /,'').replace(/\s*(→|–|\/|≠)\s*/g,', ').replace(/…/g,'').replace(/\s+/g,' ').trim()}
/* cómo suena, para quien empieza: solo palabras sueltas de A1 */
const chPr=(x,t)=>x.lv==='A1'&&x.id!=='a_abc'&&DT.i&&/^[a-z]+([ -][a-z]+)?$/i.test(t)?dtSp(t.replace('-',' ')).replace(/dy/g,'y').replace(/([uúií])[ui]/g,(m,a)=>m[1]==={'ú':'u','í':'i'}[a]||m[1]===a?a:m):'';
const chRow=(x,r)=>{const s=chSay(r[0]),p=chPr(x,r[0]),b='<b lang="en">'+esc(r[0])+'</b>';return '<div class="ch-r'+(x.id==='a_abc'&&CH_LET[r[0]]?' let':'')+'">'+(s?'<button data-s="'+esc(s)+'" onclick="say(this.dataset.s)" aria-label="Escuchar '+esc(s)+'">'+b+'</button>':b)+'<span>'+(CH_LET[r[0]]&&x.id==='a_abc'?'«'+esc(r[1])+'»':esc(r[1]||''))+(p?' <i>«'+esc(p)+'»</i>':'')+'</span>'+(r[2]?'<small lang="en">'+esc(r[2])+'</small>':'')+(r[3]?'<small class="nt">'+esc(r[3])+'</small>':'')+'</div>'};
const chN=x=>x.s.reduce((a,s)=>a+s[1].length,0),chBody=x=>x.s.map(s=>(s[0]?'<h4>'+esc(s[0])+'</h4>':'')+'<div class="ch-g">'+s[1].map(r=>chRow(x,r)).join('')+'</div>').join('');
const chPv=x=>x.s.flatMap(s=>s[1]).slice(0,4).map(r=>r[0]).join(' · ');
const chDet=(x,o)=>'<details class="rx-d ch" data-id="'+x.id+'"'+(o?' open':'')+' ontoggle="chTog(this)"><summary><b>'+esc(x.t)+'</b><span class="ue-p">'+chN(x)+'</span><small>'+esc(x.d)+'</small></summary><div class="ch-b">'+(o?chBody(x):'')+'</div></details>';
function chTog(d){if(!d.open)return;const b=d.querySelector('.ch-b'),x=(EJ.F.chuletas_en||{l:[]}).l.find(y=>y.id===d.dataset.id);if(b&&x&&!b.innerHTML)b.innerHTML=chBody(x)}
const chLoad=()=>Promise.all([ejGet('chuletas_en'),dtLoad()]).then(r=>r[0]);
/* en la teoría de un tema: sus listas completas, plegadas, debajo de las reglas */
{const _t=ueTheory;ueTheory=function(a){const h=_t.apply(this,arguments);if(!a||!a.id)return h;chLoad().then(D=>{const e=$('ue-ch');if(!e||e.dataset.id!==a.id||e.innerHTML)return;const L=D.l.filter(x=>x.a.includes(a.id));e.innerHTML=L.length?'<h3 class="ue-h">Listas completas</h3><p class="msg">Ábrelas cuando quieras consultar. Toca una palabra para oírla.</p>'+L.map(x=>chDet(x,0)).join(''):''}).catch(()=>{});return h+'<div id="ue-ch" data-id="'+a.id+'"></div>'}}
/* todas juntas, por nivel, con buscador */
ejDef('chu',{sk:'vocab',t:'Chuletas',async draw(){const D=await chLoad();if(!ejOn('chu'))return;const lv=ejLv(),L=D.l.filter(x=>x.lv===lv);
  ejPut(ejHead('Chuletas','Listas completas para consultar: palabras, reglas y frases de cada nivel. Toca una palabra para oírla.')+'<label class="sr" for="ch-q">Buscar en las chuletas</label><input id="ch-q" class="ch-q" type="search" placeholder="Busca en español o en inglés: martes, because, pasado…" autocomplete="off" oninput="chFind(this.value)">'+'<div id="ch-l">'+ejLvs()+L.map(x=>chDet(x,EJ.x&&EJ.x.id===x.id)).join('')+'</div>')}});
const chNm=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
let chT;function chFind(v){clearTimeout(chT);chT=setTimeout(()=>{const e=$('ch-l'),D=EJ.F.chuletas_en,q=chNm(v).trim();if(!e||!D)return;if(q.length<2){const L=D.l.filter(x=>x.lv===ejLv());e.innerHTML=ejLvs()+L.map(x=>chDet(x,0)).join('');return}
  const wb=new RegExp('(^|[^a-z])'+q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')),T=D.l.filter(x=>wb.test(chNm(x.t+' '+x.d))),R=[];D.l.forEach(x=>x.s.forEach(s=>s[1].forEach(r=>{if(wb.test(chNm(r[0]+' | '+r[1])))R.push([x,r])})));
  e.innerHTML=T.length||R.length?T.slice(0,8).map(x=>chDet(x,0)).join('')+(R.length?'<div class="ch-g">'+R.slice(0,60).map(([x,r])=>chRow(x,r)).join('')+'</div>':''):'<p class="msg">No hay nada con «'+esc(v)+'». Prueba con otra palabra.</p>'},160)}

/* ---- Antes de…: el orden para quien empieza; quien ya sabe entra directo ---- */
const AN_T={writing:'escribir',speak:'hablar',study:'escuchar',reading:'leer'};
function anL(m){const l=mtLv(),c=(t,s,ids)=>{const g=ceroG(ids);return [t,s,()=>ceroTo(ids),g.ok,g.d+' de '+g.t]},ch=(t,s,id,lv)=>[t,s,()=>{hxS().lv=lv||l;ejOpen('chu',id?{id}:null)},0,''];
  const S1=c('Letras y sonidos','Cómo se llama y cómo suena cada letra',ceroEt(1,0)),S2=c('Primeras palabras','Saludos, números, días, familia, comida',ceroEt(1,1));
  if(l==='A1')return {writing:[S2,c('Armar frases','Yo, tú, él; verbos y orden de la frase',ceroEt(3)),['Ejercicios cortos','Mayúsculas, punto, sujeto y orden',()=>{ueS().lv='A1';mnGo('writing','ref')},mtOkA('writing.ref'),mtPill('writing','ref')],ch('Ten a mano: el orden de la frase','La plantilla para armar cualquier frase','a_orden')],
    reading:[S1,S2,c('Leer frases cortas','De la palabra a la frase',ceroEt(2))],study:[S1,S2,c('Reconocer de oído','Palabras parecidas, frases y preguntas',['oido1','oido2','oido3'])],
    speak:[S1,S2,c('Armar frases','Quién + verbo + qué',ceroEt(3)),c('Decirlas en voz alta','Presentarte, responder y pedir algo',['hablo1','hablo2','charla'])]}[m];
  const go=(t,s,a,k,b)=>[t,s,()=>mnGo(a,k),b?mtOkA(b):0,b?mtPill(a,k):''],ej=(t,s,k,b)=>[t,s,()=>{hxS().lv=l;ejOpen(k)},b?mtOkA(b):0,''];
  return {writing:[['Ejercicios cortos de '+l,'Lo que más falla al escribir en tu nivel',()=>{ueS().lv=l;mnGo('writing','ref')},mtOkA('writing.ref'),mtPill('writing','ref')],ch('Chuletas de '+l,'Conectores, reglas y frases para consultar'),go('Patrones','Cómo se arma cada tipo de texto','writing','pat','writing.pat')],
    reading:[ch('Chuletas de '+l,'Las palabras y reglas que vas a encontrar'),go('Trucos para leer mejor','Cómo entender sin conocer cada palabra','reading','tru')],
    study:[go('Oído fino','Lo que se junta y desaparece al hablar','study','oid','study.oid'),go('Dilo tú','Si sabes decirlo, lo reconoces al oírlo','speak','frs','speak.frs')],
    speak:[go('Dilo tú','Palabras y frases de '+l+', una por una','speak','frs','speak.frs'),ch('Chuletas de '+l,'Conectores y frases para consultar'),go('Shadowing','Repite encima de la voz','speak','sha','speak.sha')]}[m]}
const mtOkA=k=>{const r=mtGet(k);return !!r&&r.t>0&&r.d>=mtMin(r.t)};
function anGo(m,i){const x=anL(m)[i];if(x)x[2]()}
function anOff(m,v){const g=hxS(),a=g.an=g.an&&typeof g.an==='object'?g.an:{};a[m]=v;save();mnDraw()}
function anHtml(m){if(!AN_T[m])return '';const l=mtLv(),L=anL(m),of=(hxS().an||{})[m],all=L.filter(x=>x[4]).every(x=>x[3]),op=l==='A1'&&!of&&!all,T='Antes de '+AN_T[m]+(l==='A1'?'':' en '+l);
  if(of&&l==='A1')return '<button class="an-lk" onclick="anOff(\''+m+'\',0)">Ver qué conviene saber antes de '+AN_T[m]+'</button>';
  return '<details class="an"'+(op?' open':'')+'><summary><b>'+T+'</b><small>'+(all?'Ya tienes lo necesario':l==='A1'?'¿Empiezas de cero? Haz esto primero, en orden':'Lo que te conviene repasar primero')+'</small></summary><ol>'+L.map((x,i)=>'<li><button onclick="anGo(\''+m+'\','+i+')"><span class="cr-n">'+(x[3]?'✓':i+1)+'</span><span class="cr-tx"><b>'+x[0]+'</b><small>'+x[1]+'</small></span>'+(x[4]?'<span class="cr-ct">'+x[4].replace('/',' de ')+'</span>':'')+'</button></li>').join('')+'</ol><p class="msg">¿Ya sabes esto? Entra a cualquier opción de abajo: nada está bloqueado.'+(l==='A1'?' <button class="an-x" onclick="anOff(\''+m+'\',1)">Ya lo sé, ocultar</button>':'')+'</p></details>'}
{const _d=mnDraw;mnDraw=function(){_d.apply(this,arguments);if(TL()!=='en'||(window._mg||'output')==='english')return;const g=window._mg||'output',L=navL(g),m=L.includes(mnMs(g))?mnMs(g):L[0],z=document.querySelector('#mnv .mz');if(!z)return;const h=anHtml(m),at=z.querySelector('.mt-b')||z.querySelector('.mz-b');if(h&&at)at.insertAdjacentHTML('beforebegin',h)}}

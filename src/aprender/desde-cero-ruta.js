/* ===================== DESDE CERO · LA RUTA: las cinco etapas, en orden, y las lecciones de letras, sonidos, lectura, escritura, oído y habla ===================== */
/* Mismo formato que CERO. let = lección de letras (w: letra, cómo se llama, ejemplo, letra grande, lo que se graba) · w[5] = letras que se subrayan · et = etapa (sale de CE_ET)
   sq = pasos propios · lib = frases que escribe el alumno: [comienzo, español, ejemplo]. Una palabra nueva solo se usa después de enseñarla (tools/pruebas/cero.js). */
{const LT=(id,t,ic,tip,L,g)=>({id,t,ic,tip,let:1,w:L.map(x=>[x[0],x[1],x[2],x[0],x[3]]),f:[[L.slice(0,3).map(x=>x[0]).join(', '),'Repite las tres letras'],[L.slice(3,6).map(x=>x[0]).join(', '),'Repite las tres letras'],[L.map(x=>x[0]).join(', '),'Ahora todas seguidas']],g});
CERO.push(
LT('letra1','Letras: de la A a la G','ABC','Cada letra tiene un nombre. Lo usas para deletrear.',[['A','ei','como en apple (manzana)','eh'],['B','bi','como en book (libro)','bee'],['C','si','como en cat (gato)','see'],['D','di','como en dog (perro)','dee'],['E','i','como en egg (huevo)','ee'],['F','ef','como en fish (pez)','ef'],['G','yi','como en girl (niña)','gee']],[['A, B, ___','¿Qué letra sigue?','C','E','G'],['D, E, ___','¿Qué letra sigue?','F','A','B']]),
LT('letra2','Letras: de la H a la N','HIJ','Ojo: la E se llama «i» y la I se llama «ai».',[['H','éich','como en house (casa)','aitch'],['I','ai','como en ice (hielo)','eye'],['J','yei','como en juice (jugo)','jay'],['K','kei','como en key (llave)','kay'],['L','el','como en lemon (limón)','el'],['M','em','como en milk (leche)','em'],['N','en','como en nose (nariz)','en']],[['H, I, ___','¿Qué letra sigue?','J','N','L'],['L, M, ___','¿Qué letra sigue?','N','H','K']]),
LT('letra3','Letras: de la O a la U','OPQ','La R se dice sin hacerla vibrar.',[['O','ou','como en orange (naranja)','oh'],['P','pi','como en pen (lapicero)','pea'],['Q','kiu','como en queen (reina)','cue'],['R','ar','como en red (rojo)','are'],['S','es','como en sun (sol)','ess'],['T','ti','como en table (mesa)','tea'],['U','iu','como en uncle (tío)','you']],[['O, P, ___','¿Qué letra sigue?','Q','U','S'],['S, T, ___','¿Qué letra sigue?','U','O','R']]),
LT('letra4','Letras: de la V a la Z','XYZ','La V se dice con los dientes sobre el labio. No suena como la B.',[['V','vi','como en visit (visitar)','vee'],['W','dábol iu','como en water (agua)','double you'],['X','eks','como en taxi','ex'],['Y','uai','como en yellow (amarillo)','why'],['Z','zi','como en zoo (zoológico)','zee']],[['V, W, ___','¿Qué letra sigue?','X','Z','Y'],['X, Y, ___','¿Qué letra sigue?','Z','V','W']]),
{id:'sonido1',t:'Las vocales suenan cortas',ic:'👄',tip:'Una letra tiene nombre y también sonido. Dentro de una palabra corta, la vocal suena corta.',
 w:[['cat','kat','gato','🐱','','a'],['bed','bed','cama','🛏️','','e'],['fish','fish','pez','🐟','','i'],['dog','dog','perro','🐶','','o'],['sun','san','sol','☀️','','u'],['bus','bas','bus','🚌','','u'],['hat','jat','sombrero','🎩','','a'],['red','red','rojo','🔴','','e']],
 f:[['cat, hat','gato, sombrero: la misma a'],['bed, red','cama, rojo: la misma e'],['sun, bus','sol, bus: la u suena «a» corta']]},
{id:'sonido2',t:'La e final no suena',ic:'🤫',tip:'Cuando la palabra termina en e, esa e no se oye y la otra vocal dice su nombre: cake = «keik».',
 w:[['cake','kéik','pastel','🎂','','a'],['name','néim','nombre','🏷️','','a'],['bike','báik','bicicleta','🚲','','i'],['five','fáiv','cinco','5','','i'],['nose','nóus','nariz','👃','','o'],['home','jóum','hogar','🏡','','o']],
 f:[['cake, name','pastel, nombre: suena «ei»'],['bike, five','bicicleta, cinco: suena «ai»'],['nose, home','nariz, hogar: suena «ou»']]},
{id:'sonido3',t:'Letras que suenan juntas',ic:'🤝',tip:'Dos letras, un solo sonido. «sh» es como pedir silencio; «th» se dice con la lengua entre los dientes.',
 w:[['shoe','shu','zapato','👞','','sh'],['chair','cher','silla','🪑','','ch'],['three','zri','tres','3','','th'],['phone','fóun','teléfono','📱','','ph'],['duck','dak','pato','🦆','','ck'],['tree','tri','árbol','🌳','','ee'],['moon','mun','luna','🌙','','oo'],['tea','ti','té','🍵','','ea']],
 f:[['three, tree','tres, árbol: escucha la diferencia'],['shoe, chair','zapato, silla: «sh» y «ch»'],['moon, tea','luna, té: vocales largas']]},
{id:'sonido4',t:'Letras que no suenan',ic:'🙊',tip:'Se escriben, pero no se dicen. Por eso conviene oír la palabra antes de leerla.',
 w:[['knife','náif','cuchillo','🔪','','k'],['write','ráit','escribir','✍️','','w'],['light','láit','luz','💡','','gh'],['hour','áuer','hora','⏰','','h'],['listen','lísen','escuchar','👂','','t'],['half','jaf','mitad','🌗','','l']],
 f:[['knife, write','cuchillo, escribir'],['light, half','luz, mitad'],['hour, listen','hora, escuchar']]},
{id:'dias',t:'Días de la semana',ic:'🗓️',tip:'Siempre se escriben con mayúscula.',
 w:[['Monday','mándei','lunes','1'],['Tuesday','tiúsdei','martes','2'],['Wednesday','uénsdei','miércoles','3'],['Thursday','zérsdei','jueves','4'],['Friday','fráidei','viernes','5'],['Saturday','sáterdei','sábado','6'],['Sunday','sándei','domingo','7']],
 f:[['Monday, Tuesday','lunes, martes'],['Wednesday, Thursday, Friday','miércoles, jueves, viernes'],['Saturday, Sunday','sábado, domingo']],
 g:[['Monday, Tuesday, ___','¿Qué día sigue?','Wednesday','Friday','Sunday'],['Friday, Saturday, ___','¿Qué día sigue?','Sunday','Monday','Thursday']]},
{id:'meses',t:'Los doce meses',ic:'📅',tip:'También van con mayúscula. Se parecen mucho al español.',
 w:[['January','yániueri','enero','1'],['February','fébrueri','febrero','2'],['March','march','marzo','3'],['April','éipril','abril','4'],['May','mei','mayo','5'],['June','yun','junio','6'],['July','yulái','julio','7'],['August','ógost','agosto','8'],['September','septémber','setiembre','9'],['October','octóuber','octubre','10'],['November','novémber','noviembre','11'],['December','disémber','diciembre','12']],
 f:[['January, February, March','enero, febrero, marzo'],['April, May, June','abril, mayo, junio'],['July, August, September','julio, agosto, setiembre'],['October, November, December','octubre, noviembre, diciembre']],
 g:[['January, February, ___','¿Qué mes sigue?','March','June','May'],['October, November, ___','¿Qué mes sigue?','December','August','April']]},
{id:'leer1',t:'Leer por familias',ic:'👀',tip:'Si cambias la primera letra, cambia la palabra. Lo demás suena igual.',sq:['ver','rep','rec','pru'],
 w:[['hat','jat','sombrero','🎩','','at'],['cat','kat','gato','🐱','','at'],['rat','rat','rata','🐀','','at'],['hen','jen','gallina','🐔','','en'],['pen','pen','lapicero','🖊️','','en'],['ten','ten','diez','10','','en'],['box','boks','caja','📦','','ox'],['fox','foks','zorro','🦊','','ox']],
 f:[['cat, hat, rat','gato, sombrero, rata'],['hen, pen, ten','gallina, lapicero, diez'],['box, fox','caja, zorro']]},
{id:'leer2',t:'Leer frases cortas',ic:'📃',tip:'Ya conoces todas estas palabras. Lee despacio y después escucha.',
 w:[['book','buk','libro','📖'],['water','uóter','agua','💧'],['teacher','tícher','profesor','🧑‍🏫'],['phone','fóun','teléfono','📱'],['and','and','y','➕']],
 f:[['My teacher is happy.','Mi profesor está feliz.'],['I have a red book.','Tengo un libro rojo.'],['I want water, please.','Quiero agua, por favor.'],['This is my phone.','Este es mi teléfono.'],['I like my house.','Me gusta mi casa.']],
 txt:{en:'Hello! I am Tom. I am ten years old. I have a brother and a cat. My cat is black. I like milk and bread.',es:'¡Hola! Soy Tom. Tengo diez años. Tengo un hermano y un gato. Mi gato es negro. Me gustan la leche y el pan.',
  q:[['¿Cuántos años tiene Tom?','Diez','Seis','Doce'],['¿De qué color es su gato?','Negro','Blanco','Gris'],['¿Qué le gusta?','Leche y pan','Té y arroz','Jugo y pastel']]}},
{id:'escribe1',t:'Escribir palabras',ic:'✏️',tip:'Mira la palabra, escúchala y ármala letra por letra.',
 w:[['house','jáus','casa','🏠'],['bread','bred','pan','🍞'],['apple','ápol','manzana','🍎'],['green','grin','verde','🟢'],['mother','máder','madre','👩'],['horse','jors','caballo','🐴']],
 f:[['I like bread.','Me gusta el pan.'],['This is my mother.','Ella es mi madre.'],['I have a green apple.','Tengo una manzana verde.']]},
{id:'pronombres',t:'Yo, tú, él, ella…',ic:'👥',tip:'En inglés siempre se dice quién. No se puede quitar, como en español.',
 w:[['I','ái','yo','🙋'],['you','iu','tú, usted, ustedes','🫵'],['he','ji','él','👨'],['she','shi','ella','👩'],['it','it','eso (cosa o animal)','📦'],['we','ui','nosotros','👫'],['they','déi','ellos, ellas','👨‍👩‍👧']],
 f:[['I am happy.','Yo estoy feliz.'],['I like it.','Me gusta eso.'],['They have a dog.','Ellos tienen un perro.'],['We have a house.','Nosotros tenemos una casa.']],
 g:[['___ have a dog.','Nosotros tenemos un perro.','We','He','It'],['I like ___.','Me gusta eso (una cosa).','it','we','I'],['___ have a cat.','Ellos tienen un gato.','They','She','It']]},
{id:'soyeres',t:'Soy, eres, es, somos',ic:'🟰',tip:'«I am», «you are», «he is». Con «we» y «they» también va «are».',
 w:[['am','am','soy, estoy (con I)','🙋'],['are','ar','eres, somos, son','👫'],['is','is','es, está (he, she, it)','👨']],
 f:[['I am tired.','Estoy cansado.'],['You are my friend.','Tú eres mi amigo.'],['She is my sister.','Ella es mi hermana.'],['We are happy.','Estamos felices.'],['They are hungry.','Ellos tienen hambre.']],
 g:[['We ___ happy.','Estamos felices.','are','is','am'],['He ___ my brother.','Él es mi hermano.','is','are','am'],['You ___ my friend.','Tú eres mi amigo.','are','am','is']]},
{id:'verbos1',t:'Ocho verbos para todo',ic:'🏃',tip:'El orden es siempre: quién + verbo + qué.',
 w:[['eat','it','comer','🍽️'],['drink','drink','beber','🥤'],['go','góu','ir','🚶'],['play','pléi','jugar','⚽'],['read','rid','leer','📖'],['sleep','slip','dormir','😴'],['work','uérk','trabajar','💼'],['live','liv','vivir','🏠']],
 f:[['I eat rice.','Yo como arroz.'],['We drink water.','Nosotros bebemos agua.'],['They play.','Ellos juegan.'],['I read a book.','Leo un libro.'],['You work.','Tú trabajas.']],
 g:[['I ___ a book.','Leo un libro.','read','drink','sleep'],['We ___ milk.','Bebemos leche.','drink','eat','read'],['They ___ bread.','Ellos comen pan.','eat','live','go']]},
{id:'verbos',t:'Él come, ella juega',ic:'➕',tip:'Con he, she o it, el verbo lleva una s: I eat, he eats.',
 w:[['eats','its','él o ella come','🍽️'],['drinks','drinks','él o ella bebe','🥤'],['plays','pléis','él o ella juega','⚽'],['reads','rids','él o ella lee','📖'],['works','uérks','él o ella trabaja','💼'],['likes','láiks','a él o ella le gusta','❤️']],
 f:[['She reads a book.','Ella lee un libro.'],['He eats chicken.','Él come pollo.'],['She likes my cat.','A ella le gusta mi gato.'],['My father works.','Mi padre trabaja.']],
 g:[['She ___ milk.','Ella bebe leche.','drinks','drink','eat'],['I ___ a book.','Leo un libro.','read','reads','plays'],['He ___ rice.','Él come arroz.','eats','eat','work']]},
{id:'negar',t:'Decir que no',ic:'🚫',tip:'Pon «don\'t» antes del verbo. Con he y she, «doesn\'t» y el verbo sin s.',
 w:[["don't",'dóunt','no (I, you, we, they)','🙅'],["doesn't",'dásent','no (he, she, it)','🙅‍♀️'],['not','not','no (con am, is, are)','❌']],
 f:[["I don't like tea.",'No me gusta el té.'],["She doesn't eat meat.",'Ella no come carne.'],['I am not tired.','No estoy cansado.'],["They don't work.",'Ellos no trabajan.']],
 g:[['I ___ like milk.','No me gusta la leche.',"don't","doesn't",'not'],['He ___ eat fish.','Él no come pescado.',"doesn't","don't",'not'],['I am ___ sad.','No estoy triste.','not',"don't","doesn't"]]},
{id:'mifrase',t:'Tu primera frase propia',ic:'🖊️',tip:'Usa estos comienzos y complétalos con lo que ya sabes.',sq:['ver','rep','lib','pru'],
 w:[['name','néim','nombre','🏷️'],['like','láik','gustar','❤️'],['have','jav','tener','🤲'],['want','uónt','querer','🙏']],
 f:[['My name is Ana.','Mi nombre es Ana.'],['I like coffee.','Me gusta el café.'],['I have a dog.','Tengo un perro.'],['I want a red phone.','Quiero un teléfono rojo.']],
 lib:[['My name is','Mi nombre es…','My name is Ana.'],['I am','Soy… o estoy…','I am happy.'],['I like','Me gusta…','I like coffee.'],['I have','Tengo…','I have two sisters.']]},
{id:'oido1',t:'Palabras que se parecen',ic:'👂',tip:'Escucha bien el sonido que cambia. En «thirty» la fuerza va al inicio; en «thirteen», al final.',sq:['ver','rec','rep','pru'],
 w:[['ship','ship','barco','🚢'],['sheep','shiip','oveja','🐑'],['three','zri','tres','3'],['tree','tri','árbol','🌳'],['thirteen','zertíin','trece','13'],['thirty','zérti','treinta','30'],['cat','kat','gato','🐱'],['cup','kap','taza','☕']],
 f:[['ship, sheep','barco, oveja'],['three, tree','tres, árbol'],['thirteen, thirty','trece, treinta'],['cat, cup','gato, taza']]},
{id:'oido2',t:'Entender frases cortas',ic:'🎧',tip:'No hace falta entender cada palabra. Busca las que ya conoces.',sq:['ver','oir','rep','pru'],
 w:[['family','fámili','familia','👨‍👩‍👧'],['house','jáus','casa','🏠'],['coffee','cófi','café','☕'],['tired','táierd','cansado','🥱']],
 f:[['My family is big.','Mi familia es grande.'],['The cat is on the table.','El gato está sobre la mesa.'],["I don't like coffee.",'No me gusta el café.'],['She is tired.','Ella está cansada.'],['We have a small house.','Tenemos una casa pequeña.']]},
{id:'oido3',t:'Reconocer preguntas',ic:'❓',tip:'La primera palabra te dice qué quieren saber: persona, lugar, cosa o tiempo.',sq:['ver','oir','rep','pru'],
 w:[['when','uén','cuándo','📅'],['where','uér','dónde','📍'],['who','ju','quién','🧑'],['what','uót','qué','❔'],['do','du','(abre la pregunta)','🗨️']],
 f:[['What is your name?','¿Cómo te llamas?'],['Where is the bathroom?','¿Dónde está el baño?'],['Who is she?','¿Quién es ella?'],['When do you work?','¿Cuándo trabajas?'],['Do you like tea?','¿Te gusta el té?'],['How are you?','¿Cómo estás?']],
 g:[['___ is the book?','¿Dónde está el libro?','Where','Who','When'],['___ you like milk?','¿Te gusta la leche?','Do','Are','Is']]},
{id:'hablo1',t:'Presentarte en voz alta',ic:'🗣️',tip:'Escucha, toca el micrófono y dilo. No importa tu acento.',
 w:[['from','from','de (origen)','🧭'],['Peru','perú','Perú','🗺️'],['in','in','en','📍'],['meet','mit','conocer','🤝'],['nice','náis','agradable','😊'],['to','tu','a, de','➡️']],
 f:[['Hello! My name is Ana.','¡Hola! Me llamo Ana.'],['I am from Peru.','Soy de Perú.'],['I live in Peru.','Vivo en Perú.'],['Nice to meet you.','Mucho gusto.']],
 g:[['I am ___ Peru.','Soy de Perú.','from','in','my'],['I ___ in Peru.','Vivo en Perú.','live','am','like']]},
{id:'hablo2',t:'Responder preguntas',ic:'💬',tip:'Alguien te pregunta y tú respondes. Responde con la frase completa.',
 w:[['how','jáu','cómo','❔'],['fine','fáin','bien','🙂'],['too','tu','también','➕'],['thanks','zanks','gracias','🙏']],
 f:[['How are you? I am fine, thanks.','¿Cómo estás? Estoy bien, gracias.'],['Do you like dogs? Yes, I like dogs.','¿Te gustan los perros? Sí, me gustan los perros.'],['Where are you from? I am from Peru.','¿De dónde eres? Soy de Perú.'],['How old are you? I am twenty years old.','¿Cuántos años tienes? Tengo veinte años.']],
 g:[['How are you? I am ___.','¿Cómo estás? Estoy bien.','fine','too','how'],['I like tea ___.','A mí también me gusta el té.','too','fine','from']]},
{id:'charla',t:'Tu primera conversación',ic:'☕',tip:'Así se pide algo en una cafetería. «Can I have…?» es «¿me da…?».',
 w:[['can','kan','poder','💪'],['here','jíer','aquí','📍'],['some','sam','algo de, un poco de','🤏'],['how much','jáu mach','cuánto cuesta','💵']],
 f:[['Good morning! Can I have a coffee, please?','¡Buenos días! ¿Me da un café, por favor?'],['Yes. Here you are.','Sí. Aquí tiene.'],['How much is it?','¿Cuánto es?'],['Thank you. Bye!','Gracias. ¡Chau!']],
 g:[['___ I have some water?','¿Me da un poco de agua?','Can','Is','How'],['How ___ is it?','¿Cuánto cuesta?','much','here','some']],
 txt:{en:'Hello! Can I have a tea and some cake, please? Yes. Here you are. Thank you. How much is it? It is five. Thank you! Bye!',es:'¡Hola! ¿Me da un té y un poco de pastel, por favor? Sí. Aquí tiene. Gracias. ¿Cuánto es? Son cinco. ¡Gracias! ¡Chau!',
  q:[['¿Qué pide?','Té y pastel','Café y pan','Agua y fruta'],['¿Cuánto cuesta?','Cinco','Diez','Dos'],['¿Dónde crees que están?','En una cafetería','En la escuela','En el baño']]}}
)}
const CE_ET=[
 {t:'Letras, sonidos y palabras',d:'Lo primero: cómo suena el inglés y las palabras de todos los días',o:'reconoces palabras escritas, sabes qué significan y cómo se dicen.',g:[['Letras y sonidos',['letra1','letra2','letra3','letra4','sonido1','sonido2','sonido3','sonido4']],['Primeras palabras',['hola','amable','num1','num2','num3','num4','num5','color','dias','meses','animal','fruta','comida','bebida','familia','cuerpo','casa','escuela']]]},
 {t:'Leer',d:'De la palabra a la frase corta',o:'lees una frase sencilla y la entiendes.',g:[['',['leer1','esto','sino','nombre','siento','edad','tengo','gusta','quiero','leer2']]]},
 {t:'Escribir y armar frases',d:'Las reglas: quién + verbo + qué',o:'escribes frases tuyas con palabras que ya conoces.',g:[['',['escribe1','pronombres','soyeres','verbos1','verbos','negar','otros','tamano','comparar','donde','juntar','pregunta','mifrase','cuento']]]},
 {t:'Escuchar y hablar',d:'Lo que ya lees, ahora de oído y en voz alta',o:'entiendes frases cortas y te presentas hablando.',g:[['',['oido1','oido2','oido3','hablo1','hablo2','charla']]]},
 {t:'Las cuatro juntas',d:'Ya tienes la base: lee, escucha, habla y escribe en A1',o:'usas el resto de la app por tu cuenta.',g:[]}];
{const O=CE_ET.flatMap((E,k)=>E.g.flatMap(g=>g[1]).map(id=>[id,k+1]));CERO.forEach(L=>{const i=O.findIndex(o=>o[0]===L.id);L.et=i<0?1:O[i][1];L.o=i<0?999:i});CERO.sort((a,b)=>a.o-b.o)}
/* etapa 5: lo primero de cada habilidad, en orden. [título, qué es, abrir, hecho] */
function ceroJt(){const n=k=>{try{return (mtGet(k,'A1')||{}).d||0}catch(e){return 0}},lv=()=>{if(S.level!=='A1')hxS().lv='A1'};return [
 ['Lee tu primera historia','Reading · un capítulo corto con dibujos de palabras',()=>{lv();window._ms={input:'reading'};ejOpen('his')},n('reading.his')>0],
 ['Escucha tu primer audio','Listening · un audio lento con preguntas',()=>mnGo('study','path'),n('study.path')>0],
 ['Di tus primeras palabras','Speaking · lo dices y ves qué se te entendió',()=>mnGo('speak','frs'),Object.keys(dtS().b).length>4],
 ['Ordena tu escritura','Writing · mayúsculas, puntos y orden de la frase',()=>{ueS().lv='A1';mnGo('writing','ref')},n('writing.ref')>0],
 ['Responde un mensaje','Writing · tu primer mensaje real',()=>{lv();ejOpen('men')},n('writing.men')>0],
 ['Empieza las clases A1','Gramática · mes por mes, desde el alfabeto',()=>{lxS().fold='A1';lxS().sub='cls';mnGo('learn','lv')},!!GRAM.filter(t=>t.lv==='A1').find(t=>(lxP(t.id).prac||0)>0)]]}
/* cuánto lleva de un grupo de lecciones: lo usan las recomendaciones de cada habilidad */
const ceroG=ids=>{const d=ids.filter(id=>ceroP(id).ok).length;return {d,t:ids.length,ok:d>=Math.ceil(ids.length*.8)}},ceroEt=(n,g)=>{const E=CE_ET[n-1].g;return g==null?E.flatMap(x=>x[1]):E[g][1]};
/* abre la ruta en la etapa pedida: la primera lección sin hacer de ese grupo */
function ceroTo(ids){const id=ids.find(x=>!ceroP(x).ok)||ids[0];window._mg='english';mnGo('learn','cero');ceroOpen(CERO.findIndex(L=>L.id===id))}
/* en las clases, el paso 0 es Desde cero, y el primer mes empieza por el alfabeto */
MON.en.A1[0]=['alph','be','pron','num'];
{const a=GRAM.findIndex(t=>t.id==='alph'),b=GRAM.findIndex(t=>t.id==='be');if(a>b&&b>=0){const [x]=GRAM.splice(a,1);GRAM.splice(b,0,x)}}
{const _f=lxFolders;lxFolders=function(){const h=_f.apply(this,arguments);if(TL()!=='en')return h;const d=CERO.filter(L=>ceroP(L.id).ok).length,n=CERO.length,k=Math.round(d/n*100);
  return h.replace('<div class="lf-grid">','<button class="cr-p0'+(d===n?' ok':'')+'" onclick="mnGo(\'learn\',\'cero\')"><span class="cr-n">'+(d===n?'✓':'0')+'</span><span class="cr-tx"><b>Empieza aquí si no sabes nada: Desde cero</b><small>Letras, sonidos, palabras, leer, escribir, escuchar y hablar, en ese orden. Después sigue A1.</small></span><span class="cr-ct">'+(d?d+' de '+n:n+' lecciones')+'</span></button><p class="msg cr-or">Después, en orden: A1, A2, B1, B2, C1 y C2. Cada nivel usa lo del anterior.</p><div class="lf-grid">')}}

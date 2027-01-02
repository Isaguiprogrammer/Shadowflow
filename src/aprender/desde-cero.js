/* ===================== APRENDER · DESDE CERO: lecciones para quien no sabe nada ===================== */
/* Un solo tema por lección y ninguna palabra en inglés que no se haya enseñado antes (tools/pruebas/cero.js lo comprueba).
   w: [inglés, cómo suena, español, dibujo] · f: [inglés, español] · g: [frase con ___, español, correcta, otra, otra]. El id guarda el progreso: no cambiarlo. */
const CERO=[
{id:'hola',t:'Saludos',ic:'👋',tip:'Así se saluda a la gente.',
 w:[['hello','jelóu','hola','👋'],['bye','bái','chau','🚶'],['good morning','gud mórnin','buenos días','🌅'],['good night','gud náit','buenas noches','🌙'],
  ['good afternoon','gud áfternun','buenas tardes','☀️'],['good evening','gud ívnin','buenas noches (al llegar)','🌆'],['see you','si iu','nos vemos','🤝'],['welcome','uélcam','bienvenido','🤗']],
 f:[['Hello!','¡Hola!'],['Good morning!','¡Buenos días!'],['Good night!','¡Buenas noches!'],['Bye!','¡Chau!'],['Good afternoon!','¡Buenas tardes!'],['Welcome!','¡Bienvenido!'],['Bye! See you!','¡Chau! ¡Nos vemos!']]},
{id:'amable',t:'Ser amable',ic:'🙏',tip:'Palabras para portarte bien con los demás.',
 w:[['please','plis','por favor','🤲'],['thank you','zenk iu','gracias','🙏'],['sorry','sóri','perdón','😔']],
 f:[['Please.','Por favor.'],['Thank you!','¡Gracias!'],['Sorry!','¡Perdón!']]},
{id:'num1',t:'Números del 1 al 5',ic:'🖐️',tip:'Cuenta con tus dedos mientras escuchas.',
 w:[['one','uán','uno','1️⃣'],['two','tu','dos','2️⃣'],['three','zri','tres','3️⃣'],['four','for','cuatro','4️⃣'],['five','fáiv','cinco','5️⃣']],
 f:[['One, two, three.','Uno, dos, tres.'],['Four, five.','Cuatro, cinco.']]},
{id:'num2',t:'Números del 6 al 10',ic:'🔟',tip:'Sigue contando con la otra mano.',
 w:[['six','six','seis','6️⃣'],['seven','séven','siete','7️⃣'],['eight','éit','ocho','8️⃣'],['nine','náin','nueve','9️⃣'],['ten','ten','diez','🔟']],
 f:[['Six, seven, eight.','Seis, siete, ocho.'],['Nine, ten.','Nueve, diez.']]},
{id:'num3',t:'Números del 11 al 15',ic:'🔢',tip:'Después del diez, cada número tiene su nombre.',
 w:[['eleven','iléven','once','11'],['twelve','tuélv','doce','12'],['thirteen','zertín','trece','13'],['fourteen','fortín','catorce','14'],['fifteen','fiftín','quince','15']],
 f:[['Eleven, twelve.','Once, doce.'],['Thirteen, fourteen, fifteen.','Trece, catorce, quince.']]},
{id:'num4',t:'Números del 16 al 20',ic:'🧮',tip:'Casi todos terminan en «teen».',
 w:[['sixteen','sixtín','dieciséis','16'],['seventeen','seventín','diecisiete','17'],['eighteen','eitín','dieciocho','18'],['nineteen','naintín','diecinueve','19'],['twenty','tuénti','veinte','20']],
 f:[['Sixteen, seventeen.','Dieciséis, diecisiete.'],['Eighteen, nineteen, twenty.','Dieciocho, diecinueve, veinte.']]},
{id:'num5',t:'Decenas hasta 100',ic:'💯',tip:'Para 21 di «twenty one»: veinte uno.',
 w:[['thirty','zérti','treinta','30'],['forty','fórti','cuarenta','40'],['fifty','fífti','cincuenta','50'],['sixty','síxti','sesenta','60'],['seventy','séventi','setenta','70'],['eighty','éiti','ochenta','80'],['ninety','náinti','noventa','90'],['one hundred','uán jándred','cien','100']],
 f:[['Twenty one.','Veintiuno.'],['Thirty, forty, fifty.','Treinta, cuarenta, cincuenta.'],['One hundred.','Cien.']]},
{id:'color',t:'Colores',ic:'🎨',tip:'Mira el color y di su nombre.',
 w:[['red','red','rojo','🔴'],['blue','blu','azul','🔵'],['green','grin','verde','🟢'],['yellow','iélou','amarillo','🟡'],['black','blak','negro','⚫'],['white','uáit','blanco','⚪'],
  ['pink','pink','rosado','🌸'],['purple','pérpol','morado','🍇'],['brown','bráun','marrón','🟤'],['gray','gréi','gris','🐘'],['orange','órench','anaranjado','🟠'],['gold','góuld','dorado','🥇']],
 f:[['Red, blue.','Rojo, azul.'],['Green, yellow.','Verde, amarillo.'],['Black, white.','Negro, blanco.'],['Pink, purple.','Rosado, morado.'],['Brown, gray.','Marrón, gris.']]},
{id:'animal',t:'Animales',ic:'🐶',tip:'El color va antes: black dog es perro negro.',
 w:[['dog','dog','perro','🐶'],['cat','cat','gato','🐱'],['bird','berd','pájaro','🐦'],['fish','fish','pez','🐟'],['cow','cáu','vaca','🐮'],['horse','jors','caballo','🐴'],
  ['lion','láion','león','🦁'],['tiger','táiguer','tigre','🐯'],['elephant','élefant','elefante','🐘'],['monkey','mánki','mono','🐵'],['bear','ber','oso','🐻'],['pig','pig','cerdo','🐷'],['sheep','ship','oveja','🐑'],['duck','dak','pato','🦆'],['rabbit','rábit','conejo','🐰'],['mouse','máus','ratón','🐭'],['frog','frog','rana','🐸'],['snake','snéik','serpiente','🐍'],['turtle','tértol','tortuga','🐢']],
 f:[['Black dog.','Perro negro.'],['White cat.','Gato blanco.'],['Blue bird.','Pájaro azul.'],['Brown bear.','Oso marrón.'],['Green frog.','Rana verde.'],['Pink pig.','Cerdo rosado.']]},
{id:'fruta',t:'Frutas',ic:'🍎',tip:'Frutas que comes todos los días.',
 w:[['apple','ápol','manzana','🍎'],['banana','banána','plátano','🍌'],['orange','órench','naranja','🍊'],['grapes','gréips','uvas','🍇'],
  ['strawberry','stróberi','fresa','🍓'],['pineapple','páinapol','piña','🍍'],['watermelon','uótermelon','sandía','🍉'],['mango','mángou','mango','🥭'],['pear','per','pera','🍐'],['lemon','lémon','limón','🍋'],['cherry','chéri','cereza','🍒'],['peach','pich','durazno','🍑']],
 f:[['Red apple.','Manzana roja.'],['Yellow banana.','Plátano amarillo.'],['Green grapes.','Uvas verdes.'],['Red strawberry.','Fresa roja.'],['Yellow lemon.','Limón amarillo.']]},
{id:'comida',t:'Comida',ic:'🍞',tip:'Cosas ricas para comer.',
 w:[['bread','bred','pan','🍞'],['egg','eg','huevo','🥚'],['rice','ráis','arroz','🍚'],['chicken','chíken','pollo','🍗'],
  ['meat','mit','carne','🥩'],['soup','sup','sopa','🍲'],['cheese','chis','queso','🧀'],['cake','kéik','torta','🍰'],['potato','potéito','papa','🥔'],['tomato','toméito','tomate','🍅'],['salad','sálad','ensalada','🥗'],['cookie','kúki','galleta','🍪'],['ice cream','áis krim','helado','🍦']],
 f:[['Bread, please.','Pan, por favor.'],['Two eggs.','Dos huevos.'],['Rice, thank you.','Arroz, gracias.'],['Soup, please.','Sopa, por favor.'],['Cake, thank you.','Torta, gracias.'],['Red tomato.','Tomate rojo.']]},
{id:'bebida',t:'Bebidas',ic:'🥛',tip:'Cosas para tomar.',
 w:[['water','uóter','agua','💧'],['milk','milk','leche','🥛'],['juice','yus','jugo','🧃'],
  ['tea','ti','té','🍵'],['coffee','kófi','café','☕'],['soda','sóuda','gaseosa','🥤'],['lemonade','lemonéid','limonada','🍋']],
 f:[['Water, please.','Agua, por favor.'],['White milk.','Leche blanca.'],['Orange juice.','Jugo de naranja.'],['Tea, please.','Té, por favor.'],['Coffee, thank you.','Café, gracias.']]},
{id:'familia',t:'Familia',ic:'👪',tip:'Las personas de tu casa.',
 w:[['mom','mom','mamá','👩'],['dad','dad','papá','👨'],['brother','bróder','hermano','👦'],['sister','síster','hermana','👧'],['baby','béibi','bebé','👶'],
  ['mother','máder','madre','🤱'],['father','fáder','padre','👨'],['son','san','hijo','👦'],['daughter','dóter','hija','👧'],['grandma','gránma','abuela','👵'],['grandpa','gránpa','abuelo','👴'],['uncle','ánkol','tío','🧔'],['aunt','ant','tía','👩'],['cousin','cásin','primo, prima','🧒'],['friend','frend','amigo, amiga','🤝']],
 f:[['Hello, mom!','¡Hola, mamá!'],['Good night, dad.','Buenas noches, papá.'],['Bye, baby!','¡Chau, bebé!'],['Hello, grandma!','¡Hola, abuela!'],['Good night, grandpa.','Buenas noches, abuelo.'],['Bye, friend!','¡Chau, amigo!']]},
{id:'cuerpo',t:'El cuerpo',ic:'✋',tip:'Tócate esa parte cuando la escuches.',
 w:[['head','jed','cabeza','🙂'],['eye','ái','ojo','👁️'],['ear','íar','oreja','👂'],['nose','nóus','nariz','👃'],['mouth','máuz','boca','👄'],['hand','jand','mano','✋'],
  ['hair','jer','pelo','💇'],['face','féis','cara','😀'],['arm','arm','brazo','💪'],['leg','leg','pierna','🦵'],['foot','fut','pie','🦶'],['finger','fínguer','dedo','☝️'],['tooth','tuz','diente','🦷']],
 f:[['Two eyes.','Dos ojos.'],['One nose.','Una nariz.'],['Two hands.','Dos manos.'],['One head, two ears.','Una cabeza, dos orejas.'],['Ten fingers.','Diez dedos.']]},
{id:'casa',t:'La casa',ic:'🏠',tip:'Cosas que hay en tu casa.',
 w:[['house','jáus','casa','🏠'],['door','dor','puerta','🚪'],['table','téibol','mesa','🍽️'],['chair','cher','silla','🪑'],['bed','bed','cama','🛏️'],
  ['window','uíndou','ventana','🪟'],['kitchen','kíchen','cocina','🍳'],['bathroom','bázrum','baño','🛁'],['bedroom','bédrum','dormitorio','🛏️'],['sofa','sóufa','sofá','🛋️'],['lamp','lamp','lámpara','💡'],['key','ki','llave','🔑'],['phone','fóun','teléfono','📱']],
 f:[['White house.','Casa blanca.'],['Blue door.','Puerta azul.'],['Four chairs.','Cuatro sillas.'],['Two windows.','Dos ventanas.'],['Brown sofa.','Sofá marrón.']]},
{id:'escuela',t:'La escuela',ic:'✏️',tip:'Cosas que llevas a la escuela.',
 w:[['school','skul','escuela','🏫'],['book','buk','libro','📕'],['pencil','pénsil','lápiz','✏️'],['bag','bag','mochila','🎒'],
  ['pen','pen','lapicero','🖊️'],['paper','péiper','papel','📄'],['ruler','rúler','regla','📏'],['eraser','iréiser','borrador','🧽'],['desk','desk','carpeta, escritorio','🗄️'],['teacher','tícher','profesor','🧑‍🏫'],['notebook','nóutbuk','cuaderno','📓'],['scissors','sísors','tijeras','✂️']],
 f:[['Red book.','Libro rojo.'],['Yellow pencil.','Lápiz amarillo.'],['Green bag.','Mochila verde.'],['Hello, teacher!','¡Hola, profesor!'],['Blue pen.','Lapicero azul.']]},
{id:'esto',t:'Esto es',ic:'👉',tip:'Di «a» antes de una cosa. Si empieza con a o e, di «an»: an apple.',
 w:[['this','dis','esto','👇'],['is','is','es','🟰'],['a','a','un, una','☝️'],['an','an','un, una (antes de a, e)','🍏']],
 f:[['This is a dog.','Esto es un perro.'],['This is a book.','Esto es un libro.'],['This is an apple.','Esto es una manzana.']],
 g:[['This is ___ cat.','Esto es un gato.','a','an','is'],['This is ___ egg.','Esto es un huevo.','an','a','this'],['This ___ a house.','Esto es una casa.','is','a','an']]},
{id:'sino',t:'Decir sí o no',ic:'👍',tip:'Para preguntar, «is» va primero.',
 w:[['yes','ies','sí','👍'],['no','nóu','no','👎']],
 f:[['Is this a dog? Yes.','¿Esto es un perro? Sí.'],['Is this a cat? No.','¿Esto es un gato? No.']],
 g:[['Is this a fish? ___.','Sí.','Yes','No','Bye'],['Is this a cow? ___.','No.','No','Yes','Hello']]},
{id:'nombre',t:'Mi nombre',ic:'🏷️',tip:'Para decir cómo te llamas.',
 w:[['my','mái','mi','🙋'],['name','néim','nombre','🏷️'],['I','ái','yo','🧒'],['am','am','soy, estoy','🟰']],
 f:[['My name is Ana.','Mi nombre es Ana.'],['I am Tom.','Yo soy Tom.'],['Hello! My name is Tom.','¡Hola! Mi nombre es Tom.']],
 g:[['My ___ is Ana.','Mi nombre es Ana.','name','am','my'],['I ___ Tom.','Yo soy Tom.','am','is','my'],['___ name is Ana.','Mi nombre es Ana.','My','I','Am']]},
{id:'siento',t:'Cómo me siento',ic:'😊',tip:'Primero di «I am» y luego cómo estás.',
 w:[['happy','jápi','feliz','😊'],['sad','sad','triste','😢'],['tired','táierd','cansado','🥱'],['hungry','jángri','con hambre','😋'],
  ['angry','ángri','enojado','😠'],['thirsty','zérsti','con sed','🥤'],['scared','skerd','asustado','😨'],['sick','sik','enfermo','🤒']],
 f:[['I am happy.','Estoy feliz.'],['I am sad.','Estoy triste.'],['I am hungry.','Tengo hambre.'],['I am thirsty.','Tengo sed.'],['I am sick.','Estoy enfermo.']],
 g:[['I am ___.','Estoy feliz.','happy','sad','tired'],['I am ___.','Tengo hambre.','hungry','happy','sad'],['I ___ tired.','Estoy cansado.','am','is','my']]},
{id:'edad',t:'Mi edad',ic:'🎂',tip:'En inglés se dice «I am» y el número: soy seis años.',
 w:[['years','íars','años','📅'],['old','óuld','de edad, viejo','🎂']],
 f:[['I am six years old.','Tengo seis años.'],['I am ten years old.','Tengo diez años.']],
 g:[['I am seven ___ old.','Tengo siete años.','years','yes','my'],['I am eight years ___.','Tengo ocho años.','old','am','is'],['I ___ nine years old.','Tengo nueve años.','am','is','old']]},
{id:'tengo',t:'Decir lo que tengo',ic:'🎒',tip:'«I have» es «yo tengo».',
 w:[['have','jav','tener','🤲']],
 f:[['I have a dog.','Tengo un perro.'],['I have a red bag.','Tengo una mochila roja.'],['I have two sisters.','Tengo dos hermanas.']],
 g:[['I ___ a cat.','Tengo un gato.','have','am','is'],['I have ___ brother.','Tengo un hermano.','a','an','is'],['___ have a book.','Tengo un libro.','I','My','Am']]},
{id:'gusta',t:'Decir lo que me gusta',ic:'❤️',tip:'«I like» es «me gusta».',
 w:[['like','láik','gustar','❤️']],
 f:[['I like milk.','Me gusta la leche.'],['I like my school.','Me gusta mi escuela.'],['I like dogs.','Me gustan los perros.']],
 g:[['I ___ bread.','Me gusta el pan.','like','am','is'],['I like ___ mom.','Quiero a mi mamá.','my','I','am'],['___ like rice.','Me gusta el arroz.','I','My','Is']]},
{id:'quiero',t:'Pedir lo que quiero',ic:'🙋',tip:'«I want» es «quiero». Di «please» al final.',
 w:[['want','uant','querer','🙋']],
 f:[['I want water, please.','Quiero agua, por favor.'],['I want an apple.','Quiero una manzana.'],['I want juice, please.','Quiero jugo, por favor.']],
 g:[['I ___ milk, please.','Quiero leche, por favor.','want','am','is'],['I want bread, ___.','Quiero pan, por favor.','please','sorry','bye'],['I want ___ egg.','Quiero un huevo.','an','a','is']]},
{id:'otros',t:'Hablar de otras personas',ic:'🧑‍🤝‍🧑',tip:'«He» es él. «She» es ella.',
 w:[['he','ji','él','👦'],['she','shi','ella','👧']],
 f:[['She is my mom.','Ella es mi mamá.'],['He is my dad.','Él es mi papá.'],['She is happy.','Ella está feliz.']],
 g:[['___ is my sister.','Ella es mi hermana.','She','He','I'],['___ is my brother.','Él es mi hermano.','He','She','My'],['He ___ tired.','Él está cansado.','is','am','have']]},
{id:'tamano',t:'Tamaños',ic:'🐘',tip:'El tamaño va antes de la cosa, igual que el color.',
 w:[['big','big','grande','🐘'],['small','smol','pequeño','🐜']],
 f:[['A big dog.','Un perro grande.'],['A small cat.','Un gato pequeño.'],['My house is big.','Mi casa es grande.']],
 g:[['A horse is ___.','Un caballo es grande.','big','small','sad'],['A baby is ___.','Un bebé es pequeño.','small','big','old'],['I have a ___ bed.','Tengo una cama grande.','big','is','am']]},
{id:'comparar',t:'Comparar',ic:'⚖️',tip:'«bigger than» es «más grande que».',
 w:[['bigger','bíguer','más grande','🐘'],['smaller','smóler','más pequeño','🐜'],['than','dan','que','⚖️']],
 f:[['A horse is bigger than a dog.','Un caballo es más grande que un perro.'],['A cat is smaller than a cow.','Un gato es más pequeño que una vaca.']],
 g:[['A cow is bigger ___ a bird.','Una vaca es más grande que un pájaro.','than','is','a'],['A fish is ___ than a horse.','Un pez es más pequeño que un caballo.','smaller','bigger','big'],['A house is ___ than a chair.','Una casa es más grande que una silla.','bigger','smaller','small']]},
{id:'donde',t:'Dónde está',ic:'📍',tip:'«the» es «el» o «la».',
 w:[['where','uér','dónde','❓'],['in','in','dentro de','📥'],['on','on','encima de','🔼'],['under','ánder','debajo de','🔽'],['the','de','el, la','👉']],
 f:[['Where is the cat?','¿Dónde está el gato?'],['The cat is under the table.','El gato está debajo de la mesa.'],['The book is on the bed.','El libro está encima de la cama.'],['The pencil is in the bag.','El lápiz está dentro de la mochila.']],
 g:[['___ is the dog?','¿Dónde está el perro?','Where','Yes','The'],['The book is ___ the bag.','El libro está dentro de la mochila.','in','on','under'],['The cat is ___ the chair.','El gato está debajo de la silla.','under','in','on']]},
{id:'juntar',t:'Juntar palabras',ic:'➕',tip:'«and» es «y». «with» es «con».',
 w:[['and','and','y','➕'],['with','uid','con','🤝']],
 f:[['A dog and a cat.','Un perro y un gato.'],['Bread with egg.','Pan con huevo.'],['I am with my dad.','Estoy con mi papá.']],
 g:[['Mom ___ dad.','Mamá y papá.','and','with','than'],['Rice ___ chicken.','Arroz con pollo.','with','under','than'],['I have a pencil ___ a book.','Tengo un lápiz y un libro.','and','in','is']]},
{id:'pregunta',t:'Hacer preguntas',ic:'💬',tip:'Así preguntas cosas a otra persona.',
 w:[['what','uat','qué','❔'],['who','ju','quién','🕵️'],['how','jáu','cómo','🤔'],['you','iu','tú','👉'],['your','ior','tu (de ti)','🎁'],['are','ar','eres, estás','🟰'],['fine','fáin','bien','👌']],
 f:[['How are you? I am fine.','¿Cómo estás? Estoy bien.'],['What is your name?','¿Cómo te llamas?'],['How old are you?','¿Cuántos años tienes?'],['Who is she? She is my mom.','¿Quién es ella? Es mi mamá.']],
 g:[['___ are you?','¿Cómo estás?','How','Who','Where'],['What is ___ name?','¿Cómo te llamas?','your','you','my'],['___ is this?','¿Qué es esto?','What','How','You'],['How old ___ you?','¿Cuántos años tienes?','are','am','is']]},
{id:'cuento',t:'Mi primer cuento',ic:'📖',tip:'Aquí no hay palabras nuevas. Mira cuánto sabes ya.',
 w:[['dog','dog','perro','🐶'],['house','jáus','casa','🏠'],['mom','mom','mamá','👩'],['happy','jápi','feliz','😊'],['milk','milk','leche','🥛']],
 f:[['I have a small dog.','Tengo un perro pequeño.'],['I like my house.','Me gusta mi casa.']],
 txt:{en:'Hello! My name is Ana. I am seven years old. I have a small dog. The dog is black and white. He is under my bed. I like my dog.',
  es:'¡Hola! Me llamo Ana. Tengo siete años. Tengo un perro pequeño. El perro es negro y blanco. Está debajo de mi cama. Quiero a mi perro.',
  q:[['¿Cuántos años tiene Ana?','Siete','Diez','Cinco'],['¿Dónde está el perro?','Debajo de la cama','Encima de la mesa','Dentro de la mochila'],['¿De qué color es el perro?','Negro y blanco','Rojo','Azul y verde']]}}
];
let CR=null; /* lección abierta: {i, step, k, q, ok, sel} (no se guarda) */
const ceroP=id=>(S.cero||{})[id]||{};
const ceroMix=a=>shuffle(a);
function ceroSay(t){say(t,.85)}
const ceroBtn=(t,cls)=>'<button class="cr-say'+(cls||'')+'" data-s="'+esc(t)+'" onclick="ceroSay(this.dataset.s)" aria-label="Escuchar '+esc(t)+'">🔊</button>';
/* la ruta: qué sigue (si ya avanzó, lo siguiente a lo último hecho), los pasos de cada lección según su etapa, y cortar audio y micrófono */
const ceroNx=()=>{let l=-1;CERO.forEach((L,i)=>{if(ceroP(L.id).ok)l=i});const a=CERO.findIndex((L,i)=>i>l&&!ceroP(L.id).ok);return a>=0?a:CERO.findIndex(L=>!ceroP(L.id).ok)};
const CE_SQ={1:['ver','rep','rec','pru'],2:['ver','rep','leer','pru'],3:['ver','rep','esc','pru'],4:['ver','oir','hab','pru']},ceroSq=L=>L.sq||CE_SQ[L.et||1];
function ceroStop(){stopSay();try{ejStop()}catch(e){}}
function ceroAdv(){const q=ceroSq(CERO[CR.i]);ceroGo(q[q.indexOf(CR.step)+1])}
function ceroOpen(i){ceroStop();CR={i,step:'ver',k:0};ceroRender();window.scrollTo({top:0})}
function ceroExit(){ceroStop();CR=null;ceroRender();window.scrollTo({top:0})}
const ceroPic=p=>'<span class="cr-pic'+(/^[\dA-Z]{1,3}$/.test(p)?' num':'')+'" aria-hidden="true">'+p+'</span>';
/* opciones: las de la lección y, si son pocas, de las anteriores (nunca algo que no se haya visto) */
function ceroOps(w){const L=CERO[CR.i],seen=CERO.slice(0,CR.i).filter(x=>!x.let===!L.let).flatMap(x=>x.w),near=ceroMix(L.w.filter(x=>x[0]!==w[0])),far=ceroMix(seen.filter(x=>x[0]!==w[0]&&x[2]!==w[2]&&!near.some(y=>y[0]===x[0])));return ceroMix([w].concat(near.concat(far).slice(0,2)))}
const ceroHear=w=>{const O=ceroOps(w);return {say:w[4]||w[0],ans:w[0],op:O.map(x=>x[0]),pic:Object.fromEntries(O.map(x=>[x[0],CERO[CR.i].let?[x[0],'']:[x[3],x[2]]]))}};
/* tres significados en español para una frase: el suyo y dos de frases ya vistas */
function ceroEs(f){const o=[f[1]];for(const L of [CERO[CR.i]].concat(CERO.slice(0,CR.i).reverse()))for(const x of ceroMix(L.f))if(o.length<3&&(/[.!?]$/.test(x[0])||L===CERO[CR.i])&&!o.includes(x[1])&&!CERO[CR.i].let&&!L.let)o.push(x[1]);return ceroMix(o)}
const ceroWs=t=>t.replace(/[.!?,]/g,'').split(' ');
function ceroGo(step){const L=CERO[CR.i];ceroStop();Object.assign(CR,{step,k:0,ok:0,sel:null,tl:[],mic:null});
  if(step==='leer')CR.q=ceroMix(L.f).slice(0,5).map(f=>({t:f[0],lee:1,ans:f[1],say:f[0],op:ceroEs(f)}));
  if(step==='oir')CR.q=ceroMix(L.f).slice(0,5).map(f=>({aud:1,t:f[0],ans:f[1],say:f[0],op:ceroEs(f)}));
  if(step==='esc'){const W=ceroMix(L.w.filter(w=>/^[a-z]{3,8}$/.test(w[0]))).slice(0,3),P=ceroMix(L.f.filter(f=>{const n=ceroWs(f[0]).length;return n>2&&n<8&&!/[.!?] /.test(f[0])})).slice(0,3);
    CR.q=W.map(w=>({ord:1,es:w[2],big:w[3],ans:w[0],say:w[0],tx:ceroJum([...w[0]])})).concat(P.map(f=>({ord:2,es:f[1],ans:ceroWs(f[0]).join(' '),fin:(f[0].match(/[.!?]$/)||[''])[0],say:f[0],tx:ceroJum(ceroWs(f[0]))})))}
  if(step==='hab')CR.q=L.f.slice(0,5).map(f=>({hab:1,t:f[0],es:f[1],say:f[0]}));
  if(step==='lib')CR.q=L.lib.map(x=>({lib:1,st:x[0],es:x[1],ej:x[2]}));
  if(step==='rec')CR.q=ceroMix(L.w).slice(0,8).map(ceroHear);
  if(step==='pru'){const g=ceroMix(L.g||[]).slice(0,3).map(x=>({t:x[0],sub:x[1],ans:x[2],say:x[0].replace('___',x[2]),op:ceroMix(x.slice(2))}));
    const ws=ceroMix(L.w),q=[];for(let n=0;q.length<5-g.length;n++){const w=ws[n%ws.length];
      q.push((n+Math.floor(n/ws.length))%2?ceroHear(w):{t:L.let?'¿Qué letra se llama «'+w[1]+'»?':'¿Cómo se dice «'+w[2]+'»?',big:L.let?'':w[3],ans:w[0],say:w[4]||w[0],op:ceroOps(w).map(x=>x[0])})}
    CR.q=ceroMix(g.concat(q))}
  if(step==='txt')CR.q=L.txt.q.map(x=>({t:x[0],ans:x[1],op:ceroMix(x.slice(1))}));
  ceroRender();window.scrollTo({top:0});
  if(step==='rep')ceroSay(L.f[0][0]);else ceroAsk()}
/* fichas revueltas, nunca ya en orden */
function ceroJum(a){let b=a;for(let n=0;n<9&&b.join()===a.join();n++)b=ceroMix(a);return b}
function ceroTile(i){const q=CR.q[CR.k];if(CR.sel!=null)return;const n=CR.tl.indexOf(i);if(n>=0)CR.tl.splice(n,1);else CR.tl.push(i);if(CR.tl.length===q.tx.length){const u=CR.tl.map(j=>q.tx[j]).join(q.ord===1?'':' ');CR.sel=u.toLowerCase()===q.ans.toLowerCase()?1:0;if(CR.sel)CR.ok++;try{sfx(CR.sel?'ok':'bad')}catch(e){}ceroSay(q.say)}ceroRender()}
/* decir la frase: con el micrófono si hay; si no, en voz alta */
async function ceroMic(){const q=CR.q[CR.k],c0=CR;if(EJ.rc){EJ.rc.stop();return}stopSay();const e0=$('ej');if(e0&&window._sec!=='ej')e0.innerHTML='';await dtLoad();if(!shCan()){CR.mic={self:1};return ceroRender()}shEn(ceroMic);const c=await shSay(q.t,t=>{const e=$('sh-m');if(e)e.textContent=t});if(!c||CR!==c0||CR.q[CR.k]!==q)return;CR.mic=c;if(!c.er)try{sfx(c.pct>=60?'ok':'tap')}catch(e){}ceroRender()}
/* tu propia frase: tiene que empezar como el modelo y decir algo más */
function ceroLib(){const q=CR.q[CR.k],e=$('cr-in'),v=e?e.value.trim().replace(/\s+/g,' '):'',ok=v.toLowerCase().startsWith(q.st.toLowerCase()+' ')&&v.length>q.st.length+2;q.u=v;if(!v)return e&&e.focus();q.no=!ok;if(ok){CR.sel=1;try{sfx('ok')}catch(x){}}else try{sfx('bad')}catch(x){}ceroRender();if(ok)ceroSay(v)}
/* las preguntas de oído suenan solas */
const ceroAsk=()=>{const q=CR.q&&CR.q[CR.k];if(q&&(q.pic||q.aud||q.hab)&&CR.step!=='ver')ceroSay(q.say)};
function ceroPick(n){if(CR.sel!=null)return;const q=CR.q[CR.k];CR.sel=n;const ok=q.op[n]===q.ans;if(ok)CR.ok++;try{sfx(ok?'ok':'bad')}catch(e){}ceroRender();if(q.say&&(CR.step==='pru'||CR.step==='leer')&&!q.pic)ceroSay(q.say)}
function ceroNext(){const L=CERO[CR.i];ceroStop();
  if(CR.step==='rep'){if(++CR.k>=L.f.length)return ceroAdv();ceroRender();return ceroSay(L.f[CR.k][0])}
  CR.sel=null;CR.tl=[];CR.mic=null;if(++CR.k<CR.q.length){ceroRender();return ceroAsk()}
  if(!['pru','txt'].includes(CR.step))return ceroAdv();
  if(CR.step==='pru'){const n=CR.ok,pass=n>=4,p=ceroP(L.id);S.cero=S.cero||{};S.cero[L.id]={ok:!!(p.ok||pass),best:Math.max(p.best||0,n),ts:Date.now()};save();CR.score=n;
    if(pass&&L.txt)return ceroGo('txt');CR.step='fin';ceroRender();return window.scrollTo({top:0})}
  CR.tok=CR.ok;CR.step='fin';ceroRender();window.scrollTo({top:0})}
function ceroKeep(){const L=CERO[CR.i];let n=0;L.w.forEach(w=>{if(!w[0].includes(' ')&&w[0].length>1){const k=clean(w[0]);if(gSaveOne({w:k,lv:'A1',es:w[2],ex:''}))n++}});save();toast(n?'✓ '+n+' palabras guardadas en Vocabulario':'Ya las tenías guardadas')}
/* la lista por etapas: cada una dice para qué es y cuánto llevas; solo se abre la que toca */
function ceroList(){const nx=ceroNx(),ce=nx<0?5:CERO[nx].et,done=CERO.filter(L=>ceroP(L.id).ok).length,it=L=>{const i=CERO.indexOf(L);return '<button class="cr-it'+(i===nx?' next':'')+'" onclick="ceroOpen('+i+')">'+ceroPic(L.ic)+'<span class="cr-tx"><b>'+L.t+'</b><small>Lección '+(i+1)+(i===nx?' · Sigue esta':'')+'</small></span>'+(ceroP(L.id).ok?'<span class="cr-go">✓ Hecha</span>':'')+'</button>'};
  return '<div class="cr cr-rt"><h2>Desde cero</h2><p class="msg">El orden para aprender inglés sin saber nada. Sigue las etapas de arriba abajo; si algo ya lo sabes, sáltalo. Llevas '+done+' de '+CERO.length+' lecciones.</p>'+(nx>=0?'<button class="og-cta" onclick="ceroOpen('+nx+')">'+(done?'Seguir':'Empezar')+': '+CERO[nx].t+' →</button>':'')+
   CE_ET.map((E,k)=>{const n=k+1,L=CERO.filter(x=>x.et===n),T=n===5?ceroJt():null,t=T?T.length:L.length,d=T?T.filter(x=>x[3]).length:L.filter(x=>ceroP(x.id).ok).length;return '<details class="cr-et'+(d===t?' ok':'')+'"'+(n===ce?' open':'')+'><summary><span class="cr-n">'+(d===t?'✓':n)+'</span><span class="cr-tx"><b>'+E.t+'</b><small>'+E.d+'</small></span><span class="cr-ct">'+d+' de '+t+'</span></summary><p class="cr-ob">Al terminar: '+E.o+'</p>'+
     (T?'<div class="cr-list">'+T.map((x,i)=>'<button class="cr-it" onclick="ceroJt()['+i+'][2]()"><span class="cr-n">'+(i+1)+'</span><span class="cr-tx"><b>'+x[0]+'</b><small>'+x[1]+'</small></span>'+(x[3]?'<span class="cr-go">✓ Hecha</span>':'')+'</button>').join('')+'</div>':E.g.map(g=>(g[0]?'<h3>'+g[0]+'</h3>':'')+'<div class="cr-list">'+g[1].map(id=>it(CERO.find(x=>x.id===id))).join('')+'</div>').join(''))+'</details>'}).join('')+
   '<button class="cr-sec" onclick="ejOpen(\'chu\')">Ver las chuletas: listas completas para consultar</button></div>'}
function ceroLesson(){const L=CERO[CR.i],st=CR.step,names={ver:'Escucha',rep:'Repite',rec:'Juega',leer:'Lee',oir:'Escucha',esc:'Escribe',hab:'Habla',lib:'Tu frase',pru:'Prueba',txt:'Lee',fin:'Fin'};
  let h='<div class="cr"><div class="cr-top"><button onclick="ceroExit()">← Lecciones</button><span class="msg">Lección '+(CR.i+1)+' · '+names[st]+'</span></div>';
  if(st==='ver'){h+='<h2>'+L.t+'</h2><p class="msg">'+L.tip+'</p><p><b>Toca cada dibujo para oírlo.</b></p><div class="cr-words">'+L.w.map(w=>'<button class="cr-w" data-s="'+esc(w[4]||w[0])+'" onclick="ceroSay(this.dataset.s)">'+ceroPic(w[3])+'<b>'+(w[5]?esc(w[0]).replace(w[5],'<u>'+w[5]+'</u>'):esc(w[0]))+'</b><i>'+(L.let?'se llama':'suena')+' «'+esc(w[1])+'»</i><span>'+esc(w[2])+'</span></button>').join('')+'</div><button class="og-cta" onclick="ceroAdv()">Seguir →</button>'}
  else if(st==='rep'){const f=L.f[CR.k];h+='<p><b>Escucha y dilo fuerte.</b></p><p class="msg">'+(CR.k+1)+' de '+L.f.length+'</p><div class="cr-card"><div class="cr-big">'+esc(f[0])+'</div><div class="msg">'+esc(f[1])+'</div>'+ceroBtn(f[0],' big')+'</div><button class="og-cta" onclick="ceroNext()">Ya lo dije →</button>'}
  else if(st==='esc'){const q=CR.q[CR.k],done=CR.sel!=null,T=CR.tl;h+='<p class="msg">'+(CR.k+1)+' de '+CR.q.length+'</p><p><b>'+(q.ord===1?'Toca las letras en orden.':'Toca las palabras en orden.')+'</b></p><div class="cr-q">'+(q.big?ceroPic(q.big):'')+'<span>'+esc(q.es)+'</span></div><div class="cr-ln'+(done?CR.sel?' ok':' no':'')+'" lang="en">'+(T.length?T.map(i=>'<button onclick="ceroTile('+i+')">'+esc(q.tx[i])+'</button>').join(''):'<span class="msg">Aquí se arma</span>')+(q.fin&&T.length?'<b>'+q.fin+'</b>':'')+'</div>'+(done?(CR.sel?'<p class="cr-ok">¡Bien!</p>':'<p class="cr-no">Se escribe así: <b lang="en">'+esc(q.ans)+(q.fin||'')+'</b></p>')+'<button class="og-cta" onclick="ceroNext()">Seguir →</button>':'<div class="cr-tl" lang="en">'+q.tx.map((t,i)=>'<button onclick="ceroTile('+i+')"'+(T.includes(i)?' class="us" disabled':'')+'>'+esc(t)+'</button>').join('')+'</div>')}
  else if(st==='hab'){const q=CR.q[CR.k],c=CR.mic;h+='<p class="msg">'+(CR.k+1)+' de '+CR.q.length+'</p><p><b>Escucha y dilo tú.</b></p><div class="cr-card"><div class="cr-big" lang="en">'+(c&&c.V?c.V.map(v=>'<span class="'+(v.st==='ok'||v.st==='eq'?'cr-y':v.st==='near'?'':'cr-n2')+'">'+esc(v.w)+'</span>').join(' '):esc(q.t))+'</div><div class="msg">'+esc(q.es)+'</div>'+ceroBtn(q.say)+(c?'<p>'+(c.self?'Dilo en voz alta y compárate con el audio.':c.er?SH_ER[c.er]||'No pude comprobarlo. Prueba otra vez.':c.pct>=80?'¡Muy bien! Se te entendió.':c.pct>=50?'Casi. Lo verde salió bien.':'Escúchala otra vez y repite.')+'</p>':'')+'<button class="dt-mc big" id="sh-mc" onclick="ceroMic()" aria-label="Hablar">'+DT_MIC+'</button><p class="dt-h" id="sh-m" role="status">'+(c?'Toca para decirlo otra vez':'Toca el micrófono y dilo')+'</p></div><button class="'+(c?'og-cta':'cr-sec')+'" onclick="ceroNext()">'+(c?'Seguir →':'Seguir sin micrófono')+'</button>'}
  else if(st==='lib'){const q=CR.q[CR.k],done=CR.sel!=null;h+='<p class="msg">'+(CR.k+1)+' de '+CR.q.length+'</p><p><b>Escribe tu propia frase.</b></p><div class="cr-q"><b lang="en">'+esc(q.st)+' …</b><span class="msg">'+esc(q.es)+'</span></div><input id="cr-in" class="cr-in" lang="en" autocomplete="off" autocapitalize="sentences" spellcheck="false" aria-label="Tu frase en inglés" value="'+esc(q.u||q.st+' ')+'"'+(done?' readonly':'')+' onkeydown="if(event.key===\'Enter\')ceroLib()">'+(done?'<p class="cr-ok">¡Ya escribiste una frase tuya!</p><button class="og-cta" onclick="ceroNext()">Seguir →</button>':(q.no?'<p class="cr-no">Empieza con «'+esc(q.st)+'» y añade algo tuyo. Por ejemplo: <b lang="en">'+esc(q.ej)+'</b></p>':'')+'<button class="og-cta" onclick="ceroLib()">Listo</button>')}
  else if(st==='rec'||st==='pru'||st==='txt'||st==='leer'||st==='oir'){const q=CR.q[CR.k],done=CR.sel!=null;
    if(st==='txt')h+='<div class="cr-card"><p class="cr-read">'+esc(L.txt.en)+'</p>'+ceroBtn(L.txt.en)+'<details><summary>Ver en español</summary><p class="msg">'+esc(L.txt.es)+'</p></details></div>';
    h+='<p class="msg">'+(CR.k+1)+' de '+CR.q.length+'</p>';
    if(q.pic)h+='<p><b>Escucha y toca lo que oíste.</b></p><div class="cr-card">'+ceroBtn(q.say,' big')+'</div>';
    else if(q.aud)h+='<p><b>¿Qué significa lo que oyes?</b></p><div class="cr-card">'+ceroBtn(q.say,' big')+(done?'<div class="cr-big" lang="en">'+esc(q.t)+'</div>':'')+'</div>';
    else if(q.lee)h+='<p><b>Léela. ¿Qué significa?</b></p><div class="cr-card"><div class="cr-big" lang="en">'+esc(q.t)+'</div></div>';
    else h+='<div class="cr-q">'+(q.big?ceroPic(q.big):'')+'<b>'+esc(q.t.replace('___','_____'))+'</b>'+(q.sub?'<span class="msg">'+esc(q.sub)+'</span>':'')+'</div>';
    h+='<div class="cr-ops">'+q.op.map((o,n)=>'<button class="'+(done&&o===q.ans?'ok':done&&n===CR.sel?'no':'')+'" onclick="ceroPick('+n+')">'+(q.pic?ceroPic(q.pic[o][0])+'<span>'+esc(q.pic[o][1])+(done?' · <b>'+esc(o)+'</b>':'')+'</span>':esc(o))+(done&&o===q.ans?' ✓':done&&n===CR.sel?' ✗':'')+'</button>').join('')+'</div>';
    if(done)h+='<button class="og-cta" onclick="ceroNext()">Seguir →</button>'}
  else{const pass=CR.score>=4,last=CR.i===CERO.length-1;h+='<div class="cr-card">'+ceroPic(pass?'🎉':'💪')+'<div class="cr-big">'+CR.score+' de 5</div><p>'+(pass?(last?'¡Ya tienes la base! Ahora toca usar las cuatro habilidades juntas.':'¡Muy bien!'):'Casi. Escucha otra vez y vuelve a probar.')+'</p></div>'+
     (pass?(last?'<button class="og-cta" onclick="ceroExit()">Ver mis lecciones</button>':'<button class="og-cta" onclick="ceroOpen('+(CR.i+1)+')">Siguiente lección →</button>')+'<button class="cr-sec" onclick="ceroKeep()">Guardar las palabras en Vocabulario</button>':'<button class="og-cta" onclick="ceroGo(\'ver\')">Escuchar otra vez</button><button class="cr-sec" onclick="ceroGo(\'pru\')">Repetir la prueba</button>')}
  return h+'</div>'}
function ceroRender(){const el=$('learn');if(el){el.innerHTML=CR?ceroLesson():ceroList();const i=$('cr-in');if(i&&!i.readOnly){i.focus({preventScroll:true});i.setSelectionRange(i.value.length,i.value.length)}}}
{const _rl=renderLearn;renderLearn=function(){const g=lxS();if(g.tab==='cero'&&!window._tlx&&!LX){const nav=$('lnav');if(nav){nav.innerHTML='';nav.classList.add('hide')}ceroRender();document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('on',b.dataset.v===(window._mg==='english'?'english':'home')));return}{const nav=$('lnav');if(nav&&!LX)nav.classList.remove('hide')}return _rl.apply(this,arguments)}}
/* progreso de Desde cero al unir nube y dispositivo: gana lo más avanzado */
SF_MERGE.push((m,nube,local)=>{const a=(nube||{}).cero||{},b=(local||{}).cero||{};if(!(nube||{}).cero&&!(local||{}).cero)return;const o={};Object.keys(Object.assign({},a,b)).forEach(k=>{const x=a[k]||{},y=b[k]||{};o[k]={ok:!!(x.ok||y.ok),best:Math.max(x.best||0,y.best||0),ts:Math.max(x.ts||0,y.ts||0)}});m.cero=o});
/* Desde cero vive en Inicio: arriba y grande en A1; en los demás niveles, una línea al final */
function ceroHome(){const el=$('home');if(!el)return;const old=$('cr-home');if(old)old.remove();if(TL()!=='en')return;
  const a1=S.level==='A1',done=CERO.filter(L=>ceroP(L.id).ok).length,t=done===CERO.length?'Repasar desde cero':done?'Sigue desde cero':'Empieza desde cero';
  el.insertAdjacentHTML(a1?'afterbegin':'beforeend','<button id="cr-home" class="cr-home'+(a1?'':' min')+'" onclick="window._mg=\'home\';mnGo(\'learn\',\'cero\')"><span class="cr-tx"><b>'+t+'</b><small>'+(done?'Llevas '+done+' de '+CERO.length+' lecciones':'¿No sabes nada de inglés? Aquí empiezas: letras, sonidos, palabras y frases')+'</small></span><span class="cr-ar">→</span></button>')}
{const _rh=renderHome;renderHome=function(){const r=_rh.apply(this,arguments);ceroHome();return r}}

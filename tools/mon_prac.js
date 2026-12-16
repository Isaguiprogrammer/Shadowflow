/* v44.6: práctica escrita a mano, A1 M2-M6. PRAC[id][regla]=[['b',es,en]|['c',hueco,[ops],idx]|['m',en,[ops],idx]] */
const PRAC={
fam:[
 [['b','Tengo dos hermanas.','I have two sisters.'],['b','Mi padre es doctor.','My father is a doctor.'],['c','My mother\'s mother is my ___.',['grandmother','aunt','cousin'],0],['m','my parents',['mis padres','mis primos','mis tíos'],0]],
 [['b','Mi hermano es alto.','My brother is tall.'],['b','Ella tiene el pelo largo.','She has long hair.'],['c','He ___ short dark hair.',['has got','is','are'],0],['m','young and kind',['joven y amable','viejo y alto','bajo y delgado'],0]]],
have:[
 [['b','Ella tiene un hermano.','She has a brother.'],['b','Tenemos un perro.','We have a dog.'],['c','He ___ a new phone.',['has','have','is'],0],['c','They ___ two cats.',['have','has','are'],0]],
 [['b','Tengo un teléfono nuevo.','I have got a new phone.'],['b','¿Ella tiene hermanos?','Has she got any brothers?'],['c','___ you got a car?',['Have','Has','Do'],0],['m','I haven\'t got a bike.',['No tengo una bicicleta.','Tengo una bicicleta.','Tenía una bicicleta.'],0]]],
there:[
 [['b','Hay un parque cerca.','There is a park near here.'],['b','Hay tres gatos aquí.','There are three cats here.'],['c','There ___ two books on the table.',['are','is','be'],0],['c','There ___ a bank near here.',['is','are','am'],0]],
 [['b','No hay leche.','There isn\'t any milk.'],['b','¿Hay preguntas?','Are there any questions?'],['c','___ there a bank here?',['Is','Are','Do'],0],['m','There aren\'t any students.',['No hay estudiantes.','Hay estudiantes.','Hubo estudiantes.'],0]]],
art:[
 [['b','El sol es brillante.','The sun is bright.'],['c','Close ___ door, please.',['the','a','an'],0],['m','The phone you lent me is great.',['El teléfono que me prestaste es genial.','Un teléfono es genial.','Mi teléfono es nuevo.'],0]],
 [['b','Ella es doctora.','She is a doctor.'],['c','He is ___ engineer.',['an','a','the'],0],['c','I have ___ dog.',['a','an','the'],0],['m','an apple',['una manzana','la manzana','manzanas'],0]],
 [['b','Me gustan los videojuegos.','I like video games.'],['m','Love is important.',['El amor es importante.','El amor es un problema.','Amo la importancia.'],0],['m','Let\'s have breakfast.',['Desayunemos.','Cenemos.','Almorcemos.'],0]]],
dem:[
 [['b','Este café está caliente.','This coffee is hot.'],['b','Esos zapatos son bonitos.','Those shoes are nice.'],['c','___ books here are new. (cerca)',['These','Those','That'],0],['c','___ car over there is red. (lejos)',['That','This','These'],0]],
 [['b','Dos cajas.','Two boxes.'],['c','one city → two ___',['cities','citys','cityes'],0],['c','one child → two ___',['children','childs','childes'],0],['m','three watches',['tres relojes','tres reloj','tres horas'],0]]],
qw:[
 [['b','¿Dónde vives?','Where do you live?'],['b','¿Por qué estás triste?','Why are you sad?'],['c','___ is your name?',['What','Where','Who'],0],['c','___ is he? — He is my brother.',['Who','When','Why'],0]],
 [['b','¿Qué hace ella?','What does she do?'],['b','¿Cuánto cuesta esto?','How much is this?'],['c','Where ___ you work?',['do','does','are'],0],['c','Where ___ she live?',['does','do','is'],0]]],
pres:[
 [['b','El agua hierve a cien grados.','Water boils at one hundred degrees.'],['c','She ___ coffee every day.',['drinks','drink','drinking'],0],['c','We ___ English on Monday.',['study','studies','studying'],0]],
 [['b','Estoy estudiando ahora.','I am studying now.'],['b','Ellos están trabajando.','They are working.'],['c','He ___ TV right now.',['is watching','watches','watch'],0],['m','It is raining.',['Está lloviendo.','Llueve siempre.','Llovió.'],0]],
 [['b','Él no toma café.','He doesn\'t drink coffee.'],['b','¿Ella está trabajando ahora?','Is she working now?'],['c','___ you like pizza?',['Do','Does','Are'],0],['c','She ___ like fish.',['doesn\'t','don\'t','isn\'t'],0]]],
dodoes:[
 [['b','¿Trabajas aquí?','Do you work here?'],['b','¿A ella le gusta el café?','Does she like coffee?'],['c','___ they live in Lima?',['Do','Does','Are'],0],['c','___ he work on Sunday?',['Does','Do','Is'],0]],
 [['b','No me gusta el café.','I don\'t like coffee.'],['b','Él no vive aquí.','He doesn\'t live here.'],['c','We ___ work on Sunday.',['don\'t','doesn\'t','isn\'t'],0],['c','She ___ live in Lima.',['doesn\'t','don\'t','aren\'t'],0]],
 [['c','Do you like tea? — Yes, I ___.',['do','does','am'],0],['c','Does he work? — No, he ___.',['doesn\'t','don\'t','isn\'t'],0],['c','Do they live here? — Yes, they ___.',['do','does','are'],0]]],
routine:[
 [['b','Me levanto a las seis.','I get up at six.'],['b','Voy al trabajo en bus.','I go to work by bus.'],['c','I ___ breakfast at seven.',['have','go','get'],0],['m','I have a shower.',['Me ducho.','Me visto.','Me acuesto.'],0]],
 [['b','Termino de trabajar a las cinco.','I finish work at five.'],['b','Me acuesto a las once.','I go to bed at eleven.'],['c','I ___ home at seven.',['get','wake','have'],0],['m','I cook dinner.',['Preparo la cena.','Voy a casa.','Termino de trabajar.'],0]]],
imp:[
 [['b','Abran sus libros.','Open your books.'],['b','Gira a la izquierda.','Turn left.'],['c','___ the door, please.',['Close','Closes','Closing'],0],['m','Add two eggs and mix.',['Añade dos huevos y mezcla.','Compra dos huevos.','Come dos huevos.'],0]],
 [['b','No toques eso.','Don\'t touch that.'],['b','Tomemos un descanso.','Let\'s take a break.'],['c','___ be late, please.',['Don\'t','Not','Let\'s'],0],['c','___ go to the park!',['Let\'s','Don\'t','Not'],0]]],
can:[
 [['b','Sé nadar.','I can swim.'],['b','Ella no sabe manejar.','She can\'t drive.'],['c','He ___ speak English.',['can','cans','is'],0],['c','They ___ swim.',['can\'t','doesn\'t','aren\'t'],0]],
 [['b','¿Puedo abrir la ventana?','Can I open the window?'],['b','¿Me puedes ayudar, por favor?','Can you help me, please?'],['c','___ I sit here?',['Can','Do','Am'],0],['m','Can you help me?',['¿Me puedes ayudar?','¿Puedo ayudarte?','¿Quieres ayuda?'],0]]],
prepplace:[
 [['b','Las llaves están sobre la mesa.','The keys are on the table.'],['b','El gato está debajo de la mesa.','The cat is under the table.'],['c','The phone is ___ my bag.',['in','on','under'],0],['c','The book is ___ the table.',['on','in','at'],0]],
 [['b','El banco está al lado del café.','The bank is next to the café.'],['c','The cat is ___ the door.',['behind','between','under'],0],['c','The café is ___ the bank and the school.',['between','behind','on'],0],['m','in front of the bank',['delante del banco','detrás del banco','debajo del banco'],0]],
 [['b','¿Dónde están las llaves?','Where are the keys?'],['b','¿Dónde está el gato?','Where is the cat?'],['c','Where ___ the keys?',['are','is','am'],0],['c','Where ___ the cat?',['is','are','do'],0]]],
adjs:[
 [['b','Ella tiene un carro rojo.','She has a red car.'],['b','Son personas amables.','They are nice people.'],['c','She has a ___ car.',['red','redly','reds'],0],['m','a big house',['una casa grande','una casa pequeña','una casa vieja'],0]],
 [['b','Hace mucho frío hoy.','It is very cold today.'],['b','El examen fue muy fácil.','The test was really easy.'],['c','This coffee is ___ hot to drink.',['too','very','so'],0],['m','too expensive',['demasiado caro','muy barato','bastante caro'],0]]],
gen:[
 [['b','Este es el teléfono de Ana.','This is Ana\'s phone.'],['b','El nombre de mi hermano es Luis.','My brother\'s name is Luis.'],['c','This is ___ bag.',['Ana\'s','Ana','Anas'],0],['m','the children\'s toys',['los juguetes de los niños','el niño juega','los niños y juguetes'],0]],
 [['b','¿De quién es esta bolsa?','Whose bag is this?'],['b','¿De quién son estas llaves?','Whose keys are these?'],['c','___ phone is this?',['Whose','Who','Who\'s'],0],['c','Whose bag is this? — It\'s ___.',['mine','my','me'],0]]],
prep:[
 [['b','Vivo en Lima.','I live in Lima.'],['c','My birthday is ___ July.',['in','on','at'],0],['c','I study ___ the morning.',['in','on','at'],0]],
 [['b','Nos vemos el lunes.','See you on Monday.'],['c','The party is ___ Friday.',['on','in','at'],0],['c','The keys are ___ the table.',['on','in','at'],0]],
 [['b','Espérame en el paradero.','Wait for me at the bus stop.'],['c','The class starts ___ seven.',['at','on','in'],0],['c','I sleep ___ night.',['at','in','on'],0]]],
time:[
 [['b','Son las siete en punto.','It is seven o\'clock.'],['b','Son las tres y cuarto.','It is quarter past three.'],['c','It\'s ten ___ five. (5:10)',['past','to','at'],0],['m','It\'s twenty to nine.',['Son veinte para las nueve.','Son las nueve y veinte.','Son las ocho y veinte.'],0]],
 [['b','Mi cumpleaños es el doce de marzo.','My birthday is on twelfth March.'],['c','I was born ___ 2001.',['in','on','at'],0],['c','It\'s the ___ time! (3.ª)',['third','three','thirdth'],0]]],
pastbe:[
 [['b','Ayer estaba en casa.','I was at home yesterday.'],['b','Ellos estaban muy felices.','They were very happy.'],['c','She ___ tired yesterday.',['was','were','is'],0],['c','We ___ at school.',['were','was','are'],0]],
 [['b','¿Estuviste en la fiesta?','Were you at the party?'],['b','Había mucha gente.','There were many people.'],['c','___ he at home?',['Was','Were','Is'],0],['c','There ___ a problem.',['was','were','are'],0]]],
letsug:[
 [['b','Pidamos pizza.','Let\'s order pizza.'],['b','¿Qué tal si vemos una película?','How about watching a movie?'],['c','Why ___ we go to the beach?',['don\'t','not','aren\'t'],0],['c','How about ___ a movie?',['watching','watch','to watch'],0]],
 [['b','¡Suena genial!','That sounds great!'],['b','¿Quizás otro día?','Maybe another time?'],['m','Sorry, I can\'t tonight.',['Lo siento, esta noche no puedo.','Lo siento, ayer no pude.','Qué buena idea.'],0],['m','Good idea!',['¡Buena idea!','¡Mala idea!','¡Quizás!'],0]]],
th:[
 [['m','think, three, thank',['Sonido TH sin voz /θ/','Sonido TH con voz /ð/','Sonido D'],0],['m','this, mother, the',['Sonido TH con voz /ð/','Sonido TH sin voz /θ/','Sonido T'],0],['m','Which word has the voiceless TH?',['three','this','mother'],0]],
 [['m','ship / sheep',['Vocal corta / vocal larga','Misma vocal','Dos palabras iguales'],0],['m','Which word has the V sound?',['very','berry','ferry'],0],['m','Which word is the long vowel?',['sheep','ship','sit'],0]]],
stress:[
 [['m','a REcord (sustantivo)',['acento en la 1.ª sílaba','acento en la 2.ª sílaba','sin acento'],0],['m','to reCORD (verbo)',['acento en la 2.ª sílaba','acento en la 1.ª sílaba','sin acento'],0],['c','In "education", the stress is on the ___ syllable.',['third','first','last'],0]],
 [['m','I didn\'t say SHE stole it.',['Fue otra persona la que lo robó.','No lo robó nadie.','Yo no lo dije.'],0],['m','I didn\'t SAY she stole it.',['Lo insinué, pero no lo dije.','Fue ella.','No sé quién.'],0]]]
};
if(typeof lwPP==='function'){const _lwPP0=lwPP;lwPP=function(t,i){const key=TL()+':'+t.id+':'+i;const pr=TL()==='en'&&PRAC[t.id]&&PRAC[t.id][i];if(pr&&!(t.c[i][5]&&t.c[i][5].p&&t.c[i][5].p.length)){if(LWPP[key])return LWPP[key];return LWPP[key]=pr.map(x=>x[0]==='b'?{ty:'b',es:x[1],en:x[2]}:x[0]==='c'?{ty:'c',st:x[1],o:x[2],a:x[3]}:{ty:'m',en:x[1],o:x[2],a:x[3]})}return _lwPP0(t,i)}}

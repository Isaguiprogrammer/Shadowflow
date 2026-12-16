CLS = {
"fr_g8": {
 "why": "Comprarás ropa, preguntarás tallas y precios, y probarás prendas con naturalidad.",
 "c": [
  ["Preguntar precio y talla", "C'est combien ? · Quelle taille ? · Je fais du 38",
   [["C'est combien, cette veste ?", "¿Cuánto cuesta esta chaqueta?"], ["Quelle taille faites-vous ?", "¿Qué talla usa?"], ["Je fais du 38.", "Uso la 38."]],
   "Las tallas de ropa en Francia: 36, 38, 40 (mujer); S, M, L también. Zapatos: Je chausse du 40 = calzo el 40."],
  ["Probar y decidir", "Je peux l'essayer ? · Ça me va · C'est trop grand",
   [["Je peux l'essayer ?", "¿Puedo probármelo?"], ["Ça me va bien.", "Me queda bien."], ["C'est trop petit, vous avez plus grand ?", "Es demasiado pequeño, ¿tiene más grande?"]],
   "Essayer = probar. Aller à qqn = quedar bien: Ce pull te va bien. Trop = demasiado; assez = bastante."],
  ["Pagar y descuentos", "en solde · moins cher · je le prends",
   [["Ce manteau est en solde.", "Este abrigo está de rebajas."], ["Vous avez moins cher ?", "¿Tiene algo más barato?"], ["D'accord, je le prends.", "De acuerdo, me lo quedo."]],
   "Les soldes son las rebajas oficiales (invierno y verano). Je le prends = me lo llevo."]
 ],
 "e": [["Je peux essayer le ?", "Je peux l'essayer ?", "El pronombre va delante del verbo."], ["Je fais le 38.", "Je fais du 38.", "Con tallas: du."], ["C'est trop cher, je le prend.", "C'est trop cher, je ne le prends pas.", "Para rechazar: ne… pas."]],
 "k": ["Pregunta Vous avez ça en… ? para otra talla o color.", "En una tienda saluda siempre: Bonjour, je peux vous aider ?"],
 "r": [["En una tienda", "Bonjour, je cherche une veste en bleu.", "Buenos días, busco una chaqueta azul."], ["En el probador", "Je peux l'essayer ?", "¿Puedo probármelo?"]],
 "q": [
  ["mc", "C'est ___, cette veste ?", ["combien", "quel", "quand"], 0, "Precio: C'est combien."],
  ["mc", "Je fais ___ 38.", ["du", "le", "de la"], 0, "Talla: du."],
  ["mc", "Ce manteau est en ___.", ["solde", "taille", "carte"], 0, "En solde = de rebajas."],
  ["gap", "Je peux ___ essayer ? (lo)", ["l'", "le"], "L'essayer."],
  ["gap", "C'est trop ___. (grande)", ["grand"], "Trop grand."],
  ["fix", "Je fais le 38.", "le", "du", "Talla: du."],
  ["fix", "Je peux essayer le ?", "essayer le", "l'essayer", "Pronombre delante."],
  ["ord", "Je peux l'essayer s'il vous plaît", "¿Puedo probármelo, por favor?"],
  ["ord", "Vous avez moins cher", "¿Tiene algo más barato?"]
 ]
},
"fr_g9": {
 "why": "Hablarás del tiempo y de las estaciones con las expresiones habituales.",
 "c": [
  ["Il fait + adjetivo", "il fait beau · chaud · froid · frais · mauvais",
   [["Il fait beau aujourd'hui.", "Hoy hace buen tiempo."], ["Il fait froid en hiver.", "Hace frío en invierno."], ["Il fait frais le matin.", "Hace fresco por la mañana."]],
   "Con adjetivos se usa il fait. Con verbos propios: il pleut, il neige, il y a du vent / du soleil / du brouillard."],
  ["Las estaciones", "le printemps · l'été · l'automne · l'hiver",
   [["Au printemps, il pleut souvent.", "En primavera llueve a menudo."], ["En été, il fait chaud.", "En verano hace calor."], ["En hiver, il neige dans les Alpes.", "En invierno nieva en los Alpes."]],
   "Printemps lleva au; las otras tres llevan en: en été, en automne, en hiver."],
  ["Hablar del tiempo", "Quel temps fait-il ? · Il va faire…",
   [["Quel temps fait-il à Paris ?", "¿Qué tiempo hace en París?"], ["Demain, il va pleuvoir.", "Mañana va a llover."], ["Il fait 15 degrés.", "Hay 15 grados."]],
   "Quel temps fait-il ? es la pregunta clásica. El pronóstico: la météo = el parte del tiempo."]
 ],
 "e": [["Il est chaud aujourd'hui.", "Il fait chaud aujourd'hui.", "Clima: il fait."], ["En printemps, il pleut.", "Au printemps, il pleut.", "Printemps lleva au."], ["Il fait pleut.", "Il pleut.", "Pleuvoir ya expresa la lluvia."]],
 "k": ["Il pleut = llueve; no se dice il fait pleuvoir.", "En francés se pregunta Quel temps fait-il ? incluso sin decir «día»."],
 "r": [["Charlando", "Il fait beau, on sort ?", "Hace buen tiempo, ¿salimos?"], ["Planes", "Demain, il va pleuvoir, on reste ici.", "Mañana lloverá, nos quedamos aquí."]],
 "q": [
  ["mc", "Il ___ chaud aujourd'hui.", ["fait", "est", "a"], 0, "Il fait chaud."],
  ["mc", "___ printemps, il pleut souvent.", ["Au", "En", "À"], 0, "Au printemps."],
  ["mc", "___ hiver, il neige.", ["En", "Au", "Dans"], 0, "En hiver."],
  ["gap", "Il ___ beaucoup en novembre. (llueve)", ["pleut"], "Il pleut."],
  ["gap", "Quel ___ fait-il ?", ["temps"], "Quel temps."],
  ["fix", "Il est chaud aujourd'hui.", "est", "fait", "Clima: il fait."],
  ["fix", "En printemps, il pleut.", "En", "Au", "Au printemps."],
  ["ord", "Quel temps fait-il à Paris", "¿Qué tiempo hace en París?"],
  ["ord", "Demain il va pleuvoir", "Mañana va a llover."]
 ]
},
"fr_g10": {
 "why": "Describirás cómo eran las cosas y qué hacías habitualmente con el imperfecto.",
 "c": [
  ["Formación", "nous + radical + -ais, -ais, -ait, -ions, -iez, -aient",
   [["Je parlais français.", "Hablaba francés."], ["Nous finissions à six heures.", "Terminábamos a las seis."], ["Ils habitaient à Lyon.", "Vivían en Lyon."]],
   "Se parte de nous del presente sin -ons: parlons → parl- + ais. Solo être es irregular: j'étais, tu étais…"],
  ["Descripciones y hábitos", "quand j'étais petit · tous les jours",
   [["Quand j'étais petit, j'habitais à Lima.", "De pequeño vivía en Lima."], ["Le dimanche, nous allions chez ma grand-mère.", "Los domingos íbamos a casa de mi abuela."], ["Il faisait beau.", "Hacía buen tiempo."]],
   "El imparfait describe el fondo: cómo era algo, qué hacías habitualmente o qué tiempo hacía."],
  ["Terminaciones y escritura", "-ais · -ait · -aient suenan igual",
   [["Je mangeais du pain.", "Comía pan."], ["Nous commencions tôt.", "Empezábamos temprano."], ["Elles étudiaient beaucoup.", "Estudiaban mucho."]],
   "Con -ger y -cer se mantiene la e o la ç: je mangeais, nous commencions (con ç en je commençais)."]
 ],
 "e": [["Je parle français quand j'étais petit.", "Je parlais français quand j'étais petit.", "Pasado habitual: imparfait."], ["Nous mangeions.", "Nous mangions.", "Ante i no hace falta la e."], ["Il étais malade.", "Il était malade.", "Con il: était."]],
 "k": ["Los verbos de estado (être, avoir, vouloir) suelen ir en imparfait.", "J'étais, tu étais, il était: la forma más usada."],
 "r": [["Recuerdos", "Quand j'étais petit, j'habitais à Lima.", "De pequeño vivía en Lima."], ["Describiendo", "Il faisait beau et nous étions heureux.", "Hacía buen tiempo y éramos felices."]],
 "q": [
  ["mc", "Quand j'___ petit, j'habitais à Lima.", ["étais", "suis", "serai"], 0, "J'étais."],
  ["mc", "Nous ___ à six heures.", ["finissions", "finissons", "finirons"], 0, "Nous finissions."],
  ["mc", "Le dimanche, nous ___ chez ma grand-mère.", ["allions", "allons", "irons"], 0, "Nous allions."],
  ["gap", "Il ___ beau. (hacía)", ["faisait"], "Il faisait."],
  ["gap", "Ils ___ à Lyon. (vivían)", ["habitaient"], "Habitaient."],
  ["fix", "Je parle français quand j'étais petit.", "parle", "parlais", "Hábito en el pasado."],
  ["fix", "Il étais malade.", "étais", "était", "Con il: était."],
  ["ord", "Quand j'étais petit j'habitais à Lima", "De pequeño vivía en Lima."],
  ["ord", "Il faisait beau et nous étions heureux", "Hacía buen tiempo y éramos felices."]
 ]
},
"fr_g11": {
 "why": "Contarás historias combinando el passé composé (acciones) y el imparfait (fondo).",
 "c": [
  ["Dos tiempos, dos funciones", "imparfait = fondo · passé composé = acción",
   [["Il pleuvait quand je suis sorti.", "Llovía cuando salí."], ["Je dormais quand il a appelé.", "Dormía cuando llamó."], ["Il était tard, nous sommes rentrés.", "Era tarde, volvimos."]],
   "El imparfait describe lo que estaba en curso; el passé composé, el evento puntual que interrumpe."],
  ["Marcadores de tiempo", "soudain · tout à coup · pendant que · hier",
   [["Soudain, le téléphone a sonné.", "De repente sonó el teléfono."], ["Pendant que je cuisinais, il a téléphoné.", "Mientras cocinaba, llamó."], ["Hier, nous avons visité le musée.", "Ayer visitamos el museo."]],
   "Soudain, tout à coup, un jour suelen ir con passé composé. Toujours, souvent, d'habitude suelen ir con imparfait."],
  ["Narrar una historia", "contexto (imp) + eventos (p.c.)",
   [["Il faisait nuit, je marchais seul. Soudain, j'ai entendu un bruit.", "Era de noche y caminaba solo. De repente oí un ruido."], ["Elle était fatiguée, alors elle s'est couchée.", "Estaba cansada, así que se acostó."], ["Nous étions en vacances quand il a plu.", "Estábamos de vacaciones cuando llovió."]],
   "Alterna escenario (imparfait) y hechos (passé composé) para que la narración sea natural."]
 ],
 "e": [["Je dormais quand il appelait.", "Je dormais quand il a appelé.", "La interrupción va en passé composé."], ["Il a plu toute la journée quand je sortais.", "Il pleuvait quand je suis sorti.", "Fondo: imparfait."], ["Hier, j'étais au musée.", "Hier, je suis allé au musée.", "Acción puntual."]],
 "k": ["Pregunta clave: ¿está en curso o es un hecho terminado?", "Soudain casi siempre introduce un passé composé."],
 "r": [["Contando", "Il pleuvait, alors j'ai pris un parapluie.", "Llovía, así que cogí un paraguas."], ["Excusándote", "Je dormais quand tu as appelé.", "Dormía cuando llamaste."]],
 "q": [
  ["mc", "Il pleuvait quand je ___ sorti.", ["suis", "étais", "serai"], 0, "Acción puntual."],
  ["mc", "Je dormais quand il ___ appelé.", ["a", "avait", "aura"], 0, "Interrupción: a appelé."],
  ["mc", "___, le téléphone a sonné.", ["Soudain", "Toujours", "D'habitude"], 0, "Soudain + p.c."],
  ["gap", "Il ___ nuit. (era)", ["faisait"], "Il faisait nuit."],
  ["gap", "Nous ___ en vacances quand il a plu. (estábamos)", ["étions"], "Étions."],
  ["fix", "Je dormais quand il appelait.", "appelait", "a appelé", "Interrupción."],
  ["fix", "Hier, j'étais au musée à dix heures.", "j'étais", "je suis allé", "Acción puntual."],
  ["ord", "Il pleuvait quand je suis sorti", "Llovía cuando salí."],
  ["ord", "Je dormais quand il a appelé", "Dormía cuando llamó."]
 ]
},
"fr_g12": {
 "why": "Expresarás cantidades de comida, bebidas y personas con partitivos y adverbios de cantidad.",
 "c": [
  ["Partitivos y negación", "du · de la · de l' · des → pas de",
   [["Je mange du fromage.", "Como queso."], ["Il n'y a pas de lait.", "No hay leche."], ["Elle prend de la salade.", "Toma ensalada."]],
   "Tras negación y tras adverbios de cantidad se usa de (d'): pas de pain, beaucoup de pain."],
  ["Expresiones de cantidad", "beaucoup de · peu de · assez de · trop de",
   [["Il y a beaucoup de monde.", "Hay mucha gente."], ["J'ai peu de temps.", "Tengo poco tiempo."], ["Il y a trop de bruit.", "Hay demasiado ruido."]],
   "Estas expresiones llevan de sin artículo: assez de, trop de, plus de, moins de."],
  ["Medidas", "un kilo de · une bouteille de · un paquet de",
   [["Un kilo de pommes, s'il vous plaît.", "Un kilo de manzanas, por favor."], ["Une bouteille d'eau.", "Una botella de agua."], ["Un peu de sucre ?", "¿Un poco de azúcar?"]],
   "Con unidades de medida y envases siempre de: un litre de lait, un morceau de pain, une tranche de jambon."]
 ],
 "e": [["Il n'y a pas du lait.", "Il n'y a pas de lait.", "Negación: pas de."], ["Beaucoup du monde.", "Beaucoup de monde.", "Sin artículo tras beaucoup."], ["Un kilo des pommes.", "Un kilo de pommes.", "Medida + de."]],
 "k": ["Un peu de + incontable; peu de + incontable negativo.", "En el mercado: Je voudrais 500 grammes de…"],
 "r": [["En el mercado", "Un kilo de pommes et un peu de fromage.", "Un kilo de manzanas y un poco de queso."], ["En casa", "Il n'y a plus de pain.", "Ya no hay pan."]],
 "q": [
  ["mc", "Il n'y a pas ___ lait.", ["de", "du", "des"], 0, "Pas de."],
  ["mc", "Il y a beaucoup ___ monde.", ["de", "du", "des"], 0, "Beaucoup de."],
  ["mc", "Un kilo ___ pommes.", ["de", "des", "du"], 0, "Medida + de."],
  ["gap", "Une bouteille ___ eau.", ["d'"], "Ante vocal: d'."],
  ["gap", "J'ai peu ___ temps.", ["de"], "Peu de."],
  ["fix", "Il n'y a pas du lait.", "du", "de", "Negación."],
  ["fix", "Un kilo des pommes.", "des", "de", "Medida + de."],
  ["ord", "Il y a trop de bruit ici", "Hay demasiado ruido aquí."],
  ["ord", "Un kilo de pommes s'il vous plaît", "Un kilo de manzanas, por favor."]
 ]
},
"fr_g13": {
 "why": "Compararás personas y cosas y dirás cuál es el mejor, el más grande o el más barato.",
 "c": [
  ["Comparativos", "plus… que · moins… que · aussi… que",
   [["Paul est plus grand que moi.", "Paul es más alto que yo."], ["Ce livre est moins cher que l'autre.", "Este libro es menos caro que el otro."], ["Elle est aussi gentille que sa sœur.", "Es tan amable como su hermana."]],
   "Plus/moins/aussi + adjetivo + que. Con que ante vocal: qu'. Con pronombres tónicos: que moi, que toi."],
  ["Superlativos", "le plus · le moins · la plus",
   [["C'est le plus grand.", "Es el más grande."], ["Paris est la plus belle ville.", "París es la ciudad más bonita."], ["C'est le moins cher.", "Es el menos caro."]],
   "El superlativo lleva le/la/les + plus/moins + adjetivo (+ de): le plus grand de la classe."],
  ["Bon y bien", "bon → meilleur · bien → mieux",
   [["Ce café est meilleur.", "Este café es mejor."], ["Il chante mieux que moi.", "Canta mejor que yo."], ["C'est le meilleur restaurant.", "Es el mejor restaurante."]],
   "No se dice plus bon ni plus bien. Meilleur compara bon (adjetivo); mieux compara bien (adverbio)."]
 ],
 "e": [["Il est plus bon que moi.", "Il est meilleur que moi.", "Plus bon no existe."], ["Il chante meilleur.", "Il chante mieux.", "Adverbio: mieux."], ["C'est la plus beau.", "C'est le plus beau.", "Concordancia."]],
 "k": ["Meilleur concuerda: meilleure, meilleurs.", "Para igualdad: aussi… que."],
 "r": [["Comparando", "Cette veste est plus chère que l'autre.", "Esta chaqueta es más cara que la otra."], ["Elogiando", "C'est le meilleur café de la ville.", "Es el mejor café de la ciudad."]],
 "q": [
  ["mc", "Paul est ___ grand que moi.", ["plus", "plus de", "très"], 0, "Plus… que."],
  ["mc", "Ce café est ___.", ["meilleur", "mieux", "plus bon"], 0, "Bon → meilleur."],
  ["mc", "Il chante ___ que moi.", ["mieux", "meilleur", "plus bien"], 0, "Bien → mieux."],
  ["gap", "Elle est ___ gentille que sa sœur. (tan… como)", ["aussi"], "Aussi… que."],
  ["gap", "C'est ___ plus grand. (el)", ["le"], "Le plus."],
  ["fix", "Il est plus bon que moi.", "plus bon", "meilleur", "Plus bon no existe."],
  ["fix", "Il chante meilleur.", "meilleur", "mieux", "Adverbio."],
  ["ord", "Paris est la plus belle ville", "París es la ciudad más bonita."],
  ["ord", "Ce livre est moins cher que l'autre", "Este libro es menos caro que el otro."]
 ]
},
}

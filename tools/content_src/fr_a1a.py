CLS = {
"fr_g0": {
 "why": "Sabrás elegir entre tu y vous, usar on en la conversación y conjugar con el pronombre correcto desde el primer día.",
 "c": [
  ["Los pronombres sujeto", "je · tu · il · elle · on · nous · vous · ils · elles",
   [["Je suis étudiant.", "Soy estudiante."], ["Elle habite à Lima.", "Ella vive en Lima."], ["Nous parlons français.", "Hablamos francés."], ["Ils sont amis.", "Ellos son amigos."]],
   "En francés el pronombre es obligatorio: no se puede decir «Suis étudiant». Je se convierte en j' ante vocal o h muda: j'habite, j'aime."],
  ["Tu o vous", "tu = confianza · vous = respeto o plural",
   [["Tu as quel âge ?", "¿Qué edad tienes? (informal)"], ["Vous êtes le directeur ?", "¿Usted es el director? (formal)"], ["Vous êtes prêts ?", "¿Estáis listos? (plural)"]],
   "Usa tu con amigos, familia y niños; vous con desconocidos, personas mayores, clientes y siempre que hables con varias personas. En caso de duda, vous."],
  ["On = nosotros / se / uno", "on + verbo en 3.ª persona singular",
   [["On mange ensemble ?", "¿Comemos juntos?"], ["On parle français ici.", "Aquí se habla francés."], ["On va au cinéma ce soir.", "Esta noche vamos al cine."]],
   "En la conversación diaria on sustituye a nous: On y va ! = ¡Vamos! El verbo va siempre en singular: on est, on a, on parle."]
 ],
 "e": [
  ["Suis étudiant.", "Je suis étudiant.", "El pronombre es obligatorio en francés."],
  ["Tu êtes le directeur ?", "Vous êtes le directeur ?", "Con una persona a la que tratas de usted, usa vous."],
  ["On sommes amis.", "On est amis.", "On lleva el verbo en singular: on est."]
 ],
 "k": ["Con extraños y en el trabajo empieza siempre con vous; si la otra persona te dice «on peut se tutoyer», cambia a tu.", "Memoriza je suis, tu es, il/elle est, nous sommes, vous êtes, ils/elles sont: cubren la mayoría de las frases."],
 "r": [
  ["En una tienda", "Bonjour, vous désirez ?", "Buenos días, ¿qué desea?"],
  ["Entre amigos", "Tu viens avec nous ce soir ?", "¿Vienes con nosotros esta noche?"]
 ],
 "q": [
  ["mc", "___ suis étudiant.", ["Je", "Tu", "Il"], 0, "Con suis, el sujeto es je."],
  ["mc", "À un client, on dit : « ___ désirez ? »", ["Vous", "Tu", "On"], 0, "Trato formal: vous."],
  ["mc", "Nous = ___ (conversación informal)", ["on", "ils", "tu"], 0, "On sustituye a nous."],
  ["gap", "___ habite à Lima. (yo)", ["J'", "j'", "J’", "j’"], "Je + vocal o h muda = j'."],
  ["gap", "À ton ami tu dis : « ___ as faim ? »", ["Tu", "tu"], "Con un amigo: tu."],
  ["fix", "Suis étudiant.", "Suis", "Je suis", "Falta el pronombre."],
  ["fix", "On sommes amis.", "sommes", "est", "On pide la 3.ª persona del singular."],
  ["ord", "Nous parlons français ici", "Hablamos francés aquí."],
  ["ord", "Vous êtes le directeur ?", "¿Usted es el director?"]
 ]
},
"fr_g1": {
 "why": "Describirás personas y cosas con adjetivos que concuerdan en género y número, y sabrás dónde colocarlos.",
 "c": [
  ["Género: masculino y femenino", "petit → petite · grand → grande",
   [["Il est grand.", "Él es alto."], ["Elle est grande.", "Ella es alta."], ["Un livre intéressant.", "Un libro interesante."], ["Une histoire intéressante.", "Una historia interesante."]],
   "Normalmente se añade -e para el femenino. Si ya termina en -e no cambia: rouge, facile, jeune. Algunas terminaciones: -eux → -euse (heureux/heureuse), -if → -ive (actif/active)."],
  ["Plural", "adjetivo + -s",
   [["Des amis français.", "Unos amigos franceses."], ["Elles sont contentes.", "Ellas están contentas."], ["Des beaux jardins.", "Unos hermosos jardines."]],
   "El plural se escribe con -s pero no se pronuncia: petit, petits suenan igual. Si ya termina en -s o -x no cambia: un gros chat, des gros chats."],
  ["Posición del adjetivo", "la mayoría detrás · BAGS delante",
   [["Une voiture rouge.", "Un coche rojo."], ["Une belle maison.", "Una casa bonita."], ["Un petit garçon.", "Un niño pequeño."]],
   "Regla BAGS: Beauté, Âge, Grandeur, Santé/Sensation (beau, joli, jeune, vieux, grand, petit, bon, mauvais) van delante. Colores, nacionalidades y formas van detrás."]
 ],
 "e": [
  ["Une voiture rouge grande.", "Une grande voiture rouge.", "Grande va delante (tamaño) y rouge detrás (color)."],
  ["Elle est content.", "Elle est contente.", "Con un sujeto femenino el adjetivo lleva -e."],
  ["Des amis françaises.", "Des amis français.", "Amis es masculino: el adjetivo va en masculino plural."]
 ],
 "k": ["Aprende los adjetivos en pareja: petit/petite, grand/grande, content/contente.", "Delante de vocal, beau → bel, nouveau → nouvel, vieux → vieil: un bel arbre."],
 "r": [
  ["Describiendo a un amigo", "Il est grand et sportif.", "Es alto y deportista."],
  ["Describiendo tu casa", "J'ai une petite maison blanche.", "Tengo una casita blanca."]
 ],
 "q": [
  ["mc", "Elle est ___.", ["contente", "content", "contents"], 0, "Femenino singular: contente."],
  ["mc", "Une ___ maison.", ["belle", "beau", "bel"], 0, "Maison es femenina: belle."],
  ["mc", "Des amis ___.", ["français", "française", "francaise"], 0, "Plural masculino: français."],
  ["gap", "Une voiture ___. (rojo)", ["rouge"], "Rouge es invariable en género."],
  ["gap", "Il est ___. (alto)", ["grand"], "Masculino: grand."],
  ["fix", "Une voiture rouge grande.", "rouge grande", "grande rouge", "Tamaño delante y color detrás."],
  ["fix", "Elle est content.", "content.", "contente.", "Concordancia con el sujeto femenino."],
  ["ord", "Une petite maison blanche", "Una casita blanca."],
  ["ord", "Elle est grande et sportive", "Es alta y deportista."]
 ]
},
"fr_g2": {
 "why": "Harás preguntas con qui, que, où, quand, comment y pourquoi, y entenderás las tres formas de preguntar en francés.",
 "c": [
  ["Tres maneras de preguntar", "entonación · est-ce que · inversión",
   [["Tu parles français ?", "¿Hablas francés? (informal)"], ["Est-ce que tu parles français ?", "¿Hablas francés? (neutro)"], ["Parles-tu français ?", "¿Hablas francés? (formal)"]],
   "Para sí/no basta subir la entonación. Est-ce que + frase es la forma estándar. La inversión (verbo-sujeto con guion) es formal y escrita."],
  ["Palabras interrogativas", "qui · que · où · quand · comment · pourquoi · combien",
   [["Où habites-tu ?", "¿Dónde vives?"], ["Quand est-ce que tu arrives ?", "¿Cuándo llegas?"], ["Comment tu t'appelles ?", "¿Cómo te llamas?"], ["Pourquoi tu pleures ?", "¿Por qué lloras?"]],
   "Con est-ce que: Où est-ce que tu habites ? Con entonación, la palabra interrogativa suele ir al final: Tu habites où ?"],
  ["Qu'est-ce que c'est ?", "qu'est-ce que · qu'est-ce qui · qui est-ce",
   [["Qu'est-ce que c'est ?", "¿Qué es esto?"], ["Qu'est-ce que tu fais ?", "¿Qué haces?"], ["Qui est-ce ?", "¿Quién es?"], ["C'est un livre.", "Es un libro."]],
   "Qu'est-ce que = «qué» como objeto. Qu'est-ce que c'est ? es la pregunta clave para preguntar qué es algo. Responde con c'est + artículo + sustantivo."]
 ],
 "e": [
  ["Où tu habites-tu ?", "Où habites-tu ?", "No mezcles est-ce que, inversión y pronombre doble."],
  ["Que c'est ?", "Qu'est-ce que c'est ?", "La pregunta fija es qu'est-ce que c'est."],
  ["Pourquoi tu pleures ? Parce.", "Pourquoi tu pleures ? Parce que je suis triste.", "Parce que siempre va seguido de una frase."]
 ],
 "k": ["En la calle los franceses usan sobre todo la entonación: Tu viens ?", "Pourquoi se responde con parce que (escrito en dos palabras) o porque."],
 "r": [
  ["Conociendo a alguien", "Comment tu t'appelles ? Tu viens d'où ?", "¿Cómo te llamas? ¿De dónde eres?"],
  ["En la oficina", "Où est-ce que je peux m'asseoir ?", "¿Dónde puedo sentarme?"]
 ],
 "q": [
  ["mc", "___ habites-tu ?", ["Où", "Qui", "Quand"], 0, "Pregunta por el lugar: où."],
  ["mc", "___ est-ce que c'est ?", ["Qu'", "Où", "Qui"], 0, "Qu'est-ce que c'est."],
  ["mc", "___ tu pleures ? — Parce que je suis triste.", ["Pourquoi", "Quand", "Combien"], 0, "Pourquoi → parce que."],
  ["gap", "Est-ce ___ tu parles français ?", ["que"], "Est-ce que + frase."],
  ["gap", "___ tu t'appelles ? (¿cómo?)", ["Comment", "comment"], "Comment tu t'appelles ?"],
  ["fix", "Que c'est ?", "Que", "Qu'est-ce que", "Forma fija de la pregunta."],
  ["fix", "Où tu habites-tu ?", "tu", "—", "Con inversión no se repite tu."],
  ["ord", "Où est-ce que tu habites ?", "¿Dónde vives?"],
  ["ord", "Comment tu t'appelles ?", "¿Cómo te llamas?"]
 ]
},
"fr_g3": {
 "why": "Dirás los días, los meses y las fechas, y entenderás cuándo ocurre algo en un calendario francés.",
 "c": [
  ["Los días de la semana", "lundi · mardi · mercredi · jeudi · vendredi · samedi · dimanche",
   [["Aujourd'hui, c'est lundi.", "Hoy es lunes."], ["Je travaille le mardi.", "Trabajo los martes."], ["Samedi, je dors tard.", "El sábado me acuesto tarde."]],
   "Se escriben con minúscula. Sin artículo = ese día en concreto (lundi); con le = todos los lunes (le lundi)."],
  ["Los meses", "janvier · février · mars · avril · mai · juin · juillet · août · septembre · octobre · novembre · décembre",
   [["Mon anniversaire est en mars.", "Mi cumpleaños es en marzo."], ["En août, il fait chaud.", "En agosto hace calor."], ["Décembre est le dernier mois.", "Diciembre es el último mes."]],
   "También en minúscula. Para decir «en» + mes: en o au mois de (en juin, au mois de juin)."],
  ["La fecha", "le + número + mes · le premier",
   [["On est le 14 juillet.", "Estamos a 14 de julio."], ["Mon anniversaire, c'est le 3 mai.", "Mi cumpleaños es el 3 de mayo."], ["Le 1er janvier, c'est le jour de l'An.", "El 1 de enero es Año Nuevo."]],
   "Se usan números cardinales (le deux, le trois…), salvo el primero: le premier (1er). Orden: día + mes + año."]
 ],
 "e": [
  ["Lundi, c'est mon jour préféré.", "Le lundi, c'est mon jour préféré.", "Con le se habla de todos los lunes."],
  ["On est le premier de janvier.", "On est le premier janvier.", "No se pone 'de' ante el mes."],
  ["Je suis né en 3 mars.", "Je suis né le 3 mars.", "Fecha concreta: le + día + mes."]
 ],
 "k": ["Los días y los meses no llevan mayúscula.", "Si quieres decir 'los lunes', usa le lundi; si hablas de este lunes, solo lundi."],
 "r": [
  ["Un cumpleaños", "Mon anniversaire, c'est le 12 mai.", "Mi cumpleaños es el 12 de mayo."],
  ["Una cita", "On se voit mardi à dix heures ?", "¿Nos vemos el martes a las diez?"]
 ],
 "q": [
  ["mc", "Aujourd'hui, c'est ___.", ["lundi", "Lundi", "au lundi"], 0, "Los días van en minúscula."],
  ["mc", "Mon anniversaire est ___ mars.", ["en", "le", "à"], 0, "En + mes."],
  ["mc", "On est ___ 14 juillet.", ["le", "en", "au"], 0, "Fecha: le + número."],
  ["gap", "Le ___ janvier, c'est le jour de l'An. (primero)", ["premier", "1er"], "Primer día: le premier."],
  ["gap", "Le ___ , je travaille. (todos los lunes)", ["lundi"], "Le + día = hábito."],
  ["fix", "Je suis né en 3 mars.", "en", "le", "Fecha concreta: le."],
  ["fix", "Je travaille en lundi.", "en", "le", "Hábito semanal: le lundi."],
  ["ord", "Mon anniversaire c'est le trois mai", "Mi cumpleaños es el tres de mayo."],
  ["ord", "On se voit mardi à dix heures ?", "¿Nos vemos el martes a las diez?"]
 ]
},
}

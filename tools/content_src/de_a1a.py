CLS = {
"de_g0": {
 "why": "Sabrás elegir entre du y Sie y conjugar con el pronombre correcto desde el primer día.",
 "c": [
  ["Los pronombres", "ich · du · er · sie · es · wir · ihr · sie · Sie",
   [["Ich bin Student.", "Soy estudiante."], ["Sie wohnt in Berlin.", "Ella vive en Berlín."], ["Wir sprechen Deutsch.", "Hablamos alemán."], ["Ihr seid Freunde.", "Vosotros sois amigos."]],
   "El pronombre es obligatorio. Sie (con mayúscula) es el trato formal y sirve para una o varias personas; sie (minúscula) es ella o ellos."],
  ["Du o Sie", "du = confianza · Sie = respeto",
   [["Wie heißt du?", "¿Cómo te llamas? (informal)"], ["Wie heißen Sie?", "¿Cómo se llama usted? (formal)"], ["Haben Sie Zeit?", "¿Tiene usted tiempo?"]],
   "Usa du con amigos, familia y niños; Sie con desconocidos, clientes y en el trabajo. Con Sie el verbo va como con «ellos»: Sie haben."],
  ["Er, sie, es", "género gramatical",
   [["Er ist mein Vater.", "Él es mi padre."], ["Es ist ein Haus.", "Es una casa."], ["Sie ist müde.", "Ella está cansada."]],
   "Er, sie y es sustituyen también a cosas: der Tisch → er; die Lampe → sie; das Buch → es."]
 ],
 "e": [["Bin Student.", "Ich bin Student.", "El pronombre es obligatorio."], ["Wie heißt Sie?", "Wie heißen Sie?", "Con Sie el verbo va en plural: heißen."], ["Du haben Zeit?", "Hast du Zeit?", "Con du: hast."]],
 "k": ["Con desconocidos empieza con Sie hasta que te propongan el du.", "Sie con mayúscula siempre significa usted."],
 "r": [["Presentarte", "Ich heiße Maria und ich komme aus Peru.", "Me llamo María y vengo de Perú."], ["Formal", "Wie heißen Sie, bitte?", "¿Cómo se llama usted, por favor?"]],
 "q": [
  ["mc", "___ bin Student.", ["Ich", "Du", "Er"], 0, "Ich + bin."],
  ["mc", "Wie heißen ___? (formal)", ["Sie", "du", "ihr"], 0, "Sie."],
  ["mc", "___ sind Freunde. (nosotros)", ["Wir", "Ihr", "Sie"], 0, "Wir sind."],
  ["gap", "___ wohnt in Berlin. (ella)", ["Sie"], "Sie."],
  ["gap", "Wie heißt ___? (informal)", ["du"], "Du."],
  ["fix", "Wie heißt Sie?", "heißt", "heißen", "Con Sie: heißen."],
  ["fix", "Du haben Zeit?", "haben", "hast", "Con du: hast."],
  ["ord", "Wie heißen Sie bitte", "¿Cómo se llama usted, por favor?"],
  ["ord", "Wir sprechen Deutsch", "Hablamos alemán."]
 ]
},
"de_g1": {
 "why": "Construirás frases correctas con el verbo siempre en segunda posición.",
 "c": [
  ["Verbo en segunda posición", "sujeto/otro elemento + verbo + resto",
   [["Ich gehe heute ins Kino.", "Voy hoy al cine."], ["Heute gehe ich ins Kino.", "Hoy voy al cine."], ["Im Sommer fahren wir nach Spanien.", "En verano viajamos a España."]],
   "En una frase afirmativa el verbo conjugado va en segunda posición. Si empiezas con otro elemento (heute), el sujeto pasa detrás del verbo."],
  ["Preguntas de sí/no", "verbo + sujeto…?",
   [["Kommst du morgen?", "¿Vienes mañana?"], ["Hast du Hunger?", "¿Tienes hambre?"], ["Spricht er Deutsch?", "¿Habla alemán?"]],
   "En preguntas de sí/no el verbo va en primera posición."],
  ["Conector und/aber/oder", "no cambian el orden",
   [["Ich lerne Deutsch und er lernt Englisch.", "Aprendo alemán y él aprende inglés."], ["Ich bin müde, aber ich arbeite.", "Estoy cansado, pero trabajo."], ["Trinkst du Tee oder Kaffee?", "¿Bebes té o café?"]],
   "Und, aber, oder, denn no afectan al orden: sujeto + verbo normal."]
 ],
 "e": [["Heute ich gehe ins Kino.", "Heute gehe ich ins Kino.", "Verbo en 2.ª posición."], ["Du kommst morgen?", "Kommst du morgen?", "Pregunta: verbo primero."], ["Im Sommer wir fahren.", "Im Sommer fahren wir.", "Verbo en 2.ª posición."]],
 "k": ["Cuenta posiciones, no palabras: el verbo es el segundo elemento.", "Un elemento puede tener varias palabras: Im Sommer."],
 "r": [["Plan", "Morgen gehe ich ins Kino.", "Mañana voy al cine."], ["Pregunta", "Kommst du heute Abend?", "¿Vienes esta noche?"]],
 "q": [
  ["mc", "Heute ___ ich ins Kino.", ["gehe", "ich gehe", "gehen"], 0, "Verbo 2.ª."],
  ["mc", "___ du Hunger?", ["Hast", "Du hast", "Haben"], 0, "Primero el verbo."],
  ["mc", "Im Sommer ___ wir nach Spanien.", ["fahren", "wir fahren", "fährt"], 0, "Verbo 2.ª."],
  ["gap", "Morgen ___ ich arbeiten. (muss)", ["muss"], "Verbo 2.ª."],
  ["gap", "Ich bin müde, ___ ich arbeite. (pero)", ["aber"], "Aber."],
  ["fix", "Heute ich gehe ins Kino.", "ich gehe", "gehe ich", "Verbo 2.ª."],
  ["fix", "Du kommst morgen?", "Du kommst", "Kommst du", "Pregunta."],
  ["ord", "Heute gehe ich ins Kino", "Hoy voy al cine."],
  ["ord", "Im Sommer fahren wir nach Spanien", "En verano viajamos a España."]
 ]
},
"de_g2": {
 "why": "Harás preguntas abiertas con las W-Fragen: quién, qué, dónde, cuándo, cómo y por qué.",
 "c": [
  ["Las palabras interrogativas", "wer · was · wo · woher · wohin · wann",
   [["Wer ist das?", "¿Quién es?"], ["Was machst du?", "¿Qué haces?"], ["Wo wohnst du?", "¿Dónde vives?"]],
   "Wer (quién), was (qué), wo (dónde), woher (de dónde), wohin (adónde), wann (cuándo), wie (cómo), warum (por qué)."],
  ["Orden", "W-Wort + verbo + sujeto",
   [["Woher kommst du?", "¿De dónde vienes?"], ["Wann beginnt der Kurs?", "¿Cuándo empieza el curso?"], ["Wie alt bist du?", "¿Cuántos años tienes?"]],
   "La pregunta empieza con la palabra interrogativa y el verbo va en segundo lugar."],
  ["Responder", "frase completa o corta",
   [["Woher kommst du? – Aus Peru.", "¿De dónde vienes? – De Perú."], ["Wie geht's? – Gut, danke.", "¿Qué tal? – Bien, gracias."], ["Warum lernst du Deutsch? – Weil ich arbeite.", "¿Por qué aprendes alemán? – Porque trabajo."]],
   "Se puede responder con una palabra o una frase. Warum se responde con weil o denn."]
 ],
 "e": [["Wo du wohnst?", "Wo wohnst du?", "Verbo 2.ª."], ["Was du machst?", "Was machst du?", "Verbo 2.ª."], ["Wie alt du bist?", "Wie alt bist du?", "Verbo 2.ª."]],
 "k": ["Wer = quién; wo = dónde; woher = de dónde.", "El verbo siempre va después de la palabra W."],
 "r": [["Conocer", "Woher kommst du?", "¿De dónde vienes?"], ["Cotidiano", "Wann beginnt der Kurs?", "¿Cuándo empieza el curso?"]],
 "q": [
  ["mc", "___ wohnst du?", ["Wo", "Wer", "Wann"], 0, "Dónde."],
  ["mc", "___ kommst du? – Aus Peru.", ["Woher", "Wohin", "Wo"], 0, "De dónde."],
  ["mc", "___ ist das? – Das ist Anna.", ["Wer", "Was", "Wie"], 0, "Quién."],
  ["gap", "___ machst du? (qué)", ["Was"], "Qué."],
  ["gap", "___ alt bist du? (cómo)", ["Wie"], "Wie alt."],
  ["fix", "Wo du wohnst?", "du wohnst", "wohnst du", "Verbo 2.ª."],
  ["fix", "Was du machst?", "du machst", "machst du", "Verbo 2.ª."],
  ["ord", "Woher kommst du", "¿De dónde vienes?"],
  ["ord", "Wann beginnt der Kurs", "¿Cuándo empieza el curso?"]
 ]
},
"de_g3": {
 "why": "Dirás los días, meses y fechas, y usarás am, im y um con precisión.",
 "c": [
  ["Días y meses", "Montag … Sonntag · Januar … Dezember",
   [["Heute ist Montag.", "Hoy es lunes."], ["Im Januar ist es kalt.", "En enero hace frío."], ["Am Wochenende schlafe ich lange.", "El fin de semana duermo mucho."]],
   "Días y meses son masculinos: der Montag, der Mai. Se usa am con días (am Montag) e im con meses (im Mai)."],
  ["La fecha", "am + ordinal + -en",
   [["Heute ist der 3. Mai.", "Hoy es 3 de mayo."], ["Ich habe am 5. Juni Geburtstag.", "Mi cumpleaños es el 5 de junio."], ["Der Kurs beginnt am ersten September.", "El curso empieza el 1 de septiembre."]],
   "Los ordinales terminan en -te hasta el 19 y en -ste desde el 20: der dritte, der zwanzigste. Excepciones: erste, dritte, siebte."],
  ["Preposiciones de tiempo", "am · im · um",
   [["Um acht Uhr stehe ich auf.", "A las ocho me levanto."], ["Am Samstag habe ich frei.", "El sábado libro."], ["Im Sommer fahre ich ans Meer.", "En verano voy a la playa."]],
   "Um + hora; am + día; im + mes o estación."]
 ],
 "e": [["Im Montag habe ich frei.", "Am Montag habe ich frei.", "Días: am."], ["Am Mai ist es warm.", "Im Mai ist es warm.", "Meses: im."], ["Ich habe Geburtstag am drei Mai.", "Ich habe Geburtstag am dritten Mai.", "Ordinal."]],
 "k": ["Am + día, im + mes, um + hora.", "El día y el mes en alemán van con mayúscula."],
 "r": [["Plan", "Am Samstag habe ich frei.", "El sábado libro."], ["Fecha", "Mein Geburtstag ist am 5. Juni.", "Mi cumpleaños es el 5 de junio."]],
 "q": [
  ["mc", "___ Montag habe ich frei.", ["Am", "Im", "Um"], 0, "Días: am."],
  ["mc", "___ Mai ist es warm.", ["Im", "Am", "Um"], 0, "Meses: im."],
  ["mc", "___ acht Uhr stehe ich auf.", ["Um", "Am", "Im"], 0, "Hora: um."],
  ["gap", "Heute ist ___ 3. Mai. (der)", ["der"], "Der."],
  ["gap", "___ Sommer fahre ich ans Meer.", ["Im"], "Im."],
  ["fix", "Im Montag habe ich frei.", "Im", "Am", "Días: am."],
  ["fix", "Am Mai ist es warm.", "Am", "Im", "Meses: im."],
  ["ord", "Um acht Uhr stehe ich auf", "A las ocho me levanto."],
  ["ord", "Im Sommer fahre ich ans Meer", "En verano voy a la playa."]
 ]
},
}

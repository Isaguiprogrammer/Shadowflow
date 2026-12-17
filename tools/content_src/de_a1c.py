CLS = {
"de_sein": {
 "why": "Te presentarás y saludarás con el verbo sein (ser/estar) y las fórmulas básicas.",
 "c": [
  ["Saludos", "Hallo · Guten Morgen · Guten Tag · Guten Abend · Tschüss",
   [["Guten Morgen!", "¡Buenos días!"], ["Guten Tag, Frau Müller.", "Buenos días, señora Müller."], ["Tschüss, bis morgen!", "¡Adiós, hasta mañana!"]],
   "Hallo es informal; Guten Tag es más formal. Se saluda con Guten Morgen hasta mediodía y Guten Abend desde la tarde."],
  ["El verbo sein", "ich bin · du bist · er ist · wir sind · ihr seid · sie sind",
   [["Ich bin Lehrer.", "Soy profesor."], ["Du bist müde.", "Estás cansado."], ["Wir sind aus Peru.", "Somos de Perú."], ["Ihr seid Freunde.", "Sois amigos."]],
   "Sein es irregular y sirve para ser y estar: Ich bin müde, Ich bin Lehrer."],
  ["Presentarse", "Ich heiße… · Ich komme aus… · Ich wohne in…",
   [["Ich heiße Ana.", "Me llamo Ana."], ["Ich komme aus Lima.", "Vengo de Lima."], ["Ich wohne in Berlin.", "Vivo en Berlín."]],
   "Heißen = llamarse; kommen aus = ser de; wohnen in = vivir en."]
 ],
 "e": [["Ich ist Lehrer.", "Ich bin Lehrer.", "Ich + bin."], ["Du bin müde.", "Du bist müde.", "Du + bist."], ["Wir ist aus Peru.", "Wir sind aus Peru.", "Wir + sind."]],
 "k": ["Memoriza bin-bist-ist-sind-seid-sind.", "Sein sirve para ser y estar."],
 "r": [["Presentación", "Hallo, ich bin Ana und ich komme aus Peru.", "Hola, soy Ana y vengo de Perú."], ["Saludo", "Guten Tag, wie geht es Ihnen?", "Buenos días, ¿cómo está usted?"]],
 "q": [
  ["mc", "Ich ___ Lehrer.", ["bin", "ist", "bist"], 0, "Ich bin."],
  ["mc", "Du ___ müde.", ["bist", "bin", "ist"], 0, "Du bist."],
  ["mc", "Wir ___ aus Peru.", ["sind", "seid", "ist"], 0, "Wir sind."],
  ["gap", "Er ___ Student.", ["ist"], "Er ist."],
  ["gap", "Ihr ___ Freunde.", ["seid"], "Ihr seid."],
  ["fix", "Ich ist Lehrer.", "ist", "bin", "Ich bin."],
  ["fix", "Du bin müde.", "bin", "bist", "Du bist."],
  ["ord", "Ich komme aus Lima", "Vengo de Lima."],
  ["ord", "Guten Tag wie geht es Ihnen", "Buenos días, ¿cómo está usted?"]
 ]
},
"de_art": {
 "why": "Dominarás los tres géneros (der, die, das) y los artículos indefinidos.",
 "c": [
  ["Los tres géneros", "der (masc.) · die (fem.) · das (neutro)",
   [["der Mann", "el hombre"], ["die Frau", "la mujer"], ["das Kind", "el niño"]],
   "Cada sustantivo tiene género. El artículo no se adivina siempre: aprende la palabra con su artículo."],
  ["Plural", "die + -e, -er, -en, -n, -s",
   [["der Tisch → die Tische", "las mesas"], ["das Kind → die Kinder", "los niños"], ["die Frau → die Frauen", "las mujeres"]],
   "En plural todos los artículos son die. El plural se forma de varias maneras: aprende cada forma."],
  ["Artículo indefinido", "ein · eine · ein",
   [["Das ist ein Tisch.", "Es una mesa."], ["Das ist eine Lampe.", "Es una lámpara."], ["Das ist ein Haus.", "Es una casa."]],
   "Ein para masculino y neutro, eine para femenino. No hay indefinido en plural."]
 ],
 "e": [["das Mann", "der Mann", "Mann es masculino."], ["Das ist ein Lampe.", "Das ist eine Lampe.", "Femenino: eine."], ["die Kind", "das Kind", "Kind es neutro."]],
 "k": ["Aprende sustantivo + artículo juntos.", "Los sustantivos siempre se escriben con mayúscula."],
 "r": [["Identificar", "Das ist ein Tisch und das ist eine Lampe.", "Esto es una mesa y esto es una lámpara."], ["Plural", "Die Kinder spielen im Park.", "Los niños juegan en el parque."]],
 "q": [
  ["mc", "___ Mann ist groß.", ["Der", "Die", "Das"], 0, "Masculino."],
  ["mc", "___ Frau ist nett.", ["Die", "Der", "Das"], 0, "Femenino."],
  ["mc", "___ Kind spielt.", ["Das", "Der", "Die"], 0, "Neutro."],
  ["gap", "Das ist ___ Lampe. (una)", ["eine"], "Femenino."],
  ["gap", "Das ist ___ Haus. (una)", ["ein"], "Neutro."],
  ["fix", "das Mann", "das", "der", "Masculino."],
  ["fix", "Das ist ein Lampe.", "ein", "eine", "Femenino."],
  ["ord", "Das ist ein Tisch", "Esto es una mesa."],
  ["ord", "Die Kinder spielen im Park", "Los niños juegan en el parque."]
 ]
},
"de_pres": {
 "why": "Conjugarás los verbos regulares y haben en presente.",
 "c": [
  ["Verbos regulares", "radical + -e, -st, -t, -en, -t, -en",
   [["Ich lerne Deutsch.", "Aprendo alemán."], ["Du wohnst in Berlin.", "Vives en Berlín."], ["Er spielt Fußball.", "Juega al fútbol."], ["Wir arbeiten heute.", "Trabajamos hoy."]],
   "Quita -en del infinitivo y añade las terminaciones. Si el radical termina en -t o -d, se añade -e-: arbeiten → du arbeitest."],
  ["El verbo haben", "ich habe · du hast · er hat · wir haben · ihr habt · sie haben",
   [["Ich habe Hunger.", "Tengo hambre."], ["Hast du Zeit?", "¿Tienes tiempo?"], ["Sie hat einen Bruder.", "Ella tiene un hermano."]],
   "Haben es irregular en du hast y er hat. Se usa en muchas expresiones: Hunger haben, Durst haben, Angst haben."],
  ["Cambios de vocal", "e → i · a → ä",
   [["Er spricht Deutsch.", "Habla alemán."], ["Sie fährt nach Hamburg.", "Viaja a Hamburgo."], ["Du isst gern Pizza.", "Te gusta comer pizza."]],
   "Algunos verbos cambian la vocal en du y er/sie/es: sprechen → du sprichst; fahren → du fährst; essen → du isst."]
 ],
 "e": [["Ich lernt Deutsch.", "Ich lerne Deutsch.", "Ich + -e."], ["Du habt Zeit?", "Hast du Zeit?", "Du hast."], ["Er sprecht Deutsch.", "Er spricht Deutsch.", "Cambio e → i."]],
 "k": ["Terminaciones: -e, -st, -t, -en, -t, -en.", "Los verbos fuertes cambian la vocal en du/er."],
 "r": [["Rutina", "Ich lerne jeden Tag Deutsch.", "Aprendo alemán cada día."], ["Necesidad", "Ich habe Hunger.", "Tengo hambre."]],
 "q": [
  ["mc", "Ich ___ Deutsch.", ["lerne", "lernst", "lernt"], 0, "Ich -e."],
  ["mc", "Du ___ in Berlin.", ["wohnst", "wohne", "wohnt"], 0, "Du -st."],
  ["mc", "Er ___ Deutsch.", ["spricht", "sprechst", "sprecht"], 0, "Cambio vocal."],
  ["gap", "Ich ___ Hunger. (tengo)", ["habe"], "Habe."],
  ["gap", "___ du Zeit? (tienes)", ["Hast"], "Hast."],
  ["fix", "Ich lernt Deutsch.", "lernt", "lerne", "Ich -e."],
  ["fix", "Er sprecht Deutsch.", "sprecht", "spricht", "Cambio vocal."],
  ["ord", "Ich lerne jeden Tag Deutsch", "Aprendo alemán cada día."],
  ["ord", "Hast du heute Zeit", "¿Tienes tiempo hoy?"]
 ]
},
"de_neg": {
 "why": "Negarás con nicht y kein y harás preguntas de sí/no.",
 "c": [
  ["Nicht", "nicht va detrás del verbo o antes del adjetivo",
   [["Ich komme nicht.", "No vengo."], ["Das ist nicht gut.", "Esto no es bueno."], ["Er arbeitet heute nicht.", "Hoy no trabaja."]],
   "Nicht niega verbos, adjetivos y adverbios; suele ir al final o delante de lo que niega."],
  ["Kein", "kein = no… ningún",
   [["Ich habe keinen Hund.", "No tengo perro."], ["Sie hat keine Zeit.", "Ella no tiene tiempo."], ["Wir haben kein Auto.", "No tenemos coche."]],
   "Kein niega sustantivos con ein o sin artículo. Se declina como ein: keinen, keine, kein."],
  ["Preguntas y respuestas", "ja · nein · doch",
   [["Kommst du? – Ja, ich komme.", "¿Vienes? – Sí, vengo."], ["Hast du Zeit? – Nein, leider nicht.", "¿Tienes tiempo? – No, desgraciadamente."], ["Kommst du nicht? – Doch!", "¿No vienes? – ¡Sí!"]],
   "Doch contradice una pregunta negativa: Sí, claro que sí."]
 ],
 "e": [["Ich nicht komme.", "Ich komme nicht.", "Nicht al final."], ["Ich habe nicht Zeit.", "Ich habe keine Zeit.", "Sustantivo: kein."], ["Das ist kein gut.", "Das ist nicht gut.", "Adjetivo: nicht."]],
 "k": ["Sustantivo → kein; verbo o adjetivo → nicht.", "Doch = sí a una pregunta negativa."],
 "r": [["Rechazar", "Nein, leider habe ich keine Zeit.", "No, desgraciadamente no tengo tiempo."], ["Afirmar", "Kommst du nicht? – Doch!", "¿No vienes? – ¡Sí!"]],
 "q": [
  ["mc", "Ich komme ___.", ["nicht", "kein", "keine"], 0, "Nicht."],
  ["mc", "Ich habe ___ Hund.", ["keinen", "nicht", "kein"], 0, "Keinen."],
  ["mc", "Kommst du nicht? – ___!", ["Doch", "Ja", "Nein"], 0, "Doch."],
  ["gap", "Das ist ___ gut. (no)", ["nicht"], "Nicht."],
  ["gap", "Sie hat ___ Zeit. (ninguna)", ["keine"], "Keine."],
  ["fix", "Ich nicht komme.", "nicht komme", "komme nicht", "Verbo 2.ª."],
  ["fix", "Ich habe nicht Zeit.", "nicht Zeit", "keine Zeit", "Kein."],
  ["ord", "Ich habe keine Zeit", "No tengo tiempo."],
  ["ord", "Das ist nicht gut", "Esto no es bueno."]
 ]
},
"de_num": {
 "why": "Dirás números, precios y la hora con seguridad.",
 "c": [
  ["Números 0–20", "null · eins · zwei · drei … zwanzig",
   [["drei Euro", "tres euros"], ["fünfzehn Minuten", "quince minutos"], ["zwanzig Jahre alt", "veinte años"]],
   "Eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn, elf, zwölf, dreizehn… Del 13 al 19 se añade -zehn."],
  ["Decenas y compuestos", "einundzwanzig · dreißig · hundert",
   [["einundzwanzig", "veintiuno"], ["fünfunddreißig", "treinta y cinco"], ["hundert Euro", "cien euros"]],
   "Las unidades van primero: 21 = einundzwanzig (uno y veinte). Decenas: zwanzig, dreißig, vierzig, fünfzig."],
  ["La hora", "Wie spät ist es? · Es ist …",
   [["Es ist drei Uhr.", "Son las tres."], ["Es ist halb vier.", "Son las tres y media."], ["Es ist Viertel nach fünf.", "Son las cinco y cuarto."]],
   "Halb vier = tres y media (media hora hacia las cuatro). Viertel nach/vor = cuarto y/menos."]
 ],
 "e": [["zwanzigzwei", "zweiundzwanzig", "Primero las unidades: 22."], ["Es ist Viertel fünf nach.", "Es ist Viertel nach fünf.", "Orden: Viertel nach."], ["Es ist vier halb.", "Es ist halb vier.", "Halb va delante."]],
 "k": ["Halb vier = 3:30, no 4:30.", "Las unidades van antes de las decenas."],
 "r": [["Hora", "Es ist halb vier.", "Son las tres y media."], ["Edad", "Ich bin einundzwanzig Jahre alt.", "Tengo veintiún años."]],
 "q": [
  ["mc", "21 = ___.", ["einundzwanzig", "zwanzigeins", "zweiundeins"], 0, "Unidad primero."],
  ["mc", "Es ist ___ vier. (3:30)", ["halb", "viertel", "nach"], 0, "Halb vier."],
  ["mc", "35 = ___.", ["fünfunddreißig", "dreißigfünf", "dreifünf"], 0, "Fünfunddreißig."],
  ["gap", "Es ist ___ Uhr. (tres)", ["drei"], "Drei."],
  ["gap", "Es ist Viertel ___ fünf. (y cuarto)", ["nach"], "Nach."],
  ["fix", "Ich bin zwanzigeins Jahre alt.", "zwanzigeins", "einundzwanzig", "Orden."],
  ["fix", "Ich bin zweiundeins Jahre alt.", "zweiundeins", "einundzwanzig", "Orden."],
  ["ord", "Es ist halb vier", "Son las tres y media."],
  ["ord", "Ich bin einundzwanzig Jahre alt", "Tengo veintiún años."]
 ]
},
"de_fam": {
 "why": "Hablarás de tu familia con posesivos.",
 "c": [
  ["La familia", "der Vater · die Mutter · der Bruder · die Schwester",
   [["Das ist mein Vater.", "Este es mi padre."], ["Meine Schwester heißt Anna.", "Mi hermana se llama Anna."], ["Ich habe zwei Brüder.", "Tengo dos hermanos."]],
   "Vater, Mutter, Bruder, Schwester, Oma, Opa, Eltern, Kinder. Plural de Bruder: Brüder."],
  ["Posesivos", "mein · dein · sein · ihr · unser · euer",
   [["Das ist mein Bruder.", "Es mi hermano."], ["Wo ist deine Mutter?", "¿Dónde está tu madre?"], ["Unser Haus ist groß.", "Nuestra casa es grande."]],
   "Los posesivos se declinan como ein: mein, meine, mein; meine en plural."],
  ["Hablar de la edad", "alt · jung · verheiratet",
   [["Mein Vater ist fünfzig Jahre alt.", "Mi padre tiene cincuenta años."], ["Meine Eltern sind verheiratet.", "Mis padres están casados."], ["Ich bin ledig.", "Soy soltero."]],
   "Alt se usa para la edad: Ich bin 25 Jahre alt."]
 ],
 "e": [["Das ist meine Bruder.", "Das ist mein Bruder.", "Masculino: mein."], ["Mein Mutter heißt Anna.", "Meine Mutter heißt Anna.", "Femenino: meine."], ["Ich habe zwei Bruder.", "Ich habe zwei Brüder.", "Plural."]],
 "k": ["Posesivo = misma terminación que ein.", "Plural: meine, deine, seine…"],
 "r": [["Familia", "Das ist meine Familie.", "Esta es mi familia."], ["Edad", "Mein Vater ist fünfzig Jahre alt.", "Mi padre tiene cincuenta años."]],
 "q": [
  ["mc", "Das ist ___ Bruder.", ["mein", "meine", "meinen"], 0, "Masc. nominativo."],
  ["mc", "___ Mutter heißt Anna.", ["Meine", "Mein", "Meinen"], 0, "Femenino."],
  ["mc", "Ich habe zwei ___.", ["Brüder", "Bruder", "Brudern"], 0, "Plural."],
  ["gap", "Wo ist ___ Mutter? (tu)", ["deine"], "Deine."],
  ["gap", "___ Haus ist groß. (nuestro)", ["Unser"], "Unser."],
  ["fix", "Das ist meine Bruder.", "meine", "mein", "Masculino."],
  ["fix", "Mein Mutter heißt Anna.", "Mein", "Meine", "Femenino."],
  ["ord", "Das ist meine Familie", "Esta es mi familia."],
  ["ord", "Mein Vater ist fünfzig Jahre alt", "Mi padre tiene cincuenta años."]
 ]
},
}

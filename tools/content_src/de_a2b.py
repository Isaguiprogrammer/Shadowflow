CLS = {
"de_g14": {
 "why": "Conjugarás los verbos reflexivos de la rutina y las emociones.",
 "c": [
  ["Pronombres reflexivos", "mich · dich · sich · uns · euch · sich",
   [["Ich wasche mich.", "Me lavo."], ["Er freut sich.", "Se alegra."], ["Wir treffen uns um acht.", "Nos vemos a las ocho."]],
   "El pronombre reflexivo concuerda con el sujeto: ich → mich, du → dich, er/sie/es → sich."],
  ["Verbos frecuentes", "sich freuen · sich ausruhen · sich beeilen",
   [["Ich freue mich auf das Wochenende.", "Me alegro del fin de semana."], ["Er ruht sich aus.", "Descansa."], ["Beeil dich!", "¡Date prisa!"]],
   "Sich freuen auf (futuro) / über (presente). Muchos verbos de rutina son reflexivos."],
  ["Con dativo", "ich putze mir die Zähne",
   [["Ich putze mir die Zähne.", "Me lavo los dientes."], ["Er wäscht sich die Hände.", "Se lava las manos."], ["Ich kaufe mir ein Buch.", "Me compro un libro."]],
   "Si hay otro objeto acusativo, el pronombre va en dativo: mir, dir, sich."]
 ],
 "e": [["Ich wasche ich.", "Ich wasche mich.", "Mich."], ["Er freut mich.", "Er freut sich.", "Sich."], ["Ich putze mich die Zähne.", "Ich putze mir die Zähne.", "Dativo."]],
 "k": ["Reflexivo concuerda con el sujeto.", "Con otro objeto, dativo."],
 "r": [["Rutina", "Ich dusche mich jeden Morgen.", "Me ducho cada mañana."], ["Planes", "Ich freue mich auf das Wochenende.", "Me alegro del fin de semana."]],
 "q": [
  ["mc", "Ich wasche ___.", ["mich", "dich", "sich"], 0, "Ich → mich."],
  ["mc", "Er freut ___.", ["sich", "mich", "ihn"], 0, "Sich."],
  ["mc", "Ich putze ___ die Zähne.", ["mir", "mich", "sich"], 0, "Dativo."],
  ["gap", "Wir treffen ___ um acht. (nos)", ["uns"], "Uns."],
  ["gap", "Beeil ___! (date prisa)", ["dich"], "Dich."],
  ["fix", "Ich wasche ich.", "ich.", "mich.", "Reflexivo."],
  ["fix", "Ich putze mich die Zähne.", "mich die", "mir die", "Dativo."],
  ["ord", "Ich freue mich auf das Wochenende", "Me alegro del fin de semana."],
  ["ord", "Wir treffen uns um acht", "Nos vemos a las ocho."]
 ]
},
"de_g15": {
 "why": "Comprarás ropa, preguntarás tallas y precios y probarás prendas.",
 "c": [
  ["En la tienda", "anprobieren · passen · stehen",
   [["Kann ich das anprobieren?", "¿Puedo probármelo?"], ["Die Hose passt gut.", "El pantalón me queda bien."], ["Das Kleid steht dir.", "El vestido te favorece."]],
   "Passen (tallas), stehen (favorecer) y gefallen llevan dativo."],
  ["Tallas y colores", "Größe · zu groß · zu klein",
   [["Haben Sie das in Größe M?", "¿Lo tiene en talla M?"], ["Das ist zu klein.", "Es demasiado pequeño."], ["Haben Sie das auch in Blau?", "¿Lo tiene también en azul?"]],
   "Zu + adjetivo = demasiado. Auch in + color."],
  ["Preguntar y decidir", "Wie viel kostet…? · Ich nehme…",
   [["Wie viel kostet die Jacke?", "¿Cuánto cuesta la chaqueta?"], ["Die ist mir zu teuer.", "Me resulta demasiado cara."], ["Ich nehme sie.", "Me la llevo."]],
   "Sie = referencia a un sustantivo femenino (die Jacke)."]
 ],
 "e": [["Kann ich das anprobiere?", "Kann ich das anprobieren?", "Infinitivo."], ["Das Kleid steht dich.", "Das Kleid steht dir.", "Dativo."], ["Das ist zu teuer für ich.", "Das ist zu teuer für mich.", "Acusativo."]],
 "k": ["Passen, stehen, gefallen + dativo.", "Zu = demasiado."],
 "r": [["Tienda", "Kann ich das anprobieren?", "¿Puedo probármelo?"], ["Talla", "Haben Sie das in Größe M?", "¿Lo tiene en talla M?"]],
 "q": [
  ["mc", "Kann ich das ___?", ["anprobieren", "anprobiere", "anprobiert"], 0, "Infinitivo."],
  ["mc", "Das Kleid steht ___.", ["dir", "dich", "du"], 0, "Dativo."],
  ["mc", "Das ist ___ klein.", ["zu", "sehr zu", "zum"], 0, "Zu."],
  ["gap", "Haben Sie das ___ in Blau? (también)", ["auch"], "Auch."],
  ["gap", "Die Hose ___ gut. (queda)", ["passt"], "Passt."],
  ["fix", "Das Kleid steht dich.", "dich", "dir", "Dativo."],
  ["fix", "Kann ich das anprobiere?", "anprobiere?", "anprobieren?", "Infinitivo."],
  ["ord", "Haben Sie das in Größe M", "¿Lo tiene en talla M?"],
  ["ord", "Ich nehme die Jacke", "Me llevo la chaqueta."]
 ]
},
"de_g16": {
 "why": "Comprarás billetes y viajarás en transporte público en Alemania.",
 "c": [
  ["Billetes", "eine Fahrkarte · einfach · hin und zurück",
   [["Eine Fahrkarte nach Berlin, bitte.", "Un billete a Berlín, por favor."], ["Einfach oder hin und zurück?", "¿Solo ida o ida y vuelta?"], ["Wie viel kostet die Fahrkarte?", "¿Cuánto cuesta el billete?"]],
   "Einfach = solo ida; hin und zurück = ida y vuelta."],
  ["Horarios", "abfahren · ankommen · umsteigen",
   [["Wann fährt der Zug ab?", "¿Cuándo sale el tren?"], ["Der Zug kommt um acht Uhr an.", "El tren llega a las ocho."], ["Ich muss in Köln umsteigen.", "Tengo que hacer transbordo en Colonia."]],
   "Abfahren, ankommen, umsteigen son separables. Das Gleis = el andén."],
  ["Problemas", "Verspätung · Ausfall · Anschluss",
   [["Der Zug hat Verspätung.", "El tren lleva retraso."], ["Ich verpasse meinen Anschluss.", "Pierdo mi enlace."], ["Der Zug fällt aus.", "El tren se cancela."]],
   "Verspätung = retraso; ausfallen = cancelarse."]
 ],
 "e": [["Wann abfährt der Zug?", "Wann fährt der Zug ab?", "Separable."], ["Ich muss umsteige.", "Ich muss umsteigen.", "Infinitivo."], ["Eine Fahrkarte für nach Berlin.", "Eine Fahrkarte nach Berlin.", "Sin for."]],
 "k": ["Gleis + número.", "Verspätung = retraso."],
 "r": [["Billete", "Eine Fahrkarte nach Berlin, bitte.", "Un billete a Berlín, por favor."], ["Horario", "Wann fährt der Zug ab?", "¿Cuándo sale el tren?"]],
 "q": [
  ["mc", "Wann ___ der Zug ab?", ["fährt", "fahre", "fahren"], 0, "Separable."],
  ["mc", "Ich muss in Köln ___.", ["umsteigen", "umsteige", "umgestiegen"], 0, "Infinitivo."],
  ["mc", "Einfach ___ hin und zurück?", ["oder", "und", "aber"], 0, "Oder."],
  ["gap", "Der Zug hat ___. (retraso)", ["Verspätung"], "Verspätung."],
  ["gap", "Der Zug fährt von ___ drei. (andén)", ["Gleis"], "Gleis."],
  ["fix", "Wann abfährt der Zug?", "abfährt der", "fährt der", "Separable."],
  ["fix", "Ich muss umsteige.", "umsteige.", "umsteigen.", "Infinitivo."],
  ["ord", "Wann fährt der Zug ab", "¿Cuándo sale el tren?"],
  ["ord", "Der Zug hat zehn Minuten Verspätung", "El tren lleva diez minutos de retraso."]
 ]
},
"de_g17": {
 "why": "Explicarás síntomas, irás al médico y a la farmacia.",
 "c": [
  ["Síntomas", "Ich habe… · mir tut … weh",
   [["Ich habe Kopfschmerzen.", "Me duele la cabeza."], ["Mir tut der Rücken weh.", "Me duele la espalda."], ["Ich bin erkältet.", "Estoy resfriado."]],
   "Ich habe + dolor (Kopfschmerzen, Fieber, Husten). Mir tut… weh con dativo."],
  ["Consejos", "du solltest · du musst",
   [["Du solltest zum Arzt gehen.", "Deberías ir al médico."], ["Du musst viel Wasser trinken.", "Tienes que beber mucha agua."], ["Bleib im Bett!", "¡Quédate en la cama!"]],
   "Sollen (deberías) para consejos, müssen para obligaciones."],
  ["Farmacia y médico", "ein Rezept · eine Tablette",
   [["Ich brauche ein Rezept.", "Necesito una receta."], ["Nehmen Sie dreimal täglich eine Tablette.", "Tome una pastilla tres veces al día."], ["Ich habe einen Termin beim Arzt.", "Tengo cita con el médico."]],
   "Dreimal täglich = tres veces al día."]
 ],
 "e": [["Ich habe weh der Kopf.", "Mir tut der Kopf weh.", "Dativo."], ["Du soll zum Arzt gehen.", "Du solltest zum Arzt gehen.", "Solltest."], ["Ich brauche eine Rezept.", "Ich brauche ein Rezept.", "Neutro."]],
 "k": ["Mir tut … weh.", "Dreimal täglich."],
 "r": [["Síntoma", "Ich habe Kopfschmerzen.", "Me duele la cabeza."], ["Consejo", "Du solltest zum Arzt gehen.", "Deberías ir al médico."]],
 "q": [
  ["mc", "___ tut der Kopf weh.", ["Mir", "Mich", "Ich"], 0, "Dativo."],
  ["mc", "Du ___ zum Arzt gehen.", ["solltest", "sollst", "soll"], 0, "Solltest."],
  ["mc", "Ich brauche ___ Rezept.", ["ein", "eine", "einen"], 0, "Neutro."],
  ["gap", "Ich habe ___. (fiebre)", ["Fieber"], "Fieber."],
  ["gap", "Nehmen Sie ___ täglich eine Tablette. (tres veces)", ["dreimal"], "Dreimal."],
  ["fix", "Ich habe weh der Kopf.", "habe weh der Kopf", "habe Kopfschmerzen", "Expresión."],
  ["fix", "Du soll zum Arzt gehen.", "soll", "solltest", "Consejo."],
  ["ord", "Du solltest zum Arzt gehen", "Deberías ir al médico."],
  ["ord", "Mir tut der Rücken weh", "Me duele la espalda."]
 ]
},
"de_g18": {
 "why": "Declinarás el adjetivo delante del sustantivo con artículo definido e indefinido.",
 "c": [
  ["Con artículo definido", "der große Hund · die große Katze · das große Haus",
   [["Der große Hund schläft.", "El perro grande duerme."], ["Die kleine Katze spielt.", "El gato pequeño juega."], ["Das neue Auto ist rot.", "El coche nuevo es rojo."]],
   "Nominativo con der/die/das: -e en singular; -en en plural."],
  ["Con artículo indefinido", "ein großer Hund · eine große Katze · ein großes Haus",
   [["Ich habe einen großen Hund.", "Tengo un perro grande."], ["Sie hat eine neue Wohnung.", "Tiene un piso nuevo."], ["Das ist ein schönes Haus.", "Es una casa bonita."]],
   "Ein deja ver el género en la terminación: -er (masc.), -e (fem.), -es (neutro)."],
  ["Acusativo", "den großen Hund · einen großen Hund",
   [["Ich sehe den großen Hund.", "Veo al perro grande."], ["Wir kaufen einen neuen Tisch.", "Compramos una mesa nueva."], ["Er trinkt den heißen Kaffee.", "Bebe el café caliente."]],
   "Acusativo masculino: -en. Los demás igual que el nominativo."]
 ],
 "e": [["Der groß Hund schläft.", "Der große Hund schläft.", "-e."], ["Ich habe ein großen Hund.", "Ich habe einen großen Hund.", "Acusativo."], ["Das ist ein schöne Haus.", "Das ist ein schönes Haus.", "Neutro."]],
 "k": ["Con der/die/das: -e o -en.", "Con ein: -er, -e, -es."],
 "r": [["Describir", "Das ist ein schönes Haus.", "Es una casa bonita."], ["Comprar", "Wir kaufen einen neuen Tisch.", "Compramos una mesa nueva."]],
 "q": [
  ["mc", "Der ___ Hund schläft.", ["große", "großer", "großen"], 0, "-e."],
  ["mc", "Ich habe einen ___ Hund.", ["großen", "große", "großer"], 0, "Acusativo."],
  ["mc", "Das ist ein ___ Haus.", ["schönes", "schöne", "schöner"], 0, "Neutro."],
  ["gap", "Die ___ Katze spielt. (pequeña)", ["kleine"], "-e."],
  ["gap", "Wir kaufen einen ___ Tisch. (nueva)", ["neuen"], "-en."],
  ["fix", "Ich habe ein großen Hund.", "ein großen", "einen großen", "Acusativo."],
  ["fix", "Das ist ein schöne Haus.", "schöne Haus", "schönes Haus", "Neutro."],
  ["ord", "Der große Hund schläft im Garten", "El perro grande duerme en el jardín."],
  ["ord", "Das ist ein schönes Haus", "Es una casa bonita."]
 ]
},
"de_g19": {
 "why": "Invitarás, aceptarás y rechazarás planes con naturalidad.",
 "c": [
  ["Invitar", "Hast du Lust…? · Wollen wir…?",
   [["Hast du Lust, ins Kino zu gehen?", "¿Te apetece ir al cine?"], ["Wollen wir morgen etwas essen?", "¿Quedamos mañana a comer?"], ["Ich lade dich zum Essen ein.", "Te invito a comer."]],
   "Hast du Lust, … zu + infinitivo. Wollen wir + infinitivo."],
  ["Aceptar y rechazar", "gern · leider nicht · vielleicht",
   [["Ja, gern!", "¡Sí, con gusto!"], ["Leider habe ich keine Zeit.", "Desgraciadamente no tengo tiempo."], ["Vielleicht später.", "Quizá más tarde."]],
   "Para rechazar con cortesía: leider + motivo."],
  ["Acordar", "Wann? Wo? Um wie viel Uhr?",
   [["Wann treffen wir uns?", "¿Cuándo nos vemos?"], ["Um acht vor dem Kino.", "A las ocho frente al cine."], ["Das passt mir gut.", "Me viene bien."]],
   "Sich treffen = verse; passen = venir bien."]
 ],
 "e": [["Hast du Lust ins Kino gehen?", "Hast du Lust, ins Kino zu gehen?", "Zu."], ["Wollen wir treffen uns?", "Wollen wir uns treffen?", "Reflexivo."], ["Das passt mich gut.", "Das passt mir gut.", "Dativo."]],
 "k": ["Lust haben + zu + infinitivo.", "Leider + motivo para rechazar."],
 "r": [["Plan", "Hast du Lust, ins Kino zu gehen?", "¿Te apetece ir al cine?"], ["Rechazo", "Leider habe ich keine Zeit.", "Desgraciadamente no tengo tiempo."]],
 "q": [
  ["mc", "Hast du Lust, ins Kino ___ gehen?", ["zu", "um", "für"], 0, "Zu."],
  ["mc", "Wollen wir ___ treffen?", ["uns", "mich", "sich"], 0, "Reflexivo."],
  ["mc", "Das passt ___ gut.", ["mir", "mich", "ich"], 0, "Dativo."],
  ["gap", "Ja, ___! (con gusto)", ["gern"], "Gern."],
  ["gap", "___ habe ich keine Zeit. (desgraciadamente)", ["Leider"], "Leider."],
  ["fix", "Hast du Lust ins Kino gehen?", "ins Kino gehen", "ins Kino zu gehen", "Zu."],
  ["fix", "Das passt mich gut.", "mich", "mir", "Dativo."],
  ["ord", "Wollen wir uns morgen treffen", "¿Quedamos mañana?"],
  ["ord", "Hast du Lust ins Kino zu gehen", "¿Te apetece ir al cine?"]
 ]
},
}

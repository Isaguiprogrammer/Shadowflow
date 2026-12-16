CLS = {
"fr_g4": {
 "why": "Pedirás comida y bebida con educación en un restaurante o café francés y entenderás la carta.",
 "c": [
  ["Pedir con cortesía", "Je voudrais… · Je prends… · Vous avez… ?",
   [["Je voudrais un café, s'il vous plaît.", "Quisiera un café, por favor."], ["Je prends le menu du jour.", "Tomo el menú del día."], ["Vous avez de l'eau ?", "¿Tienen agua?"]],
   "Je voudrais es el condicional de cortesía; es más educado que je veux. Termina con s'il vous plaît."],
  ["En la mesa", "L'addition, s'il vous plaît · c'est combien ?",
   [["L'addition, s'il vous plaît.", "La cuenta, por favor."], ["Ça fait combien ?", "¿Cuánto es?"], ["Je peux payer par carte ?", "¿Puedo pagar con tarjeta?"]],
   "En Francia se pide l'addition al camarero; no la traen sola. Un pourboire (propina) es opcional."],
  ["Entender la carta", "une entrée · un plat · un dessert · une boisson",
   [["En entrée, une salade.", "De entrante, una ensalada."], ["Comme plat, du poulet.", "De plato principal, pollo."], ["Et comme dessert, une glace.", "Y de postre, un helado."]],
   "La comida francesa sigue un orden: entrée, plat, fromage, dessert. El menu es un conjunto cerrado; la carte, el listado completo."]
 ],
 "e": [
  ["Je veux un café.", "Je voudrais un café.", "Je voudrais es más educado."],
  ["Je prends une eau.", "Je prends de l'eau.", "Bebida sin cantidad: partitivo de l'."],
  ["L'addition, s'il te plaît.", "L'addition, s'il vous plaît.", "Con un camarero, vous."]
 ],
 "k": ["Empieza siempre con bonjour al entrar y di merci, au revoir al salir.", "Una carafe d'eau es agua del grifo gratuita."],
 "r": [
  ["En una cafetería", "Je voudrais un café et un croissant.", "Quisiera un café y un croissant."],
  ["Pagando", "L'addition, s'il vous plaît.", "La cuenta, por favor."]
 ],
 "q": [
  ["mc", "Je ___ un café, s'il vous plaît.", ["voudrais", "veux", "voulez"], 0, "Pedir con cortesía: voudrais."],
  ["mc", "L'___, s'il vous plaît.", ["addition", "carte", "plat"], 0, "La cuenta = l'addition."],
  ["mc", "Comme ___, du poulet.", ["plat", "addition", "boisson"], 0, "Plato principal = plat."],
  ["gap", "Vous avez ___ l'eau ? (partitivo)", ["de"], "Vous avez de l'eau ?"],
  ["gap", "Je ___ le menu du jour. (tomo)", ["prends"], "Je prends."],
  ["fix", "Je veux un café.", "veux", "voudrais", "Más educado."],
  ["fix", "L'addition, s'il te plaît.", "te", "vous", "Con un camarero: vous."],
  ["ord", "Je voudrais un café s'il vous plaît", "Quisiera un café, por favor."],
  ["ord", "L'addition s'il vous plaît", "La cuenta, por favor."]
 ]
},
"fr_g5": {
 "why": "Describirás tu casa y colocarás objetos con las preposiciones de lugar.",
 "c": [
  ["Preposiciones de lugar", "sur · sous · devant · derrière · à côté de · entre",
   [["Le livre est sur la table.", "El libro está sobre la mesa."], ["Le chat est sous le lit.", "El gato está bajo la cama."], ["La banque est à côté de la poste.", "El banco está al lado de correos."]],
   "Con de, el artículo se contrae: à côté du marché (de + le), à côté de la gare, à côté de l'école."],
  ["Las habitaciones", "la cuisine · la chambre · le salon · la salle de bains",
   [["La cuisine est à gauche.", "La cocina está a la izquierda."], ["Ma chambre est petite.", "Mi cuarto es pequeño."], ["Le salon est devant la porte.", "El salón está frente a la puerta."]],
   "Chambre es el dormitorio; pièce es una habitación en general. Il y a introduce lo que existe: Il y a un lit dans la chambre."],
  ["Il y a / Il n'y a pas", "il y a + un/une/des · il n'y a pas de",
   [["Il y a un canapé dans le salon.", "Hay un sofá en el salón."], ["Il n'y a pas de télévision.", "No hay televisión."], ["Y a-t-il une salle de bains ?", "¿Hay un cuarto de baño?"]],
   "Il y a vale para singular y plural. En la negación, un/une/des → de: Il n'y a pas de table."]
 ],
 "e": [
  ["Le livre est sur de la table.", "Le livre est sur la table.", "Sur no lleva de."],
  ["Il y a pas de chaises.", "Il n'y a pas de chaises.", "La negación lleva ne… pas."],
  ["La banque est à côté de le marché.", "La banque est à côté du marché.", "de + le = du."]
 ],
 "k": ["En conversación se oye a menudo «Y a pas de problème»: ne desaparece.", "À droite / à gauche = a la derecha / a la izquierda."],
 "r": [
  ["Describiendo tu casa", "Il y a trois chambres et un grand salon.", "Hay tres dormitorios y un salón grande."],
  ["Ubicando objetos", "Les clés sont sur la table.", "Las llaves están sobre la mesa."]
 ],
 "q": [
  ["mc", "Le chat est ___ le lit. (debajo)", ["sous", "sur", "devant"], 0, "Sous = debajo."],
  ["mc", "La banque est à côté ___ marché.", ["du", "de le", "des"], 0, "de + le = du."],
  ["mc", "Il n'y a pas ___ table.", ["de", "une", "la"], 0, "Negación: pas de."],
  ["gap", "Il ___ a un canapé dans le salon.", ["y"], "Il y a."],
  ["gap", "Le livre est ___ la table. (sobre)", ["sur"], "Sur."],
  ["fix", "Le livre est sur de la table.", "de", "—", "Sur no lleva de."],
  ["fix", "La banque est à côté de le marché.", "de le", "du", "Contracción."],
  ["ord", "Il y a un canapé dans le salon", "Hay un sofá en el salón."],
  ["ord", "Le chat est sous le lit", "El gato está bajo la cama."]
 ]
},
"fr_g6": {
 "why": "Contarás tu rutina diaria con verbos pronominales (se lever, se coucher…) y conectores de tiempo.",
 "c": [
  ["Verbos pronominales", "je me lève · tu te laves · il s'habille",
   [["Je me lève à sept heures.", "Me levanto a las siete."], ["Tu te laves les mains.", "Te lavas las manos."], ["Elle s'habille vite.", "Se viste rápido."], ["Nous nous couchons tôt.", "Nos acostamos temprano."]],
   "El pronombre reflexivo va delante del verbo y concuerda: me, te, se, nous, vous, se. Ante vocal: m', t', s'."],
  ["Orden de la jornada", "d'abord · ensuite · puis · enfin",
   [["D'abord, je prends une douche.", "Primero me ducho."], ["Ensuite, je mange.", "Luego como."], ["Enfin, je pars au travail.", "Por último me voy al trabajo."]],
   "Estos conectores organizan una secuencia. Puis se usa mucho al hablar: Je me lève, puis je déjeune."],
  ["Negación y pregunta", "ne + pronombre + verbo + pas",
   [["Je ne me lève pas tôt.", "No me levanto temprano."], ["Tu te couches tard ?", "¿Te acuestas tarde?"], ["À quelle heure tu te lèves ?", "¿A qué hora te levantas?"]],
   "En la negación el pronombre reflexivo queda pegado al verbo: ne + me lève + pas."]
 ],
 "e": [
  ["Je lève à sept heures.", "Je me lève à sept heures.", "Falta el pronombre reflexivo."],
  ["Je me lève pas.", "Je ne me lève pas.", "Negación completa: ne… pas."],
  ["Nous se couchons tôt.", "Nous nous couchons tôt.", "Con nous el reflexivo es nous."]
 ],
 "k": ["Se laver les mains: con partes del cuerpo se usa el artículo, no el posesivo.", "Se lever tiene un acento grave: je me lève, nous nous levons."],
 "r": [
  ["Hablando de tu día", "Je me lève à sept heures, puis je prends mon café.", "Me levanto a las siete y luego tomo mi café."],
  ["Preguntando", "À quelle heure tu te couches ?", "¿A qué hora te acuestas?"]
 ],
 "q": [
  ["mc", "Je ___ lève à sept heures.", ["me", "te", "se"], 0, "Je → me."],
  ["mc", "Nous ___ couchons tôt.", ["nous", "me", "se"], 0, "Nous → nous."],
  ["mc", "___, je prends une douche. (primero)", ["D'abord", "Enfin", "Puis"], 0, "D'abord inicia la secuencia."],
  ["gap", "Elle ___ habille vite.", ["s'", "se"], "Elle s'habille."],
  ["gap", "Je ne ___ lève pas tôt.", ["me"], "Reflexivo tras ne."],
  ["fix", "Je lève à sept heures.", "lève", "me lève", "Falta me."],
  ["fix", "Nous se couchons tôt.", "se", "nous", "Concordancia."],
  ["ord", "Je me lève à sept heures", "Me levanto a las siete."],
  ["ord", "D'abord je prends une douche", "Primero me ducho."]
 ]
},
"fr_g7": {
 "why": "Pedirás y darás indicaciones en la calle y entenderás las frases habituales para orientarte.",
 "c": [
  ["Preguntar el camino", "Pour aller à… · Où est… ? · C'est loin ?",
   [["Pour aller à la gare, s'il vous plaît ?", "¿Para ir a la estación, por favor?"], ["Où est la poste ?", "¿Dónde está correos?"], ["C'est loin d'ici ?", "¿Está lejos de aquí?"]],
   "Pardon, excusez-moi abre la pregunta. Pour aller à + lugar es la fórmula estándar. À + le = au, à + les = aux."],
  ["Darlas: imperativo", "tournez · allez · continuez · traversez",
   [["Tournez à gauche.", "Gire a la izquierda."], ["Allez tout droit.", "Siga todo recto."], ["Traversez le pont.", "Cruce el puente."]],
   "Con vous se usa el imperativo en -ez. Con un amigo: tourne, va, continue, traverse."],
  ["Referencias", "au coin · au feu · à droite de · en face de",
   [["C'est à droite de la banque.", "Está a la derecha del banco."], ["La poste est en face de l'école.", "Correos está frente a la escuela."], ["Au feu rouge, tournez à gauche.", "En el semáforo, gire a la izquierda."]],
   "En face de y à côté de indican lugar relativo. Au premier feu, à la deuxième rue = en el primer semáforo, en la segunda calle."]
 ],
 "e": [
  ["Pour aller à le musée ?", "Pour aller au musée ?", "à + le = au."],
  ["Tournez à le gauche.", "Tournez à gauche.", "Sin artículo."],
  ["Tourne à gauche, madame.", "Tournez à gauche, madame.", "Con madame, usted: -ez."]
 ],
 "k": ["Excusez-moi / pardon antes de preguntar mejora tu recibimiento.", "Tout droit = recto; à droite/gauche no lleva artículo."],
 "r": [
  ["Preguntando", "Excusez-moi, pour aller à la gare ?", "Disculpe, ¿para ir a la estación?"],
  ["Respondiendo", "Continuez tout droit puis tournez à droite.", "Siga todo recto y luego gire a la derecha."]
 ],
 "q": [
  ["mc", "Pour aller ___ musée ?", ["au", "à le", "du"], 0, "à + le = au."],
  ["mc", "___ à gauche. (usted)", ["Tournez", "Tourne", "Tourner"], 0, "Usted: -ez."],
  ["mc", "La poste est ___ de l'école. (frente)", ["en face", "à côté", "sous"], 0, "En face de."],
  ["gap", "Allez ___ droit. (recto)", ["tout"], "Tout droit."],
  ["gap", "Pour aller ___ la gare ?", ["à"], "Pour aller à."],
  ["fix", "Pour aller à le musée ?", "à le", "au", "Contracción."],
  ["fix", "Tourne à gauche, madame.", "Tourne", "Tournez", "Usted: -ez."],
  ["ord", "Pour aller à la gare s'il vous plaît", "¿Para ir a la estación, por favor?"],
  ["ord", "Continuez tout droit puis tournez à droite", "Siga recto y luego gire a la derecha."]
 ]
},
}

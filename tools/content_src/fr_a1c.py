CLS = {
"fr_etre": {
 "why": "Dirás quién eres, de dónde eres y cómo estás con el verbo más importante del francés.",
 "c": [
  ["Saludos y presentaciones", "Bonjour · Salut · Je m'appelle… · Enchanté",
   [["Bonjour, je m'appelle Léa.", "Buenos días, me llamo Léa."], ["Salut, ça va ?", "Hola, ¿qué tal?"], ["Enchanté, je suis péruvien.", "Encantado, soy peruano."]],
   "Bonjour se usa de día y con desconocidos; salut con amigos. Bonsoir al llegar por la noche."],
  ["Conjugación en presente", "je suis · tu es · il/elle/on est · nous sommes · vous êtes · ils/elles sont",
   [["Je suis étudiante.", "Soy estudiante."], ["Tu es fatigué ?", "¿Estás cansado?"], ["Nous sommes à Lima.", "Estamos en Lima."], ["Elles sont contentes.", "Ellas están contentas."]],
   "Être sirve para ser y para estar. El pronombre siempre se usa."],
  ["Profesión y nacionalidad", "être + profesión (sin artículo)",
   [["Je suis médecin.", "Soy médico."], ["Elle est péruvienne.", "Es peruana."], ["Ils sont professeurs.", "Son profesores."]],
   "Con profesión y nacionalidad no hay artículo: Il est avocat. Con c'est sí: C'est un avocat."],
  ["Negación y pregunta", "ne… pas · est-ce que",
   [["Je ne suis pas médecin.", "No soy médico."], ["Tu n'es pas fatigué.", "No estás cansado."], ["Est-ce que vous êtes français ?", "¿Es usted francés?"]],
   "Ne… pas rodean al verbo; ante vocal ne → n': Tu n'es pas."]
 ],
 "e": [
  ["Je suis un médecin.", "Je suis médecin.", "Sin artículo con profesión."],
  ["Je suis pas étudiant.", "Je ne suis pas étudiant.", "Negación doble."],
  ["Nous êtes amis.", "Nous sommes amis.", "Con nous: sommes."]
 ],
 "k": ["Memoriza sommes y êtes: son irregulares.", "Para estados: être fatigué, être content, être triste."],
 "r": [["Presentándote", "Je suis Marie, je suis péruvienne.", "Soy Marie, soy peruana."], ["Preguntando", "Vous êtes français ?", "¿Es usted francés?"]],
 "q": [
  ["mc", "Je ___ étudiant.", ["suis", "es", "sont"], 0, "Je suis."],
  ["mc", "Nous ___ à Lima.", ["sommes", "êtes", "sont"], 0, "Nous sommes."],
  ["mc", "Ils ___ amis.", ["sont", "est", "êtes"], 0, "Ils sont."],
  ["gap", "Tu ___ fatigué ?", ["es"], "Tu es."],
  ["gap", "Vous ___ français ?", ["êtes"], "Vous êtes."],
  ["fix", "Je suis un médecin.", "un", "—", "Sin artículo con profesión."],
  ["fix", "Je suis pas étudiant.", "suis", "ne suis", "Negación doble."],
  ["ord", "Je suis étudiante à Lima", "Soy estudiante en Lima."],
  ["ord", "Nous ne sommes pas médecins", "No somos médicos."]
 ]
},
"fr_art": {
 "why": "Elegirás el artículo correcto según el género y el número del sustantivo.",
 "c": [
  ["Definidos", "le (m) · la (f) · l' · les",
   [["Le livre est sur la table.", "El libro está en la mesa."], ["L'école est grande.", "La escuela es grande."], ["Les enfants jouent.", "Los niños juegan."]],
   "Ante vocal o h muda, le/la → l'. En plural solo hay les."],
  ["Indefinidos", "un (m) · une (f) · des",
   [["J'ai un frère.", "Tengo un hermano."], ["Elle a une sœur.", "Ella tiene una hermana."], ["Il a des amis.", "Tiene amigos."]],
   "Des es el plural de un y une; en español a menudo no se traduce."],
  ["Género y reglas", "-tion → f · -eau → m",
   [["La station est ici.", "La estación está aquí."], ["Le bureau est grand.", "El escritorio es grande."], ["Le problème est simple.", "El problema es simple."]],
   "El género hay que aprenderlo con el sustantivo. -tion, -sion, -té son casi siempre femeninos; -ment, -eau, -age, masculinos."]
 ],
 "e": [
  ["La problème.", "Le problème.", "Problème es masculino."],
  ["Un école.", "Une école.", "École es femenino."],
  ["Le amis.", "Les amis.", "Plural: les."]
 ],
 "k": ["Aprende cada sustantivo con su artículo: une table, un livre.", "Ante vocal, l' no indica género."],
 "r": [["En la clase", "Le professeur ouvre la porte.", "El profesor abre la puerta."], ["En casa", "J'ai un chat et une chienne.", "Tengo un gato y una perra."]],
 "q": [
  ["mc", "___ livre est sur la table.", ["Le", "La", "Les"], 0, "Livre es masculino."],
  ["mc", "J'ai ___ sœur.", ["une", "un", "des"], 0, "Sœur es femenino."],
  ["mc", "___ amis sont ici.", ["Les", "Le", "La"], 0, "Plural."],
  ["gap", "___ école est grande.", ["L'", "l'", "L’", "l’"], "Ante vocal: l'."],
  ["gap", "Il a ___ amis. (unos)", ["des"], "Plural indefinido."],
  ["fix", "La problème.", "La", "Le", "Problème es masculino."],
  ["fix", "Un école.", "Un", "Une", "École es femenina."],
  ["ord", "Le livre est sur la table", "El libro está sobre la mesa."],
  ["ord", "J'ai un frère et une sœur", "Tengo un hermano y una hermana."]
 ]
},
}

CLS = {
"fr_g32": {
 "why": "Construirás hipótesis reales, irreales y pasadas con si + imparfait / plus-que-parfait.",
 "c": [
  ["Hipótesis posible", "si + présent → futur",
   [["Si tu étudies, tu réussiras.", "Si estudias, aprobarás."], ["S'il fait beau, nous sortirons.", "Si hace buen tiempo, saldremos."], ["Si tu as faim, mange.", "Si tienes hambre, come."]],
   "Tipo 1: realizable. Si + presente; principal en futuro, imperativo o presente."],
  ["Hipótesis irreal del presente", "si + imparfait → conditionnel présent",
   [["Si j'avais le temps, je voyagerais.", "Si tuviera tiempo, viajaría."], ["Si j'étais riche, j'achèterais une maison.", "Si fuera rico, compraría una casa."], ["Que ferais-tu si tu gagnais au loto ?", "¿Qué harías si ganaras la lotería?"]],
   "Tipo 2: improbable o imaginario. Nunca condicional tras si."],
  ["Hipótesis irreal del pasado", "si + plus-que-parfait → conditionnel passé",
   [["Si j'avais su, je serais venu.", "Si lo hubiera sabido, habría venido."], ["Si tu avais étudié, tu aurais réussi.", "Si hubieras estudiado, habrías aprobado."], ["Nous serions partis si nous avions eu le temps.", "Nos habríamos ido si hubiéramos tenido tiempo."]],
   "Tipo 3: lo que no pasó. Si + plus-que-parfait; principal con conditionnel passé."]
 ],
 "e": [["Si j'aurais le temps, je voyagerais.", "Si j'avais le temps, je voyagerais.", "Tras si: imparfait."], ["Si j'avais su, je viendrais.", "Si j'avais su, je serais venu.", "Tipo 3: condicional pasado."], ["Si tu étudieras, tu réussiras.", "Si tu étudies, tu réussiras.", "Tras si: presente."]],
 "k": ["Memoriza las 3 combinaciones: présent→futur, imparfait→conditionnel, plus-que-parfait→conditionnel passé.", "Para consejos suaves: Si j'étais toi,…"],
 "r": [["Imaginando", "Si j'étais riche, je voyagerais partout.", "Si fuera rico, viajaría por todas partes."], ["Lamentando", "Si j'avais su, je serais venu.", "Si lo hubiera sabido, habría venido."]],
 "q": [
  ["mc", "Si tu étudies, tu ___.", ["réussiras", "réussirais", "aurais réussi"], 0, "Tipo 1."],
  ["mc", "Si j'avais le temps, je ___.", ["voyagerais", "voyagerai", "voyagerais pas"], 0, "Tipo 2."],
  ["mc", "Si j'avais su, je ___ venu.", ["serais", "suis", "serai"], 0, "Tipo 3."],
  ["gap", "Si j'___ riche, j'achèterais une maison. (fuera)", ["étais"], "Imparfait."],
  ["gap", "Si tu avais étudié, tu ___ réussi.", ["aurais"], "Condicional pasado."],
  ["fix", "Si j'aurais le temps, je voyagerais.", "j'aurais", "j'avais", "Tras si: imparfait."],
  ["fix", "Si j'avais su, je viendrais.", "viendrais", "serais venu", "Tipo 3."],
  ["ord", "Si j'avais su je serais venu", "Si lo hubiera sabido, habría venido."],
  ["ord", "Si j'étais riche je voyagerais partout", "Si fuera rico, viajaría por todas partes."]
 ]
},
"fr_g33": {
 "why": "Usarás la voz pasiva y alternativas como on, se + verbo y la forma reflexiva pasiva.",
 "c": [
  ["Pasiva con être", "être + participio + par",
   [["Le livre a été écrit par Zola.", "El libro fue escrito por Zola."], ["La maison est construite en bois.", "La casa está construida en madera."], ["Ils ont été invités.", "Fueron invitados."]],
   "El participio concuerda con el sujeto. El agente se introduce con par (acción) o de (estado, sentimiento): aimé de tous."],
  ["Alternativas", "on + activa · se + verbo",
   [["On dit que c'est vrai.", "Se dice que es verdad."], ["Ça se vend bien.", "Se vende bien."], ["Le vin se boit frais.", "El vino se bebe fresco."]],
   "El francés prefiere la activa: On a construit la maison. Se vender, se faire, s'appeler son pasivas reflexivas."],
  ["Se faire + infinitivo","se faire + infinitivo",
   [["Il s'est fait voler son portable.", "Le robaron el móvil."], ["Elle s'est fait couper les cheveux.", "Se cortó el pelo (alguien se lo cortó)."], ["Je me suis fait avoir.", "Me han engañado."]],
   "Se faire + infinitivo expresa algo que sufres o encargas. Es muy frecuente en lo hablado."]
 ],
 "e": [["Le livre a écrit par Zola.", "Le livre a été écrit par Zola.", "Pasiva: a été + participio."], ["Les maisons sont construit.", "Les maisons sont construites.", "Concordancia."], ["Il a fait voler son portable.", "Il s'est fait voler son portable.", "Se faire."]],
 "k": ["Si el agente no importa, usa on.", "Agent: par (acción), de (sentimiento)."],
 "r": [["Historia", "Le château a été construit au quinzième siècle.", "El castillo fue construido en el siglo XV."], ["Cotidiano", "On dit que ce film est bon.", "Dicen que esta película es buena."]],
 "q": [
  ["mc", "Le livre a ___ écrit par Zola.", ["été", "eu", "fait"], 0, "A été."],
  ["mc", "Les maisons sont ___.", ["construites", "construit", "construite"], 0, "Concordancia."],
  ["mc", "Ça ___ vend bien.", ["se", "s'a", "est"], 0, "Se vend."],
  ["gap", "Il s'est ___ voler son portable. (hizo)", ["fait"], "Se faire."],
  ["gap", "Le vin ___ boit frais. (se)", ["se"], "Se boit."],
  ["fix", "Le livre a écrit par Zola.", "a écrit", "a été écrit", "Pasiva."],
  ["fix", "Les maisons sont construit.", "construit", "construites", "Concordancia."],
  ["ord", "Le château a été construit au quinzième siècle", "El castillo fue construido en el siglo XV."],
  ["ord", "On dit que ce film est bon", "Dicen que esta película es buena."]
 ]
},
"fr_g34": {
 "why": "Usarás el gérondif y el participio presente para dar información simultánea y concisa.",
 "c": [
  ["Gérondif: en + -ant", "en + radical nous + -ant",
   [["Il mange en regardant la télé.", "Come viendo la tele."], ["En marchant, j'écoute de la musique.", "Caminando, escucho música."], ["Elle s'est blessée en tombant.", "Se hirió al caer."]],
   "Se forma con en + participio presente (nous parlons → parlant). Expresa simultaneidad, modo o causa, y comparte sujeto con el verbo principal."],
  ["Participio presente", "radical + -ant",
   [["Un enfant aimant ses parents.", "Un niño que ama a sus padres."], ["Une histoire passionnante.", "Una historia apasionante."], ["Ayant fini, il est parti.", "Habiendo terminado, se fue."]],
   "Solo concuerda como adjetivo verbal (passionnant → passionnante). Como verbo es invariable. Ayant/étant + participio = habiendo."],
  ["Participio pasado absoluto", "participio + sujeto",
   [["Le travail fini, il est rentré.", "Terminado el trabajo, volvió."], ["Une fois arrivé, il a appelé.", "Una vez llegado, llamó."], ["Après avoir mangé, il est sorti.", "Después de comer, salió."]],
   "Después + infinitivo pasado: après avoir mangé, après être sorti. Une fois + participio es muy común."]
 ],
 "e": [["Il mange en regarde la télé.", "Il mange en regardant la télé.", "Gérondif."], ["Après manger, il est sorti.", "Après avoir mangé, il est sorti.", "Infinitivo pasado."], ["Une histoire passionnant.", "Une histoire passionnante.", "Adjetivo verbal."]],
 "k": ["Mismo sujeto en ambos verbos.", "Excepciones: étant → en étant, ayant → en ayant."],
 "r": [["Describiendo", "Il travaille en écoutant de la musique.", "Trabaja escuchando música."], ["Narrando", "Après avoir mangé, nous sommes sortis.", "Después de comer, salimos."]],
 "q": [
  ["mc", "Il mange en ___ la télé.", ["regardant", "regarde", "regardé"], 0, "Gérondif."],
  ["mc", "___ avoir mangé, il est sorti.", ["Après", "Avant", "Pendant"], 0, "Después."],
  ["mc", "Une histoire ___.", ["passionnante", "passionnant", "passionnée"], 0, "Adjetivo."],
  ["gap", "En ___, j'écoute de la musique. (caminando)", ["marchant"], "Marchant."],
  ["gap", "___ fini, il est parti. (habiendo)", ["Ayant"], "Ayant."],
  ["fix", "Il mange en regarde la télé.", "regarde", "regardant", "Gérondif."],
  ["fix", "Après manger, il est sorti.", "manger", "avoir mangé", "Infinitivo pasado."],
  ["ord", "Il travaille en écoutant de la musique", "Trabaja escuchando música."],
  ["ord", "Après avoir mangé nous sommes sortis", "Después de comer, salimos."]
 ]
},
"fr_g35": {
 "why": "Conectarás ideas con conectores avanzados para escribir y hablar con precisión.",
 "c": [
  ["Contraste y concesión", "pourtant · cependant · néanmoins · toutefois",
   [["Il est riche ; pourtant, il est triste.", "Es rico; sin embargo, está triste."], ["Elle a travaillé ; néanmoins, elle a échoué.", "Trabajó; no obstante, falló."], ["C'est cher ; toutefois, c'est utile.", "Es caro; no obstante, es útil."]],
   "Pourtant y cependant contraponen. Néanmoins y toutefois son más formales. Se colocan al inicio o tras el verbo."],
  ["Causa y consecuencia", "car · puisque · par conséquent · ainsi",
   [["Il est absent car il est malade.", "Está ausente porque está enfermo."], ["Puisque tu insistes, j'accepte.", "Ya que insistes, acepto."], ["Par conséquent, nous annulons.", "Por consiguiente, cancelamos."]],
   "Car solo en escritura; par conséquent y ainsi concluyen un razonamiento."],
  ["Orden en el discurso", "d'une part… d'autre part · en outre · enfin",
   [["D'une part, c'est utile ; d'autre part, c'est cher.", "Por un lado es útil; por otro, caro."], ["En outre, il parle trois langues.", "Además, habla tres idiomas."], ["Enfin, il faut conclure.", "Por último, hay que concluir."]],
   "D'une part… d'autre part estructura dos argumentos; en outre, de surcroît, par ailleurs añaden."]
 ],
 "e": [["Il est riche ; mais pourtant, il est triste.", "Il est riche ; pourtant, il est triste.", "Un conector."], ["Il est absent parce que car il est malade.", "Il est absent car il est malade.", "Un conector."], ["D'une part, c'est utile.", "D'une part, c'est utile ; d'autre part, c'est cher.", "Falta d'autre part."]],
 "k": ["Pourtant ≈ aun así; cependant ≈ sin embargo.", "Usa un conector por idea, no más."],
 "r": [["Argumentando", "Certes, c'est cher ; toutefois, c'est utile.", "Ciertamente es caro; no obstante es útil."], ["Concluyendo", "Par conséquent, nous annulons la réunion.", "Por consiguiente, cancelamos la reunión."]],
 "q": [
  ["mc", "Il est riche ; ___, il est triste.", ["pourtant", "car", "ainsi"], 0, "Contraste."],
  ["mc", "___ tu insistes, j'accepte.", ["Puisque", "Pourtant", "Néanmoins"], 0, "Causa."],
  ["mc", "D'une part…, ___ part…", ["d'autre", "de plus", "en fin"], 0, "D'autre part."],
  ["gap", "Elle a travaillé ; ___, elle a échoué.", ["néanmoins"], "Néanmoins."],
  ["gap", "___ conséquent, nous annulons.", ["Par"], "Par conséquent."],
  ["fix", "Il est riche ; mais pourtant, il est triste.", "mais", "—", "Un conector."],
  ["fix", "Elle a travaillé ; néanmoins mais elle a échoué.", "mais", "—", "Un solo conector."],
  ["ord", "Certes c'est cher toutefois c'est utile", "Ciertamente es caro; no obstante es útil."],
  ["ord", "Par conséquent nous annulons la réunion", "Por consiguiente, cancelamos la reunión."]
 ]
},
"fr_g36": {
 "why": "Distinguirás cuándo usar indicativo y cuándo subjuntivo tras verbos de opinión, certeza y duda.",
 "c": [
  ["Certeza → indicativo", "je pense que · je sais que · il est sûr que",
   [["Je pense qu'il viendra.", "Pienso que vendrá."], ["Je sais qu'il est là.", "Sé que está allí."], ["Il est évident que tu as raison.", "Es evidente que tienes razón."]],
   "Opinión afirmativa y certeza van con indicativo: penser, croire, savoir, être sûr, il est clair que."],
  ["Duda y negación → subjuntivo", "je ne pense pas que · douter que",
   [["Je ne pense pas qu'il vienne.", "No pienso que venga."], ["Je doute qu'il ait raison.", "Dudo que tenga razón."], ["Il n'est pas sûr qu'elle soit là.", "No es seguro que esté allí."]],
   "En negación o interrogación con duda se usa subjuntivo: Pensez-vous qu'il vienne ?"],
  ["Contraste de significado", "espérer que + ind. · souhaiter que + subj.",
   [["J'espère qu'il viendra.", "Espero que venga."], ["Je souhaite qu'il vienne.", "Deseo que venga."], ["Il se peut qu'il pleuve.", "Puede que llueva."]],
   "Espérer + indicativo (esperanza real); souhaiter + subjuntivo. Il se peut que + subjuntivo."]
 ],
 "e": [["Je ne pense pas qu'il viendra.", "Je ne pense pas qu'il vienne.", "Negación: subjuntivo."], ["J'espère qu'il vienne.", "J'espère qu'il viendra.", "Espérer + indicativo."], ["Je sais qu'il soit là.", "Je sais qu'il est là.", "Certeza: indicativo."]],
 "k": ["Penser que + ind.; ne pas penser que + subj.", "Souhaiter y vouloir + subjuntivo."],
 "r": [["Opinando", "Je pense que c'est une bonne idée.", "Pienso que es una buena idea."], ["Dudando", "Je ne pense pas que ce soit possible.", "No pienso que sea posible."]],
 "q": [
  ["mc", "Je pense qu'il ___.", ["viendra", "vienne", "viendrait"], 0, "Indicativo."],
  ["mc", "Je ne pense pas qu'il ___.", ["vienne", "vient", "viendra"], 0, "Subjuntivo."],
  ["mc", "J'espère qu'il ___.", ["viendra", "vienne", "vînt"], 0, "Espérer + ind."],
  ["gap", "Je doute qu'il ___ raison. (tenga)", ["ait"], "Subjuntivo."],
  ["gap", "Il se peut qu'il ___. (llueva)", ["pleuve"], "Subjuntivo."],
  ["fix", "Je ne pense pas qu'il viendra.", "viendra", "vienne", "Subjuntivo."],
  ["fix", "J'espère qu'il vienne.", "vienne", "viendra", "Indicativo."],
  ["ord", "Je ne pense pas que ce soit possible", "No pienso que sea posible."],
  ["ord", "J'espère qu'il viendra demain", "Espero que venga mañana."]
 ]
},
}

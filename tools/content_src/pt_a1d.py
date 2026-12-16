# Clases base de A1 (ya existían en la app). Esta versión las reemplaza con teoría más completa.
CLS = {
"pt_ser": {
 "why": "Aprenderás a saludar como en Brasil y a usar el verbo ser para decir quién eres, de dónde vienes y a qué te dedicas.",
 "c": [
  ["Saludar según la hora", "Oi / Olá · Bom dia · Boa tarde · Boa noite",
   [["Oi, tudo bem?", "Hola, ¿todo bien?"], ["Bom dia! Como vai?", "¡Buenos días! ¿Cómo estás?"], ["Boa noite, pessoal!", "¡Buenas noches a todos!"]],
   "Bom dia se usa hasta el mediodía, boa tarde hasta que oscurece y boa noite al llegar y al despedirte de noche. Ojo a la pronunciación brasileña: «bom dia» suena casi «bon CHÍ-a», porque la d antes de i suena como «ch» suave."],
  ["Responder y despedirse", "Tudo bem? → Tudo bem! · Tchau · Até logo",
   [["Tudo bem? — Tudo ótimo, e você?", "¿Todo bien? — Todo genial, ¿y tú?"], ["Tchau, até amanhã!", "¡Chao, hasta mañana!"], ["Muito prazer!", "¡Mucho gusto!"]],
   "«Tudo bem?» es la pregunta más común en Brasil y se responde repitiendo «tudo bem» o «tudo ótimo». Para agradecer, un hombre dice obrigado y una mujer obrigada: concuerda con quien habla, no con quien escucha."],
  ["El verbo ser: las formas", "eu sou · você/ele/ela é · nós somos · vocês/eles/elas são",
   [["Eu sou peruano.", "Yo soy peruano."], ["Você é brasileira?", "¿Eres brasileña?"], ["Nós somos colegas.", "Somos compañeros."], ["Eles são de Lima.", "Ellos son de Lima."]],
   "En Brasil casi nadie usa tu: para hablarle a una persona se usa você, y el verbo va en la misma forma que ele y ela (é). Para varias personas se usa vocês con la forma de eles (são). Así solo necesitas cuatro formas: sou, é, somos, são."],
  ["Para qué sirve ser", "identidad · origen (ser de) · profesión · características",
   [["Sou do Peru.", "Soy de Perú."], ["Ela é médica.", "Ella es médica."], ["O Rio é lindo.", "Río es precioso."]],
   "Igual que en español, ser expresa lo que algo es de forma estable. Con profesiones no se pone artículo (sou professor). Con el origen, de se une al artículo del país: do Peru, da Argentina, do Brasil; pero con ciudades sin artículo: sou de Lima."]
 ],
 "e": [
  ["Eu é estudante.", "Eu sou estudante.", "Con eu la forma es sou."],
  ["Você sou brasileiro?", "Você é brasileiro?", "Você se conjuga como ele: é."],
  ["Sou um professor.", "Sou professor.", "Con profesiones no se usa artículo."],
  ["Ela disse: obrigado.", "Ela disse: obrigada.", "Una mujer dice obrigada."]
 ],
 "k": ["Con cuatro formas (sou, é, somos, são) ya puedes presentarte y hablar de cualquiera.", "Si dudas con você, piensa en «usted»: se conjuga como él o ella.", "Obrigado/obrigada concuerda con quien da las gracias."],
 "r": [
  ["En el aeropuerto", "Olá, eu sou a Ana. Muito prazer!", "Hola, soy Ana. ¡Mucho gusto!"],
  ["En clase", "De onde você é? — Sou do Peru.", "¿De dónde eres? — Soy de Perú."],
  ["En el trabajo", "Este é o Carlos, ele é engenheiro.", "Este es Carlos, es ingeniero."],
  ["Al despedirte", "Foi um prazer! Tchau, até logo.", "¡Fue un placer! Chao, hasta luego."]
 ],
 "q": [
  ["mc", "Eu ___ do Peru.", ["sou", "é", "são"], 0, "Eu → sou."],
  ["mc", "Eles ___ brasileiros.", ["é", "somos", "são"], 2, "Eles → são."],
  ["mc", "Son las 9 de la noche y llegas a una fiesta: ___!", ["Bom dia", "Boa noite", "Boa tarde"], 1, "De noche se saluda con boa noite."],
  ["mc", "Una mujer da las gracias: ___!", ["Obrigada", "Obrigado", "Obrigados"], 0, "Una mujer dice obrigada."],
  ["gap", "Nós ___ amigos. (ser)", ["somos"], "Nós → somos."],
  ["gap", "Você ___ professor? (ser)", ["é"], "Você → é."],
  ["gap", "Ela é ___ Argentina. (de + a)", ["da"], "De + a = da: da Argentina."],
  ["fix", "Ela sou médica.", "sou", "é", "Ela → é."],
  ["fix", "Eu sou um engenheiro.", "um engenheiro", "engenheiro", "Con profesiones no se usa artículo."],
  ["ord", "Eu sou do Brasil.", "Soy de Brasil."],
  ["ord", "Muito prazer em conhecer você.", "Mucho gusto en conocerte."],
  ["mc", "Tudo bem? — ___", ["Tudo bem, e você?", "Sou bem.", "Estou tudo."], 0, "Se responde tudo bem."]
 ]
},
"pt_art": {
 "why": "Aprenderás a usar los artículos o, a, os, as y um, uma, uns, umas, a reconocer el género de las palabras y a unir artículos con preposiciones (do, na, ao).",
 "c": [
  ["Artículos definidos", "o (el) · a (la) · os (los) · as (las)",
   [["O carro é novo.", "El coche es nuevo."], ["A casa é grande.", "La casa es grande."], ["Os livros são caros.", "Los libros son caros."], ["As meninas estudam.", "Las niñas estudian."]],
   "Funcionan como el, la, los, las del español, pero son una sola vocal: o y a. Ojo: la o final de una palabra en Brasil suena «u», así que «o carro» suena «u CA-hu»."],
  ["Artículos indefinidos", "um · uma · uns · umas",
   [["Tenho um irmão.", "Tengo un hermano."], ["Ela tem uma ideia.", "Ella tiene una idea."], ["Comprei uns presentes.", "Compré unos regalos."]],
   "Um y uma tienen sonido nasal, como si dijeras «un» sin cerrar del todo la boca. Se usan para algo que se menciona por primera vez, igual que en español."],
  ["¿Masculino o femenino?", "-o → masculino · -a, -dade, -ção → femenino · ¡cuidado con las excepciones!",
   [["o livro, o carro", "el libro, el coche"], ["a cidade, a lição", "la ciudad, la lección"], ["o leite, a árvore", "la leche, el árbol"]],
   "Casi siempre coincide con el español, pero hay palabras que cambian de género: o leite (la leche), o sangue (la sangre), o nariz (la nariz), a árvore (el árbol), a dor (el dolor). Apréndelas siempre con su artículo."],
  ["Artículo + preposición", "de + o = do · em + a = na · a + o = ao · por + o = pelo",
   [["O livro do Pedro.", "El libro de Pedro."], ["Estou na escola.", "Estoy en la escuela."], ["Vou ao mercado.", "Voy al mercado."], ["Passo pelo parque.", "Paso por el parque."]],
   "En portugués las preposiciones de, em, a y por se funden con el artículo: do, da, dos, das; no, na, nos, nas; ao, à, aos, às; pelo, pela. En español solo pasa con «del» y «al», aquí pasa siempre."]
 ],
 "e": [
  ["O casa é grande.", "A casa é grande.", "Casa es femenino: a."],
  ["Estou em a escola.", "Estou na escola.", "Em + a se une: na."],
  ["A leite está frio.", "O leite está frio.", "Leite es masculino en portugués."],
  ["Um irmã.", "Uma irmã.", "Irmã es femenino: uma."]
 ],
 "k": ["Aprende cada sustantivo nuevo con su artículo: o leite, a árvore.", "Memoriza las fusiones en una frase: «Vou ao mercado, estou na escola, venho do trabalho».", "Las palabras en -dade y -ção son siempre femeninas."],
 "r": [
  ["Describiendo tu casa", "A casa tem uma cozinha grande.", "La casa tiene una cocina grande."],
  ["Hablando de tu familia", "Eu tenho uma irmã e um irmão.", "Tengo una hermana y un hermano."],
  ["Diciendo dónde estás", "Estou no escritório.", "Estoy en la oficina."],
  ["En el desayuno", "Você quer o leite agora?", "¿Quieres la leche ahora?"]
 ],
 "q": [
  ["mc", "___ mesa é de madeira.", ["A", "O", "Os"], 0, "Mesa es femenino: a mesa."],
  ["mc", "___ leite está quente.", ["O", "A", "As"], 0, "Leite es masculino en portugués."],
  ["mc", "Estou ___ escola.", ["na", "no", "em a"], 0, "Em + a = na."],
  ["mc", "Vou ___ mercado.", ["ao", "à", "o"], 0, "A + o = ao."],
  ["gap", "___ carros são caros. (los)", ["Os"], "Carros: masculino plural, os."],
  ["gap", "O livro ___ Pedro. (de + o)", ["do"], "De + o = do."],
  ["gap", "Eu compro ___ pão. (un)", ["um"], "Pão es masculino: um."],
  ["fix", "O cidade é bonita.", "O", "A", "Cidade es femenino."],
  ["fix", "Moro em o centro.", "em o", "no", "Em + o = no."],
  ["fix", "Tenho um irmã.", "um", "uma", "Irmã es femenino."],
  ["ord", "A casa da Maria é grande.", "La casa de María es grande."],
  ["mc", "___ árvore é muito alta.", ["A", "O", "Um"], 0, "Árvore es femenino en portugués."]
 ]
},
"pt_pres": {
 "why": "Aprenderás a conjugar en presente los verbos regulares en -ar, -er e -ir y los irregulares más usados (fazer, ir, ter, poder, querer).",
 "c": [
  ["Verbos en -ar (falar)", "eu falo · você/ele fala · nós falamos · vocês/eles falam",
   [["Eu falo português.", "Hablo portugués."], ["Ela trabalha aqui.", "Ella trabaja aquí."], ["Nós moramos em Lima.", "Vivimos en Lima."], ["Eles estudam à noite.", "Ellos estudian de noche."]],
   "Quita -ar y añade -o, -a, -amos, -am. Es el grupo más grande: falar, morar, estudar, trabalhar, gostar, comprar. Como você usa la forma de ele, en la práctica son solo cuatro terminaciones."],
  ["Verbos en -er e -ir (comer, abrir)", "como · come · comemos · comem / abro · abre · abrimos · abrem",
   [["Eu como arroz.", "Como arroz."], ["Você bebe café?", "¿Tomas café?"], ["A loja abre às nove.", "La tienda abre a las nueve."]],
   "Las terminaciones son -o, -e, -emos/-imos, -em. Fíjate en que eles termina en -em en ambos grupos: eles comem, eles abrem. La m final no se pronuncia como m: nasaliza la vocal."],
  ["Irregulares de cada día", "fazer: faço/faz · ir: vou/vai · ter: tenho/tem · poder: posso/pode · querer: quero/quer",
   [["O que você faz?", "¿Qué haces? / ¿A qué te dedicas?"], ["Eu vou ao trabalho de ônibus.", "Voy al trabajo en bus."], ["Posso entrar?", "¿Puedo entrar?"], ["Ela quer um café.", "Ella quiere un café."]],
   "Estos verbos cambian sobre todo en la forma de eu: faço, vou, tenho, posso, quero. Las demás formas son bastante regulares (fazemos, fazem; podemos, podem). Apréndelos juntos porque aparecen en casi cada conversación."],
  ["Usos del presente", "rutina · hechos · futuro cercano",
   [["Eu acordo às sete.", "Me despierto a las siete."], ["A água ferve a 100 graus.", "El agua hierve a 100 grados."], ["Amanhã eu viajo.", "Mañana viajo."]],
   "Se usa como en español: para la rutina, para verdades generales y para un futuro programado. Para lo que pasa en este momento se prefiere estar + gerundio (estou falando), que verás en A2."]
 ],
 "e": [
  ["Eu fala português.", "Eu falo português.", "Con eu el verbo termina en -o."],
  ["Eles mora em Lima.", "Eles moram em Lima.", "Con eles se añade -m: moram."],
  ["Eu fazo o jantar.", "Eu faço o jantar.", "Fazer es irregular: eu faço."],
  ["Eu podo sair?", "Eu posso sair?", "Poder es irregular: eu posso."]
 ],
 "k": ["Cuatro terminaciones por grupo: -o, -a/-e, -amos/-emos/-imos, -am/-em.", "Memoriza los irregulares en la forma eu: faço, vou, tenho, posso, quero.", "La m final de falam o comem no suena: solo nasaliza la vocal."],
 "r": [
  ["Presentando tu rutina", "Eu estudo de manhã e trabalho à tarde.", "Estudio por la mañana y trabajo por la tarde."],
  ["Preguntando por el trabajo", "O que você faz? — Sou designer.", "¿A qué te dedicas? — Soy diseñador."],
  ["En un restaurante", "Vocês comem carne?", "¿Ustedes comen carne?"],
  ["Pidiendo permiso", "Posso abrir a janela?", "¿Puedo abrir la ventana?"]
 ],
 "q": [
  ["mc", "Eu ___ café todos os dias.", ["tomo", "toma", "tomam"], 0, "Eu → tomo."],
  ["mc", "Eles ___ em São Paulo.", ["moram", "mora", "moramos"], 0, "Eles → moram."],
  ["mc", "Eu ___ o jantar hoje.", ["faço", "fazo", "faz"], 0, "Fazer: eu faço."],
  ["mc", "___ entrar?", ["Posso", "Podo", "Pode eu"], 0, "Poder: eu posso."],
  ["gap", "Nós ___ pão na padaria. (comprar)", ["compramos"], "Nós → compramos."],
  ["gap", "A loja ___ às nove. (abrir)", ["abre"], "Ela/a loja → abre."],
  ["gap", "Eu ___ ao trabalho de metrô. (ir)", ["vou"], "Ir: eu vou."],
  ["fix", "Eles fala inglês.", "fala", "falam", "Con eles: falam."],
  ["fix", "Eu quer um suco.", "quer", "quero", "Querer: eu quero."],
  ["ord", "Nós moramos perto do centro.", "Vivimos cerca del centro."],
  ["ord", "O que você faz no fim de semana?", "¿Qué haces el fin de semana?"],
  ["mc", "Você ___ peixe?", ["come", "como", "comem"], 0, "Você → come."]
 ]
},
"pt_estar": {
 "why": "Aprenderás tres verbos que usarás en casi cada frase: estar (estados y lugares), ter (tener) y gostar de (gustar), y la diferencia entre ser y estar.",
 "c": [
  ["Estar: estados y lugares", "estou · está · estamos · estão",
   [["Estou cansado.", "Estoy cansado."], ["Ela está em casa.", "Ella está en casa."], ["Estamos atrasados!", "¡Estamos atrasados!"], ["Onde vocês estão?", "¿Dónde están ustedes?"]],
   "Como en español, estar describe estados que cambian y dónde está algo. En el habla de Brasil se acorta mucho: «tô» por estou, «tá» por está, «tamo» por estamos. «Tá bom» (está bien) lo oirás todo el día."],
  ["Ter: tener y edad", "tenho · tem · temos · têm",
   [["Tenho dois irmãos.", "Tengo dos hermanos."], ["Quantos anos você tem?", "¿Cuántos años tienes?"], ["Tem um banco aqui perto?", "¿Hay un banco cerca?"]],
   "Ter funciona como tener, y en Brasil también significa «haber»: «tem um banco aqui» = hay un banco aquí. Eles têm lleva acento circunflejo para distinguirlo de ele tem, pero suena casi igual."],
  ["Gostar de: gustar al revés", "eu gosto de · você gosta de · nós gostamos de",
   [["Eu gosto de café.", "Me gusta el café."], ["Ela gosta de dançar.", "A ella le gusta bailar."], ["Vocês gostam do Rio?", "¿Les gusta Río?"]],
   "Gostar se construye al revés que en español: la persona es el sujeto y lo que gusta va después de de. No se dice «me gosta», sino «eu gosto de». De se une al artículo: gosto do filme, gosto da música."],
  ["Ser o estar", "ser = cómo es (estable) · estar = cómo está (ahora)",
   [["Ele é alegre.", "Él es alegre (su carácter)."], ["Ele está alegre hoje.", "Él está alegre hoy."], ["A sopa está fria.", "La sopa está fría."]],
   "La regla es casi igual al español. Una diferencia útil: para sensaciones del cuerpo se usa estar com: estou com fome (tengo hambre), estou com frio (tengo frío), estou com sede (tengo sed)."]
 ],
 "e": [
  ["Me gosta o café.", "Eu gosto de café.", "Gostar lleva a la persona como sujeto y la preposición de."],
  ["Eu tenho fome.", "Eu estou com fome.", "En Brasil se dice estar com fome."],
  ["Eu sou cansado hoje.", "Eu estou cansado hoje.", "Cansancio pasajero: estar."],
  ["Gosto o filme.", "Gosto do filme.", "Falta de (+ o = do)."]
 ],
 "k": ["Gostar siempre lleva de: gosto de, gosto do, gosto da.", "Hambre, sed, frío, calor y miedo van con estar com.", "En Brasil «tem» también significa «hay»."],
 "r": [
  ["Diciendo cómo te sientes", "Tô cansada, vou dormir.", "Estoy cansada, me voy a dormir."],
  ["Buscando algo en la calle", "Tem uma farmácia aqui perto?", "¿Hay una farmacia cerca?"],
  ["Conociendo a alguien", "Você gosta de futebol?", "¿Te gusta el fútbol?"],
  ["En un restaurante", "Estou com muita fome!", "¡Tengo mucha hambre!"]
 ],
 "q": [
  ["mc", "Eu ___ de chocolate.", ["gosto", "gosta", "estou"], 0, "Eu gosto de."],
  ["mc", "Nós ___ na sala agora.", ["estamos", "somos", "temos"], 0, "Lugar: estamos."],
  ["mc", "Quantos anos você ___?", ["tem", "é", "está"], 0, "Edad con ter."],
  ["mc", "Estou ___ sede.", ["com", "de", "em"], 0, "Estar com sede."],
  ["gap", "Ela gosta ___ música brasileira. (de + a)", ["da"], "De + a = da."],
  ["gap", "Eu ___ dois irmãos. (tener)", ["tenho"], "Ter: eu tenho."],
  ["gap", "___ um banco aqui perto? (hay)", ["Tem"], "En Brasil, hay = tem."],
  ["fix", "Me gosta o futebol.", "Me gosta o", "Eu gosto do", "Gostar: eu gosto do."],
  ["fix", "Eu sou com frio.", "sou", "estou", "Estar com frio."],
  ["ord", "Eu gosto de dançar.", "Me gusta bailar."],
  ["ord", "Ela está com fome agora.", "Ella tiene hambre ahora."],
  ["mc", "A sopa ___ fria.", ["está", "é", "tem"], 0, "Estado pasajero: está."]
 ]
},
"pt_num": {
 "why": "Aprenderás los números del 0 al 1000, a decir la hora y a preguntar y entender precios en reales.",
 "c": [
  ["Del 0 al 20", "zero · um/uma · dois/duas · três · … · dez · onze · doze · … · vinte",
   [["Tenho vinte anos.", "Tengo veinte años."], ["Dois cafés e duas águas.", "Dos cafés y dos aguas."], ["Meu número é seis, seis…", "Mi número es seis, seis…"]],
   "Um/uma y dois/duas cambian según el género: dois livros, duas casas. Al dictar números de teléfono, en Brasil el 6 se dice muchas veces «meia» (de meia dúzia) para no confundirlo con três."],
  ["Decenas y centenas", "trinta · quarenta · cinquenta · … · cem · cento e um · duzentos · mil",
   [["Trinta e cinco reais.", "Treinta y cinco reales."], ["Cem pessoas.", "Cien personas."], ["Cento e vinte reais.", "Ciento veinte reales."], ["Duzentas pessoas.", "Doscientas personas."]],
   "Entre decena y unidad, y entre centena y decena, siempre va e: cento e vinte e três. 100 exacto es cem; de 101 a 199 se usa cento. Las centenas también tienen femenino: duzentos reais, duzentas pessoas."],
  ["La hora", "Que horas são? · É uma hora · São duas horas · e meia · e quinze",
   [["Que horas são? — São três e meia.", "¿Qué hora es? — Son las tres y media."], ["É meio-dia.", "Es mediodía."], ["A aula é às oito.", "La clase es a las ocho."]],
   "Para la una se usa é (é uma hora); para las demás, são (são duas). «A las…» se dice às (às oito), y para la una, à uma. Hora es femenino, por eso uma y duas."],
  ["Precios", "Quanto custa? · Quanto é? · R$ 15,90 = quinze e noventa",
   [["Quanto custa esta camiseta?", "¿Cuánto cuesta esta camiseta?"], ["São quarenta reais.", "Son cuarenta reales."], ["Fica vinte e cinco e cinquenta.", "Son veinticinco con cincuenta."]],
   "La moneda de Brasil es el real (plural reais). Los centavos se leen con e: R$ 15,90 = quinze e noventa. «Fica…» es una forma muy común de decir el total."]
 ],
 "e": [
  ["Tenho dois irmãs.", "Tenho duas irmãs.", "Con femenino: duas."],
  ["São trinta um reais.", "São trinta e um reais.", "Entre decena y unidad va e."],
  ["São uma hora.", "É uma hora.", "Para la una: é."],
  ["Cem e vinte reais.", "Cento e vinte reais.", "De 101 a 199 se usa cento."]
 ],
 "k": ["Siempre e entre las partes del número: cento e vinte e três.", "Femenino en uma, duas y en las centenas: duzentas.", "Escucha «meia» en los teléfonos: significa seis."],
 "r": [
  ["Diciendo tu edad", "Eu tenho vinte e sete anos.", "Tengo veintisiete años."],
  ["Preguntando la hora", "Com licença, que horas são?", "Disculpe, ¿qué hora es?"],
  ["En una tienda", "Quanto custa? — Cinquenta e nove e noventa.", "¿Cuánto cuesta? — Cincuenta y nueve con noventa."],
  ["Dando tu teléfono", "Meu número é nove, meia, dois, três…", "Mi número es nueve, seis, dos, tres…"]
 ],
 "q": [
  ["mc", "São ___ horas. (12)", ["doze", "dez", "dois"], 0, "12 = doze."],
  ["mc", "Eu tenho ___ amigas. (2)", ["duas", "dois", "dos"], 0, "Amigas es femenino: duas."],
  ["mc", "___ uma hora.", ["É", "São", "Está"], 0, "Para la una: é."],
  ["mc", "R$ 120 = ___ reais", ["cento e vinte", "cem e vinte", "cento vinte"], 0, "Cento e vinte."],
  ["gap", "Eu tenho ___ irmãos. (2)", ["dois"], "Irmãos es masculino: dois."],
  ["gap", "___ custa o livro? (cuánto)", ["Quanto"], "Quanto custa?"],
  ["gap", "A aula começa ___ oito. (a las)", ["às"], "A las = às."],
  ["fix", "Tenho vinte um anos.", "vinte um", "vinte e um", "Entre decena y unidad: e."],
  ["fix", "São uma e meia.", "São", "É", "Para la una: é."],
  ["ord", "São três e meia da tarde.", "Son las tres y media de la tarde."],
  ["ord", "Quanto custa esta camiseta?", "¿Cuánto cuesta esta camiseta?"],
  ["mc", "Ela tem ___ anos. (100)", ["cem", "cento", "dez"], 0, "100 exacto = cem."]
 ]
},
"pt_fam": {
 "why": "Aprenderás el vocabulario de la familia y los posesivos meu, minha, seu, sua, dele, dela, para decir de quién es cada cosa sin confusiones.",
 "c": [
  ["La familia", "pai · mãe · pais · irmão · irmã · filho · filha · avô · avó · tio · tia",
   [["Meus pais moram em Cusco.", "Mis padres viven en Cusco."], ["Minha avó tem oitenta anos.", "Mi abuela tiene ochenta años."], ["Tenho um primo no Brasil.", "Tengo un primo en Brasil."]],
   "Pais significa padres (no países, que es países). Fíjate en el acento: avô (abuelo, ô cerrada) y avó (abuela, ó abierta). Los tíos se dicen tios y los sobrinos sobrinhos."],
  ["Meu, minha: concuerdan con la cosa", "meu/minha · meus/minhas · seu/sua · seus/suas",
   [["Meu carro é azul.", "Mi coche es azul."], ["Minha casa é pequena.", "Mi casa es pequeña."], ["Meus filhos estudam aqui.", "Mis hijos estudian aquí."]],
   "A diferencia del español (mi casa, mi coche), en portugués el posesivo cambia según el género de lo que se posee: meu carro, minha casa. Es como decir «mío/mía» delante del sustantivo."],
  ["Artículo antes del posesivo", "(o) meu carro · (a) minha mãe",
   [["O meu irmão é médico.", "Mi hermano es médico."], ["A minha casa fica longe.", "Mi casa queda lejos."]],
   "Es muy común poner artículo antes del posesivo: o meu, a minha. En Brasil es opcional y se puede omitir; en Portugal casi siempre se pone. Las dos formas son correctas."],
  ["Seu o dele: evitar confusiones", "seu/sua = de você · dele/dela = de él/de ella",
   [["Qual é o seu nome?", "¿Cuál es tu nombre?"], ["O carro dele é novo.", "El coche de él es nuevo."], ["A casa dela é linda.", "La casa de ella es preciosa."]],
   "En Brasil seu/sua se entiende como «tuyo» (de você). Para hablar de una tercera persona se usa dele, dela, deles, que van después del sustantivo: o livro dele. Así no hay confusión como con «su» en español."]
 ],
 "e": [
  ["Minha pai é médico.", "Meu pai é médico.", "Pai es masculino: meu."],
  ["Meu mãe é professora.", "Minha mãe é professora.", "Mãe es femenino: minha."],
  ["Seu carro (de ele) é novo.", "O carro dele é novo.", "Para él se usa dele, después del sustantivo."],
  ["Meus países moram aqui.", "Meus pais moram aqui.", "Padres = pais."]
 ],
 "k": ["Pregunta: ¿la cosa es masculina o femenina? Eso decide meu o minha.", "Seu = tuyo; dele/dela = de él, de ella.", "Pais = padres; países = países."],
 "r": [
  ["Presentando a tu familia", "Esta é minha mãe e este é meu pai.", "Esta es mi madre y este es mi padre."],
  ["Hablando de hermanos", "Eu tenho dois irmãos e uma irmã.", "Tengo dos hermanos y una hermana."],
  ["Preguntando por la familia", "Como vai a sua família?", "¿Cómo está tu familia?"],
  ["Hablando de un amigo", "O irmão dele mora no Japão.", "El hermano de él vive en Japón."]
 ],
 "q": [
  ["mc", "___ pai é advogado.", ["Meu", "Minha", "Meus"], 0, "Pai es masculino: meu."],
  ["mc", "___ irmãs são altas.", ["Minhas", "Meus", "Minha"], 0, "Irmãs: femenino plural."],
  ["mc", "O carro ___ é novo. (de él)", ["dele", "seu", "dela"], 0, "De él = dele."],
  ["mc", "Meus ___ moram em Lima. (padres)", ["pais", "países", "padres"], 0, "Padres = pais."],
  ["gap", "Eu moro com ___ mãe. (mi)", ["minha", "a minha"], "Mãe es femenino: minha."],
  ["gap", "A bolsa ___ é vermelha. (de ella)", ["dela"], "De ella = dela."],
  ["gap", "Qual é o ___ nome? (tu)", ["seu"], "Tu (de você) = seu."],
  ["fix", "Minha irmão trabalha aqui.", "Minha", "Meu", "Irmão es masculino."],
  ["fix", "Meu avó tem 80 anos.", "Meu avó", "Minha avó", "Avó (abuela) es femenino."],
  ["ord", "O meu irmão mora em Lima.", "Mi hermano vive en Lima."],
  ["ord", "A casa dela é muito bonita.", "La casa de ella es muy bonita."],
  ["mc", "Ela ama ___ filho.", ["o seu", "a sua", "os seus"], 0, "Filho es masculino singular."]
 ]
}
}

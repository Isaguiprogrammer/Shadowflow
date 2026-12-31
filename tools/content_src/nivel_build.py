"""Las 60 preguntas de la prueba de la bienvenida: 6 niveles, 2 juegos por nivel, 5 preguntas cada uno.
Uso: python3 tools/content_src/nivel_build.py content/nivel_en.json → python3 tools/aula_extra.py voz.onnx y subir AUV."""
import json
# k: v vocabulario · g gramática · l escucha · r lectura · c conversación. La primera opción es la correcta; la app las mezcla.
V=lambda q,o,w:{'k':'v','q':q,'o':o,'w':w}
G=lambda q,o,w:{'k':'g','q':q,'o':o,'w':w}
L=lambda t,q,o,w:{'k':'l','t':t,'q':q,'o':o,'w':w}
R=lambda t,q,o,w:{'k':'r','t':t,'q':q,'o':o,'w':w}
C=lambda t,q,o,w:{'k':'c','t':t,'q':q,'o':o,'w':w}
RE='¿Qué le respondes?';ME='What does the speaker mean?'
D={
'A1':[[
 V('I drink ____ in the morning.',['coffee','chair','shoes','window'],'Coffee es café. Las otras son silla, zapatos y ventana.'),
 G('She ____ in a bank.',['works','work','working','to work'],'Con he, she o it, el verbo lleva -s: she works.'),
 L('The bus leaves at half past eight.','¿A qué hora sale el bus?',['A las 8:30','A las 7:30','A las 8:00'],'Half past eight son las ocho y media.'),
 R("Hi Ana! I'm at the supermarket. We have milk and eggs, but we don't have bread. Do you want anything? Ben",'¿Qué falta en casa?',['Pan','Leche','Huevos'],"We don't have bread: no tenemos pan."),
 C('How old are you?',RE,["I'm twenty.","I'm fine, thanks.","It's ten o'clock."],'How old pregunta la edad.')],[
 V("My ____ is a doctor. She works in a hospital.",['mother','father','brother','uncle'],'She es ella, así que solo puede ser mother.'),
 G('____ you like football?',['Do','Are','Does','Is'],'Para preguntar con like se usa do: Do you like…?'),
 L("Hi, I'm Kate. I live in London, but I'm from Canada.",'¿De dónde es Kate?',['De Canadá','De Londres','De Estados Unidos'],"I'm from Canada dice de dónde es. En Londres solo vive."),
 R('SWIMMING POOL. Open Monday to Saturday, 9 am to 6 pm. Closed on Sundays. Children: free.','¿Qué día no puedes ir a nadar?',['El domingo','El lunes','El sábado'],'Closed on Sundays: cerrado los domingos.'),
 C('Nice to meet you.',RE,['Nice to meet you too.','Yes, please.',"It's on the table."],'Es «mucho gusto». Se contesta igual, con too al final.')]],
'A2':[[
 V('Can I try ____ this jacket?',['on','up','in','out'],'Try on es probarse ropa.'),
 G('I ____ my keys yesterday.',['lost','lose','have lost','losing'],'Con yesterday se usa el pasado simple: lost.'),
 L("Excuse me, the train to Oxford isn't leaving from platform two today. Please go to platform five.",'¿A qué andén hay que ir?',['Al 5','Al 2','A ninguno: hoy no hay tren'],"Isn't leaving from platform two: del dos no sale. Hay que ir al cinco."),
 R("Hi Marco, I can't come to dinner tonight because I have to work late. Are you free on Thursday instead? I'd love to see your new flat. Lucy",'¿Qué quiere Lucy?',['Dejar la cena para el jueves','Cenar hoy, pero más tarde','Que Marco vaya a su oficina'],'Instead es «en lugar de eso»: propone el jueves en lugar de hoy.'),
 C('Would you like some more cake?',RE,["No, thanks. I'm full.",'Yes, I like cakes every day.',"I don't, thank you."],"Would you like…? ofrece algo. I'm full: ya estoy lleno.")],[
 V('The ticket was cheap. It only ____ five dollars.',['cost','paid','spent','bought'],'El boleto cuesta: cost. Pagar y gastar lo hacen las personas.'),
 G('This phone is ____ than my old one.',['better','good','more good','best'],'El comparativo de good es better.'),
 L('I wanted to go to the beach on Saturday, but it rained, so we stayed at home and watched a film.','¿Qué hizo el sábado?',['Vio una película en casa','Fue a la playa','Fue al cine con lluvia'],'Quería ir a la playa, pero llovió: stayed at home.'),
 R("Our hotel was small but clean, and breakfast was great. The only problem was the street: there were bars everywhere and we couldn't sleep.",'¿Qué fue lo malo del hotel?',['El ruido de la calle','La limpieza','El desayuno'],"We couldn't sleep: no podían dormir por los bares."),
 C("I'm sorry I'm late.",RE,["Don't worry about it.","You're welcome.",'With pleasure.'],"A una disculpa se contesta don't worry. You're welcome es para «gracias».")]],
'B1':[[
 V("I'm really looking forward ____ the concert.",['to','for','at','of'],'Look forward to: tener muchas ganas de algo.'),
 G("If it ____ tomorrow, we'll stay at home.",['rains','will rain','rained','would rain'],'Después de if se usa el presente, aunque hable del futuro.'),
 L("I used to drive to work, but parking got so expensive that I sold the car. Now I cycle, and honestly, I feel much better.",'How does she get to work now?',['By bike','By car','By bus'],'Used to habla de antes. Ahora va en bicicleta: I cycle.'),
 R('When I started learning the guitar, I practised for two hours every Sunday and got nowhere. Then a friend suggested ten minutes a day. It sounded too easy to work, but after three months I could play five songs.','What made the difference?',['Practising a little every day','Practising longer on Sundays','Taking lessons with a friend'],'Lo que funcionó fue ten minutes a day.'),
 C('Do you mind if I open the window?',RE,['Not at all, go ahead.','Yes, I mind you.','I open it every day.'],'Do you mind…? pregunta si te molesta. Not at all es «para nada».')],[
 V('He was very tired, but he ____ to finish the race.',['managed','could','succeeded','reached'],'Manage to: lograr hacer algo difícil.'),
 G('I ____ in this city since 2015.',['have lived','live','am living','lived'],'Since une el pasado con hoy, así que va have lived.'),
 L("The meeting's been moved from Tuesday to Thursday because half the team is away. Same time, same room.",'What has changed about the meeting?',['The day','The time','The room'],'Cambia de martes a jueves. La hora y la sala siguen igual.'),
 R('The museum has been free since March. Visitor numbers have doubled, but the shop is selling less than before, so the director is now asking people to give a small donation.','Why is the director asking for money?',['The shop is earning less','Fewer people are coming','The tickets are too cheap'],'Hay más visitas, pero the shop is selling less.'),
 C("I didn't get the job.",RE,["That's a shame. Better luck next time.",'Congratulations! When do you start?','You should get it, please.'],"No le dieron el trabajo. That's a shame: qué pena.")]],
'B2':[[
 V('The company had to ____ off fifty workers.',['lay','put','take','call'],'Lay off: despedir por falta de trabajo o dinero.'),
 G('I wish I ____ more time when I was at university.',['had had','have','would have','have had'],'Para lamentar algo del pasado: wish + had + participio.'),
 L("I'm not saying the plan is bad. What worries me is that nobody has worked out how much it's going to cost.","What is the speaker's concern?",['Nobody knows the cost','The plan is badly written','It has already cost too much'],'Work out aquí es calcular: nadie ha calculado el costo.'),
 R('Working from home was supposed to give us our time back. For many, it did the opposite: with no journey to mark the end of the day, work quietly spread into the evening. Some firms now block email after seven, not to control staff but to protect them.',"What is the writer's main point?",['Without clear limits, work takes over home life','People who work from home get less done overall','Firms want to have more control over their staff'],'El trabajo se extendió a la noche: spread into the evening.'),
 C('You might want to double-check those figures.',ME,["I think there's a mistake.","Check them if you're bored.",'The figures are perfect.'],'Es una forma suave de decir que algo no cuadra.')],[
 V('Her explanation was so ____ that nobody had any questions.',['thorough','vague','confusing','puzzling'],'Thorough: completa, sin dejar nada fuera.'),
 G('The bridge ____ by the time we arrive next year.',['will have been repaired','will have repaired','is being repaired','has been repaired'],'Ya estará reparado en ese momento: futuro perfecto en pasiva.'),
 L('We were on the point of giving up when Sarah noticed that the map was upside down.','What happened?',['They spotted their mistake just in time','They gave up and went back home','They found out Sarah had lost the map'],'On the point of: a punto de. El mapa estaba al revés.'),
 R('Critics dismissed the novel when it came out, calling it sentimental. Readers disagreed, and it has never been out of print since. Only recently have universities begun to teach it.','What do we learn about the novel?',['The public valued it before the experts did','It was completely forgotten for many years','The critics admired it from the very start'],'A los lectores les gustó desde el principio; a los expertos, mucho después.'),
 C("I'd rather you didn't smoke in here.",'How do you reply?',["Sorry, I'll go outside.","Thanks, I'd love one.","Yes, I'd rather too."],"I'd rather you didn't: preferiría que no lo hicieras.")]],
'C1':[[
 V('The report ____ light on how the money was spent.',['sheds','gives','puts','makes'],'Shed light on: aclarar, arrojar luz sobre algo.'),
 G('Not only ____ late, but he also forgot the documents.',['did he arrive','he arrived','he did arrive','arrived he'],'Si la frase empieza con not only, el auxiliar va antes del sujeto.'),
 L("She's brilliant, don't get me wrong, but she does tend to bite off more than she can chew.",'What is her weakness?',['She takes on too much','She speaks too harshly',"She isn't very bright"],'Bite off more than you can chew: abarcar más de lo que puedes.'),
 R("The report is careful to say that the new drug 'may reduce' symptoms. The headlines were less careful. Within a day, 'may reduce' had become 'cures', and the scientists found themselves apologising for a claim they had never made.",'Who does the writer blame?',['The press, for overstating the findings','The scientists, for hiding the real risks','The patients, for expecting a full cure'],'Fueron los titulares los que cambiaron «puede reducir» por «cura».'),
 C("With all due respect, I'm not sure that follows.",ME,["Your conclusion isn't logical.","I didn't hear the last part.","I agree, but let's move on."],'That follows: eso se deduce. Es un desacuerdo muy educado.')],[
 V("His argument doesn't hold ____: the dates simply don't match.",['water','ground','air','sense'],'Hold water: tener lógica, sostenerse.'),
 G('____ it not been for your help, we would have failed.',['Had','If','Were','Should'],'Es if it had not been… sin el if: Had it not been.'),
 L("If I'd known how much paperwork was involved, I'd have thought twice, although I can't say I regret it now.",'How does she feel about her decision?',['Glad on balance, despite the work','Sorry that she ever started it','Ready to change his mind soon'],"I can't say I regret it: no se arrepiente."),
 R('To call the reform a failure would be premature; to call it a success, generous. Two years on, what can be said is that it has changed the paperwork far more than the practice.',"What is the writer's view?",['It has had little real effect so far','It has clearly failed by now','It has worked better than expected'],'Cambió los papeles, pero casi nada en la práctica.'),
 C("That's easier said than done.",ME,['In practice, it will be hard.','You should say it more simply.',"It's already finished."],'Del dicho al hecho hay mucho trecho.')]],
'C2':[[
 V('The talks have reached a ____, with neither side willing to move.',['stalemate','breakthrough','milestone','turnout'],'Stalemate: punto muerto. Ninguna de las partes cede.'),
 G('So ____ was the damage that the whole street had to be evacuated.',['extensive','extensively','much extensive','extent'],'So + adjetivo + was: una inversión para dar énfasis.'),
 L("I wouldn't go so far as to call it a masterpiece, but it's certainly a cut above what he's been churning out lately.",'What does she think of the new work?',['Better than his recent ones, but not brilliant','The best thing that he has ever produced','Just as poor as the last few he has made'],'A cut above: bastante mejor. Churn out: producir en serie, sin cuidado.'),
 R('The author wears her learning lightly. One could read the whole of the book without noticing that three decades of archival work hold it up, which is, one suspects, precisely how she would want it.','What does the writer praise?',["Deep research that isn't shown off",'A light book that took little work','Long explanations of her method'],'Wear your learning lightly: saber mucho sin presumirlo.'),
 C("I'll take that under advisement.",ME,["I've heard you, but I promise nothing.","I'll do it straight away.",'I need you to advise me.'],'Suena a que lo pensará, pero no se compromete a nada.')],[
 V('It was a ____ attempt to win votes, and everybody saw through it.',['blatant','heartfelt','subtle','covert'],'Blatant: descarado, que ni se molesta en disimular.'),
 G('Strange ____ it may seem, I never actually met him.',['as','than','so','how'],'Adjetivo + as + sujeto: «por extraño que parezca».'),
 L("Oh, he'll pay you back, all right. Just don't hold your breath.",'What does she mean?',['It will probably take a very long time','He always pays people back quickly','You should ask him about it calmly'],"Don't hold your breath: espera sentado."),
 R('That the treaty was signed at all is remarkable; that it was honoured, more so. Neither party had any illusions about the other, and it may be that this mutual distrust, rather than goodwill, is what kept them to the letter of it.','According to the writer, why did the treaty last?',['Because neither side trusted the other','Because both sides showed goodwill','Because nobody read it very closely'],'Lo que la sostuvo fue la desconfianza: mutual distrust, rather than goodwill.'),
 C('Far be it from me to tell you how to run your business.',ME,["I'm about to give you advice anyway.",'I know nothing about business.',"You're running it very well."],'«No soy quién para decirte…» suele venir justo antes de un consejo.')]]}
# por qué no va cada opción incorrecta, en el mismo orden (de la segunda en adelante)
X={
'A1':[[["Chair es silla: no se bebe.","Shoes son zapatos: no se beben.","Window es ventana: no se bebe."],
 ["Work va con I, you, we y they. Con she falta la -s.","Working necesita is delante: she is working.","Después de she no va to."],
 ["Serían half past seven.","Serían eight o'clock. Aquí dijo half past: y media."],
 ["Sí hay: we have milk and eggs.","Sí hay: we have milk and eggs."],
 ["Eso responde a How are you?: ¿cómo estás?","Eso responde a What time is it?: ¿qué hora es?"]],
 [["Father es padre y sería he, no she.","Brother es hermano y sería he, no she.","Uncle es tío y sería he, no she."],
 ["Are no se junta con un verbo como like en presente.","Does va con he, she o it, no con you.","Is va con he, she o it, y no se junta con like."],
 ["En Londres vive (I live in London), pero no es de ahí.","No menciona Estados Unidos en ningún momento."],
 ["Monday está dentro del horario: Monday to Saturday.","Saturday es el último día que abre."],
 ["Yes, please acepta algo que te ofrecen. Aquí nadie ofrece nada.","Eso dice dónde está una cosa: está en la mesa."]]],
'A2':[[["Try up no se usa para la ropa.","Try in no se usa para la ropa.","Try out es probar cómo funciona algo, no ponerse ropa."],
 ["Lose es presente, y yesterday pide pasado.","Have lost no se usa con un momento ya terminado como yesterday.","Losing necesita am o was delante."],
 ["Del dos salía antes. Hoy no: isn't leaving from platform two.","Sí hay tren, solo cambió de andén."],
 ["No propone otra hora: hoy trabaja hasta tarde.","No lo invita a la oficina. Quiere ver su casa nueva: your new flat."],
 ["Habla de costumbres, no contesta a la oferta de ahora.","I don't no responde a Would you…? Lo normal es No, thank you."]],
 [["Pagan las personas, no el boleto.","Spent es gastó: gastan las personas.","Bought es compró: compran las personas."],
 ["Good no sirve para comparar con than.","Good es irregular: no lleva more.","Best es el mejor de todos y no va con than."],
 ["Quería ir (wanted to go), pero llovió.","Vio la película en casa: we stayed at home."],
 ["Al contrario: el hotel era clean, limpio.","Al contrario: breakfast was great."],
 ["Eso contesta a un thank you, no a una disculpa.","Eso acepta un pedido: con mucho gusto."]]],
'B1':[[["Look for es buscar.","Look forward no va con at.","Look forward no va con of."],
 ["Después de if no se pone will en este tipo de frase.","Rained iría con would stay, no con will stay.","Después de if no se pone would."],
 ["Eso era antes (used to). Vendió el coche.","Nunca habla de un bus."],
 ["Los domingos largos no le sirvieron: got nowhere.","El amigo solo le dio un consejo, no clases."],
 ["Mind aquí es molestar, y nadie dice I mind you.","Dice lo que haces tú, no responde al permiso."]],
 [["Could no lleva to: he could finish.","Succeed va con in: succeeded in finishing.","Reach es llegar a un sitio, no lograr hacer algo."],
 ["Con since no basta el presente.","Con since hace falta have been living.","Lived cuenta algo terminado, y con since sigue hoy."],
 ["Same time: a la misma hora.","Same room: en la misma sala."],
 ["Al revés: visitor numbers have doubled.","La entrada es gratis, no barata: free."],
 ["Eso es para una buena noticia. Aquí no lo contrataron.","Le pides algo que no depende de él. No consuela."]]],
'B2':[[["Put off es aplazar.","Take off es despegar o quitarse algo.","Call off es cancelar un evento."],
 ["Have hablaría del presente, y él habla de when I was at university.","Wish no lleva would have para lamentar algo propio.","Después de wish el tiempo retrocede: had had, no have had."],
 ["Dice justo lo contrario: I'm not saying the plan is bad.","Aún no se gastó nada: es lo que va a costar."],
 ["El texto no dice que trabajen menos, sino hasta más tarde.","El texto lo niega: not to control staff."],
 ["No es una sugerencia para pasar el rato: es un aviso amable.","Si estuvieran bien, no pediría revisarlas."]],
 [["Vague es poco clara: habría muchas preguntas.","Confusing es confusa: habría muchas preguntas.","Puzzling es desconcertante: habría muchas preguntas."],
 ["El puente no repara: lo reparan. Hace falta been.","Is being repaired es ahora mismo, no el año que viene.","Has been repaired es algo ya hecho hoy, no en el futuro."],
 ["Estuvieron a punto (on the point of), pero no se rindieron.","No se perdió el mapa: lo miraban al revés."],
 ["Nunca se olvidó: it has never been out of print.","Al contrario: critics dismissed the novel."],
 ["Aceptas un cigarrillo que nadie te ofreció.","No responde al pedido: te está pidiendo que no fumes."]]],
'C1':[[["Give light es dar luz de verdad. La expresión fija es shed light on.","Put light on no existe con este sentido.","Make light of es quitarle importancia a algo."],
 ["Falta invertir el orden: did he arrive.","El auxiliar está, pero va antes de he.","El verbo principal no se invierte: se usa did."],
 ["No critica cómo habla, sino cuánto abarca.","Al contrario: she's brilliant."],
 ["Los científicos fueron prudentes: careful to say «may reduce».","De los pacientes no se dice nada."],
 ["Sí lo oyó. Follow aquí es deducirse, no seguir la conversación.","No está de acuerdo: I'm not sure lo suaviza."]],
 [["Hold ground es mantenerse firme, y se dice de personas.","Hold air no es una expresión.","Lo que se dice es make sense, no hold sense."],
 ["Con if el orden sería If it had not been.","Were no va con been.","Should habla del futuro, no de algo ya pasado."],
 ["Al revés: I can't say I regret it.","Ya decidió y está contenta. No piensa cambiar."],
 ["El texto dice que llamarla fracaso sería premature: demasiado pronto.","Llamarla éxito sería generous: exagerado."],
 ["No comenta cómo lo dices, sino lo difícil que es hacerlo.","Nada está hecho: habla de lo que costará."]]],
'C2':[[["Breakthrough es un gran avance, justo lo contrario.","Milestone es un hito importante, no un bloqueo.","Turnout es la asistencia a un acto o a unas elecciones."],
 ["Después de was hace falta un adjetivo, no un adverbio.","Much no se combina con so delante del adjetivo.","Extent es un sustantivo: grado, alcance."],
 ["Lo descarta al principio: I wouldn't go so far as to call it a masterpiece.","Es mejor que los últimos: a cut above."],
 ["Al contrario: hay three decades de trabajo detrás.","No explica su método. Ni se nota que está."],
 ["No promete hacer nada: solo que lo tendrá en cuenta.","No pide consejo: responde al que le dieron."]],
 [["Heartfelt es sincero, y aquí todos vieron el truco.","Subtle es sutil: no lo habría notado todo el mundo.","Covert es encubierto: no lo habría notado todo el mundo."],
 ["Than sirve para comparar, y aquí no se compara.","So iría delante del adjetivo, no detrás.","How no se usa en esta construcción."],
 ["Al contrario: avisa de que va a tardar.","No da un consejo sobre cómo pedirlo. Bromea con la espera."],
 ["El texto lo niega: rather than goodwill.","To the letter es al pie de la letra: lo cumplieron con detalle."],
 ["No habla de lo que sabe. Es una fórmula de cortesía.","No es un elogio: suele anunciar una crítica o un consejo."]]]}
for l,S in D.items():
    for a,s in enumerate(S):
        for b,q in enumerate(s):q['x']=X[l][a][b];assert len(q['x'])==len(q['o'])-1,(l,a,b)
for l,S in D.items():
    assert len(S)==2
    for s in S:
        assert [q['k'] for q in s]==list('vglrc'),l
        for q in s:assert len(set(q['o']))==len(q['o'])==(4 if q['k'] in 'vg' else 3),q
import sys
json.dump({'v':1,'levels':D},open(sys.argv[1],'w'),ensure_ascii=False,separators=(',',':'))
n=[(max(range(len(q['o'])),key=lambda i:len(q['o'][i]))==0) for S in D.values() for s in S for q in s];print(len(n),'preguntas; la correcta es la más larga en',sum(n))

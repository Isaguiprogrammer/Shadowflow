"""Fuente de «Oído fino», «Completa las notas», «¿Quién lo dijo?» y «Acentos». Texto propio. Se construye y graba con oido_audio.py."""
# frase | cómo suena | distractor 1 | distractor 2 | traducción | nota
G=[
("wanna, gonna, gotta","👂","Tres expresiones que casi nadie dice completas: want to, going to y got to.","""
I want to go home.|I wanna go home.|I won't go home.|I went to go home.|Quiero irme a casa.|«want to» se funde en «wanna»: la t desaparece.
I'm going to call you later.|I'm gonna call you later.|I'm going, call you later.|I got to call you later.|Te voy a llamar luego.|«going to» delante de un verbo suena «gonna».
I've got to leave now.|I've gotta leave now.|I forgot to leave now.|I've got a leaf now.|Tengo que irme ya.|«got to» suena «gotta», con una t casi como r suave.
Do you want to eat something?|D'you wanna eat something?|Do you want eight of something?|Don't you want to eat something?|¿Quieres comer algo?|«Do you» se acorta y «want to» suena «wanna».
What are you going to do?|What're you gonna do?|Where are you going to do?|What do you want to do?|¿Qué vas a hacer?|«are» casi no se oye y «going to» suena «gonna».
We've got to talk about it.|We've gotta talk about it.|We forgot to talk about it.|We go to talk about it.|Tenemos que hablar de eso.|«got to» suena «gotta».
It's going to rain tonight.|It's gonna rain tonight.|It's going to run tonight.|It's gone, the train, tonight.|Va a llover esta noche.|«going to» suena «gonna».
She doesn't want to come.|She doesn't wanna come.|She does want to come.|She doesn't want a comb.|Ella no quiere venir.|La t de «doesn't» se pierde y «want to» suena «wanna».
"""),
("did you → didja","💬","La d o la t se junta con «you» y nace un sonido nuevo, parecido a la «y» de «yo» fuerte o a la «ch».","""
Did you see it?|Didja see it?|Do you see it?|Did she see it?|¿Lo viste?|«did you» suena «didya»: d + you = «dy».
Would you like some coffee?|Wouldja like some coffee?|Do you like some coffee?|Would he like some coffee?|¿Quieres un poco de café?|«would you» suena «wudya».
Could you open the door?|Couldja open the door?|Can you open the door?|Could he open the door?|¿Podrías abrir la puerta?|«could you» suena «kudya».
What did you say?|Whatdja say?|What do you say?|What did he say?|¿Qué dijiste?|«what did you» se aprieta en una sola palabra.
Where did you go yesterday?|Where'dja go yesterday?|Where do you go every day?|Where did he go yesterday?|¿A dónde fuiste ayer?|De «did» solo queda la d, pegada a «you».
Don't you remember me?|Dontcha remember me?|Do you remember me?|Don't they remember me?|¿No te acuerdas de mí?|«don't you» suena «dóncha»: t + you = «ch».
I'll let you know.|I'll letcha know.|I'll let him know.|I let you go.|Te aviso.|«let you» suena «lecha», con «ch».
Nice to meet you.|Nice to meetcha.|Nice to eat you.|Nice to miss you.|Mucho gusto.|«meet you» suena «míicha».
"""),
("Palabras que casi no se oyen","🔎","To, of, and, for y can se dicen tan cortas que parecen desaparecer.","""
I'd like a cup of tea.|I'd like a cuppa tea.|I'd like a cup for tea.|I like the cup and tea.|Quisiera una taza de té.|«of» se queda en una sola vocal: «kápa».
I can swim very well.|I c'n swim very well.|I can't swim very well.|I could swim very well.|Sé nadar muy bien.|«can» afirmativo suena «kn», débil. Si suena fuerte, suele ser «can't».
Fish and chips for two.|Fish 'n' chips f'r two.|Fish and chips, for you too.|Fish in chips for two.|Pescado con papas para dos.|«and» queda en «n» y «for» en «fr».
We need to go to the bank.|We need t' go t' the bank.|We need two to go to the bank.|We needed a go at the bank.|Tenemos que ir al banco.|«to» pierde la u: solo «t».
It's for my brother.|It's f'r my brother.|It's from my brother.|It's four, my brother.|Es para mi hermano.|«for» débil suena «fr»; no lo confundas con «from».
Most of them are here.|Most 'v them are here.|Most of the men are here.|Must they all be here?|La mayoría está aquí.|«of» suena «v» muy corta.
Bread and butter, please.|Bread 'n' butter, please.|Bread in butter, please.|Red and butter, please.|Pan con mantequilla, por favor.|«and» se reduce a una «n».
Can you wait for me?|C'n you wait f'r me?|Can you wait for him?|Can't you wait for me?|¿Me puedes esperar?|«can» y «for» se dicen sin fuerza; «wait» se oye fuerte.
"""),
("Dos palabras que suenan como una","🧩","Cuando una palabra acaba en consonante y la otra empieza con vocal, se pegan.","""
Turn it off.|Tur-ni-toff.|Turn it up.|Turn eight off.|Apágalo.|Las tres se unen: «tér-ni-tof».
Pick it up.|Pi-ki-tup.|Pick a cup.|Peek it up.|Recógelo.|«pick it up» suena «pi-ki-tap».
I have an idea.|I ha-va-ni-dea.|I have a knee, dear.|I had an idea.|Tengo una idea.|«have an idea» va de corrido.
Come in and sit down.|Co-mi-nan sit down.|Coming and sit down.|Come and sit down.|Pasa y siéntate.|«come in and» suena «ká-mi-nan».
It's an old apartment.|It's a-nol-da-partment.|It's a cold apartment.|It's a gold apartment.|Es un departamento antiguo.|La n de «an» pasa a «old»: «a-nold».
Not at all.|No-ta-tall.|Not that tall.|Not a doll.|Para nada.|«not at all» suena «na-ra-tól».
Take a look at this.|Tay-ka-loo-kat this.|Take a book at this.|Take a look like this.|Échale un vistazo a esto.|«look at» suena «lú-kat».
We were at a party.|We were a-ta party.|We were a tar party.|We wear it at a party.|Estábamos en una fiesta.|«at a» suena «ata».
"""),
("La t y la d que desaparecen","✂","Al final de una palabra, la t y la d se pierden si después viene otra consonante.","""
I went last night.|I went las' night.|I went late at night.|I want last night.|Fui anoche.|«last night» suena «las nait».
It's the next train.|It's the nex' train.|It's an extra train.|It's the neck strain.|Es el próximo tren.|En «next train» se oye una sola t.
I must go now.|I mus' go now.|I miss her now.|I'm a scone now.|Tengo que irme.|«must go» suena «mas gou».
That was the best party.|That was the bes' party.|That was the best part.|That was the beast party.|Fue la mejor fiesta.|«best party» pierde la t.
She told me everything.|She tol' me everything.|She tells me everything.|She took me everywhere.|Me contó todo.|«told me» suena «tol mi».
Can you hold this?|Can you hol' this?|Can you hold his?|Can your hole this?|¿Puedes sostener esto?|La d de «hold» casi no se oye.
I don't know why.|I don' know why.|I didn't know why.|I do know why.|No sé por qué.|«don't know» suena «dóu-nou».
We just missed the bus.|We jus' miss' the bus.|We must miss the bus.|We just miss the boss.|Acabamos de perder el bus.|«just» pierde la t y la -ed de «missed» casi no se oye.
"""),
("Los cortos: 'll, 've, 'd","⚡","'ll, 've y 'd duran un instante, pero cambian el tiempo de la frase.","""
I'll do it tomorrow.|I'll do it tomorrow.|I do it tomorrow.|I'd do it tomorrow.|Lo haré mañana.|La «ll» es una l oscura muy corta: futuro.
They've already left.|They've already left.|They already left.|They'd already left.|Ya se han ido.|La «v» toca apenas el labio.
She'd like a window seat.|She'd like a window seat.|She likes a window seat.|She'll like a window seat.|Ella quisiera un asiento junto a la ventana.|La «d» de «she'd» es «would».
We'd better go.|We'd better go.|We'll better go.|We bet they go.|Será mejor que nos vayamos.|«we'd better» suena «wi bérer».
You'll love this place.|You'll love this place.|You love this place.|You'd love this place.|Te va a encantar este lugar.|«you'll» suena «yul».
I've never tried it.|I've never tried it.|I never tried it.|I'd never tried it.|Nunca lo he probado.|La «v» se pega a «never».
He'd forgotten his keys.|He'd forgotten his keys.|He's forgotten his keys.|He forgot in his keys.|Había olvidado sus llaves.|La «d» aquí es «had»: pasado del pasado.
There'll be another chance.|There'll be another chance.|There'd be another chance.|They'll be another chance.|Habrá otra oportunidad.|«there'll» suena «dérol».
"""),
("should have → shoulda","🤔","Después de should, could, would y might, «have» suena como una «a» o «v» suelta.","""
You should have told me.|You shoulda told me.|You should tell me.|You shouldn't have told me.|Debiste decírmelo.|«should have» suena «shúda».
I could have done it.|I coulda done it.|I could have a donut.|I couldn't have done it.|Pude haberlo hecho.|«could have» suena «kúda».
She might have missed it.|She might've missed it.|She might miss it.|She must have missed it.|Quizá se lo perdió.|«might have» suena «máirav».
It would have been great.|It woulda been great.|It will have been great.|It wouldn't have been great.|Habría sido genial.|«would have» suena «wúda».
They must have forgotten.|They musta forgotten.|They must have got in.|They mustn't have forgotten.|Seguro se olvidaron.|«must have» suena «másta».
You shouldn't have worried.|You shouldn'ta worried.|You should have worried.|You shouldn't be worried.|No debiste preocuparte.|Escucha la n de «shouldn't»: cambia todo.
We could have been friends.|We coulda been friends.|We could be friends.|We could have seen friends.|Pudimos haber sido amigos.|«have been» se reduce a «a bin».
He might not have heard you.|He might not've heard you.|He might not hear you.|He must not have heard you.|Quizá no te oyó.|«not have» suena «nárav».
"""),
("La h que se cae","🎩","Him, her, his y he pierden la h cuando no son la primera palabra.","""
Tell him I'm here.|Tell 'im I'm here.|Tell them I'm here.|Tell me I'm here.|Dile que estoy aquí.|«tell him» suena «télim».
Give her the money.|Give 'er the money.|Give up the money.|Give or take the money.|Dale el dinero a ella.|«give her» suena «guíver».
I like his new car.|I like 'is new car.|I like this new car.|I like its new car.|Me gusta su carro nuevo.|«like his» suena «láikis».
Did he call you?|Did 'e call you?|Did they call you?|Did she call you?|¿Él te llamó?|«did he» suena «dídi».
I haven't seen her today.|I haven't seen 'er today.|I haven't seen it today.|I haven't been here today.|Hoy no la he visto.|«seen her» suena «síiner».
What's his name?|What's 'is name?|What's its name?|What's this name?|¿Cómo se llama él?|«what's his» suena «uátsis».
Ask him what happened.|Ask 'im what happened.|Ask them what happened.|Ask me what happened.|Pregúntale qué pasó.|«ask him» suena «áskim».
Is he coming with us?|Is 'e coming with us?|Is she coming with us?|Is it coming with us?|¿Él viene con nosotros?|«is he» suena «ízi».
"""),
("Números y finales que confunden","🔢","-teen es largo y fuerte al final; -ty es corto. Y una -s o una -ed cambian la frase.","""
It costs fifteen dollars.|It costs fifTEEN dollars.|It costs fifty dollars.|It cost fifty dollars.|Cuesta quince dólares.|En «fifteen» la fuerza va al final: fif-TÍIN.
She's thirty years old.|She's THIRdy years old.|She's thirteen years old.|She's dirty, years old.|Tiene treinta años.|En «thirty» la fuerza va al principio: THÉR-ri.
There are fourteen students.|There are fourTEEN students.|There are forty students.|There are four team students.|Hay catorce estudiantes.|«fourteen» termina largo: -tíin.
We need seventy chairs.|We need SEVendy chairs.|We need seventeen chairs.|We need seven teachers.|Necesitamos setenta sillas.|«seventy» acaba corto.
I worked on Sunday.|I workt on Sunday.|I work on Sundays.|I walked on Sunday.|Trabajé el domingo.|La -ed de «worked» es solo una «t» pegada a «on».
They lived in Boston.|They livd in Boston.|They live in Boston.|They leave in Boston.|Vivían en Boston.|La -ed es una «d» que se une a «in».
My sister lives here.|My sister livz here.|My sisters live here.|My sister leaves here.|Mi hermana vive aquí.|Escucha la -s: «lives» = una sola hermana.
He watched the games.|He watcht the games.|He watches the game.|He washed the games.|Vio los partidos.|La -ed suena «t» y «games» lleva una -s vibrante.
"""),
]
# nivel -> [título, contexto, voz, [párrafos], [notas], [[respuestas]]]
N={
"A1":[
("The Sports Centre","Una empleada explica cómo funciona un centro deportivo.","af_heart",
["Hello, and welcome to Green Park Sports Centre. My name is Anna. We are open every day from seven in the morning to ten at night. The swimming pool is on the ground floor, next to the café.",
"We have a yoga class on Tuesday evening. It is free for new members. Please bring a towel and a bottle of water. A month here costs twenty-five dollars. If you have a question, call me or send me an email. See you soon!"],
["Opens at: ___ in the morning","The pool is next to the ___","Yoga class: on ___ evening","Bring a ___ and water","Price for one month: ___ dollars"],
[["seven","7"],["café","cafe"],["Tuesday"],["towel"],["twenty-five","twenty five","25"]]),
("My New Flat","Un chico le cuenta a su madre cómo es su departamento nuevo.","bm_george",
["Hi, Mum. I'm in my new flat! It's small, but I like it. It has one bedroom, a kitchen and a bathroom. My favourite room is the kitchen because it has a big window.",
"The flat is on the third floor, and there isn't a lift, so I walk up the stairs every day. I live near a supermarket, and I go to work by bus. I don't have a table yet. Can you help me find one on Saturday? Call me tonight. Bye!"],
["Favourite room: the ___","Floor: ___","There isn't a ___","Goes to work by ___","He needs a ___"],
[["kitchen"],["third","third floor","3rd","3"],["lift"],["bus"],["table"]]),
("A Day at the Zoo","Una guía da información a un grupo de niños en el zoológico.","bf_emma",
["Good morning, children! Welcome to City Zoo. Today we are going to see lots of animals. First, we visit the elephants at ten o'clock. There are four elephants here, and the baby is called Daisy.",
"Then we have lunch near the lake. Please don't give your food to the birds! After lunch, you can draw your favourite animal. The bus leaves at three o'clock, so meet me at the shop. Are you ready? Let's go!"],
["First animals: the ___","Name of the baby: ___","Lunch: near the ___","After lunch: ___ an animal","Meet at the ___"],
[["elephants","elephant"],["Daisy"],["lake"],["draw"],["shop"]]),
],
"A2":[
("Weekend Cooking Course","Un profesor de cocina deja un mensaje a los alumnos nuevos.","bm_george",
["Hello, everyone. This is Marco from the Blue Spoon cooking school. I'm calling with some information about the Italian course. It starts on Saturday, the ninth of May, and it lasts for six weeks. Each class is two hours long.",
"In the first class, we are going to make fresh pasta, and in the second one we'll learn how to cook fish. You don't need to buy any food, because we have everything here. Just bring an apron and a box, so you can take your dinner home.",
"The school is on Bridge Street, behind the old theatre. There is no car park, so it is better to come by train. If you can't come, please phone us the day before. See you on Saturday!"],
["Course starts: Saturday, ___ May","Length: ___ weeks","First class: fresh ___","Bring: an ___ and a box","The school is behind the old ___","Best way to travel: by ___"],
[["ninth","the ninth","ninth of","9","9th"],["six","6"],["pasta"],["apron"],["theatre","theater"],["train"]]),
("Lost on Holiday","Una viajera cuenta un problema que tuvo en sus vacaciones.","af_bella",
["Last summer I went to Portugal with my best friend, Kate. On the second day, we took a bus to a small village by the sea. We spent the afternoon on the beach, and it was wonderful. Then I looked in my bag, and my phone wasn't there!",
"I was really worried because our hotel address was on it. We asked in every shop, but nobody had seen it. In the end, we went to the police station. A kind officer gave us some tea and called the bus company. The driver had my phone! It was under my seat.",
"We got back to the hotel at midnight, very tired but happy. Now I always write important information on paper as well."],
["Country: ___","Travelled with: her best ___","She lost her ___","A police officer gave them some ___","It was under her ___","Back at the hotel at ___"],
[["Portugal"],["friend"],["phone"],["tea"],["seat"],["midnight"]]),
("The Town Library","Una bibliotecaria presenta los servicios a los nuevos vecinos.","af_sarah",
["Welcome to the town library. I'd like to tell you a little about what we offer. You can borrow up to eight books at a time, and you can keep them for three weeks. If you need more time, you can ask for it on our website.",
"Upstairs, there is a quiet room where students can work, and next to it there are ten computers. You can use them for one hour, and it doesn't cost anything. On Wednesday mornings we read stories to young children in the garden.",
"To get your card, you need to show your passport and one letter with your address on it. The card is free, but if you lose it, a new one costs four dollars. Any questions?"],
["Maximum number of books: ___","You can keep them for ___ weeks","Computers: free for one ___","Stories for children: ___ mornings","To get a card, show your ___ and a letter","New card if you lose it: ___ dollars"],
[["eight","8"],["three","3"],["hour"],["Wednesday"],["passport"],["four","4"]]),
],
"B1":[
("Volunteering on a Farm","Una joven habla de su experiencia como voluntaria.","af_heart",
["Hi, I'm Rachel, and I'm here to talk about the two months I spent working as a volunteer on a farm in New Zealand. I found the farm through a website that a colleague recommended. You work about five hours a day, and in return you get a bed and three meals.",
"Before I went, I was worried about the animals, because I'd grown up in a city. In fact, the hardest part was the weather. It rained almost every day in the first two weeks, and my boots were never dry. My main job was to look after the chickens. I had to collect the eggs before breakfast, and I also learned how to repair a fence, which I never expected to enjoy.",
"The family was very friendly. In the evenings we played cards, and at the weekend they lent me a bicycle so that I could explore the area. The only thing I missed was good coffee!",
"What did I learn? Mostly, patience. Nothing on a farm happens quickly. If you're thinking of doing something similar, my advice is to take fewer clothes and a better torch. You'll thank me on your first night."],
["Rachel found the farm through a ___","The hardest part was the ___","Main job: looking after the ___","She learned how to repair a ___","The family lent her a ___","Most important thing she learned: ___"],
[["website"],["weather"],["chickens"],["fence"],["bicycle","bike"],["patience"]]),
("Opening a Small Bakery","El dueño de una panadería cuenta cómo empezó su negocio.","am_puck",
["People often ask me how a former bus driver ended up running a bakery. Well, it started as a hobby. My daughter was allergic to eggs, and I couldn't find a birthday cake for her anywhere. So I decided to make one myself. It was a disaster, but the third one was pretty good.",
"Friends began to ask for cakes, and soon I was baking every night. After a year, I borrowed some money from my uncle and rented a tiny shop near the station. The rent was low because the building needed a new roof, and we had to do most of the work ourselves.",
"The first winter was difficult. We only sold about thirty loaves a day, and I nearly gave up. Then a local journalist wrote an article about our lemon cake, and the next morning there was a line outside the door.",
"Now there are six of us, and we open at half past six. I still get up at three, which my wife hates. The best part of the job isn't the bread, though. It's the customers. I know most of them by name, and that never happened when I was driving a bus."],
["Previous job: bus ___","His daughter was allergic to ___","He borrowed money from his ___","The building needed a new ___","An article about their ___ cake helped them","The best part of the job is the ___"],
[["driver"],["eggs","egg"],["uncle"],["roof"],["lemon"],["customers"]]),
("A Night at the Museum","Una guía explica una actividad nocturna en un museo de ciencias.","af_sarah",
["Good afternoon, and thank you for your interest in our museum sleepovers. They take place on the last Friday of every month, and they're for families with children aged seven or older.",
"You should arrive at six thirty. We begin with a short talk about dinosaurs, and then you'll have dinner in the main hall. After that, the children can choose between two workshops. In the first one they build a simple robot, and in the second they make a model of a volcano. The volcano is always the most popular, so please book it early.",
"At ten o'clock we turn off the lights and walk through the museum with torches. It's a bit scary, but in a good way! Then everybody sleeps under the blue whale. The floor is hard, so bring a thick blanket or a camping mattress.",
"Breakfast is served at eight, and you can visit the space exhibition before it opens to the public. Tickets cost forty dollars per person. You can buy them online, but not at the desk. And please, no phones after midnight. We want the children to sleep, and the whale too."],
["Sleepovers: last ___ of every month","Before dinner: a talk about ___","Most popular workshop: making a ___","Everybody sleeps under the blue ___","Bring a thick ___ or a mattress","Tickets: buy them ___"],
[["Friday"],["dinosaurs"],["volcano","model of a volcano","model volcano"],["whale"],["blanket"],["online"]]),
],
"B2":[
("The Life of a Sound Designer","Una diseñadora de sonido explica en la radio cómo trabaja en el cine.","af_bella",
["When people hear that I work in cinema, they assume I choose the music. I don't. I'm a sound designer, which means that I create almost everything else you hear, from footsteps to thunder.",
"I didn't study film. My degree was in biology, and I spent my early twenties recording birds for a research project. One day a director needed the sound of a forest at night, and somebody gave him my number. He used eleven minutes of my recordings, and that was the beginning of my career.",
"What surprises people most is how little of it is real. If you record rain, for example, it sounds like someone frying bacon, so we often record bacon instead. Broken bones are usually celery. And in my last film, the sound of a spaceship door was actually my grandmother's fridge, slowed down.",
"The most demanding part of the job isn't technical at all. It's knowing when to stop. Young designers tend to fill every second, but silence is the strongest tool we have. Just before something terrible happens, I usually take everything away, even the wind. The audience doesn't notice, but they hold their breath.",
"If you'd like to get into this field, don't rush out to buy expensive equipment. Your phone is good enough to begin with. What you need is curiosity. Keep a sound diary, and write down three things you hear every day. After a month, you'll realise that you've been half deaf your whole life."],
["Her degree was in ___","She began by recording ___ for a research project","Rain is often made by recording ___","Broken bones: they use ___","She says the strongest tool is ___","Advice for beginners: keep a sound ___"],
[["biology"],["birds"],["bacon"],["celery"],["silence"],["diary"]]),
("Living Without a Car","Un periodista cuenta un experimento que hizo durante un año.","am_michael",
["Two years ago, my car broke down on the way to a wedding, and the repair was going to cost more than the car was worth. So I made a decision that my friends found ridiculous. I would live without a car for a whole year, in a suburb where the nearest supermarket is three miles away.",
"The first month was mostly about planning. I had never thought about how much freedom a car gives you to be disorganised. If you forget the milk, you just drive back. On a bicycle, in the rain, you learn to write lists.",
"I expected to save money, and I did, although less than I'd imagined, because I spent quite a lot on waterproof clothing and the occasional taxi. What I hadn't expected was the effect on my sleep. Within weeks, I was sleeping better than I had since I was a teenager.",
"There were low points too. My mother was taken to the hospital in January, and it took me nearly two hours to reach her. That night I honestly regretted the whole idea, and I still think it's unfair to tell people to give up their cars when there's only one bus an hour.",
"So what happened when the year ended? I didn't buy a car. I joined a scheme where neighbours share a van, and I use it perhaps twice a month. The biggest change, though, is that I now know my neighbours. You can't really chat to anyone at forty miles an hour."],
["His car broke down on the way to a ___","He learned to write ___","He spent money on waterproof ___","Unexpected benefit: better ___","Worst moment: his mother was in ___","He now shares a ___ with his neighbours"],
[["wedding"],["lists"],["clothing"],["sleep"],["hospital"],["van"]]),
("Rescuing Old Films","Una experta habla de cómo se salvan las películas antiguas.","bf_emma",
["Good evening. I work in a film archive, and my job is essentially a race against time. More than half of all the films made before nineteen fifty have disappeared, and many of those that survive are slowly turning to dust.",
"The problem is chemical. Early film was made with a material that burns extremely easily, and as it gets older it gives off a strong smell of vinegar. When we open a box and notice that smell, we know we may have only a few months to make a copy.",
"You might imagine that lost films are found in studios, but that's rarely the case. We've discovered them in barns, in churches and, on one occasion, under a swimming pool. The most valuable film in our collection was being used by a farmer to keep a door open.",
"Restoring a film takes patience. First we clean it by hand, using a soft cloth, and then we scan it one picture at a time. A single minute contains more than a thousand pictures. After that, we have to decide how much to repair. Some of my colleagues would like to remove all the scratches, but I believe that a few should stay, because they're part of the film's history.",
"People sometimes ask why we bother. My answer is always the same. These films show how ordinary people walked, laughed and crossed the road. No book can give you that. If you have old film in your attic, please don't throw it away, and please don't store it near a heater. Just call us."],
["Old film gives off a smell of ___","One film was found under a swimming ___","The most valuable film was being used by a ___","They clean each film with a soft ___","She believes some ___ should not be removed","Do not store old film near a ___"],
[["vinegar"],["pool"],["farmer"],["cloth"],["scratches"],["heater"]]),
],
"C1":[
("Why We Procrastinate","Un psicólogo da una charla sobre por qué dejamos las cosas para después.","am_fenrir",
["Let me begin with a confession. I finished preparing this talk about procrastination at two o'clock this morning. I'd had six weeks. So please don't think of me as someone who has solved the problem, but rather as a fellow sufferer who happens to have read the research.",
"For decades, procrastination was treated as a failure of time management. The assumption was that if you gave people a better calendar, they'd get on with their work. It turns out that this is largely wrong. Procrastination has far more to do with emotion than with time. We avoid a task because it makes us feel something unpleasant, such as boredom, insecurity or resentment, and putting it off provides immediate relief.",
"That relief is precisely what makes the habit so stubborn. Each time we escape, the brain is rewarded, and so it learns to escape again. The guilt arrives later, and, ironically, guilt makes the task even more unpleasant.",
"So what actually helps? One study followed students who had put off revising for an exam. Those who managed to forgive themselves were significantly less likely to delay before the next one. Harsh self-criticism, on the other hand, made matters worse. This surprised almost everybody, including the authors.",
"The second approach is to make the first step absurdly small. Don't write the report. Open the document and type the title. Once we've begun, our attitude to the task tends to shift, and what looked like a mountain becomes a slightly irritating hill.",
"Finally, look at your surroundings. If your phone is on the desk, you're not relying on discipline, you're gambling. Put it in another room. In one experiment, merely having a phone within sight reduced concentration, even when it was switched off. As for me, I've promised my wife that the next talk will be ready a week early. She laughed for quite a long time."],
["Procrastination used to be seen as poor time ___","It has more to do with ___ than with time","Putting a task off provides immediate ___","Students who could ___ themselves delayed less","First step: open the document and type the ___","A phone within ___ reduces concentration"],
[["management"],["emotion"],["relief"],["forgive"],["title"],["sight"]]),
("The Trouble with Tourism","Una investigadora habla del exceso de turismo en ciudades históricas.","af_heart",
["When I tell people that I study tourism, they usually assume that I spend my life on beaches. In reality, I spend most of it in meetings with furious residents. My research looks at what happens to historic cities when the number of visitors grows faster than the city can adapt.",
"It's tempting to blame individual tourists, but that misses the point. The most damaging changes are almost invisible to visitors. First the bakery becomes a souvenir shop. Then the primary school closes, because families can no longer afford the rent. By the time anyone notices, the neighbourhood has turned into a kind of theatre, beautifully lit and completely empty after midnight.",
"Some cities have responded by charging an entrance fee. The evidence so far is mixed. Fees raise money, certainly, but they don't seem to reduce crowds, since the cost is tiny compared with the price of a flight. Limiting the number of cruise ships, by contrast, has had an immediate effect, although it's deeply unpopular with shopkeepers.",
"What interests me more is a small town in the north that tried something different. Rather than advertising its castle, it began promoting its winter festival. Visitors now arrive throughout the year instead of all at once in August, and local people told us that they feel like hosts again rather than obstacles.",
"There's a broader lesson here. The aim shouldn't be fewer tourists, but better distributed ones. That requires reliable data, and most councils simply don't have any. They count hotel beds, but they have no idea how many people arrive in the morning and leave before dinner, spending nothing but patience.",
"So the next time you travel, stay a little longer, eat where there's no menu in five languages, and, above all, greet the neighbours. It costs nothing, and you'd be amazed how rarely it happens."],
["First sign of change: the ___ becomes a souvenir shop","The primary school closes because of the high ___","Entrance fees don't seem to reduce ___","Limiting ___ ships had an immediate effect","A northern town promoted its winter ___","Most councils lack reliable ___"],
[["bakery"],["rent"],["crowds"],["cruise"],["festival"],["data"]]),
("The Invention of the Weekend","Un historiador explica de dónde viene el fin de semana.","bm_george",
["We tend to think of the weekend as something natural, like the seasons. In fact, it's a surprisingly recent invention, and for a long time a great many people were violently opposed to it.",
"Before the factories arrived, work followed the weather and the harvest. People worked extremely hard for some weeks and barely at all in others. The factory changed everything, because machines, unlike cows, are most profitable when they never stop. Suddenly, time itself had a price.",
"Workers had Sunday off for religious reasons, but many of them took Monday as well, without asking. The custom was known as Saint Monday, and it usually involved recovering from Sunday. Employers were in despair. Eventually, some of them offered a compromise. If the workers would turn up on Monday, sober, they could go home at lunchtime on Saturday.",
"The people who fought hardest for this arrangement were, curiously enough, the owners of theatres. They had realised that a free afternoon meant full seats. Football clubs reached the same conclusion, and that's why, to this day, matches traditionally begin at three o'clock on a Saturday.",
"The full two-day weekend came later still. One famous car manufacturer introduced it in the nineteen twenties, and it wasn't out of kindness. He argued that people who had no leisure would never need a car. Rested workers, he believed, would also become customers, and he was proved right within a few years.",
"Why does any of this matter? Because we're now arguing about a four-day week, and the objections are almost word for word the same. It will ruin the economy. Workers will only waste the time. Perhaps they will. But it's worth remembering that somebody once said precisely that about your Saturday morning, and I suspect you'd be rather reluctant to give it back."],
["Before factories, work followed the weather and the ___","The custom of missing work was known as Saint ___","Workers could leave at ___ on Saturday","Owners of ___ supported the free afternoon","The car manufacturer said people without ___ would not need a car","Today's debate is about a ___ week"],
[["harvest"],["Monday"],["lunchtime"],["theatres","theaters"],["leisure"],["four-day","four day","4-day","4 day"]]),
],
"C2":[
("In Praise of Boredom","Una ensayista defiende el aburrimiento en un programa de radio.","af_sarah",
["I'd like to say a few words in defence of something that has almost no defenders. I mean boredom, that grey, sticky feeling we now go to extraordinary lengths to avoid. There was a time when a train journey consisted largely of looking out of the window. These days, the slightest gap in our attention is plugged before we've even noticed it was there.",
"I'm not about to launch into a sermon on the evils of technology. I'm every bit as guilty as the next person. But I do think we've confused two things that ought to be kept apart, namely being occupied and being engaged. You can be occupied for an entire evening and have nothing whatsoever to show for it by breakfast.",
"Psychologists who study the wandering mind have found that people given a deliberately tedious task, such as copying out a telephone directory, subsequently come up with more original ideas than those who went straight to the creative exercise. It would seem that the mind, deprived of entertainment, starts to entertain itself, and in doing so it makes connections it would otherwise have missed.",
"That tallies with what artists have always claimed. A composer I once interviewed told me that his best work invariably came to him while he was peeling potatoes. He'd considered buying the frozen kind, he said, but he couldn't afford the loss of income.",
"Of course, there's boredom and there's boredom. The kind endured by someone trapped in a pointless job is not a source of inspiration, and it would be insulting to suggest otherwise. What I'm defending is a voluntary emptiness, a pause that you could fill, but choose not to.",
"Children, incidentally, are remarkably good at this if we let them be. The complaint that there's nothing to do is not an emergency. It's a threshold. Leave them alone for twenty minutes, and the sofa will have become a ship. Rush in with a screen, and you'll have rescued them from the most interesting part of their afternoon. So here is my modest proposal. Once a day, do nothing, badly, for ten minutes. You may find that you're better company than you thought."],
["The speaker contrasts being occupied with being ___","The tedious task: copying out a telephone ___","The composer's best ideas came while peeling ___","She is defending a ___ emptiness","For children, boredom is not an emergency but a ___","Her proposal: do nothing for ___ minutes a day"],
[["engaged"],["directory"],["potatoes"],["voluntary"],["threshold"],["ten","10"]]),
("The Museum of Failure","Un comisario de museo explica por qué colecciona fracasos.","am_michael",
["Most museums are monuments to success. Mine is devoted to the opposite. In our collection you'll find a perfume launched by a manufacturer of motorcycles, a coffee flavoured soda that managed to offend lovers of both, and a plastic bicycle that weighed more than the steel one it was meant to replace.",
"Visitors come expecting to laugh, and they do. But somewhere around the second room, the laughter tends to become a little uneasy, because it dawns on them that none of these things was created by fools. They were designed by clever, well paid people who had done their research. What they lacked, almost without exception, was anyone in the room prepared to say no.",
"That, if anything, is the thread running through the entire collection. When I trace a product back to its origins, I rarely find a shortage of ideas. What I find is a meeting at which several people had grave doubts, and each of them assumed they were the only one. The silence was then taken for agreement.",
"I should stress that I'm not romanticising failure. There's a fashionable notion that we ought to celebrate it, usually put about by people who can afford to. For a family that has sunk its savings into a restaurant, failure isn't a learning opportunity. It's a catastrophe. What deserves our attention isn't the failure itself, but the honesty with which it's examined afterwards.",
"In that respect, aviation puts the rest of us to shame. Pilots can report their own mistakes without fear of punishment, and those reports are shared across the industry. Flying has become astonishingly safe, not because pilots are infallible, but because their errors are treated as information. Hospitals have begun to follow suit, albeit slowly.",
"My favourite item, though, isn't a product at all. It's a letter from an engineer, dated three weeks before a launch, warning in the plainest possible terms that the thing would not work. Somebody had filed it under miscellaneous. I've hung it next to the exit, at eye level. I'd like it to be the last thing people read before they go back to their own meetings."],
["The perfume was launched by a maker of ___","The creators lacked anyone prepared to say ___","In meetings, ___ was taken for agreement","The industry he praises: ___","There, errors are treated as ___","His favourite item is a ___ from an engineer"],
[["motorcycles"],["no"],["silence","the silence"],["aviation"],["information"],["letter"]]),
("What Languages Leave Out","Una lingüista habla de lo que las lenguas obligan a decir.","bf_emma",
["It's often said that some languages have words which simply cannot be translated. It's a charming idea, and it sells a great many calendars, but I'm afraid it's nonsense. Anything can be translated if you're given enough room. What truly separates languages is not what they allow you to say, but what they oblige you to say.",
"Take a simple English sentence such as I had dinner with a friend. In a number of languages, that sentence is impossible, because the word for friend must reveal whether the friend was a man or a woman. The English speaker can be discreet, or evasive, without any effort at all. The French speaker has to work at it.",
"Other languages are stricter still. In certain parts of the Amazon, the verb must indicate how you came by your information. Did you see it yourself, did you hear it, or are you merely inferring it from the evidence? Leave that out, and you haven't been vague. You've made a grammatical mistake. I sometimes wonder what our newspapers would look like if they were held to the same standard.",
"Now, does any of this shape the way we think? Here we must tread carefully. The strong version of the claim, that we're prisoners of our mother tongue, was abandoned long ago, and rightly so. But there's mounting evidence for a more modest version. If your language requires you to attend to something, whether it's gender, direction or evidence, you get into the habit of noticing it, and habits leave traces.",
"There is a community in northern Australia whose language has no words for left and right. Everything is described by compass points. You might be told that there's an ant on your southern leg. To speak at all, you need to know at every moment which way you're facing, and even young children do so effortlessly, indoors and in the dark.",
"So when somebody asks me why we should bother to save a language with only fifty speakers, I don't talk about beauty, though I could. I say that each of them is an experiment that has been running for thousands of years, on what a human being might consider worth mentioning. It would be a pity to switch it off before we'd read the results."],
["Languages differ in what they ___ us to say","In some languages, the word for ___ shows whether it is a man or a woman","In parts of the Amazon, the ___ shows how you know something","The strong version said we are ___ of our mother tongue","In northern Australia, people use ___ points instead of left and right","She compares each language to an ___"],
[["oblige"],["friend"],["verb"],["prisoners"],["compass"],["experiment"]]),
]}
# nivel -> [tema, [(voz, texto)x4], [5 afirmaciones], [índice], [prueba]]
Q={
"A1":[
("Qué hacen el fin de semana",[("af_heart","On Saturday I get up late and have a big breakfast. Then I clean my room and wash my clothes. I don't like it, but I listen to music."),
("am_michael","I play football with my friends in the park every Sunday. We are not very good, but it is fun. After the game, we eat pizza together."),
("af_bella","My grandparents live near the sea. I visit them every weekend. My grandmother makes soup, and I walk on the beach with their dog."),
("am_puck","I work in a restaurant, so I am busy at the weekend. I start at eleven and finish at ten. My free day is Monday.")],
["I do sport with friends.","I work on Saturday and Sunday.","I go to the cinema.","I visit my family.","I do jobs at home."],[4,0,3,1],["Limpia su cuarto y lava su ropa.","Juega fútbol en el parque con sus amigos.","Visita a sus abuelos.","Trabaja en un restaurante los fines de semana."]),
("Cómo van al trabajo o al colegio",[("af_sarah","My school is very near my house. I walk there with my brother. It takes ten minutes. When it rains, we take an umbrella."),
("am_fenrir","I live in a village, and there isn't a bus. I drive to work every morning. My car is old and red, but I love it."),
("bf_emma","I go to work by train. I like it because I can read my book. The train is sometimes late, and my boss is not happy."),
("am_michael","I have a blue bicycle. I ride it to the office every day, also in winter. It is fast and good for my health.")],
["I travel by bike.","I go by car.","I take a taxi.","I go on foot.","I read on the way."],[3,1,4,0],["Camina con su hermano.","Maneja hasta el trabajo.","Lee su libro en el tren.","Va en bicicleta a la oficina."])],
"A2":[
("El mejor regalo que recibieron",[("am_puck","When I was ten, my uncle gave me an old guitar. I couldn't play it at first, and my parents hated the noise. Now I'm in a band, and I still use that guitar at every concert."),
("af_bella","My best present was a surprise trip. My husband told me we were going to the dentist, but he drove to the airport! We spent three days in Rome, and I didn't even have a toothbrush."),
("af_heart","My little brother made me a book of photos last year. He wrote something funny under each picture. It didn't cost much money, but I cried when I opened it. I look at it when I feel sad."),
("bm_george","For my sixtieth birthday, my children gave me a puppy. I said I didn't want a dog, because they are a lot of work. Now he sleeps on my bed, and we walk for an hour every morning.")],
["Someone made my present by hand.","I didn't want it at first, but now I love it.","I lost my present the next day.","My present helped me start a new activity.","My present took me to another country."],[3,4,0,1],["La guitarra lo llevó a tocar en una banda.","La llevaron de sorpresa a Roma.","Su hermano le hizo un libro de fotos.","No quería un perro y ahora duerme en su cama."]),
("Por qué aprenden inglés",[("af_sarah","I work in a hotel, and most of our guests come from other countries. I need to speak to them every day. My boss says that if my English gets better, I can work at the front desk next year."),
("am_michael","My daughter moved to Canada and married a man there. Now I have two grandchildren who don't speak Spanish very well. I want to talk to them without any help, so I study every night."),
("af_heart","I love video games, and I play online with people from all over the world. When I started, I didn't understand anything. My friends in the game teach me new words, but my teacher doesn't like some of them!"),
("am_fenrir","I want to study engineering at a university in the United States. To do that, I have to pass an English exam in June. I'm quite nervous, because the listening part is really difficult for me.")],
["I need it for my family.","I need it to pass a test.","I want to understand songs.","I want a better position at work.","I learned a lot by playing."],[3,0,4,1],["Quiere pasar a la recepción del hotel.","Quiere hablar con sus nietos.","Aprende jugando en línea.","Tiene que aprobar un examen en junio."])],
"B1":[
("Un cambio que hicieron en su vida",[("am_michael","I used to check my phone as soon as I woke up. One day I realised I'd spent forty minutes reading other people's arguments before I'd even had breakfast. So now the phone stays in the kitchen at night. I bought a cheap alarm clock, and honestly, my mornings are much calmer."),
("af_bella","I'd worked in the same bank for twelve years, and everybody thought I was happy. Then the bank closed our office, and I had to look for something else. I decided to train as a nurse. I earn less money, and I'm exhausted most evenings, but I finally feel useful."),
("am_puck","My doctor told me my blood pressure was too high, and that scared me. I didn't join a gym, because I knew I wouldn't go. Instead, I get off the bus three stops early and walk. It's only twenty minutes, but I've already lost six kilos."),
("af_sarah","We moved from the city to a village last spring because we couldn't afford a house with a garden. I was worried I'd be lonely. In fact, I know more people here than I ever did in the city, although I do miss being able to order food at midnight.")],
["I made the change because of my health.","I changed my job, and it was worth it.","I spend less time looking at a screen.","I regret my decision.","Living somewhere smaller has given me more friends."],[2,1,0,4],["Deja el celular en la cocina por la noche.","Pasó del banco a la enfermería y se siente útil.","El médico le habló de su presión alta.","En el pueblo conoce a más gente."]),
("Un viaje que salió mal",[("af_heart","We'd booked a lovely apartment online, right next to the beach, or so the photos said. When we got there, the address was a gas station! We'd paid a stranger four hundred dollars. In the end we slept in the car, and now I always read the comments before I pay."),
("am_fenrir","I got to the airport three hours early because I hate rushing. I had a coffee, read a bit, and fell asleep in a very comfortable chair. When I opened my eyes, the plane had gone. They'd called my name five times. My wife still tells that story at parties."),
("bf_emma","It was our first camping trip, and we were very proud of our new tent. Around two in the morning, the wind picked it up and carried it into a lake. We spent the rest of the night in the village pub, wearing the owner's clothes. We laughed so much, actually."),
("am_puck","I'd learned some Italian before the trip, so I ordered for everybody at the restaurant. I was sure I'd asked for chicken with mushrooms. What came was a plate of snails for each of us. Nobody was angry, but they don't let me order any more.")],
["I made a mistake with the language.","Bad weather ruined our plans.","I missed something because I was asleep.","Someone in our group got ill.","We were tricked."],[4,2,1,0],["Pagaron por un departamento que no existía.","Se quedó dormido y perdió el avión.","El viento se llevó la carpa a un lago.","Pidió caracoles sin querer."])],
"B2":[
("Trabajar desde casa",[("af_sarah","Everyone assumed I'd love it, because I'm quite shy. And I did, for about three months. Then I noticed that I hadn't spoken out loud to another adult for four days. I'd started having long conversations with the cat. I now rent a desk in a shared office twice a week. I barely talk to anyone there either, but just hearing people around me makes all the difference."),
("am_michael","For me, it comes down to the journey. I used to spend nearly three hours a day in traffic, listening to bad radio and getting angry with strangers. I've got that time back. I take my son to school, I've learned to cook properly, and I'm in a better mood. If they asked me to go back full time, I'd hand in my notice the same afternoon."),
("af_bella","The difficulty isn't the work, it's the stopping. In an office, people put on their coats and you know the day is over. At home, there's always one more message. I found myself answering emails in the bath. So now, at six o'clock, I shut the laptop in a drawer and walk round the block, as if I were coming home."),
("bm_george","I manage a team of fifteen, and I was convinced that people would do nothing all day unless I could see them. I'm slightly embarrassed about that now. We produce more than we used to, and fewer people are off sick. What I had to learn was to judge the results rather than the hours, which is how it should have been all along.")],
["I had to invent a way of ending the working day.","I was wrong about what would happen.","I would leave my job rather than return to the office.","I would like my colleagues to be more punctual.","I needed to have other people nearby."],[4,2,0,1],["Alquila un escritorio para oír gente alrededor.","Renunciaría si lo hicieran volver todos los días.","Guarda la laptop y da una vuelta a las seis.","Creía que nadie trabajaría y se equivocó."]),
("Un profesor que recuerdan",[("am_fenrir","Mr Hall taught chemistry, and he was terrifying. He never shouted, he just looked at you. But when my father lost his job, and I had to work in the evenings, he was the only one who noticed. He started leaving a sandwich on my desk before class, and he never said a word about it. I didn't thank him until twenty years later."),
("af_heart","She taught us history without a single textbook. One week we were peasants, the next we were running a bank in Florence. My parents complained that I wasn't learning any dates, and to be fair, I still don't know many. But I learned to ask who was telling the story, and why. I've been a journalist for fifteen years, and I use that every day."),
("am_puck","I was terrible at math, and I'd decided that it was simply how I was made. Then a young teacher arrived and handed back my test with no mark on it, just a note saying, not yet. Those two words annoyed me so much that I did the whole thing again. I'm not a mathematician, but I've never said I can't do something since."),
("bf_emma","Our music teacher was hopeless at keeping order. People threw paper, and somebody once climbed out of the window. But on Friday afternoons he'd close the door and play the piano, not for us, really, just for himself. The room went completely silent. I'd never seen an adult love anything that much, and I wanted to feel that way about something too.")],
["This teacher changed how I saw my own ability.","This teacher showed me what passion looks like.","This teacher helped me choose a university.","This teacher was kind without saying so.","This teacher taught me to question what I'm told."],[3,4,0,1],["Le dejaba un sándwich sin decir nada.","Aprendió a preguntar quién cuenta la historia.","La nota decía «not yet» y volvió a intentarlo.","Lo vio amar el piano de verdad."])],
"C1":[
("La inteligencia artificial en su trabajo",[("af_bella","I'm a translator, so I'm supposed to be horrified. And there are days when I am. But let's be honest about what has gone. It's the instruction manuals and the terms and conditions, work that paid the rent and slowly killed my soul. What's left is the difficult stuff, the jokes, the poetry, the contracts where one comma costs a million. I earn slightly less than I did, but for the first time in years I'm doing the job I trained for."),
("am_michael","What bothers me isn't that the machine makes mistakes. I make mistakes. What bothers me is that it's wrong with such confidence. Last month one of our junior lawyers handed me a beautifully written document that cited three cases, and none of them existed. He hadn't checked, because it sounded right. I've started telling new staff that fluent and true are two entirely different things, and that nobody will be impressed if they confuse them in court."),
("af_sarah","I teach fourteen year olds, and I wasted a whole term trying to catch them using it. It was exhausting, and it turned me into a police officer. Then I simply changed the question. Now I give them an essay written by the machine and ask them to tear it apart. They're merciless. They spot the empty phrases straight away, and, without quite noticing, they've begun to remove them from their own writing as well."),
("am_fenrir","I read medical scans for a living, and the software is excellent, better than I am at three in the morning, certainly. My worry is subtler than people expect. When it agrees with me, I feel reassured. When it doesn't, I look again. But what happens to the next generation, who will never have had to look without it? You can't develop an eye you've never been forced to use, and I'm not sure who will notice when it's gone.")],
["I fear that a skill may quietly disappear.","It has left me with the more interesting part of my work.","It has made my colleagues lazy and unfriendly.","I found a way to turn it into a useful exercise.","The danger is that it sounds convincing even when it's wrong."],[1,4,3,0],["Se quedó con lo difícil: chistes, poesía, contratos.","Citó tres casos inexistentes, muy bien escritos.","Pide a sus alumnos que critiquen el texto de la máquina.","Quien nunca mire sin ayuda no desarrollará el ojo."]),
("Una decisión difícil",[("am_puck","I was offered the job I'd wanted since college, in another country, with twice the salary. I had the contract on the table for a fortnight. In the end I turned it down, and it wasn't out of loyalty or fear, whatever my friends think. I just noticed that every time I imagined telling people about the job, I felt wonderful, and every time I imagined actually doing it on a wet Tuesday, I felt nothing at all. That seemed worth listening to."),
("af_heart","We'd run the restaurant for nineteen years, and closing it felt like a death in the family. What pushed us wasn't the money, though heaven knows there wasn't much of it. It was our daughter, who was nine at the time. She'd drawn a picture of the family for school, and I wasn't in it. The teacher had asked her why, and she'd said, quite cheerfully, mom's at work. We put up the sign the following week."),
("bm_george","I'd found a serious error in our accounts, and it had been made by the man who had trained me. I could have mentioned it to him quietly, and perhaps I should have. Instead, I went straight to the board, because I was afraid that otherwise I'd be talked out of it. He lost his position. I was right, and I'd do the same again, but I've never managed to feel proud of it, and I don't suppose I'm meant to."),
("af_sarah","Everyone tells you to follow your instinct. Well, my instinct was to say yes, buy the house, and I'm eternally grateful that my sister is an accountant. She made me write down every single cost in a spreadsheet, and then she asked me to read the total out loud. I couldn't get to the end of the sentence. We're still renting. I still look at that house online now and then, the way you'd look up someone you once dated.")],
["Someone else's caution saved me from a mistake.","A child's innocent remark decided it for me.","I did the right thing, but it still troubles me.","I realised I liked the idea more than the reality.","I let other people decide, and I resent it."],[3,1,2,0],["Le gustaba contarlo, no imaginarse haciéndolo.","Su hija no la dibujó en la familia.","Denunció el error y nunca se sintió orgulloso.","Su hermana le hizo sumar los costos."])],
"C2":[
("El valor de la amistad",[("af_heart","People speak of drifting apart as though it were a kind of weather, something that simply happens to you. I don't buy it. In my experience, friendships are neglected, not lost, and we'd rather blame the current than admit we stopped rowing. I say this as a serial offender. I once let six years go by over a phone call I kept meaning to return. When I finally called, she picked up and said, you took your time. That was the whole of my punishment, and it was more than enough."),
("am_michael","There's a cult of honesty among friends that I find faintly sinister. Tell me the truth, they say, I can take it. Well, frankly, most of the time nobody has asked, and what's being served up as truth is merely irritation in its Sunday clothes. The friends I treasure are the ones who've noticed all my faults, quite accurately, and have had the good manners to keep the list to themselves. If I'm about to walk off a cliff, by all means shout. Otherwise, pass the wine."),
("bf_emma","I lost my husband in the spring, and I learned something rather uncomfortable about the people around me. Those from whom I'd expected the most sent beautiful letters and vanished. And a woman I scarcely knew, a neighbour with whom I'd only ever discussed dustbins, turned up every Thursday with a dreadful casserole and sat there, saying nothing remotely wise. I've come to think that presence is a talent, and it's by no means distributed according to eloquence, or indeed to affection."),
("am_fenrir","It's fashionable to sneer at friendships that exist mainly on a screen, and I used to do precisely that. Then my son, who's seventeen and hardly says a word at dinner, was taken to the hospital, and within the hour there were messages from four continents, from kids he'd never once been in a room with. One of them stayed awake all night, his time, just to keep him company. I had to revise my opinion on the spot. Whatever that was, it wasn't an imitation of anything.")],
["I've been forced to abandon a prejudice.","Tact matters more to me than frankness.","Friendship ought to be based on shared opinions.","We should own up to our part in losing touch.","Support came from an unlikely source."],[3,1,4,0],["Las amistades se descuidan; no «se pierden».","Prefiere a quien calla la lista de sus defectos.","Quien la acompañó fue una vecina casi desconocida.","Tuvo que cambiar de opinión sobre los amigos en línea."]),
("El éxito y la suerte",[("am_puck","I made a great deal of money before I was thirty, and I'm invited to explain how I did it, usually to rooms full of people who'd like to do the same. I tell them about discipline and early mornings, because that's what they've paid to hear. What I don't mention is that two dozen of us had more or less the same idea that year, and that my rivals ran out of cash a month before a certain investor missed his flight and sat down next to me. It rather spoils the slides."),
("af_bella","I bristle when someone tells me I've been lucky. I know they mean it kindly. But I've been turned down for that role, in one form or another, forty one times. I've slept in bus stations. Nobody remarks on your luck when you're wiping tables with your lines taped to the coffee machine. Of course chance came into it in the end. It generally does. I'd merely point out that it had to come and find me, and I'd made very sure that I was in."),
("bm_george","My father was a miner, and I became a judge, so I'm regularly wheeled out as proof that the system works. I've grown weary of it. There were thirty boys in my class, and at least five were brighter than I was. One of them mended my car last week. We talked about Virgil. If your ladder will only ever bear the weight of a single climber, you've no business calling it a staircase, and I'd be obliged if people would stop using my face to advertise it."),
("af_sarah","I've come to distrust the word success altogether, chiefly because it's a noun. It suggests a place where you arrive and unpack. I won a rather grand prize for my second novel, and I can tell you exactly how long the glow lasted, eleven days. On the twelfth I sat down in front of a blank page, and it hadn't heard about the prize. That was oddly comforting, once I'd got over the insult. The work doesn't care who you are, and there's a kind of freedom in that.")],
["The satisfaction it brings is short lived, and that may be a good thing.","I refuse to be used as evidence for a comfortable story.","I'd rather have been successful in another field.","The version I give in public leaves out something crucial.","Calling it luck overlooks years of persistence."],[3,4,1,0],["No cuenta que fue una casualidad con un inversionista.","La rechazaron 41 veces antes de lograrlo.","No quiere ser la prueba de que el sistema funciona.","El brillo duró once días y la página en blanco la liberó."])],
}
# frase | traducción | EE. UU. | Reino Unido | nota
X="""
a glass of water|un vaso de agua|a glas ov WÓ-rer|a glaas ov WÓO-te|En EE. UU. la t entre vocales suena como una r suave; en Reino Unido se oye la t y no la r final.
my schedule|mi horario|mai SKÉ-dyul|mai SHÉ-diul|Empieza con «sk» en EE. UU. y, muchas veces, con «sh» en Reino Unido.
I can't do it.|No puedo hacerlo.|ai KANT du it|ai KAANT du it|En EE. UU. es la «a» de «cat»; en Reino Unido, una «a» larga y profunda.
tomato soup|sopa de tomate|to-MÉI-rou sup|te-MÁA-tou sup|«méi» en EE. UU. y «máa» en Reino Unido.
It's getting better.|Está mejorando.|its GUÉ-rin BÉ-rer|its GUÉ-ting BÉ-te|Dos t que suenan como r suave en EE. UU.; en Reino Unido, dos t claras.
Park the car there.|Estaciona el carro allá.|park de KAR der|paak de KAA de|En Reino Unido la r solo se dice si después viene una vocal.
privacy|privacidad|PRÁI-ve-si|PRÍ-ve-si|«ái» en EE. UU. e «i» corta en Reino Unido.
an advertisement|un anuncio|an AD-ver-táis-ment|an ad-VÉR-tis-ment|Cambia la sílaba fuerte: -TAIS- en EE. UU. y -VER- en Reino Unido.
in the garage|en la cochera|in de ga-RÁSH|in de GÁ-rish|La fuerza va al final en EE. UU. y al principio en Reino Unido.
a vitamin|una vitamina|a VÁI-ra-min|a VÍ-ta-min|«vái» en EE. UU. y «ví» en Reino Unido.
the laboratory|el laboratorio|de LÁ-bra-to-ri|de la-BÓ-ra-tri|Cambia la sílaba fuerte y se comen vocales distintas.
What a leisure centre!|¡Qué centro de ocio!|uára LÍI-sher sén-ter|uóta LÉ-she sén-te|«líi» en EE. UU. y «lé» en Reino Unido.
a hot dog|un hot dog|a JAT dog|a JOT dog|La «o» corta suena casi «a» en EE. UU. y «o» en Reino Unido.
I have a new job.|Tengo un trabajo nuevo.|ai jav a NU dyab|ai jav a NIU dyob|«new» es «nu» en EE. UU. y «niu» en Reino Unido.
after the bath|después del baño|ÁF-ter de BATH|ÁAF-te de BAATH|En after, bath, ask o class, la «a» es corta en EE. UU. y larga en Reino Unido.
on Tuesday|el martes|on TÚUZ-dei|on CHÚUZ-dei|En Reino Unido «Tue» suena casi como «chu».
a mobile phone|un celular|a MÓU-bol fóun|a MÓU-bail fóun|«mobile» termina en «-bol» en EE. UU. y en «-bail» en Reino Unido.
the missile test|la prueba del misil|de MÍ-sol test|de MÍ-sail test|Como «mobile»: -ile suena distinto.
herbs and basil|hierbas y albahaca|ERBS and BÉI-sol|JERBS and BÁ-sol|En EE. UU. la h de «herbs» no se dice.
Go straight and take the route.|Sigue recto y toma la ruta.|gou stréit an teik de RÁUT|gou stréit an teik de RÚUT|«route» suele ser «ráut» en EE. UU. y «rúut» en Reino Unido.
the letter Z|la letra zeta|de LÉ-rer ZII|de LÉ-te ZED|La zeta se llama «zi» en EE. UU. y «zed» en Reino Unido.
twenty-two|veintidós|TUÉ-ni tu|TUÉN-ti tu|En EE. UU. la t de «twenty» suele desaparecer.
a data plan|un plan de datos|a DÉI-ra plan|a DÉI-ta plan|La t suena como r suave en EE. UU.
our summer holiday|nuestras vacaciones de verano|aur SÁ-mer JÁ-li-dei|áue SÁ-me JÓ-li-dei|La r final y la «o» cambian de un país a otro.
"""
# ---- más actividades por nivel (mas/notas.py y mas/quien.py): siempre al final, el progreso va por posición
import pathlib as _p
for _f,_d,_k in(('notas','N',N),('quien','Q',Q)):
    _g=_p.Path(__file__).resolve().parent/'mas'/(_f+'.py')
    if _g.exists():
        _e={};exec(compile(_g.read_text(encoding='utf-8'),str(_g),'exec'),_e)
        for _l,_v in _e[_d].items():_k[_l]=list(_k[_l])+list(_v)

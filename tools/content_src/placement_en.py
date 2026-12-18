import json
def M(q,o,e,t,pid=None):return dict(ty='mc',q=q,o=o,e=e,t=t,**({'pid':pid} if pid else {}))
def C(q,a,e,t):return dict(ty='cl',q=q,a=a,e=e,t=t)
def W(q,base,a,e):return dict(ty='wf',q=q,key=base,a=a,e=e,t='Formación de palabras')
def K(orig,gap,key,a,e):return dict(ty='kt',q=orig,gap=gap,key=key,a=a,e=e,t='Transformaciones (key word)')
P={}
R={}
R['A1']=[
 M('My brother ___ in a bank.',['works','work','working','is work'],'Tercera persona singular (he/she/it) en presente simple lleva -s: works.','Presente simple'),
 M('There ___ two books on the table.',['are','is','be','has'],'Con plural se usa "there are".','There is / there are'),
 M('What time ___ you get up?',['do','does','are','is'],'Pregunta en presente simple con you: do.','Presente simple'),
 M('They ___ from Spain.',['are','is','am','be'],'They + are.','Verbo to be'),
 C('She lives ____ London.',['in'],'Ciudad: in.','Preposiciones'),
 C('I have ____ brother and two sisters.',['one','a'],'Un hermano: one / a.','Artículos'),
 M('How does Tom go to school?',['By bus.','On foot.','By car.','By bike.'],'El texto dice: "he goes to school by bus".','Comprensión lectora','a1'),
 M('Who does Tom play football with?',['His friends.','His sister.','His father.','His teacher.'],'"plays after school with his friends".','Comprensión lectora','a1'),
 M('Where does the family eat on Sundays?',["At his grandmother's house.",'At a restaurant.','At school.','At home.'],'"On Sundays, the family eats lunch at his grandmother\'s house".','Comprensión lectora','a1'),
]
P['a1']=('Tom is twelve. He lives in a small house with his mother, father and sister. Every morning he goes to school by bus. He likes football and plays after school with his friends. On Sundays, the family eats lunch at his grandmother\'s house.')
R['A2']=[
 M('I ___ to the cinema last night.',['went','go','goed','was go'],'Pasado simple irregular de go: went.','Pasado simple'),
 M('She is ___ than her sister.',['taller','more tall','tallest','the taller'],'Comparativo corto: taller than.','Comparativos'),
 M('If it rains tomorrow, we ___ at home.',['will stay','stay would','would stay','stayed'],'Primer condicional: if + presente, will + verbo.','Condicionales'),
 M("I've lived here ___ 2019.",['since','for','from','during'],'Since + punto en el tiempo (2019).','Present perfect'),
 C('He is afraid ____ dogs.',['of'],'afraid of.','Preposiciones'),
 C('How ____ water do you drink every day?',['much'],'water es incontable: how much.','Cuantificadores'),
 W('She is a very ____ driver.','CARE',['careful'],'care → careful (adjetivo).'),
 M("Why didn't Maria go to the party?",['She was ill.','She was busy.','She was away.','She forgot.'],'"I wasn\'t feeling well, so I stayed in bed".','Comprensión lectora','a2'),
 M('What did Maria do on Sunday?',['She walked with her dog.','She stayed in bed.','She visited cousins.','She cooked lunch.'],'"I went for a walk by the river with my dog".','Comprensión lectora','a2'),
 M('When could Maria have lunch with Anna?',['On the 24th.','Next weekend.','On Saturday.','On Sunday.'],'Next weekend she visits cousins; "I\'m free on the 24th".','Comprensión lectora','a2'),
]
P['a2']=("Hi Anna, Sorry I couldn't come to your party on Saturday. I wasn't feeling well, so I stayed in bed all day. On Sunday I felt better, so I went for a walk by the river with my dog. Next weekend, I'm going to visit my cousins in Bristol, but I'm free on the 24th. Would you like to have lunch together? Love, Maria")
R['B1']=[
 M('I wish I ___ more free time.',['had','have','would have','has had'],'Wish + pasado simple para situaciones presentes irreales.','Wish / condicionales'),
 M('He said he ___ me the next day.',['would call','will call','is calling','has called'],'Estilo indirecto: will → would.','Estilo indirecto'),
 M('The report ___ by Friday.',['must be finished','must finish','must be finish','must finished'],'Pasiva con modal: must be + participio.','Pasiva'),
 M("I'm not used ___ up so early.",['to getting','to get','get','for getting'],'be used to + -ing.','Be used to'),
 C('She suggested ____ a taxi.',['taking'],'suggest + -ing.','Verbos + -ing'),
 C('We went for a walk ____ the heavy rain.',['despite'],'despite + sustantivo (= in spite of).','Linkers'),
 W('The film was so ____ that I fell asleep.','BORE',['boring'],'Adjetivo -ing para la cosa que causa el efecto.'),
 W('His ____ to the news surprised everyone.','REACT',['reaction'],'react → reaction (sustantivo).'),
 K('Mary started working here three years ago.','Mary has ____ three years.','WORKED',['worked here for','been working here for'],'Present perfect + for + periodo.'),
 M('Why was the library going to close?',['Repairs would cost too much.','Nobody wanted to work there.','The books were old.','The council needed the land.'],'"repairs would cost more than the building was worth".','Comprensión lectora','b1'),
 M('What have the volunteers offered to do?',['Run a smaller library.','Pay for repairs.','Buy a new building.','Sell the old books.'],'"run a smaller library from the old post office".','Comprensión lectora','b1'),
 M('What condition has the council set?',['Raise £20,000 by June.','Find a new building.','Open on Sundays.','Collect 1,000 books.'],'"only if the volunteers can raise £20,000 ... by the end of June".','Comprensión lectora','b1'),
]
P['b1']=("When the city library announced it would close its doors in March, many residents were shocked. Opened in 1952, the building had been losing visitors for years, and the council said repairs would cost more than the building was worth. However, a group of volunteers has now offered to run a smaller library from the old post office, using donated books. The council has agreed to the plan, but only if the volunteers can raise £20,000 for new shelves and computers by the end of June.")
R['B2']=[
 M('The launch has been ___ until next year because of technical problems.',['put off','put out','put down','put away'],'put off = posponer.','Phrasal verbs'),
 M('She takes ___ her mother; they have the same smile.',['after','over','off','up'],'take after = parecerse a (un familiar).','Phrasal verbs'),
 M('He insisted ___ paying for the meal.',['on','for','to','at'],'insist on + -ing.','Preposiciones dependientes'),
 M('Not only ___ late, but he also forgot the documents.',['was he','he was','did he','he did'],'Inversión tras "not only" al inicio: was he.','Inversión'),
 M('If I ___ about the traffic, I would have left earlier.',['had known','knew','have known','would know'],'Tercer condicional: if + past perfect, would have + participio.','Condicionales'),
 C("I'd rather you ____ smoke in here.",["didn't","did not"],'would rather + sujeto + pasado simple.','Would rather'),
 C("It's high time we ____ a decision.",['made','took'],'It\'s high time + pasado simple.','It\'s time'),
 W('The company has made a ____ effort to reduce waste.','CONSIDER',['considerable'],'consider → considerable (adjetivo).'),
 W('She was ____ to find her keys.','ABLE',['unable'],'Prefijo negativo un-: unable.'),
 K('I regret not studying harder at school.','I wish ____ harder at school.','STUDIED',['i had studied'],'Wish + past perfect para lamentar el pasado.'),
 K('People say that the manager is very strict.','The manager ____ very strict.','SAID',['is said to be'],'Pasiva impersonal: is said to be.'),
 M('According to the text, why have many employers relaxed their rules?',['They struggled to attract and keep staff.','Productivity had fallen sharply.','Staff demanded higher salaries.','Offices had become too expensive.'],'El texto indica que las reglas rígidas dificultan reclutar y retener personal; la productividad "has changed little".','Comprensión lectora','b2'),
 M('What do studies suggest about productivity?',['It has barely changed.','It has increased a lot.','It has dropped.','It varies by country.'],'"productivity, which studies suggest has changed little".','Comprensión lectora','b2'),
 M('"Something intangible has been lost" refers to…',['spontaneous informal exchanges','office equipment','company profits','older employees'],'Se explica: "chance conversations by the coffee machine".','Comprensión lectora','b2'),
 M("The writer's attitude to remote work is…",['balanced, noting both gains and losses','strongly in favour','openly critical','completely neutral and uninterested'],'Menciona beneficios y también lo que se perdió.','Comprensión lectora','b2'),
]
P['b2']=("Few people expected the shift to remote working to last. Yet several years on, many employers who insisted that staff return to the office have quietly softened their stance. The reason is rarely productivity, which studies suggest has changed little. Rather, companies have discovered that rigid attendance rules make it harder to recruit and keep talented people, many of whom would simply move to a rival offering flexibility. Some managers admit, though, that something intangible has been lost: the chance conversations by the coffee machine from which new ideas sometimes emerge.")
R['C1']=[
 M('Had it not been for his help, we ___ failed.',['would have','will have','would','had'],'Condicional invertido: Had it not been for…, would have + participio.','Condicionales invertidos'),
 M("The CEO, ___ resignation was announced yesterday, will be replaced soon.",['whose','who','which','of whom'],'Posesivo en oración de relativo: whose.','Relativos'),
 M('He was ___ to the idea of working at weekends.',['averse','adverse','aversion','avert'],'averse to = reacio a.','Vocabulario'),
 M('She was ___ to make a speech after the meal.',['called upon','called for','called out','called off'],'be called upon to do = ser invitado a hacer algo.','Phrasal verbs'),
 M('Little ___ that the plan would fail.',['did they realise','they realised','they did realise','realised they'],'Inversión tras adverbio negativo (little): did they realise.','Inversión'),
 C('____ no circumstances should you open this door.',['under'],'Under no circumstances + inversión.','Inversión'),
 C('He is ____ more to blame than she is.',['no'],'no more … than = igual de (poco) … que.','Estructuras comparativas'),
 W('The ____ of the new system took longer than expected.','IMPLEMENT',['implementation'],'implement → implementation.'),
 W('It was a ____ decision that he soon regretted.','HASTE',['hasty'],'haste → hasty (cambia -e por -y).'),
 W('Her ____ to the cause was never in doubt.','COMMIT',['commitment'],'commit → commitment.'),
 K('It was only when I got home that I realised I had lost my keys.','Not until I got home ____ I had lost my keys.','REALISE',['did i realise'],'Not until + inversión.'),
 K('I would have gone if you had asked me.','Had ____ me, I would have gone.','ASKED',['you asked'],'Tercer condicional invertido.'),
 M("What is the author's main point?",['More information does not guarantee better decisions.','Experts should ignore all data.','Intuition is always unreliable.','Confidence improves accuracy.'],'El texto dice que más datos aumentan la confianza pero no la exactitud.','Comprensión lectora','c1'),
 M('"paints a less flattering picture" suggests the research…',['is less favourable to the common belief','is badly presented','flatters the experts','is incomplete'],'Se refiere a que los resultados contradicen la creencia común.','Comprensión lectora','c1'),
 M('Extra detail can "dilute the few variables that genuinely matter" means it…',['reduces the impact of the important factors','removes every variable','makes data more accurate','clarifies the main signal'],'Los datos irrelevantes oscurecen los factores clave.','Comprensión lectora','c1'),
 M('Experienced professionals decide "intuitively" because they…',['have learned which cues to ignore','avoid any data','guess better than novices','trust confidence over facts'],'La frase final lo explica: la experiencia enseña a qué señales atender.','Comprensión lectora','c1'),
]
P['c1']=("It is tempting to assume that the more information a decision-maker has, the better the decision will be. Research on expert judgement, however, paints a less flattering picture. Beyond a certain point, additional data tends to boost confidence without improving accuracy, leaving people more certain but no more correct. Worse still, the extra detail can dilute the few variables that genuinely matter, as irrelevant facts crowd out the signal. This is not an argument for ignorance; rather, it suggests that the skill lies in knowing what to disregard. Seasoned professionals often seem to decide 'intuitively' precisely because years of experience have taught them which cues deserve attention.")
PF=r"(?:been|done|gone|made|had|got|met|read|run|found|bought|taught|thought|known|seen|come|become|given|taken|written|spoken|eaten|begun|driven|forgotten|lost|left|kept|told|felt|heard|built|paid|sent|put|set|won|\w+ed)"
PP=r"\b(?:have|has|'ve|’ve|(?:he|she|it)'s)\s+(?:(?:never|already|just|ever|not|also|recently|always)\s+)?"+PF+r"\b"
PART=r"(?:\w+ed|been|done|gone|made|had|got|met|read|run|found|bought|taught|thought|known|seen|come|become|lost|left|kept|told|felt|heard|built|paid|sent|put|set|won|taken|given|written)"
THIRD=r"\bif\b[^.?!]{0,90}?\bhad\s+(?:not\s+|never\s+)?"+PART+r"\b[^.?!]{0,90}?\bwould(?:n't| not)?\s+have\s+\w+|\bwould(?:n't| not)?\s+have\s+\w+[^.?!]{0,90}?\bif\b[^.?!]{0,60}?\bhad\s+(?:not\s+|never\s+)?"+PART+r"\b"
SECOND=r"\bif\b[^.?!]{0,70}?\b(?:were|was|had|knew|could|did|went|lived|won|\w+ed)\b[^.?!]{0,70}?\bwould(?:n't)?\s+\w+"
PASS=r"\b(?:is|are|was|were|been|be|being)\s+(?:\w+ly\s+)?(?:\w+ed|made|built|taken|given|seen|known|done|written|held|found|chosen|sold|paid|left|kept|shown|driven)\b"
PAST=r"\b(?:\w+ed|went|saw|had|was|were|did|made|took|got|ate|met|bought|came|gave|found|told|felt|left|ran|drove|wrote|read)\b"
INV=r"\b(?:not only|never|rarely|seldom|hardly|scarcely|no sooner|little|only when|under no circumstances|not until)\s+(?:\w+\s+)?(?:do|does|did|had|have|has|was|were|is|are|can|could|will|would)\s+\w+"
REL=r"\b(?:whose|which|whom|where)\b"
HEDGE=r"\b(?:arguably|it could be argued|tend(?:s)? to|seems? to|appears? to|may well|to some extent|it is likely|to a certain extent)\b"
COMP=r"\b\w+er than\b|\bmore \w+ than\b|\bless \w+ than\b"
W_={}
LST={'A1':[],'A2':[],'B1':[],'B2':[2],'C1':[2],'C2':[2]}
W_['A1']=dict(title='About you',prompt='Write about yourself and your family. (Escribe sobre ti y tu familia.)',min=25,reqs=[
 dict(id='wc',ty='wc',n=25,l='Al menos 25 palabras',tip='Escribe frases cortas: "My name is Ana. I am 20. I live in Lima."'),
 dict(id='be',ty='re',re=r"\b(?:i am|i'm|my name is)\b",n=1,l='Usa "I am" o "My name is"',tip='Ej.: My name is Carlos. I am 25.'),
 dict(id='hv',ty='re',re=r"\b(?:have|has)\b",n=1,l='Usa "have" o "has" una vez',tip='Ej.: I have two sisters. My brother has a car.'),
 dict(id='lk',ty='re',re=r"\b(?:like|likes|live|lives|love|loves)\b",n=2,l='Usa "like" o "live" (2 veces)',tip='Ej.: I live in Lima. I like music. (cuenta cada uso)'),
 dict(id='cn',ty='re',re=r"\b(?:and|but)\b",n=1,l='Une ideas con "and" o "but"',tip='Ej.: I like football and my sister likes tennis.')])
W_['A2']=dict(title='Email to a friend',prompt='Write an email to a friend about your last weekend. (Escribe un email a un amigo sobre tu último fin de semana.)',min=50,reqs=[
 dict(id='wc',ty='wc',n=50,l='Al menos 50 palabras',tip='Cuenta qué hiciste el sábado y el domingo.'),
 dict(id='ps',ty='re',re=PAST,n=4,l='Al menos 4 verbos en pasado',tip='Pasado: went, saw, played, visited, was, had… Ej.: On Saturday I went to the park.'),
 dict(id='tm',ty='re',re=r"\b(?:yesterday|last (?:night|week|weekend|saturday|sunday)|on (?:saturday|sunday)|in the (?:morning|afternoon|evening)|then|after that)\b",n=2,l='2 expresiones de tiempo',tip='Ej.: On Saturday…, in the afternoon…, then…, last weekend…'),
 dict(id='bc',ty='re',re=r"\b(?:because|but|so)\b",n=1,l='Usa because, but o so',tip='Ej.: I stayed at home because it rained.'),
 dict(id='qm',ty='re',re=r"\?",n=1,l='Haz al menos una pregunta',tip='Ej.: What did you do last weekend?')])
W_['B1']=dict(title='A place I would like to visit',prompt='Write about a place you would like to visit and why. (Escribe sobre un lugar que te gustaría visitar y por qué.)',min=80,reqs=[
 dict(id='wc',ty='wc',n=80,l='Al menos 80 palabras',tip='Describe el lugar, qué harías allí y por qué.'),
 dict(id='pp',ty='re',re=PP,n=1,l='Present perfect al menos 1 vez',tip='have/has + participio. Ej.: I have never been to Japan.'),
 dict(id='wd',ty='re',re=r"\bwould\b|'d (?:like|love|visit|go|see)",n=2,l='Usa "would" 2 veces',tip='Ej.: I would like to see the mountains. I would take many photos.'),
 dict(id='lk',ty='words',w=['however','although','because','so that','but','while','as well as','also','therefore'],n=2,l='2 conectores distintos',tip='however, although, because, while, therefore…'),
 dict(id='cp',ty='re',re=COMP,n=1,l='Un comparativo (… than)',tip='Ej.: It is cheaper than Europe. / more interesting than my city.'),
 dict(id='pr',ty='par',n=2,l='2 párrafos (deja una línea en blanco)',tip='Párrafo 1: el lugar. Párrafo 2: por qué y qué harías.')])
W_['B2']=dict(title='Essay: cars in city centres',prompt='Some people think cars should be banned from city centres. Write an essay giving your opinion. (Escribe un ensayo con tu opinión.)',min=140,reqs=[
 dict(id='wc',ty='wc',n=140,l='Al menos 140 palabras',tip='Estructura: introducción, 2 ideas con ejemplos, conclusión.'),
 dict(id='c3',ty='re',re=THIRD,n=1,l='Tercer condicional (1 vez)',tip='If + had + participio, would have + participio. Ej.: If cities had banned cars earlier, the air would have been cleaner.'),
 dict(id='pp',ty='re',re=PP,n=2,l='Present perfect (2 veces)',tip='Ej.: Pollution has increased. Cities have introduced new rules.'),
 dict(id='pv',ty='re',re=PASS,n=1,l='Una oración pasiva',tip='be + participio. Ej.: Many streets are used by pedestrians.'),
 dict(id='lk',ty='words',w=['however','although','moreover','in addition','on the other hand','nevertheless','consequently','whereas','despite','in conclusion','therefore','furthermore'],n=3,l='3 conectores distintos',tip='however, moreover, on the other hand, in conclusion, therefore…'),
 dict(id='vc',ty='words',w=['pollut','traffic','public transport','environment','congest','emission','pedestrian','commut'],n=3,l='3 palabras del tema',tip='pollution, traffic, public transport, environment, congestion, emissions, pedestrians, commuters.'),
 dict(id='pr',ty='par',n=3,l='3 párrafos',tip='Separa con una línea en blanco: intro, desarrollo, conclusión.')])
W_['C1']=dict(title='Essay: technology and meaning',prompt='"Technology makes our lives more convenient, but less meaningful." Discuss. (Escribe un ensayo argumentado.)',min=200,reqs=[
 dict(id='wc',ty='wc',n=200,l='Al menos 200 palabras',tip='Desarrolla dos puntos de vista antes de tu conclusión.'),
 dict(id='inv',ty='re',re=INV,n=1,l='Una inversión',tip='Not only does…, Rarely do we…, Never have people… Ej.: Rarely do we stop to think about what we lose.'),
 dict(id='c3',ty='re',re=THIRD+"|\\bhad it not been for\\b|\\bwere it not for\\b|"+SECOND,n=1,l='Un condicional elaborado',tip='Had it not been for smartphones, we would have talked more. / If we spent less time online, we would sleep better.'),
 dict(id='pv',ty='re',re=PASS,n=2,l='2 oraciones pasivas',tip='Ej.: Many jobs have been replaced. Decisions are being made by algorithms.'),
 dict(id='rl',ty='re',re=REL,n=2,l='2 oraciones de relativo (whose, which, where)',tip='Ej.: Social media, which was meant to unite us, can isolate us.'),
 dict(id='lk',ty='words',w=['nonetheless','notwithstanding','whereas','albeit','that said','in contrast','consequently','moreover','furthermore','nevertheless','thus','on balance','by contrast'],n=4,l='4 conectores avanzados distintos',tip='nonetheless, whereas, albeit, that said, furthermore, on balance…'),
 dict(id='hd',ty='re',re=HEDGE,n=1,l='Un matiz (hedging)',tip='arguably, it could be argued that, tends to, seems to…'),
 dict(id='pr',ty='par',n=4,l='4 párrafos',tip='Intro, punto a favor, punto en contra, conclusión.'),
 dict(id='uq',ty='uniq',n=0.5,l='Vocabulario variado (no repetir lo mismo)',tip='Evita repetir las mismas palabras; usa sinónimos.')])

# ---- ampliaciones v2: más escritura de palabras desde B1, textos con huecos, C2 ----
def G(q,a,e,pid,t='Texto con huecos (open cloze)'):return dict(ty='cl',q=q,a=a,e=e,t=t,pid=pid)
P['g_b1']="Last summer I decided to learn (1) ______ cook. My mother has always been a great cook, (2) ______ I asked her to teach me. At first I made lots of mistakes; I burnt the rice and (3) ______ too much salt in the soup. However, I didn't give up, and now I can prepare dinner for the (4) ______ family. I have cooked dinner every weekend (5) ______ July."
R['B1']+=[G('Hueco 1',['to'],'learn + to + verbo.','g_b1'),G('Hueco 2',['so'],'Resultado: so.','g_b1'),G('Hueco 3',['put','added'],'put/add salt.','g_b1'),G('Hueco 4',['whole','entire'],'the whole family.','g_b1'),G('Hueco 5',['since'],'since + punto en el tiempo.','g_b1'),
 W('The hotel staff were extremely ____.','HELP',['helpful'],'help → helpful.')]
P['g_b2']="Many people believe that learning a language is easier for children, (1) ______ this is not always true. Adults often have (2) ______ advantage of better study habits. (3) ______ spite of this, most adults give up before reaching fluency, mainly (4) ______ they expect results too quickly. Experts suggest that regular short sessions are far more effective (5) ______ occasional long ones."
R['B2']+=[G('Hueco 1',['but','yet'],'Contraste: but.','g_b2'),G('Hueco 2',['an','the'],'an advantage.','g_b2'),G('Hueco 3',['in'],'in spite of.','g_b2'),G('Hueco 4',['because'],'mainly because.','g_b2'),G('Hueco 5',['than'],'more effective than.','g_b2'),
 W('There has been a ____ increase in prices.','DRAMA',['dramatic'],'drama → dramatic.'),
 K("'Don't touch the wire!' she said to him.",'She warned him ____ the wire.','NOT',['not to touch'],'warn someone not to do.'),
 C('I am looking forward ____ you next week.',['to seeing','to meeting'],'look forward to + -ing.','Preposiciones + -ing')]
P['g_c1']="Rarely (1) ______ a technological breakthrough bring only benefits. Take social media: (2) ______ it has connected billions, it has also been blamed for a rise in anxiety. Critics argue that platforms are designed to hold users' attention, (3) ______ the cost of their wellbeing. Whether regulation can solve this remains to be (4) ______, given that tech companies have considerable influence (5) ______ lawmakers."
R['C1']+=[G('Hueco 1',['does'],'Rarely + inversión: does a breakthrough bring.','g_c1'),G('Hueco 2',['while','although','whilst','though'],'Contraste: while / although.','g_c1'),G('Hueco 3',['at'],'at the cost of.','g_c1'),G('Hueco 4',['seen'],'remains to be seen.','g_c1'),G('Hueco 5',['over'],'influence over.','g_c1'),
 C('She spoke ____ if she had been there herself.',['as'],'as if.','Conectores'),
 W('The two sides reached a ____ agreement.','SATISFY',['satisfactory'],'satisfy → satisfactory.'),
 W('He spoke with great ____.','ELOQUENT',['eloquence'],'eloquent → eloquence.'),
 K("I'm sure she didn't notice the mistake.",'She ____ noticed the mistake.',"CAN'T",["can't have","cannot have"],'Deducción en pasado: can\'t have + participio.'),
 K('It is possible that he forgot the meeting.','He ____ forgotten the meeting.','MIGHT',['might have'],'Posibilidad en pasado: might have + participio.')]
P['g_c2']="Scarcely (1) ______ the results been published when critics began to question the methodology. Not that the authors were (2) ______ to blame: the data were, by (3) ______ accounts, impeccable. Nonetheless, the episode serves as a reminder that no study, (4) ______ rigorous, is immune to scrutiny; indeed, it is precisely this scrutiny (5) ______ makes science self-correcting."
P['c2']="The notion that language shapes thought, long dismissed as fanciful, has recently regained respectability. Early proponents overstated their case, claiming that speakers of languages lacking a future tense could not plan ahead, a claim that crumbled under scrutiny. Yet subtler effects have survived. Speakers of languages that mark grammatical gender, for instance, tend to attribute stereotypically feminine or masculine traits to objects accordingly, albeit only slightly and only when prompted. The consensus is therefore not that language imprisons thought, but that it nudges attention toward certain distinctions at the expense of others, much as a well-worn path invites travellers to follow it without forbidding them to wander."
R['C2']=[
 M('Hardly had we sat down ___ the lights went out.',['when','than','that','as'],'Hardly … when.','Inversión'),
 M('Were she to resign, the company ___ in serious difficulty.',['would be','will be','would have been','is'],'Condicional invertido: Were she to…, would + verbo.','Condicionales invertidos'),
 M('The treaty was ___ by both sides, despite lingering mistrust.',['ratified','rectified','rationed','ratio'],'ratify = ratificar.','Vocabulario'),
 C('The more she thought about it, ____ convinced she became.',['the more'],'The more …, the more …','Estructuras comparativas'),
 C('It is no use ____ over spilt milk.',['crying'],'It is no use + -ing.','Verbos + -ing'),
 C('____ for her generosity, the charity would have closed.',['but'],'But for = si no fuera por.','Condicionales invertidos'),
 C('Little ____ she know that the letter had already been sent.',['did'],'Little did + sujeto + verbo.','Inversión'),
 W('His ____ remarks offended the entire committee.','DISPARAGE',['disparaging'],'disparage → disparaging.'),
 W('The ____ of the evidence was never in question.','AUTHENTIC',['authenticity'],'authentic → authenticity.'),
 W('She was ____ about the delay despite everything.','PHILOSOPHY',['philosophical'],'philosophy → philosophical.'),
 K("Despite all our efforts, we couldn't fix the problem.","However ____, we couldn't fix the problem.",'HARD',['hard we tried'],'However + adjetivo/adverbio + sujeto + verbo.'),
 K('I only realised the danger later.','Only later ____ the danger.','REALISE',['did i realise'],'Only later + inversión.'),
 K("It's unlikely that the project will finish on time.",'The project is ____ finish on time.','LIKELY',['not likely to'],'be (not) likely to.'),
 G('Hueco 1',['had'],'Scarcely + had + sujeto + participio.','g_c2'),G('Hueco 2',['entirely','wholly','solely','fully','completely'],'entirely/wholly to blame.','g_c2'),G('Hueco 3',['all'],'by all accounts.','g_c2'),G('Hueco 4',['however'],'however + adjetivo.','g_c2'),G('Hueco 5',['that'],'Oración escindida: it is … that.','g_c2'),
 M("What is the main point of the passage?",['Language subtly steers attention rather than determining thought.','Language completely controls how we think.','Language has no effect on thought.','Grammar is irrelevant to culture.'],'Concluye que la lengua "nudges attention" sin impedir otras distinciones.','Comprensión lectora','c2'),
 M('"crumbled under scrutiny" suggests the claim…',['collapsed when examined closely','was widely accepted','was never tested','was partly confirmed'],'Colapsó al ser examinada.','Comprensión lectora','c2'),
 M('The grammatical gender example illustrates…',['a modest but measurable effect','a complete failure of the theory','a strong proof of determinism','an effect that only appears in children'],'"albeit only slightly and only when prompted".','Comprensión lectora','c2'),
 M('The "well-worn path" simile suggests that language…',['makes some ways of thinking easier without forbidding others','forces everyone to follow one route','is a map of every thought','is a temporary habit'],'Invita a seguir un camino sin prohibir desviarse.','Comprensión lectora','c2'),
]
for it in R['C2']:
    if it['ty']=='mc' and it.get('pid')=='c2':pass
W_['C2']=dict(title='Essay: should universities be free?',prompt='"Higher education should be free for everyone." To what extent do you agree? (Escribe un ensayo argumentado.)',min=250,reqs=[
 dict(id='wc',ty='wc',n=250,l='Al menos 250 palabras',tip='Desarrolla ambos lados con ejemplos antes de concluir.'),
 dict(id='inv',ty='re',re=INV,n=2,l='2 inversiones',tip='Not only does…, Rarely do…, Hardly had… when…, Under no circumstances should…'),
 dict(id='cl',ty='re',re=r"\bwhat (?:\w+ ){1,7}(?:is|was)\b|\bit (?:is|was) [^.?!]{1,45}\b(?:that|who|which)\b",n=1,l='Una oración escindida (cleft)',tip='What matters most is…; It is education that opens doors.'),
 dict(id='mx',ty='re',re=THIRD+r"|\bhad it not been for\b|\bwere it not for\b|\bwere\b[^.?!]{0,25}\bto\b[^.?!]{0,60}\bwould\b|\bif\b[^.?!]{0,70}\bhad\b[^.?!]{0,70}\bwould (?!have)\w+",n=1,l='Un condicional complejo (tercero, mixto o invertido)',tip='Had it not been for grants, many students would have dropped out. / If he had studied, he would be a doctor now.'),
 dict(id='pv',ty='re',re=PASS,n=3,l='3 oraciones pasivas',tip='It is widely believed that…; Fees have been raised; Costs are borne by…'),
 dict(id='rl',ty='re',re=REL,n=3,l='3 relativas (whose, which, where, whom)',tip='…a system in which…; students whose families…; graduates, many of whom…'),
 dict(id='lk',ty='words',w=['nonetheless','notwithstanding','whereas','albeit','that said','in contrast','consequently','moreover','furthermore','nevertheless','thus','on balance','by contrast','conversely','hence','insofar as'],n=5,l='5 conectores avanzados distintos',tip='conversely, notwithstanding, hence, insofar as, on balance…'),
 dict(id='hd',ty='re',re=HEDGE,n=2,l='2 matices (hedging)',tip='arguably, it could be argued that, tends to, may well…'),
 dict(id='pr',ty='par',n=4,l='4 párrafos',tip='Intro, a favor, en contra, conclusión.'),
 dict(id='uq',ty='uniq',n=0.52,l='Vocabulario variado',tip='Evita repetir palabras; usa sinónimos y estructuras distintas.')])
import placement_listen as PL
out=dict(R=R,P=P,W=W_,L=LST,L2=PL.L2)
json.dump(out,open('../../content/placement_en.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
print({k:len(v) for k,v in R.items()})

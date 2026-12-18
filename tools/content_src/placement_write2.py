import json
from placement_en import W_,PP,THIRD,SECOND,PASS,PAST,INV,REL,HEDGE,COMP
SM=json.load(open('/tmp/samples.json')) if __import__('os').path.exists('/tmp/samples.json') else {}
CAT={'wc':'c','qm':'c','pr':'o','lk':'o','tm':'o','bc':'o','cn':'o','op':'o','cs':'o','vc':'v','uq':'v','hd':'v','fm':'v','ds':'v'}
RUB={'c':('Content',3),'o':('Organisation',2),'v':('Vocabulary / Language',3),'g':('Grammar / Accuracy',2)}
def tag(lv,reqs):
    for r in reqs:
        c=CAT.get(r['id'],'g')
        if lv=='A1' and r['id']=='lk':c='v'
        r['cat']=c
    return reqs
def T(title,prompt,mn,reqs,sample):return dict(title=title,prompt=prompt,min=mn,reqs=reqs,sample=sample)
WT={}
# ---- A1 / A2 (1 tarea, /10) ----
for lv in('A1','A2'):
    w=dict(W_[lv]);w['sample']=SM.get(lv,'')
    if lv=='A2':
        w['reqs']=w['reqs']+[dict(id='vc',ty='words',w=['park','friend','shopping','film','cinema','restaurant','beach','family','football','party','museum','cooked','visited','pizza','music'],n=2,l='2 palabras de ocio o actividades',tip='Ej.: park, friends, cinema, beach, football, pizza, music…')]
    w['reqs']=tag(lv,w['reqs']);WT[lv]=[w]
# ---- B1..C2 (2 tareas, /20) ----
t1={}
t1['B1']=T('Task 1 · Email: lost phone','You left your phone on a train yesterday. Write an email to the Lost Property Office. Describe the phone and say where you left it. (Escribe un email a la oficina de objetos perdidos.)',45,[
 dict(id='wc',ty='wc',n=45,l='Al menos 45 palabras',tip='Describe el móvil, dónde y cuándo lo perdiste y cómo contactarte.'),
 dict(id='op',ty='re',re=r"\bdear\b",n=1,l='Empieza con "Dear…"',tip='Ej.: Dear Sir or Madam,'),
 dict(id='cs',ty='re',re=r"\b(?:yours (?:faithfully|sincerely)|best regards|kind regards|regards|thank you|thanks)\b",n=1,l='Cierra con un saludo',tip='Ej.: Yours faithfully, / Kind regards, / Thank you.'),
 dict(id='ps',ty='re',re=PAST,n=3,l='3 verbos en pasado',tip='Ej.: I left it on the 5 p.m. train. It was black. I lost it yesterday.'),
 dict(id='rq',ty='re',re=r"\b(?:could you|would you|i would be grateful|i would appreciate|please)\b",n=1,l='Una petición educada',tip='Ej.: Could you please check if anyone has found it?'),
 dict(id='ds',ty='words',w=['black','blue','white','red','silver','case','screen','model','brand','scratch','cover','phone'],n=3,l='3 palabras para describir el móvil',tip='Ej.: a black phone with a blue case and a small scratch on the screen.')],
 "Dear Sir or Madam,\n\nI am writing because I left my phone on the 5 p.m. train from Leeds yesterday. It is a black phone with a blue case and a small scratch on the screen. I think I lost it near the window seat in the second carriage.\n\nCould you please check if anyone has found it? You can contact me by email or call me on 07700 900123. Thank you very much for your help.\n\nKind regards,\nMaria Lopez")
t1['B2']=T('Task 1 · Email: complaint','You stayed at a hotel last weekend, but the room was dirty and noisy. Write an email of complaint to the manager and ask for a solution. (Escribe un email de queja al gerente.)',90,[
 dict(id='wc',ty='wc',n=90,l='Al menos 90 palabras',tip='Explica los problemas, qué esperabas y qué solución pides.'),
 dict(id='op',ty='re',re=r"\bdear\b",n=1,l='Empieza con "Dear…"',tip='Ej.: Dear Mr Jones,'),
 dict(id='fm',ty='words',w=['i am writing to','i would like to','i am disappointed','unfortunately','i was surprised','i expected','i would appreciate','i am afraid'],n=2,l='2 expresiones formales',tip='I am writing to complain… Unfortunately… I would appreciate…'),
 dict(id='ps',ty='re',re=PAST,n=4,l='4 verbos en pasado',tip='Ej.: The room was dirty. We could not sleep. The staff did not help.'),
 dict(id='pp',ty='re',re=PP,n=1,l='Present perfect (1 vez)',tip='Ej.: I have never stayed in such a noisy hotel.'),
 dict(id='lk',ty='words',w=['however','therefore','as a result','furthermore','moreover','in addition','consequently','although'],n=2,l='2 conectores',tip='however, therefore, as a result, furthermore…'),
 dict(id='pr',ty='par',n=3,l='3 párrafos',tip='1) motivo, 2) problemas, 3) solución que pides.')],
 "Dear Mr Jones,\n\nI am writing to complain about my stay at your hotel last weekend. Unfortunately, the experience was very different from what I had expected when I booked the room on your website.\n\nFirst, the room was dirty: the bathroom had not been cleaned and there was dust on the furniture. Furthermore, a party in the next room continued until three in the morning, and we could not sleep. I have never stayed in such a noisy hotel. When I spoke to the receptionist, she did not offer any solution. As a result, we left the next morning feeling exhausted.\n\nI would appreciate a refund of at least half of the price. I look forward to hearing from you soon.\n\nYours sincerely,\nA. Brown")
t1['C1']=T('Task 1 · Review','You recently read a book or watched a film that made an impression on you. Write a review for a magazine, explaining what you liked and what you did not. (Escribe una reseña para una revista.)',130,[
 dict(id='wc',ty='wc',n=130,l='Al menos 130 palabras',tip='Resume el tema sin contar todo, valora lo bueno y lo malo y recomienda o no.'),
 dict(id='ev',ty='words',w=['compelling','gripping','disappointing','memorable','thought-provoking','superficial','engaging','tedious','impressive','flawed','moving','predictable','original','remarkable'],n=3,l='3 adjetivos de valoración',tip='compelling, gripping, thought-provoking, flawed, predictable, remarkable…'),
 dict(id='rl',ty='re',re=REL,n=1,l='Una oración de relativo',tip='Ej.: a film which explores…; a writer whose style is…'),
 dict(id='pv',ty='re',re=PASS,n=1,l='Una oración pasiva',tip='Ej.: The story is told through letters. It was directed by…'),
 dict(id='lk',ty='words',w=['although','whereas','nevertheless','however','despite','that said','on the whole','in contrast','while'],n=2,l='2 conectores de contraste',tip='although, whereas, however, that said, despite…'),
 dict(id='hd',ty='re',re=HEDGE,n=1,l='Un matiz (hedging)',tip='arguably, it seems to, tends to…'),
 dict(id='pr',ty='par',n=3,l='3 párrafos',tip='Presentación, valoración, recomendación.')],
 "The Quiet Shore is a novel which follows a widow who moves to a remote island to start again. Although the plot is simple, the book is remarkable for the way in which it captures small details of everyday life.\n\nThe prose is quiet and compelling, and the island itself becomes a character. The story is told through letters, which gives it an intimate feel. That said, the middle section is arguably too slow, and several secondary characters seem to exist only to move the plot forward. Some readers may also find the ending predictable.\n\nOn the whole, however, this is a thought-provoking book that tends to stay in the mind long after the last page. I would recommend it to anyone who enjoys patient, reflective fiction, whereas readers who prefer fast action will probably be disappointed.")
t1['C2']=T('Task 1 · Letter to the editor','A newspaper has published an article claiming that handwriting should no longer be taught in schools. Write a letter to the editor responding to this view. (Escribe una carta al director.)',160,[
 dict(id='wc',ty='wc',n=160,l='Al menos 160 palabras',tip='Responde con una postura clara y 2 argumentos con ejemplos.'),
 dict(id='fm',ty='words',w=['i am writing in response','i would contend','it seems to me','with respect to','to my mind','as far as i am concerned','i beg to differ','i take issue'],n=2,l='2 fórmulas formales de opinión',tip='I would contend that… It seems to me that… I beg to differ…'),
 dict(id='inv',ty='re',re=INV,n=1,l='Una inversión',tip='Rarely do we… / Not only does… / Never has it been so important to…'),
 dict(id='rl',ty='re',re=REL,n=2,l='2 relativas (whose, which, whom, where)',tip='…children, many of whom…; a skill which…'),
 dict(id='lk',ty='words',w=['nonetheless','notwithstanding','whereas','albeit','that said','in contrast','consequently','moreover','furthermore','nevertheless','thus','on balance','conversely','hence'],n=3,l='3 conectores avanzados',tip='nonetheless, whereas, albeit, moreover, conversely, hence…'),
 dict(id='uq',ty='uniq',n=0.55,l='Vocabulario variado',tip='No repitas las mismas palabras; usa sinónimos.'),
 dict(id='pr',ty='par',n=3,l='3 párrafos',tip='Postura, argumentos, conclusión.')],
 "Dear Editor,\n\nI am writing in response to your article claiming that handwriting should be dropped from the curriculum. I would contend that this view, albeit fashionable, is hasty.\n\nRarely do we stop to consider what children gain from forming letters by hand. Studies suggest that the slower, more deliberate movements of handwriting, which engage the memory more deeply than typing does, help pupils to retain what they learn. Moreover, fine-motor control, whose development begins in early childhood, is strengthened by writing by hand.\n\nNonetheless, it seems to me that nobody should deny the usefulness of keyboards. Conversely, a balanced curriculum would teach both, thus preparing children for a world in which each has a place, and on balance I believe that abandoning handwriting would impoverish them, whereas teaching it alongside typing would serve them well.\n\nYours faithfully,\nA reader")
for lv in('B1','B2','C1','C2'):
    t1[lv]['reqs']=tag(lv,t1[lv]['reqs'])
    w=dict(W_[lv]);w['reqs']=list(w['reqs']);w['sample']=SM.get(lv,'')
    if lv=='B1':w['reqs']=w['reqs']+[dict(id='vc',ty='words',w=['visit','travel','trip','holiday','beach','city','mountain','culture','food','museum','hotel','flight','sightseeing'],n=3,l='3 palabras de viajes',tip='visit, travel, trip, holiday, beach, culture, food, museum…')]
    w['reqs']=tag(lv,w['reqs']);w['title']='Task 2 · '+w['title']
    WT[lv]=[t1[lv],w]
def pad(lv,i,txt):
    s=WT[lv][i]['sample'];p=s.split('\n\n');p.insert(len(p)-1,txt);WT[lv][i]['sample']='\n\n'.join(p)
pad('B2',1,"Of course, some shop owners fear that fewer customers will arrive by car. However, studies from several cities show that people on foot visit shops more often, and that local businesses usually benefit from calmer streets with more space for cafés and markets.")
pad('C1',1,"It could be argued, moreover, that convenience is not the enemy of meaning. Time saved by technology can be spent on friendships, creativity or rest, whereas tasks that were once exhausting, such as washing clothes by hand, left little energy for anything else. The real question is therefore not how much technology we use, but what we choose to do with the time that it frees.")
pad('C2',0,"Furthermore, teachers report that pupils who write by hand tend to organise their ideas more carefully, which is precisely the habit that examinations reward.")

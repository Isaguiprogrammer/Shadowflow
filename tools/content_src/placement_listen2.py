# Listening v3: 2 audios por nivel (a = los de antes + 1 pregunta; b = nuevos), 12 preguntas por nivel.
from placement_listen import L2,Q,T
L2['A1']['qs'].append(Q('What is in the sandwich?',['Cheese and tomato.','Ham and cheese.','Egg and tomato.','Chicken.'],'"The sandwich is cheese and tomato."'))
L2['A2']['qs'].append(Q('How will Sam travel?',['By train.','By car.','By bus.','On foot.'],'"Take the train, it\'s only twenty minutes."'))
L2['B1']['qs'].append(T('Once she forgot to add _____ to forty cakes.',['sugar'],'"I forgot to add sugar to forty cakes".'))
L2['C1']['qs'].append(Q('What does the speaker suggest about younger users?',['They know they are being manipulated but many keep scrolling.','They are unaware of any manipulation.','They have stopped using feeds.','They are immune to bias.'],'"they know they are being manipulated, and many scroll anyway".'))
L2['C2']['qs'].append(Q('What does the speaker say about machine translation?',['Its fluency can hide its errors.','It is useless for routine documents.','It has replaced human translators.','It is always unfaithful.'],'"the very fluency of the output can conceal its errors".'))
ACC={'A1':'Inglés estadounidense, claro y lento · diálogo','A2':'Inglés británico, ritmo lento · mensaje de voz','B1':'Inglés estadounidense, ritmo natural · monólogo','B2':'Inglés británico, ritmo natural · charla','C1':'Inglés británico/estadounidense, ritmo rápido · conferencia','C2':'Inglés británico, ritmo rápido, registro formal · conferencia'}
ACC2={'A1':'Inglés estadounidense, claro y lento · diálogo','A2':'Inglés británico, ritmo lento · llamada','B1':'Inglés estadounidense · entrevista de radio','B2':'Inglés británico · debate de radio','C1':'Inglés británico · conferencia académica','C2':'Inglés británico, registro formal · conferencia'}
B={}
B['A1']=dict(title='Asking the way',kind='dialogue',segs=[['M','Excuse me. Where is the post office, please?'],['F','Go straight on, then turn left at the bank. The post office is next to the supermarket.'],['M',"Is it far?"],['F',"No, it's about five minutes on foot."],['M','Great. What time does it close?'],['F',"It closes at five o'clock, so you must hurry."],['M','Thank you very much!'],['F',"You're welcome. Have a nice day."]],
 qs=[Q('Where does the man want to go?',['The post office.','The bank.','The supermarket.','The station.'],'"Where is the post office, please?"'),
 Q('Where must he turn left?',['At the bank.','At the supermarket.','At the station.','At the school.'],'"turn left at the bank".'),
 Q('What is next to the post office?',['The supermarket.','The bank.','A café.','A park.'],'"next to the supermarket".'),
 Q('How far is it?',['About five minutes.','About fifteen minutes.','About fifty minutes.','One minute.'],'"about five minutes on foot".'),
 Q('How does he go there?',['On foot.','By bus.','By car.','By bike.'],'"on foot".'),
 Q('What time does it close?',["5 o'clock",'6 o\'clock',"4 o'clock",'9 o\'clock'],'"It closes at five o\'clock".')])
B['A2']=dict(title='Booking a hotel room',kind='dialogue',segs=[['F','Good morning, Hotel Riverside. How can I help you?'],['M',"Hello. I'd like to book a double room for three nights, from the twelfth of August."],['F',"Let me check. Yes, we have a room with a view of the river. It's ninety pounds a night."],['M','Is breakfast included?'],['F',"No, I'm afraid breakfast is eight pounds extra for each person. But there's a good café across the street."],['M','OK. Is there parking?'],['F',"Yes, but it's ten pounds a day. Many guests come by train, because the station is only five minutes away."],['M',"I'll take the room. My name is Peter Collins."],['F','Thank you, Mr Collins. Check-in is after two o\'clock. See you on the twelfth.']],
 qs=[Q('How many nights does he want?',['Three.','Two.','Five.','Twelve.'],'"for three nights".'),
 Q('How much is the room per night?',['£90','£80','£19','£8'],'"ninety pounds a night".'),
 Q('How much is breakfast?',['£8 per person.','Free.','£10 per room.','£90.'],'"eight pounds extra for each person".'),
 Q('How much is parking?',['£10 a day.','£8 a day.','Free.','£90 a week.'],'"ten pounds a day".'),
 Q('How far is the station?',['Five minutes.','Twenty minutes.','Across the street.','One hour.'],'"only five minutes away".'),
 Q('When is check-in?',["After 2 o'clock.","Before 2 o'clock.","At 12 o'clock.","After 9 o'clock."],'"Check-in is after two o\'clock".')])
B['B1']=dict(title='Volunteering at an animal shelter',kind='interview',segs=[
 ['F',"Today we're talking to Dan Hughes, who volunteers at an animal shelter. Dan, how did you get involved?"],
 ['M',"Well, about three years ago I lost my job, and I suddenly had a lot of free time. A friend suggested helping at the shelter on Saturdays. I wasn't sure at first, because I'd never had a pet, but I went anyway."],
 ['F','And what do you actually do there?'],
 ['M',"Mostly I walk the dogs and clean the cages. It isn't glamorous, but when a nervous dog finally trusts you, it's a wonderful feeling. Now I go three times a week."],
 ['F','Is there anything you find difficult?'],
 ['M',"Yes, saying goodbye. We often become attached to the animals, so it's hard when they leave. But I remind myself that they're going to a good home, and that's the whole point."],
 ['F','Would you recommend volunteering?'],
 ['M',"Definitely. You meet interesting people, you learn new skills, and you feel useful. My advice is to start with just one morning a week. If you enjoy it, you can do more. Actually, the shelter needs more help this winter, because many volunteers are away and the animals need extra care in the cold weather."]],
 qs=[Q('Why did Dan start volunteering?',['He had free time after losing his job.','He wanted a pet.','His friend works there.','He studied animals.'],'"I lost my job, and I suddenly had a lot of free time".'),
 Q('What does Dan mostly do at the shelter?',['Walk the dogs and clean cages.','Feed the cats.','Answer the phone.','Look for new homes.'],'"Mostly I walk the dogs and clean the cages".'),
 Q('What does he find most difficult?',['Saying goodbye to the animals.','Waking up early.','Working with nervous dogs.','Cleaning the cages.'],'"Yes, saying goodbye."'),
 Q('What is his advice to new volunteers?',['Start with one morning a week.','Come every day.','Bring your own pet.','Work only in winter.'],'"start with just one morning a week".'),
 T('He goes to the shelter _____ times a week.',['three'],'"Now I go three times a week."'),
 T('The shelter needs more help this _____.',['winter'],'"the shelter needs more help this winter".')])
B['B2']=dict(title='The four-day working week',kind='radio discussion',segs=[
 ['F','Welcome back. Our topic this morning is the four-day working week, which several companies have recently trialled. Professor Reed, what did the trials show?'],
 ['M','Quite consistently, productivity was maintained, and in some cases it actually improved. Employees reported lower stress and fewer sick days. Perhaps most striking was that almost all the companies chose to continue the arrangement afterwards.'],
 ['F',"But surely that can't work in every sector? A hospital can't close on Fridays."],
 ['M',"That's a fair objection. The model works best where output can be measured and where staff control their own schedules. In healthcare, the approach is different: rather than working fewer days, staff might work longer shifts on fewer days, so the total hours are not reduced."],
 ['F','Some critics say employees simply compress five days of work into four, and end up exhausted.'],
 ['M',"There is some evidence of that, particularly in the first months. What seems to make a difference is whether the company also cuts unnecessary meetings. In one firm, the number of weekly meetings fell by a third, and people reported that the shorter week felt sustainable."],
 ['F','So is it a revolution, or a fad?'],
 ['M',"I'd say neither. It's a reasonable experiment whose success depends on how it's implemented. I'd be wary of anyone who claims it is a universal solution."]],
 qs=[Q('What was the most striking result of the trials?',['Almost all companies continued the arrangement.','Productivity fell slightly.','Hospitals closed on Fridays.','Employees worked fewer hours at home.'],'"almost all the companies chose to continue".'),
 Q('How could healthcare adapt the model?',['Longer shifts on fewer days.','Fewer patients per day.','Closing on Fridays.','Hiring more managers.'],'"longer shifts on fewer days, so the total hours are not reduced".'),
 Q("What is the professor's overall view?",['A reasonable experiment whose success depends on implementation.','A revolution that will change everything.','A temporary fashion.','A solution for every sector.'],'"neither ... depends on how it\'s implemented".'),
 T('Employees reported lower stress and fewer _____ days.',['sick'],'"fewer sick days".'),
 T('The model works best where output can be _____.',['measured'],'"where output can be measured".'),
 T('The number of weekly meetings fell by a _____.',['third'],'"fell by a third".')])
B['C1']=dict(title='Sleep, memory and the eight-hour myth',kind='lecture',segs=[
 ['N',"Good afternoon. I'd like to examine a claim that has become almost a commonplace: that eight hours of sleep is a universal requirement. The reality, as so often, is more nuanced."],
 ['N',"Sleep researchers distinguish between the quantity of sleep and its architecture, by which they mean the succession of light, deep and REM stages through the night. Two people sleeping the same number of hours can therefore wake with very different degrees of recovery."],
 ['N',"What is particularly interesting is the relationship with memory. During deep sleep, the brain appears to replay the day's experiences, strengthening those connections that matter and allowing weaker ones to fade. Students who learn a list of words and then sleep recall markedly more than those who stay awake for the same period, although it has to be said that the effect varies considerably between individuals."],
 ['N',"Now, the popular response to this research has been rather less measured. Entire industries have sprung up around sleep tracking, promising to optimise our nights. Yet there is evidence that obsessing over the data can itself cause insomnia, a phenomenon some clinicians have rather neatly dubbed orthosomnia."],
 ['N',"This is not to deny that chronic sleep deprivation is harmful. It is associated with impaired judgement, weakened immunity and, over time, a higher risk of heart disease. But the answer is rarely a gadget. More often it involves unglamorous measures: regular hours, a darker bedroom, and less caffeine in the afternoon."],
 ['N',"I'll close with a caution. Whenever a single number, whether eight hours or ten thousand steps, becomes a target, it tends to be treated as a rule. Good health advice, by contrast, begins with the individual."]],
 qs=[Q('What does the speaker say about the eight-hour claim?',['It oversimplifies a more complex reality.','It is completely false.','It is accurate for everyone.','It applies only to students.'],'"The reality, as so often, is more nuanced."'),
 Q('Why can two people with the same hours of sleep feel differently?',['The structure of their sleep stages differs.','One of them dreams more.','They sleep in different rooms.','Their memory is better.'],'"quantity ... and its architecture".'),
 Q('What is the speaker\'s attitude to the sleep-tracking industry?',['Sceptical: obsessing over data can backfire.','Enthusiastic about its precision.','Indifferent.','Convinced it cures insomnia.'],'"obsessing over the data can itself cause insomnia".'),
 T('Students who sleep recall markedly more than those who stay _____.',['awake'],'"than those who stay awake".'),
 T('Some clinicians call this phenomenon _____.',['orthosomnia'],'"dubbed orthosomnia".'),
 T('Chronic sleep deprivation is linked to a higher risk of _____.',['heart disease'],'"a higher risk of heart disease".','phrase')])
B['C2']=dict(title='The politics of accents',kind='lecture',segs=[
 ['N',"Few topics reveal as much about a society's anxieties as the way it judges accents. We tend to think of our reactions to speech as purely aesthetic, a matter of what sounds pleasant, yet decades of experiments suggest otherwise."],
 ['N',"In a classic series of studies, listeners were played recordings of the same speaker reading the same passage in different accents. Asked to rate the speakers, they consistently attributed greater intelligence and ambition to the speaker with the prestigious accent, and greater warmth to the one with the regional accent. Crucially, the speaker was identical; only the label we attach to the sound had changed."],
 ['N',"It would be comforting to suppose that these prejudices are fading. In some respects they are: broadcasters today are far more varied than a generation ago. But it would be premature to celebrate. Recruiters, for instance, continue to report that candidates with certain accents are judged less professional, a word that, on closer inspection, often means little more than familiar."],
 ['N',"What complicates matters is that those who suffer from such bias frequently collude in it. Many speakers adjust their accents in formal settings, not out of vanity but out of calculation, having learned what the cost of not doing so may be. One might call this a rational response to an irrational system."],
 ['N',"Linguists, for their part, are unanimous on one point: no accent is inherently more correct, clearer or more logical than any other. Prestige attaches to accents for reasons of power, not of linguistics, which is why the prestigious variety in one century is so often the provincial one in the next."],
 ['N',"If there is a practical conclusion, it is modest. Rather than urging people to change how they speak, we might ask why we listen the way we do, and what, precisely, we imagine we are hearing."]],
 qs=[Q('What did the experiments show?',['Judgements changed with the accent although the speaker was identical.','Listeners could not tell accents apart.','Regional accents sound more intelligent.','Prestige accents are clearer.'],'"the speaker was identical; only the label ... had changed".'),
 Q('What does the speaker imply about the word "professional"?',['It often just means familiar.','It has a precise legal meaning.','It is always a compliment.','It describes only formal speech.'],'"often means little more than familiar".'),
 Q('Why do many speakers adjust their accents?',['As a calculated response to bias.','Out of vanity.','Because linguists advise it.','Because it is more logical.'],'"not out of vanity but out of calculation".'),
 T('Prestige attaches to accents for reasons of _____, not of linguistics.',['power'],'"for reasons of power, not of linguistics".'),
 T('It would be _____ to celebrate.',['premature'],'"it would be premature to celebrate".'),
 T('It is a rational response to an _____ system.',['irrational'],'"a rational response to an irrational system".')])
LA={lv:[dict(L2[lv],acc=ACC[lv],n='a'),dict(B[lv],acc=ACC2[lv],n='b')] for lv in L2}

from lp_h import Q,L
TEXTS=[
L("Au café","Commander","dialogue",[
("F","Bonjour monsieur. Qu'est-ce que vous désirez ?"),
("M","Bonjour. Un café au lait et un croissant, s'il vous plaît."),
("F","Très bien. Autre chose ?"),
("M","Non, merci. C'est combien ?"),
("F","Ça fait quatre euros cinquante."),
("M","Voilà cinq euros. Gardez la monnaie."),
("F","Merci beaucoup. Bonne journée !")],
[Q('d',0,'Qu\'est-ce que l\'homme commande ?','Un café au lait et un croissant','Un thé et un gâteau','Un jus et un sandwich','Un chocolat chaud','Il demande « un café au lait et un croissant ».'),
 Q('d',0,'Combien ça coûte ?','Quatre euros cinquante','Cinq euros','Quatorze euros','Quarante euros','« Quatre euros cinquante. »'),
 Q('d',0,'Avec quoi paie l\'homme ?','Cinq euros','Dix euros','Quatre euros','Une carte','« Voilà cinq euros. »'),
 Q('d',0,'Que dit l\'homme pour la monnaie ?','Qu\'elle peut la garder','Qu\'il la veut','Qu\'elle est fausse','Rien','« Gardez la monnaie. »'),
 Q('m',0,'Où sont-ils ?','Dans un café','Dans une école','À la gare','À l\'hôpital','Il commande à boire et à manger.')]),
L("Je me présente","Se présenter","monologue",[
("F","Bonjour, je m'appelle Claire. J'ai vingt-huit ans. J'habite à Lyon avec mon mari et ma fille. Je suis professeur d'anglais dans une école. Le week-end, j'aime faire du vélo et lire. Ma ville préférée est Paris. J'adore la cuisine italienne.")],
[Q('d',0,'Comment s\'appelle la femme ?','Claire','Marie','Julie','Anne','« Je m\'appelle Claire. »'),
 Q('d',0,'Quel âge a-t-elle ?','Vingt-huit ans','Dix-huit ans','Trente-huit ans','Vingt-cinq ans','« J\'ai vingt-huit ans. »'),
 Q('d',0,'Où habite-t-elle ?','À Lyon','À Paris','À Nice','À Lille','« J\'habite à Lyon. »'),
 Q('d',0,'Quel est son métier ?','Professeur d\'anglais','Médecin','Boulangère','Avocate','« Je suis professeur d\'anglais. »'),
 Q('d',0,'Que fait-elle le week-end ?','Du vélo et de la lecture','Du football','De la danse','Du ski','« J\'aime faire du vélo et lire. »')]),
L("À la gare","Voyager","announcement",[
("N","Attention, mesdames et messieurs. Le train pour Marseille part à quatorze heures trente, voie numéro cinq. Il y a un arrêt à Lyon et à Avignon. Merci de ne pas laisser vos bagages seuls.")],
[Q('d',0,'Où va le train ?','À Marseille','À Lyon','À Paris','À Nice','« Le train pour Marseille. »'),
 Q('d',0,'À quelle heure part-il ?','À quatorze heures trente','À quatre heures','À treize heures','À quinze heures trente','« Quatorze heures trente. »'),
 Q('d',0,'Quelle est la voie ?','La voie cinq','La voie quinze','La voie deux','La voie sept','« Voie numéro cinq. »'),
 Q('d',0,'Où le train s\'arrête-t-il ?','À Lyon et à Avignon','À Paris','À Nice','Il ne s\'arrête pas','« Un arrêt à Lyon et à Avignon. »'),
 Q('d',0,'Que demande l\'annonce ?','De ne pas laisser les bagages seuls','De courir','D\'acheter un billet','De parler doucement','« Ne pas laisser vos bagages seuls. »')]),
]

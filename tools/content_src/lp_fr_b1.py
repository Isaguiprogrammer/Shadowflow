from lp_h import Q,L
TEXTS=[
L("Changer de ville","Vie quotidienne","interview",[
("F","Aujourd'hui, nous recevons Thomas, qui a quitté Paris pour s'installer à Toulouse. Thomas, pourquoi ce changement ?"),
("M","J'avais envie de calme. À Paris, je passais deux heures par jour dans les transports. Quand mon entreprise a proposé le télétravail, j'ai sauté sur l'occasion."),
("F","Et comment s'est passée l'adaptation ?"),
("M","Plutôt bien. Les gens sont chaleureux, et le loyer est deux fois moins cher. Au début, j'avais un peu peur de m'ennuyer, mais il y a beaucoup d'activités."),
("F","Qu'est-ce qui vous manque de Paris ?"),
("M","Surtout les musées et mes amis. Heureusement, le train est rapide, et je retourne là-bas une fois par mois."),
("F","Vous conseillez ce choix ?"),
("M","Oui, à condition de bien préparer son projet et de garder le contact avec ses proches.")],
[Q('d',0,'Pourquoi Thomas a-t-il quitté Paris ?','Il voulait plus de calme','Il a perdu son travail','Il a divorcé','Pour étudier','« J\'avais envie de calme. »'),
 Q('d',0,'Combien de temps perdait-il dans les transports ?','Deux heures par jour','Vingt minutes','Une heure par semaine','Cinq heures par jour','« Deux heures par jour. »'),
 Q('d',0,'Comment est le loyer à Toulouse ?','Deux fois moins cher','Plus cher','Pareil','Gratuit','« Le loyer est deux fois moins cher. »'),
 Q('d',0,'Qu\'est-ce qui lui manque ?','Les musées et ses amis','Son travail','Le soleil','La cuisine','« Surtout les musées et mes amis. »'),
 Q('i',0,'Quel est son avis sur ce changement ?','Il est positif, avec des conditions','Il le regrette','Il est indifférent','Il est très négatif','Il le conseille « à condition de bien préparer son projet ».')]),
L("Message du propriétaire","Logement","monologue",[
("M","Bonjour, c'est monsieur Lambert, votre propriétaire. Je vous appelle à propos de la fuite dans la salle de bains. J'ai appelé un plombier : il passera jeudi matin, entre huit heures et midi. Il faudra que quelqu'un soit là pour lui ouvrir. Si ce n'est pas possible, prévenez-moi avant mercredi soir et je reporterai à la semaine prochaine. Je voulais aussi vous rappeler que le loyer augmentera de trente euros le mois prochain. N'hésitez pas à me rappeler si vous avez des questions. Bonne journée.")],
[Q('d',0,'Quel est le problème dans l\'appartement ?','Une fuite dans la salle de bains','Une fenêtre cassée','Le chauffage','Le bruit','« La fuite dans la salle de bains. »'),
 Q('d',0,'Quand viendra le plombier ?','Jeudi matin','Mercredi soir','Vendredi','La semaine prochaine','« Jeudi matin. »'),
 Q('d',0,'Que doit faire le locataire s\'il ne peut pas être là ?','Prévenir avant mercredi soir','Laisser la clé','Payer le plombier','Rien','« Prévenez-moi avant mercredi soir. »'),
 Q('d',0,'De combien le loyer augmente-t-il ?','Trente euros','Trois euros','Trois cents euros','Treize euros','« Trente euros le mois prochain. »'),
 Q('m',0,'Pourquoi le propriétaire appelle-t-il ?','Pour organiser une réparation et annoncer une hausse','Pour vendre l\'appartement','Pour résilier le bail','Pour inviter à dîner','Il parle de la fuite et du loyer.')]),
L("Les réseaux sociaux","Technologie","monologue",[
("F","La semaine dernière, j'ai décidé de faire une pause de trois jours sans réseaux sociaux. Au début, c'était difficile : je prenais mon téléphone sans m'en rendre compte. Mais dès le deuxième jour, j'ai remarqué que j'avais beaucoup plus de temps libre. J'ai lu la moitié d'un roman, j'ai appelé ma grand-mère et j'ai préparé un vrai repas. Le troisième jour, je me sentais plus calme et plus concentrée au travail. Je ne vais pas supprimer mes comptes, parce que je veux garder le contact avec mes amis à l'étranger, mais je vais désactiver les notifications et ne regarder mes applications que deux fois par jour.")],
[Q('d',0,'Combien de temps dure la pause ?','Trois jours','Une semaine','Un mois','Un jour','« Une pause de trois jours. »'),
 Q('d',0,'Qu\'est-ce qui était difficile au début ?','Ne pas prendre son téléphone','Trouver un livre','Aller au travail','Cuisiner','« Je prenais mon téléphone sans m\'en rendre compte. »'),
 Q('d',0,'Qu\'a-t-elle fait avec son temps libre ?','Lu, appelé sa grand-mère et cuisiné','Fait du sport','Regardé des séries','Voyagé','« J\'ai lu... appelé ma grand-mère... préparé un vrai repas. »'),
 Q('d',0,'Pourquoi garde-t-elle ses comptes ?','Pour rester en contact avec des amis à l\'étranger','Parce qu\'elle les aime','Pour son travail','Par habitude','« Garder le contact avec mes amis à l\'étranger. »'),
 Q('d',0,'Que va-t-elle changer ?','Désactiver les notifications et regarder deux fois par jour','Tout supprimer','Rien','Changer de téléphone','« Désactiver les notifications... deux fois par jour. »')]),
]

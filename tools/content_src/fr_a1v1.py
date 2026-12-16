from pt_vhelp import V
VOC = V({
'A1:0': ('Saludos del día', '''
bonjour | bon-YUR | buenos días | Bonjour, madame ! | ¡Buenos días, señora!
bonsoir | bon-SUAR | buenas noches (al llegar) | Bonsoir, tout le monde. | Buenas noches a todos.
salut | sa-LÜ | hola / chao (informal) | Salut, ça va ? | Hola, ¿qué tal?
au revoir | o-re-VUAR | adiós | Au revoir et merci ! | ¡Adiós y gracias!
à bientôt | a bien-TO | hasta pronto | À bientôt, mes amis. | Hasta pronto, amigos.
merci | mer-SI | gracias | Merci beaucoup. | Muchas gracias.
s'il vous plaît | sil vu PLE | por favor | Un café, s'il vous plaît. | Un café, por favor.
de rien | de RIEN | de nada | Merci. — De rien. | Gracias. — De nada.
'''),
'A1:1': ('Presentarse: nombre y procedencia', '''
je m'appelle | zhe ma-PEL | me llamo | Je m'appelle Carla. | Me llamo Carla.
je suis de | zhe süi DE | soy de | Je suis de Lima. | Soy de Lima.
enchanté | an-shan-TE | encantado | Enchanté, madame. | Encantado, señora.
péruvien | pe-ru-VIEN | peruano | Il est péruvien. | Es peruano.
français | fran-SE | francés | Elle est française. | Ella es francesa.
habiter | a-bi-TE | vivir | J'habite à Lima. | Vivo en Lima.
parler | par-LE | hablar | Je parle espagnol. | Hablo español.
comprendre | kon-PRAN-dr | entender | Je ne comprends pas. | No entiendo.
'''),
'A1:2': ('Números del 0 al 10', '''
zéro | ze-RO | cero | Il y a zéro problème. | No hay ningún problema.
un | ÑEN | uno | J'ai un chat. | Tengo un gato.
deux | DE | dos | Deux cafés, s'il vous plaît. | Dos cafés, por favor.
trois | TRUA | tres | J'ai trois frères. | Tengo tres hermanos.
quatre | KATR | cuatro | Il est quatre heures. | Son las cuatro.
cinq | SENK | cinco | Cinq minutes, s'il vous plaît. | Cinco minutos, por favor.
six | SIS | seis | Il a six ans. | Tiene seis años.
dix | DIS | diez | Dix euros. | Diez euros.
'''),
'A1:3': ('Números del 11 al 100', '''
onze | ONZ | once | Onze personnes. | Once personas.
douze | DUZ | doce | Douze mois. | Doce meses.
quinze | KENZ | quince | Quinze minutes. | Quince minutos.
vingt | VEN | veinte | J'ai vingt ans. | Tengo veinte años.
trente | TRANT | treinta | Trente euros. | Treinta euros.
cinquante | sen-KANT | cincuenta | Cinquante pour cent. | Cincuenta por ciento.
soixante-dix | sua-SANT-DIS | setenta | Soixante-dix kilos. | Setenta kilos.
cent | SAN | cien | Cent euros. | Cien euros.
'''),
'A1:4': ('Colores', '''
rouge | RUZH | rojo | Une voiture rouge. | Un coche rojo.
bleu | BLE | azul | Le ciel est bleu. | El cielo es azul.
vert | VER | verde | Une pomme verte. | Una manzana verde.
jaune | ZHON | amarillo | Un taxi jaune. | Un taxi amarillo.
noir | NUAR | negro | Un chat noir. | Un gato negro.
blanc | BLAN | blanco | Une chemise blanche. | Una camisa blanca.
gris | GRI | gris | Un pull gris. | Un jersey gris.
orange | o-RANZH | naranja | Une orange orange. | Una naranja naranja.
'''),
'A1:5': ('La familia', '''
la mère | la MER | la madre | Ma mère est médecin. | Mi madre es médica.
le père | le PER | el padre | Mon père travaille. | Mi padre trabaja.
le frère | le FRER | el hermano | J'ai un frère. | Tengo un hermano.
la sœur | la SER | la hermana | Ma sœur est grande. | Mi hermana es alta.
le fils | le FIS | el hijo | Leur fils a dix ans. | Su hijo tiene diez años.
la fille | la FIY | la hija / la chica | Sa fille est petite. | Su hija es pequeña.
les parents | le pa-RAN | los padres | Mes parents habitent à Lima. | Mis padres viven en Lima.
le grand-père | le gran-PER | el abuelo | Mon grand-père a quatre-vingts ans. | Mi abuelo tiene ochenta años.
'''),
'A1:6': ('La casa', '''
la maison | la me-ZON | la casa | Ma maison est petite. | Mi casa es pequeña.
l'appartement | la-par-te-MAN | el piso | J'habite dans un appartement. | Vivo en un piso.
la chambre | la SHANBR | el dormitorio | Ma chambre est grande. | Mi cuarto es grande.
la cuisine | la küi-ZIN | la cocina | La cuisine est à gauche. | La cocina está a la izquierda.
le salon | le sa-LON | el salón | Le salon est lumineux. | El salón es luminoso.
la salle de bains | la sal de BEN | el baño | La salle de bains est petite. | El baño es pequeño.
la porte | la PORT | la puerta | Ferme la porte. | Cierra la puerta.
la fenêtre | la fe-NETR | la ventana | Ouvre la fenêtre. | Abre la ventana.
'''),
'A1:7': ('Comida básica', '''
le pain | le PEN | el pan | Je mange du pain. | Como pan.
le fromage | le fro-MAZH | el queso | J'adore le fromage. | Me encanta el queso.
la viande | la VIAND | la carne | Je mange de la viande. | Como carne.
le poisson | le pua-SON | el pescado | Le poisson est frais. | El pescado es fresco.
le riz | le RI | el arroz | Du riz avec du poulet. | Arroz con pollo.
les légumes | le le-GÜM | las verduras | Je mange des légumes. | Como verduras.
la pomme | la POM | la manzana | Une pomme rouge. | Una manzana roja.
l'œuf | LEF | el huevo | Un œuf au plat. | Un huevo frito.
'''),
'A1:8': ('Bebidas', '''
l'eau | LO | el agua | Un verre d'eau. | Un vaso de agua.
le café | le ka-FE | el café | Un café noir. | Un café solo.
le thé | le TE | el té | Un thé au lait. | Un té con leche.
le jus | le ZHÜ | el zumo | Un jus d'orange. | Un zumo de naranja.
le lait | le LE | la leche | Du lait froid. | Leche fría.
le vin | le VEN | el vino | Un verre de vin rouge. | Una copa de vino tinto.
la bière | la BIER | la cerveza | Une bière, s'il vous plaît. | Una cerveza, por favor.
le verre | le VER | el vaso | Un verre d'eau. | Un vaso de agua.
'''),
'A1:9': ('Ropa', '''
la chemise | la she-MIZ | la camisa | Une chemise blanche. | Una camisa blanca.
le pantalon | le pan-ta-LON | el pantalón | Un pantalon noir. | Un pantalón negro.
la robe | la ROB | el vestido | Une robe rouge. | Un vestido rojo.
la jupe | la ZHÜP | la falda | Une jupe courte. | Una falda corta.
les chaussures | le sho-SÜR | los zapatos | Mes chaussures sont neuves. | Mis zapatos son nuevos.
le manteau | le man-TO | el abrigo | Un manteau chaud. | Un abrigo cálido.
le chapeau | le sha-PO | el sombrero | Un chapeau noir. | Un sombrero negro.
le pull | le PÜL | el jersey | Un pull bleu. | Un jersey azul.
'''),
'A1:10': ('El cuerpo', '''
la tête | la TET | la cabeza | J'ai mal à la tête. | Me duele la cabeza.
le bras | le BRA | el brazo | Mon bras est fatigué. | Mi brazo está cansado.
la main | la MEN | la mano | Je me lave les mains. | Me lavo las manos.
la jambe | la ZHANB | la pierna | Il a mal à la jambe. | Le duele la pierna.
le pied | le PIE | el pie | Mon pied gauche. | Mi pie izquierdo.
les yeux | lez-IE | los ojos | Elle a les yeux bleus. | Tiene los ojos azules.
la bouche | la BUSH | la boca | Ouvre la bouche. | Abre la boca.
le dos | le DO | la espalda | J'ai mal au dos. | Me duele la espalda.
'''),
'A1:11': ('Animales', '''
le chien | le SHIEN | el perro | Mon chien s'appelle Max. | Mi perro se llama Max.
le chat | le SHA | el gato | Le chat dort. | El gato duerme.
l'oiseau | luá-ZO | el pájaro | Un oiseau chante. | Un pájaro canta.
le cheval | le she-VAL | el caballo | Un cheval blanc. | Un caballo blanco.
la vache | la VASH | la vaca | La vache mange de l'herbe. | La vaca come hierba.
la tortue | la tor-TÜ | la tortuga | Une petite tortue. | Una tortuga pequeña.
la souris | la su-RI | el ratón | Une souris grise. | Un ratón gris.
le lapin | le la-PEN | el conejo | Un lapin blanc. | Un conejo blanco.
'''),
'A1:12': ('El clima', '''
le soleil | le so-LEI | el sol | Il y a du soleil. | Hay sol.
la pluie | la PLÜI | la lluvia | La pluie tombe. | Cae la lluvia.
le vent | le VAN | el viento | Il y a du vent. | Hay viento.
la neige | la NEZH | la nieve | La neige est blanche. | La nieve es blanca.
le nuage | le nü-AZH | la nube | Un gros nuage gris. | Una nube gris grande.
la température | la tan-pe-ra-TÜR | la temperatura | La température monte. | La temperatura sube.
chaud | SHO | caliente | Il fait chaud. | Hace calor.
froid | FRUA | frío | Il fait froid. | Hace frío.
'''),
'A1:13': ('Días de la semana', '''
lundi | len-DI | lunes | Lundi, je travaille. | El lunes trabajo.
mardi | mar-DI | martes | Mardi, j'ai cours. | El martes tengo clase.
mercredi | mer-kre-DI | miércoles | Mercredi, je reste. | El miércoles me quedo.
jeudi | zhe-DI | jueves | Jeudi, je sors. | El jueves salgo.
vendredi | van-dre-DI | viernes | Vendredi soir, on dîne. | El viernes por la noche cenamos.
samedi | sam-DI | sábado | Samedi, je dors. | El sábado duermo.
dimanche | di-MANSH | domingo | Dimanche, on se repose. | El domingo descansamos.
le week-end | le uik-END | el fin de semana | Bon week-end ! | ¡Buen fin de semana!
'''),
'A1:14': ('Meses del año', '''
janvier | zhan-vi-E | enero | En janvier, il fait froid. | En enero hace frío.
février | fe-vri-E | febrero | Février est court. | Febrero es corto.
mars | MARS | marzo | En mars, c'est le printemps. | En marzo es primavera.
avril | a-VRIL | abril | Avril est un mois doux. | Abril es un mes suave.
mai | ME | mayo | Mon anniversaire est en mai. | Mi cumpleaños es en mayo.
juin | ZHUEN | junio | En juin, les jours sont longs. | En junio los días son largos.
juillet | zhüi-YE | julio | Le 14 juillet est férié. | El 14 de julio es festivo.
août | UT | agosto | En août, je voyage. | En agosto viajo.
'''),
'A1:15': ('Horas y tiempo', '''
l'heure | LER | la hora | Quelle heure est-il ? | ¿Qué hora es?
la minute | la mi-NÜT | el minuto | Cinq minutes. | Cinco minutos.
midi | mi-DI | mediodía | Il est midi. | Es mediodía.
minuit | mi-NÜI | medianoche | Il est minuit. | Es medianoche.
le matin | le ma-TEN | la mañana | Le matin, je me lève. | Por la mañana me levanto.
l'après-midi | la-pre-mi-DI | la tarde | L'après-midi, je travaille. | Por la tarde trabajo.
le soir | le SUAR | la noche (tarde) | Ce soir, on sort. | Esta noche salimos.
demain | de-MEN | mañana | À demain ! | ¡Hasta mañana!
'''),
'A1:16': ('Verbos básicos: être, avoir, aller, faire', '''
être | ETR | ser / estar | Je suis content. | Estoy contento.
avoir | a-VUAR | tener | J'ai faim. | Tengo hambre.
aller | a-LE | ir | Je vais au cinéma. | Voy al cine.
faire | FER | hacer | Je fais du sport. | Hago deporte.
vouloir | vu-LUAR | querer | Je veux un café. | Quiero un café.
pouvoir | pu-VUAR | poder | Je peux venir. | Puedo venir.
venir | ve-NIR | venir | Tu viens ? | ¿Vienes?
prendre | PRANDR | tomar | Je prends le bus. | Tomo el autobús.
'''),
'A1:17': ('Rutina diaria', '''
se lever | se le-VE | levantarse | Je me lève à sept heures. | Me levanto a las siete.
se laver | se la-VE | lavarse | Je me lave les mains. | Me lavo las manos.
s'habiller | sa-bi-YE | vestirse | Je m'habille vite. | Me visto rápido.
prendre le petit-déjeuner | PRANDR le pe-ti-de-zhe-NE | desayunar | Je prends le petit-déjeuner. | Desayuno.
partir | par-TIR | salir / irse | Je pars à huit heures. | Salgo a las ocho.
déjeuner | de-zhe-NE | almorzar | Je déjeune à midi. | Almuerzo a mediodía.
rentrer | ran-TRE | volver a casa | Je rentre à six heures. | Vuelvo a las seis.
se coucher | se ku-SHE | acostarse | Je me couche à onze heures. | Me acuesto a las once.
'''),
})

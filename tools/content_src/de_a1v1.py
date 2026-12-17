from pt_vhelp import V
VOC = V({
'A1:0': ('Saludos y cortesía', '''
Hallo | HA-lo | hola | Hallo, wie geht's? | Hola, ¿qué tal?
Guten Morgen | GU-ten MOR-guen | buenos días | Guten Morgen, Frau Weber. | Buenos días, señora Weber.
Guten Abend | GU-ten A-bent | buenas noches | Guten Abend, Herr Schmidt. | Buenas noches, señor Schmidt.
Tschüss | CHUS | adiós | Tschüss, bis morgen! | ¡Adiós, hasta mañana!
Danke | DAN-ke | gracias | Danke schön! | ¡Muchas gracias!
Bitte | BI-te | por favor / de nada | Einen Kaffee, bitte. | Un café, por favor.
Entschuldigung | ent-SHUL-di-gung | perdón | Entschuldigung, wo ist die Toilette? | Perdone, ¿dónde está el baño?
Auf Wiedersehen | auf VI-der-ze-en | hasta la vista | Auf Wiedersehen, Herr Meier. | Adiós, señor Meier.
'''),
'A1:1': ('Presentarse', '''
der Name | der NA-me | el nombre | Mein Name ist Ana. | Mi nombre es Ana.
heißen | HAI-sen | llamarse | Ich heiße Paul. | Me llamo Paul.
kommen | KO-men | venir | Ich komme aus Peru. | Vengo de Perú.
wohnen | VO-nen | vivir | Ich wohne in Lima. | Vivo en Lima.
das Land | das LANT | el país | Mein Land ist groß. | Mi país es grande.
die Stadt | di SHTAT | la ciudad | Die Stadt ist schön. | La ciudad es bonita.
sprechen | SHPRE-jen | hablar | Ich spreche Spanisch. | Hablo español.
die Sprache | di SHPRA-je | el idioma | Deutsch ist eine Sprache. | El alemán es un idioma.
'''),
'A1:2': ('Números 0–20', '''
null | NUL | cero | Null Euro. | Cero euros.
eins | AINS | uno | Eins plus eins. | Uno más uno.
zwei | TSVAI | dos | Zwei Kinder. | Dos niños.
drei | DRAI | tres | Drei Äpfel. | Tres manzanas.
fünf | FÜNF | cinco | Fünf Minuten. | Cinco minutos.
zehn | TSEN | diez | Zehn Euro. | Diez euros.
zwölf | TSVÖLF | doce | Zwölf Uhr. | Las doce.
zwanzig | TSVAN-tsig | veinte | Zwanzig Jahre. | Veinte años.
'''),
'A1:3': ('Familia', '''
die Familie | di fa-MI-li-e | la familia | Meine Familie ist groß. | Mi familia es grande.
der Vater | der FA-ter | el padre | Mein Vater arbeitet. | Mi padre trabaja.
die Mutter | di MU-ter | la madre | Meine Mutter kocht. | Mi madre cocina.
der Bruder | der BRU-der | el hermano | Mein Bruder ist jung. | Mi hermano es joven.
die Schwester | di SHVES-ter | la hermana | Meine Schwester studiert. | Mi hermana estudia.
die Eltern | di EL-tern | los padres | Meine Eltern wohnen hier. | Mis padres viven aquí.
das Kind | das KINT | el niño | Das Kind spielt. | El niño juega.
die Oma | di O-ma | la abuela | Meine Oma backt Kuchen. | Mi abuela hornea tarta.
'''),
'A1:4': ('Días y meses', '''
der Montag | der MON-tak | el lunes | Am Montag arbeite ich. | El lunes trabajo.
der Freitag | der FRAI-tak | el viernes | Am Freitag habe ich frei. | El viernes libro.
das Wochenende | das VO-jen-en-de | el fin de semana | Am Wochenende schlafe ich. | El fin de semana duermo.
der Januar | der YA-nu-ar | enero | Im Januar ist es kalt. | En enero hace frío.
der Mai | der MAI | mayo | Im Mai blüht alles. | En mayo todo florece.
der Dezember | der de-TSEM-ber | diciembre | Im Dezember ist Weihnachten. | En diciembre es Navidad.
heute | HOI-te | hoy | Heute ist Dienstag. | Hoy es martes.
morgen | MOR-guen | mañana | Morgen arbeite ich. | Mañana trabajo.
'''),
'A1:5': ('La hora', '''
die Uhr | di UR | el reloj / la hora | Es ist drei Uhr. | Son las tres.
die Stunde | di SHTUN-de | la hora | Eine Stunde Pause. | Una hora de descanso.
die Minute | di mi-NU-te | el minuto | Fünf Minuten warten. | Esperar cinco minutos.
halb | HALP | medio | Es ist halb vier. | Son las tres y media.
das Viertel | das FIR-tel | el cuarto | Viertel nach drei. | Las tres y cuarto.
früh | FRÜ | temprano | Ich stehe früh auf. | Me levanto temprano.
spät | SHPET | tarde | Es ist schon spät. | Ya es tarde.
pünktlich | PÜNKT-lich | puntual | Er kommt pünktlich. | Llega puntual.
'''),
'A1:6': ('Comida', '''
das Brot | das BROT | el pan | Das Brot ist frisch. | El pan está fresco.
der Käse | der KE-ze | el queso | Ich esse Käse. | Como queso.
das Fleisch | das FLAISH | la carne | Er isst kein Fleisch. | No come carne.
der Fisch | der FISH | el pescado | Der Fisch ist lecker. | El pescado está rico.
das Ei | das AI | el huevo | Ein Ei zum Frühstück. | Un huevo para desayunar.
der Reis | der RAIS | el arroz | Reis mit Gemüse. | Arroz con verduras.
die Suppe | di ZU-pe | la sopa | Die Suppe ist heiß. | La sopa está caliente.
der Kuchen | der KU-jen | la tarta | Der Kuchen schmeckt gut. | La tarta sabe bien.
'''),
'A1:7': ('Bebidas', '''
das Wasser | das VA-ser | el agua | Ein Glas Wasser, bitte. | Un vaso de agua, por favor.
der Kaffee | der KA-fe | el café | Ich trinke Kaffee. | Bebo café.
der Tee | der TE | el té | Tee mit Zucker. | Té con azúcar.
die Milch | di MILCH | la leche | Milch im Kaffee. | Leche en el café.
der Saft | der ZAFT | el zumo | Ein Orangensaft, bitte. | Un zumo de naranja, por favor.
das Bier | das BIR | la cerveza | Zwei Bier, bitte. | Dos cervezas, por favor.
der Wein | der VAIN | el vino | Ein Glas Wein. | Una copa de vino.
der Durst | der DURST | la sed | Ich habe Durst. | Tengo sed.
'''),
'A1:8': ('Restaurante', '''
das Restaurant | das res-to-RAN | el restaurante | Das Restaurant ist voll. | El restaurante está lleno.
die Speisekarte | di SHPAI-ze-kar-te | la carta | Die Speisekarte, bitte. | La carta, por favor.
bestellen | be-SHTE-len | pedir | Wir bestellen Pizza. | Pedimos pizza.
die Rechnung | di RECH-nung | la cuenta | Die Rechnung, bitte. | La cuenta, por favor.
der Kellner | der KEL-ner | el camarero | Der Kellner kommt. | El camarero viene.
der Tisch | der TISH | la mesa | Ein Tisch für zwei. | Una mesa para dos.
das Frühstück | das FRÜ-shtük | el desayuno | Das Frühstück ist um acht. | El desayuno es a las ocho.
das Abendessen | das A-bent-e-sen | la cena | Das Abendessen ist fertig. | La cena está lista.
'''),
'A1:9': ('Casa', '''
das Haus | das HAUS | la casa | Das Haus ist neu. | La casa es nueva.
die Wohnung | di VO-nung | el piso | Meine Wohnung ist klein. | Mi piso es pequeño.
das Zimmer | das TSI-mer | la habitación | Das Zimmer ist hell. | La habitación es luminosa.
die Küche | di KÜ-che | la cocina | Die Küche ist modern. | La cocina es moderna.
das Bad | das BAT | el baño | Das Bad ist rechts. | El baño está a la derecha.
das Schlafzimmer | das SHLAF-tsi-mer | el dormitorio | Das Schlafzimmer ist ruhig. | El dormitorio es tranquilo.
die Tür | di TÜR | la puerta | Mach die Tür zu. | Cierra la puerta.
das Fenster | das FENS-ter | la ventana | Das Fenster ist offen. | La ventana está abierta.
'''),
'A1:10': ('Muebles y objetos', '''
der Stuhl | der SHTUL | la silla | Der Stuhl ist bequem. | La silla es cómoda.
das Bett | das BET | la cama | Das Bett ist weich. | La cama es blanda.
der Schrank | der SHRANK | el armario | Der Schrank ist voll. | El armario está lleno.
das Sofa | das ZO-fa | el sofá | Das Sofa ist grün. | El sofá es verde.
die Lampe | di LAM-pe | la lámpara | Die Lampe ist an. | La lámpara está encendida.
der Teppich | der TE-pich | la alfombra | Der Teppich ist alt. | La alfombra es vieja.
das Regal | das re-GAL | la estantería | Das Regal ist voll. | La estantería está llena.
der Spiegel | der SHPI-gel | el espejo | Der Spiegel hängt dort. | El espejo cuelga allí.
'''),
'A1:11': ('Ciudad', '''
der Bahnhof | der BAN-hof | la estación | Der Bahnhof ist groß. | La estación es grande.
die Post | di POST | correos | Die Post ist dort. | Correos está allí.
die Bank | di BANK | el banco | Die Bank ist zu. | El banco está cerrado.
der Supermarkt | der ZU-per-markt | el supermercado | Der Supermarkt ist billig. | El supermercado es barato.
die Apotheke | di a-po-TE-ke | la farmacia | Die Apotheke ist nah. | La farmacia está cerca.
der Park | der PARK | el parque | Der Park ist schön. | El parque es bonito.
die Straße | di SHTRA-se | la calle | Die Straße ist lang. | La calle es larga.
die Schule | di SHU-le | la escuela | Die Schule beginnt um acht. | La escuela empieza a las ocho.
'''),
'A1:12': ('Transporte', '''
der Bus | der BUS | el autobús | Der Bus kommt gleich. | El autobús llega enseguida.
der Zug | der TSUK | el tren | Der Zug fährt ab. | El tren sale.
die U-Bahn | di U-ban | el metro | Ich nehme die U-Bahn. | Tomo el metro.
das Auto | das AU-to | el coche | Das Auto ist neu. | El coche es nuevo.
das Fahrrad | das FAR-rat | la bicicleta | Ich fahre Fahrrad. | Voy en bici.
das Taxi | das TAK-si | el taxi | Wir nehmen ein Taxi. | Tomamos un taxi.
das Flugzeug | das FLUK-tsoik | el avión | Das Flugzeug landet. | El avión aterriza.
die Haltestelle | di HAL-te-shte-le | la parada | Die Haltestelle ist hier. | La parada está aquí.
'''),
'A1:13': ('Colores', '''
rot | ROT | rojo | Das Auto ist rot. | El coche es rojo.
blau | BLAU | azul | Der Himmel ist blau. | El cielo es azul.
grün | GRÜN | verde | Das Gras ist grün. | La hierba es verde.
gelb | GELP | amarillo | Die Sonne ist gelb. | El sol es amarillo.
schwarz | SHVARTS | negro | Die Katze ist schwarz. | El gato es negro.
weiß | VAIS | blanco | Der Schnee ist weiß. | La nieve es blanca.
braun | BRAUN | marrón | Der Tisch ist braun. | La mesa es marrón.
grau | GRAU | gris | Das Wetter ist grau. | El tiempo está gris.
'''),
'A1:14': ('Ropa', '''
die Hose | di HO-ze | el pantalón | Die Hose ist blau. | El pantalón es azul.
das Hemd | das HEMT | la camisa | Das Hemd ist weiß. | La camisa es blanca.
das Kleid | das KLAIT | el vestido | Das Kleid ist schön. | El vestido es bonito.
der Rock | der ROK | la falda | Der Rock ist kurz. | La falda es corta.
die Jacke | di YA-ke | la chaqueta | Die Jacke ist warm. | La chaqueta es cálida.
der Schuh | der SHU | el zapato | Die Schuhe sind neu. | Los zapatos son nuevos.
die Mütze | di MÜ-tse | el gorro | Die Mütze ist rot. | El gorro es rojo.
der Pullover | der pu-LO-ver | el jersey | Der Pullover ist weich. | El jersey es suave.
'''),
'A1:15': ('Cuerpo', '''
der Kopf | der KOPF | la cabeza | Mein Kopf tut weh. | Me duele la cabeza.
die Hand | di HANT | la mano | Gib mir die Hand. | Dame la mano.
der Fuß | der FUS | el pie | Mein Fuß tut weh. | Me duele el pie.
das Auge | das AU-ge | el ojo | Sie hat blaue Augen. | Tiene ojos azules.
die Nase | di NA-ze | la nariz | Die Nase ist rot. | La nariz está roja.
der Mund | der MUNT | la boca | Mach den Mund auf. | Abre la boca.
das Ohr | das OR | la oreja | Das Ohr ist kalt. | La oreja está fría.
der Arm | der ARM | el brazo | Der Arm tut weh. | Me duele el brazo.
'''),
'A1:16': ('Profesiones', '''
der Lehrer | der LE-rer | el profesor | Der Lehrer ist nett. | El profesor es amable.
der Arzt | der ARTST | el médico | Der Arzt hilft. | El médico ayuda.
der Student | der shtu-DENT | el estudiante | Er ist Student. | Es estudiante.
der Koch | der KOJ | el cocinero | Der Koch arbeitet. | El cocinero trabaja.
der Fahrer | der FA-rer | el conductor | Der Fahrer wartet. | El conductor espera.
der Verkäufer | der fer-KOI-fer | el vendedor | Der Verkäufer lächelt. | El vendedor sonríe.
der Polizist | der po-li-TSIST | el policía | Der Polizist hilft. | El policía ayuda.
der Ingenieur | der in-zhe-NIÖR | el ingeniero | Er ist Ingenieur. | Es ingeniero.
'''),
'A1:17': ('Verbos frecuentes 1', '''
machen | MA-jen | hacer | Was machst du? | ¿Qué haces?
gehen | GE-en | ir | Ich gehe nach Hause. | Voy a casa.
essen | E-sen | comer | Wir essen Pizza. | Comemos pizza.
trinken | TRIN-ken | beber | Ich trinke Wasser. | Bebo agua.
lernen | LER-nen | aprender | Ich lerne Deutsch. | Aprendo alemán.
arbeiten | AR-bai-ten | trabajar | Er arbeitet viel. | Trabaja mucho.
schlafen | SHLA-fen | dormir | Das Kind schläft. | El niño duerme.
kaufen | KAU-fen | comprar | Ich kaufe Brot. | Compro pan.
'''),
})

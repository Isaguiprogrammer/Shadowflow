from pt_vhelp import V
VOC = V({
'A1:0': ('Saludos', '''
おはよう | ohayō | buenos días | おはよう、アナ。 | (ohayō, Ana.) Buenos días, Ana.
こんにちは | konnichiwa | buenas tardes | こんにちは、せんせい。 | (konnichiwa, sensei.) Buenas tardes, profesor.
こんばんは | konbanwa | buenas noches | こんばんは、たなか さん。 | (konbanwa, Tanaka san.) Buenas noches, Sr. Tanaka.
さようなら | sayōnara | adiós | さようなら、また あした。 | (sayōnara, mata ashita.) Adiós, hasta mañana.
ありがとう | arigatō | gracias | ありがとう ございます。 | (arigatō gozaimasu.) Muchas gracias.
すみません | sumimasen | disculpe | すみません、トイレ は どこ ですか。 | (sumimasen, toire wa doko desu ka.) Disculpe, ¿dónde está el baño?
ごめんなさい | gomen nasai | perdón | ごめんなさい、おそく なりました。 | (gomen nasai, osoku narimashita.) Perdón, llegué tarde.
おやすみなさい | oyasuminasai | buenas noches (al dormir) | おやすみなさい、また あした。 | (oyasuminasai, mata ashita.) Buenas noches, hasta mañana.
'''),
'A1:1': ('Presentarse', '''
わたし | watashi | yo | わたし は アナ です。 | (watashi wa Ana desu.) Soy Ana.
あなた | anata | tú | あなた は がくせい ですか。 | (anata wa gakusei desu ka.) ¿Eres estudiante?
はじめまして | hajimemashite | mucho gusto | はじめまして、アナ です。 | (hajimemashite, Ana desu.) Mucho gusto, soy Ana.
なまえ | namae | nombre | おなまえ は なん ですか。 | (onamae wa nan desu ka.) ¿Cómo te llamas?
がくせい | gakusei | estudiante | わたし は がくせい です。 | (watashi wa gakusei desu.) Soy estudiante.
せんせい | sensei | profesor | せんせい は やさしい です。 | (sensei wa yasashii desu.) El profesor es amable.
ともだち | tomodachi | amigo | ともだち が います。 | (tomodachi ga imasu.) Tengo un amigo.
よろしく | yoroshiku | encantado | どうぞ よろしく。 | (dōzo yoroshiku.) Encantado.
'''),
'A1:2': ('Números 0–10', '''
ゼロ | zero | cero | ゼロ から はじめます。 | (zero kara hajimemasu.) Empiezo desde cero.
いち | ichi | uno | いち、に、さん。 | (ichi, ni, san.) Uno, dos, tres.
に | ni | dos | に ほん ください。 | (ni hon kudasai.) Dos, por favor.
さん | san | tres | さん じ です。 | (san ji desu.) Son las tres.
よん | yon | cuatro | よん にん です。 | (yon nin desu.) Son cuatro personas.
ご | go | cinco | ご ふん まって ください。 | (go fun matte kudasai.) Espere cinco minutos.
ろく | roku | seis | ろく じ に おきます。 | (roku ji ni okimasu.) Me levanto a las seis.
きゅう | kyū | nueve | きゅう じ です。 | (kyū ji desu.) Son las nueve.
'''),
'A1:3': ('Números 11–100', '''
じゅう | jū | diez | じゅう ぷん です。 | (jū pun desu.) Son diez minutos.
じゅういち | jūichi | once | じゅういち じ です。 | (jūichi ji desu.) Son las once.
にじゅう | nijū | veinte | にじゅう さい です。 | (nijū sai desu.) Tengo veinte años.
さんじゅう | sanjū | treinta | さんじゅう ぷん まって ください。 | (sanjū pun matte kudasai.) Espere treinta minutos.
ごじゅう | gojū | cincuenta | ごじゅう えん です。 | (gojū en desu.) Son cincuenta yenes.
ひゃく | hyaku | cien | ひゃく えん です。 | (hyaku en desu.) Son cien yenes.
ななじゅう | nanajū | setenta | ななじゅう ぷん です。 | (nanajū pun desu.) Son setenta minutos.
はっぴゃく | happyaku | ochocientos | はっぴゃく えん です。 | (happyaku en desu.) Son ochocientos yenes.
'''),
'A1:4': ('La hora', '''
じ | ji | hora (contador) | いま さんじ です。 | (ima sanji desu.) Ahora son las tres.
ふん | fun | minuto | じゅっぷん まって ください。 | (juppun matte kudasai.) Espere diez minutos.
はん | han | y media | しちじ はん です。 | (shichiji han desu.) Son las siete y media.
ごぜん | gozen | por la mañana (a.m.) | ごぜん くじ です。 | (gozen kuji desu.) Son las nueve de la mañana.
ごご | gogo | por la tarde (p.m.) | ごご さんじ に あいます。 | (gogo sanji ni aimasu.) Nos vemos a las tres de la tarde.
いま | ima | ahora | いま なんじ ですか。 | (ima nanji desu ka.) ¿Qué hora es ahora?
まいにち | mainichi | todos los días | まいにち べんきょう します。 | (mainichi benkyō shimasu.) Estudio todos los días.
いつ | itsu | cuándo | いつ いきますか。 | (itsu ikimasu ka.) ¿Cuándo vas?
'''),
'A1:5': ('Días de la semana', '''
げつようび | getsuyōbi | lunes | げつようび に がっこう へ いきます。 | (getsuyōbi ni gakkō e ikimasu.) El lunes voy a la escuela.
かようび | kayōbi | martes | かようび は いそがしい です。 | (kayōbi wa isogashii desu.) El martes estoy ocupado.
すいようび | suiyōbi | miércoles | すいようび に テスト が あります。 | (suiyōbi ni tesuto ga arimasu.) El miércoles hay un examen.
もくようび | mokuyōbi | jueves | もくようび は やすみ です。 | (mokuyōbi wa yasumi desu.) El jueves es día libre.
きんようび | kin'yōbi | viernes | きんようび に かいもの を します。 | (kin'yōbi ni kaimono o shimasu.) El viernes hago compras.
どようび | doyōbi | sábado | どようび は ひま です。 | (doyōbi wa hima desu.) El sábado estoy libre.
にちようび | nichiyōbi | domingo | にちようび に ゆっくり します。 | (nichiyōbi ni yukkuri shimasu.) El domingo descanso.
しゅうまつ | shūmatsu | fin de semana | しゅうまつ に なに を しますか。 | (shūmatsu ni nani o shimasu ka.) ¿Qué haces el fin de semana?
'''),
'A1:6': ('Meses y fechas', '''
いちがつ | ichigatsu | enero | いちがつ は さむい です。 | (ichigatsu wa samui desu.) Enero es frío.
さんがつ | sangatsu | marzo | さんがつ に はる が きます。 | (sangatsu ni haru ga kimasu.) En marzo llega la primavera.
しちがつ | shichigatsu | julio | しちがつ は あつい です。 | (shichigatsu wa atsui desu.) Julio es caluroso.
じゅうにがつ | jūnigatsu | diciembre | じゅうにがつ に ゆき が ふります。 | (jūnigatsu ni yuki ga furimasu.) En diciembre nieva.
ついたち | tsuitachi | día 1 | ついたち に いきます。 | (tsuitachi ni ikimasu.) Voy el día 1.
たんじょうび | tanjōbi | cumpleaños | たんじょうび は いつ ですか。 | (tanjōbi wa itsu desu ka.) ¿Cuándo es tu cumpleaños?
きょう | kyō | hoy | きょう は あめ です。 | (kyō wa ame desu.) Hoy llueve.
あした | ashita | mañana | あした いきます。 | (ashita ikimasu.) Voy mañana.
'''),
'A1:7': ('Familia', '''
かぞく | kazoku | familia | かぞく は よにん です。 | (kazoku wa yonin desu.) Somos cuatro en mi familia.
ちち | chichi | mi padre | ちち は かいしゃいん です。 | (chichi wa kaishain desu.) Mi padre es oficinista.
はは | haha | mi madre | はは は りょうり が じょうず です。 | (haha wa ryōri ga jōzu desu.) Mi madre cocina bien.
あに | ani | mi hermano mayor | あに は だいがくせい です。 | (ani wa daigakusei desu.) Mi hermano mayor es universitario.
あね | ane | mi hermana mayor | あね は ぎんこう で はたらきます。 | (ane wa ginkō de hatarakimasu.) Mi hermana mayor trabaja en un banco.
おとうと | otōto | mi hermano menor | おとうと は ちゅうがくせい です。 | (otōto wa chūgakusei desu.) Mi hermano menor es de secundaria.
いもうと | imōto | mi hermana menor | いもうと は ピアノ を ひきます。 | (imōto wa piano o hikimasu.) Mi hermana menor toca el piano.
こども | kodomo | niño / hijo | こども が ふたり います。 | (kodomo ga futari imasu.) Tengo dos hijos.
'''),
'A1:8': ('Profesiones', '''
かいしゃいん | kaishain | oficinista | かいしゃいん です。 | (kaishain desu.) Soy oficinista.
いしゃ | isha | médico | いしゃ は いそがしい です。 | (isha wa isogashii desu.) El médico está ocupado.
エンジニア | enjinia | ingeniero | エンジニア に なりたい です。 | (enjinia ni naritai desu.) Quiero ser ingeniero.
りょうりにん | ryōrinin | cocinero | りょうりにん は おいしい りょうり を つくります。 | (ryōrinin wa oishii ryōri o tsukurimasu.) El cocinero hace comida rica.
しゅふ | shufu | ama de casa | しゅふ は いそがしい です。 | (shufu wa isogashii desu.) El ama de casa está ocupada.
だいがくせい | daigakusei | universitario | だいがくせい です。 | (daigakusei desu.) Soy universitario.
けいさつかん | keisatsukan | policía | けいさつかん が います。 | (keisatsukan ga imasu.) Hay un policía.
びょういん | byōin | hospital | びょういん は どこ ですか。 | (byōin wa doko desu ka.) ¿Dónde está el hospital?
'''),
'A1:9': ('Países y nacionalidades', '''
にほん | Nihon | Japón | にほん へ いきたい です。 | (Nihon e ikitai desu.) Quiero ir a Japón.
ペルー | Perū | Perú | ペルー から きました。 | (Perū kara kimashita.) Vengo de Perú.
スペイン | Supein | España | スペイン は あつい です。 | (Supein wa atsui desu.) España es calurosa.
アメリカ | Amerika | Estados Unidos | アメリカ の ともだち が います。 | (Amerika no tomodachi ga imasu.) Tengo un amigo de EE. UU.
ちゅうごく | Chūgoku | China | ちゅうごく は おおきい です。 | (Chūgoku wa ōkii desu.) China es grande.
にほんじん | nihonjin | japonés (persona) | かれ は にほんじん です。 | (kare wa nihonjin desu.) Él es japonés.
ペルーじん | Perūjin | peruano | わたし は ペルーじん です。 | (watashi wa Perūjin desu.) Soy peruano.
がいこくじん | gaikokujin | extranjero | がいこくじん が おおい です。 | (gaikokujin ga ōi desu.) Hay muchos extranjeros.
'''),
'A1:10': ('Comida básica', '''
ごはん | gohan | arroz / comida | ごはん を たべます。 | (gohan o tabemasu.) Como arroz.
パン | pan | pan | パン を ください。 | (pan o kudasai.) Pan, por favor.
たまご | tamago | huevo | たまご を たべます。 | (tamago o tabemasu.) Como huevo.
さかな | sakana | pescado | さかな が すき です。 | (sakana ga suki desu.) Me gusta el pescado.
にく | niku | carne | にく は たべません。 | (niku wa tabemasen.) No como carne.
やさい | yasai | verdura | やさい を たくさん たべます。 | (yasai o takusan tabemasu.) Como mucha verdura.
すし | sushi | sushi | すし を ください。 | (sushi o kudasai.) Sushi, por favor.
ラーメン | rāmen | ramen | ラーメン が だいすき です。 | (rāmen ga daisuki desu.) Me encanta el ramen.
'''),
'A1:11': ('Bebidas', '''
みず | mizu | agua | みず を ください。 | (mizu o kudasai.) Agua, por favor.
おちゃ | ocha | té | おちゃ を のみます。 | (ocha o nomimasu.) Bebo té.
コーヒー | kōhī | café | コーヒー が すき です。 | (kōhī ga suki desu.) Me gusta el café.
ぎゅうにゅう | gyūnyū | leche | ぎゅうにゅう を のみます。 | (gyūnyū o nomimasu.) Bebo leche.
ジュース | jūsu | jugo | ジュース を ください。 | (jūsu o kudasai.) Un jugo, por favor.
ビール | bīru | cerveza | ビール を ふたつ ください。 | (bīru o futatsu kudasai.) Dos cervezas, por favor.
ワイン | wain | vino | ワイン を のみます か。 | (wain o nomimasu ka.) ¿Bebes vino?
おさけ | osake | sake / alcohol | おさけ は のみません。 | (osake wa nomimasen.) No bebo alcohol.
'''),
'A1:12': ('En el restaurante', '''
メニュー | menyū | menú | メニュー を ください。 | (menyū o kudasai.) El menú, por favor.
ちゅうもん | chūmon | pedido | ちゅうもん を おねがいします。 | (chūmon o onegaishimasu.) Quisiera pedir.
おかんじょう | okanjō | la cuenta | おかんじょう を おねがいします。 | (okanjō o onegaishimasu.) La cuenta, por favor.
おいしい | oishii | rico | この すし は おいしい です。 | (kono sushi wa oishii desu.) Este sushi está rico.
いただきます | itadakimasu | buen provecho (antes) | いただきます。 | (itadakimasu.) Buen provecho.
ごちそうさま | gochisōsama | gracias por la comida (después) | ごちそうさま でした。 | (gochisōsama deshita.) Gracias por la comida.
はし | hashi | palillos | はし を ください。 | (hashi o kudasai.) Palillos, por favor.
よやく | yoyaku | reserva | よやく を しました。 | (yoyaku o shimashita.) Hice una reserva.
'''),
'A1:13': ('Frutas', '''
りんご | ringo | manzana | りんご を たべます。 | (ringo o tabemasu.) Como una manzana.
みかん | mikan | mandarina | みかん が すき です。 | (mikan ga suki desu.) Me gustan las mandarinas.
バナナ | banana | plátano | バナナ を ひとつ ください。 | (banana o hitotsu kudasai.) Un plátano, por favor.
ぶどう | budō | uva | ぶどう は あまい です。 | (budō wa amai desu.) Las uvas son dulces.
いちご | ichigo | fresa | いちご は あかい です。 | (ichigo wa akai desu.) Las fresas son rojas.
すいか | suika | sandía | なつ に すいか を たべます。 | (natsu ni suika o tabemasu.) En verano como sandía.
もも | momo | durazno | もも が おいしい です。 | (momo ga oishii desu.) El durazno está rico.
くだもの | kudamono | fruta | くだもの が すき です。 | (kudamono ga suki desu.) Me gusta la fruta.
'''),
'A1:14': ('Colores', '''
あか | aka | rojo | あか の くるま | (aka no kuruma) coche rojo
あお | ao | azul | あお の そら | (ao no sora) cielo azul
しろ | shiro | blanco | しろ の シャツ | (shiro no shatsu) camisa blanca
くろ | kuro | negro | くろ の かばん | (kuro no kaban) bolso negro
きいろ | kiiro | amarillo | きいろ の はな | (kiiro no hana) flor amarilla
みどり | midori | verde | みどり の はっぱ | (midori no happa) hoja verde
ちゃいろ | chairo | marrón | ちゃいろ の くつ | (chairo no kutsu) zapatos marrones
いろ | iro | color | なに いろ ですか。 | (nani iro desu ka.) ¿De qué color es?
'''),
'A1:15': ('El cuerpo', '''
あたま | atama | cabeza | あたま が いたい です。 | (atama ga itai desu.) Me duele la cabeza.
かお | kao | cara | かお を あらいます。 | (kao o araimasu.) Me lavo la cara.
め | me | ojo | め が いい です。 | (me ga ii desu.) Veo bien.
みみ | mimi | oreja | みみ が いたい です。 | (mimi ga itai desu.) Me duele la oreja.
くち | kuchi | boca | くち を あけて ください。 | (kuchi o akete kudasai.) Abra la boca, por favor.
て | te | mano | て を あらいます。 | (te o araimasu.) Me lavo las manos.
あし | ashi | pie / pierna | あし が いたい です。 | (ashi ga itai desu.) Me duele la pierna.
おなか | onaka | estómago | おなか が すきました。 | (onaka ga sukimashita.) Tengo hambre.
'''),
'A1:16': ('Ropa', '''
シャツ | shatsu | camisa | シャツ を きます。 | (shatsu o kimasu.) Me pongo una camisa.
ズボン | zubon | pantalón | ズボン を はきます。 | (zubon o hakimasu.) Me pongo el pantalón.
くつ | kutsu | zapatos | くつ を はきます。 | (kutsu o hakimasu.) Me pongo los zapatos.
ぼうし | bōshi | gorro | ぼうし を かぶります。 | (bōshi o kaburimasu.) Me pongo un gorro.
コート | kōto | abrigo | コート を きます。 | (kōto o kimasu.) Me pongo el abrigo.
くつした | kutsushita | calcetines | くつした が あります。 | (kutsushita ga arimasu.) Hay calcetines.
かばん | kaban | bolso | かばん を もって います。 | (kaban o motte imasu.) Llevo un bolso.
めがね | megane | gafas | めがね を かけます。 | (megane o kakemasu.) Me pongo gafas.
'''),
'A1:17': ('La casa', '''
うち | uchi | casa / hogar | うち に かえります。 | (uchi ni kaerimasu.) Vuelvo a casa.
いえ | ie | casa (edificio) | おおきい いえ です。 | (ōkii ie desu.) Es una casa grande.
へや | heya | habitación | へや は ひろい です。 | (heya wa hiroi desu.) La habitación es amplia.
ドア | doa | puerta | ドア を あけます。 | (doa o akemasu.) Abro la puerta.
まど | mado | ventana | まど を しめます。 | (mado o shimemasu.) Cierro la ventana.
にわ | niwa | jardín | にわ に はな が あります。 | (niwa ni hana ga arimasu.) Hay flores en el jardín.
かぎ | kagi | llave | かぎ を わすれました。 | (kagi o wasuremashita.) Olvidé la llave.
やね | yane | tejado | やね が あかい です。 | (yane ga akai desu.) El tejado es rojo.
'''),
'A1:18': ('Muebles y habitaciones', '''
ベッド | beddo | cama | ベッド で ねます。 | (beddo de nemasu.) Duermo en la cama.
つくえ | tsukue | escritorio | つくえ の うえ に ほん が あります。 | (tsukue no ue ni hon ga arimasu.) Hay un libro sobre el escritorio.
いす | isu | silla | いす に すわります。 | (isu ni suwarimasu.) Me siento en la silla.
テーブル | tēburu | mesa | テーブル の うえ に コップ が あります。 | (tēburu no ue ni koppu ga arimasu.) Hay un vaso sobre la mesa.
だいどころ | daidokoro | cocina | だいどころ で りょうり します。 | (daidokoro de ryōri shimasu.) Cocino en la cocina.
トイレ | toire | baño | トイレ は どこ ですか。 | (toire wa doko desu ka.) ¿Dónde está el baño?
おふろ | ofuro | baño (bañera) | おふろ に はいります。 | (ofuro ni hairimasu.) Me doy un baño.
れいぞうこ | reizōko | nevera | れいぞうこ に ぎゅうにゅう が あります。 | (reizōko ni gyūnyū ga arimasu.) Hay leche en la nevera.
'''),
'A1:19': ('La ciudad', '''
えき | eki | estación | えき は どこ ですか。 | (eki wa doko desu ka.) ¿Dónde está la estación?
がっこう | gakkō | escuela | がっこう へ いきます。 | (gakkō e ikimasu.) Voy a la escuela.
ぎんこう | ginkō | banco | ぎんこう は あそこ です。 | (ginkō wa asoko desu.) El banco está allí.
ほんや | hon'ya | librería | ほんや へ いきます。 | (hon'ya e ikimasu.) Voy a la librería.
スーパー | sūpā | supermercado | スーパー で かいものします。 | (sūpā de kaimono shimasu.) Hago compras en el supermercado.
こうえん | kōen | parque | こうえん で あそびます。 | (kōen de asobimasu.) Juego en el parque.
ゆうびんきょく | yūbinkyoku | correos | ゆうびんきょく は ちかい です。 | (yūbinkyoku wa chikai desu.) Correos está cerca.
みせ | mise | tienda | あの みせ は やすい です。 | (ano mise wa yasui desu.) Aquella tienda es barata.
'''),
'A1:20': ('Transporte', '''
でんしゃ | densha | tren | でんしゃ で いきます。 | (densha de ikimasu.) Voy en tren.
バス | basu | autobús | バス に のります。 | (basu ni norimasu.) Subo al autobús.
タクシー | takushī | taxi | タクシー を よびます。 | (takushī o yobimasu.) Llamo un taxi.
ちかてつ | chikatetsu | metro | ちかてつ で かいしゃ へ いきます。 | (chikatetsu de kaisha e ikimasu.) Voy a la oficina en metro.
じてんしゃ | jitensha | bicicleta | じてんしゃ で いきます。 | (jitensha de ikimasu.) Voy en bicicleta.
ひこうき | hikōki | avión | ひこうき で いきます。 | (hikōki de ikimasu.) Voy en avión.
くるま | kuruma | coche | くるま を うんてん します。 | (kuruma o unten shimasu.) Conduzco un coche.
きっぷ | kippu | billete | きっぷ を かいます。 | (kippu o kaimasu.) Compro un billete.
'''),
'A1:21': ('Verbos básicos', '''
たべます | tabemasu | comer | ごはん を たべます。 | (gohan o tabemasu.) Como arroz.
のみます | nomimasu | beber | みず を のみます。 | (mizu o nomimasu.) Bebo agua.
いきます | ikimasu | ir | がっこう へ いきます。 | (gakkō e ikimasu.) Voy a la escuela.
きます | kimasu | venir | ともだち が きます。 | (tomodachi ga kimasu.) Viene un amigo.
かえります | kaerimasu | volver | うち に かえります。 | (uchi ni kaerimasu.) Vuelvo a casa.
みます | mimasu | ver / mirar | テレビ を みます。 | (terebi o mimasu.) Veo la tele.
ききます | kikimasu | escuchar | おんがく を ききます。 | (ongaku o kikimasu.) Escucho música.
よみます | yomimasu | leer | ほん を よみます。 | (hon o yomimasu.) Leo un libro.
'''),
'A1:22': ('Verbos de rutina', '''
おきます | okimasu | levantarse | ろくじ に おきます。 | (rokuji ni okimasu.) Me levanto a las seis.
ねます | nemasu | dormir / acostarse | じゅうじ に ねます。 | (jūji ni nemasu.) Me acuesto a las diez.
はたらきます | hatarakimasu | trabajar | かいしゃ で はたらきます。 | (kaisha de hatarakimasu.) Trabajo en una empresa.
べんきょうします | benkyō shimasu | estudiar | にほんご を べんきょう します。 | (nihongo o benkyō shimasu.) Estudio japonés.
かいます | kaimasu | comprar | くつ を かいます。 | (kutsu o kaimasu.) Compro zapatos.
あいます | aimasu | encontrarse | ともだち に あいます。 | (tomodachi ni aimasu.) Me encuentro con un amigo.
かきます | kakimasu | escribir | てがみ を かきます。 | (tegami o kakimasu.) Escribo una carta.
はなします | hanashimasu | hablar | にほんご で はなします。 | (nihongo de hanashimasu.) Hablo en japonés.
'''),
'A1:23': ('Adjetivos い', '''
おおきい | ōkii | grande | おおきい いえ | (ōkii ie) casa grande
ちいさい | chiisai | pequeño | ちいさい かばん | (chiisai kaban) bolso pequeño
あたらしい | atarashii | nuevo | あたらしい くるま | (atarashii kuruma) coche nuevo
ふるい | furui | viejo | ふるい ほん | (furui hon) libro viejo
たかい | takai | caro / alto | この くるま は たかい です。 | (kono kuruma wa takai desu.) Este coche es caro.
やすい | yasui | barato | この みせ は やすい です。 | (kono mise wa yasui desu.) Esta tienda es barata.
おもしろい | omoshiroi | interesante | この えいが は おもしろい です。 | (kono eiga wa omoshiroi desu.) Esta película es interesante.
いそがしい | isogashii | ocupado | きょう は いそがしい です。 | (kyō wa isogashii desu.) Hoy estoy ocupado.
'''),
'A1:24': ('Adjetivos な', '''
しずか | shizuka | tranquilo | しずか な へや | (shizuka na heya) habitación tranquila
にぎやか | nigiyaka | animado | にぎやか な まち | (nigiyaka na machi) ciudad animada
きれい | kirei | bonito / limpio | きれい な はな | (kirei na hana) flor bonita
ゆうめい | yūmei | famoso | ゆうめい な ひと | (yūmei na hito) persona famosa
すき | suki | gustar | ねこ が すき です。 | (neko ga suki desu.) Me gustan los gatos.
きらい | kirai | no gustar | さかな が きらい です。 | (sakana ga kirai desu.) No me gusta el pescado.
じょうず | jōzu | hábil | にほんご が じょうず です。 | (nihongo ga jōzu desu.) Hablas bien japonés.
へた | heta | torpe | うた が へた です。 | (uta ga heta desu.) Canto mal.
'''),
'A1:25': ('Escuela', '''
だいがく | daigaku | universidad | だいがく は とおい です。 | (daigaku wa tōi desu.) La universidad está lejos.
じゅぎょう | jugyō | clase | じゅぎょう は くじ に はじまります。 | (jugyō wa kuji ni hajimarimasu.) La clase empieza a las nueve.
しゅくだい | shukudai | deberes | しゅくだい を します。 | (shukudai o shimasu.) Hago los deberes.
テスト | tesuto | examen | あした テスト が あります。 | (ashita tesuto ga arimasu.) Mañana hay examen.
きょうしつ | kyōshitsu | aula | きょうしつ に はいります。 | (kyōshitsu ni hairimasu.) Entro al aula.
としょかん | toshokan | biblioteca | としょかん で べんきょう します。 | (toshokan de benkyō shimasu.) Estudio en la biblioteca.
やすみ | yasumi | descanso / día libre | きょう は やすみ です。 | (kyō wa yasumi desu.) Hoy es día libre.
クラス | kurasu | clase (grupo) | クラス に ともだち が います。 | (kurasu ni tomodachi ga imasu.) Tengo amigos en mi clase.
'''),
'A1:26': ('Objetos del aula', '''
ほん | hon | libro | ほん を よみます。 | (hon o yomimasu.) Leo un libro.
ノート | nōto | cuaderno | ノート に かきます。 | (nōto ni kakimasu.) Escribo en el cuaderno.
ペン | pen | bolígrafo | ペン を かして ください。 | (pen o kashite kudasai.) Présteme un bolígrafo.
えんぴつ | enpitsu | lápiz | えんぴつ で かきます。 | (enpitsu de kakimasu.) Escribo con lápiz.
じしょ | jisho | diccionario | じしょ を ひきます。 | (jisho o hikimasu.) Consulto el diccionario.
リュック | ryukku | mochila | リュック を もちます。 | (ryukku o mochimasu.) Llevo una mochila.
けしゴム | keshigomu | goma de borrar | けしゴム を ください。 | (keshigomu o kudasai.) Una goma, por favor.
とけい | tokei | reloj | とけい を みます。 | (tokei o mimasu.) Miro el reloj.
'''),
'A1:27': ('Animales', '''
いぬ | inu | perro | いぬ が すき です。 | (inu ga suki desu.) Me gustan los perros.
ねこ | neko | gato | ねこ が います。 | (neko ga imasu.) Hay un gato.
とり | tori | pájaro | とり が とんで います。 | (tori ga tonde imasu.) Un pájaro está volando.
かめ | kame | tortuga | かめ は ゆっくり あるきます。 | (kame wa yukkuri arukimasu.) La tortuga camina despacio.
うま | uma | caballo | うま に のります。 | (uma ni norimasu.) Monto a caballo.
うし | ushi | vaca | うし が います。 | (ushi ga imasu.) Hay una vaca.
ぶた | buta | cerdo | ぶた は ピンク です。 | (buta wa pinku desu.) El cerdo es rosa.
うさぎ | usagi | conejo | うさぎ は かわいい です。 | (usagi wa kawaii desu.) El conejo es mono.
'''),
'A1:28': ('El clima', '''
てんき | tenki | tiempo | きょう の てんき は いい です。 | (kyō no tenki wa ii desu.) Hoy hace buen tiempo.
あめ | ame | lluvia | あめ が ふります。 | (ame ga furimasu.) Llueve.
ゆき | yuki | nieve | ゆき が ふります。 | (yuki ga furimasu.) Nieva.
くもり | kumori | nublado | きょう は くもり です。 | (kyō wa kumori desu.) Hoy está nublado.
はれ | hare | despejado | あした は はれ です。 | (ashita wa hare desu.) Mañana estará despejado.
かぜ | kaze | viento | かぜ が つよい です。 | (kaze ga tsuyoi desu.) El viento es fuerte.
あつい | atsui | caluroso | きょう は あつい です。 | (kyō wa atsui desu.) Hoy hace calor.
さむい | samui | frío | ふゆ は さむい です。 | (fuyu wa samui desu.) El invierno es frío.
'''),
'A1:29': ('Estaciones', '''
はる | haru | primavera | はる は あたたかい です。 | (haru wa atatakai desu.) La primavera es cálida.
なつ | natsu | verano | なつ は あつい です。 | (natsu wa atsui desu.) El verano es caluroso.
あき | aki | otoño | あき は すずしい です。 | (aki wa suzushii desu.) El otoño es fresco.
ふゆ | fuyu | invierno | ふゆ は さむい です。 | (fuyu wa samui desu.) El invierno es frío.
さくら | sakura | cerezo | さくら は きれい です。 | (sakura wa kirei desu.) Los cerezos son bonitos.
うみ | umi | mar | なつ に うみ へ いきます。 | (natsu ni umi e ikimasu.) En verano voy al mar.
やま | yama | montaña | やま に のぼります。 | (yama ni noborimasu.) Subo a la montaña.
かわ | kawa | río | かわ は きれい です。 | (kawa wa kirei desu.) El río es bonito.
'''),
'A1:30': ('Direcciones', '''
みぎ | migi | derecha | みぎ に まがって ください。 | (migi ni magatte kudasai.) Gire a la derecha.
ひだり | hidari | izquierda | ひだり に あります。 | (hidari ni arimasu.) Está a la izquierda.
まっすぐ | massugu | recto | まっすぐ いって ください。 | (massugu itte kudasai.) Siga recto.
まえ | mae | delante | えき の まえ に あります。 | (eki no mae ni arimasu.) Está delante de la estación.
うしろ | ushiro | detrás | うしろ に います。 | (ushiro ni imasu.) Está detrás.
となり | tonari | al lado | ぎんこう の となり です。 | (ginkō no tonari desu.) Está al lado del banco.
ちかい | chikai | cerca | えき は ちかい です。 | (eki wa chikai desu.) La estación está cerca.
とおい | tōi | lejos | がっこう は とおい です。 | (gakkō wa tōi desu.) La escuela está lejos.
'''),
'A1:31': ('De compras', '''
かいもの | kaimono | compras | かいもの を します。 | (kaimono o shimasu.) Hago compras.
ねだん | nedan | precio | ねだん が たかい です。 | (nedan ga takai desu.) El precio es alto.
デパート | depāto | grandes almacenes | デパート へ いきます。 | (depāto e ikimasu.) Voy a los grandes almacenes.
えらびます | erabimasu | elegir | これ を えらびます。 | (kore o erabimasu.) Elijo esto.
うります | urimasu | vender | くつ を うります。 | (kutsu o urimasu.) Vendo zapatos.
セール | sēru | rebajas | いま セール です。 | (ima sēru desu.) Ahora hay rebajas.
ふくろ | fukuro | bolsa | ふくろ を ください。 | (fukuro o kudasai.) Una bolsa, por favor.
レジ | reji | caja | レジ は あそこ です。 | (reji wa asoko desu.) La caja está allí.
'''),
'A1:32': ('Dinero y precios', '''
えん | en | yen | ひゃく えん です。 | (hyaku en desu.) Son cien yenes.
いくら | ikura | cuánto | これ は いくら ですか。 | (kore wa ikura desu ka.) ¿Cuánto cuesta esto?
ぜんぶ | zenbu | todo / en total | ぜんぶ で いくら ですか。 | (zenbu de ikura desu ka.) ¿Cuánto es en total?
わりびき | waribiki | descuento | わりびき が あります。 | (waribiki ga arimasu.) Hay descuento.
おつり | otsuri | cambio | おつり を ください。 | (otsuri o kudasai.) El cambio, por favor.
さいふ | saifu | cartera | さいふ を わすれました。 | (saifu o wasuremashita.) Olvidé la cartera.
カード | kādo | tarjeta | カード で はらいます。 | (kādo de haraimasu.) Pago con tarjeta.
げんきん | genkin | efectivo | げんきん で おねがいします。 | (genkin de onegaishimasu.) En efectivo, por favor.
'''),
'A1:33': ('Aficiones', '''
しゅみ | shumi | afición | しゅみ は なん ですか。 | (shumi wa nan desu ka.) ¿Cuál es tu afición?
おんがく | ongaku | música | おんがく を ききます。 | (ongaku o kikimasu.) Escucho música.
えいが | eiga | película | えいが を みます。 | (eiga o mimasu.) Veo una película.
スポーツ | supōtsu | deporte | スポーツ が すき です。 | (supōtsu ga suki desu.) Me gusta el deporte.
りょこう | ryokō | viaje | りょこう が すき です。 | (ryokō ga suki desu.) Me gusta viajar.
りょうり | ryōri | cocina | りょうり を します。 | (ryōri o shimasu.) Cocino.
ゲーム | gēmu | videojuego | ゲーム を します。 | (gēmu o shimasu.) Juego videojuegos.
しゃしん | shashin | foto | しゃしん を とります。 | (shashin o torimasu.) Hago fotos.
'''),
'A1:34': ('Preguntas', '''
なに | nani | qué | なに を たべますか。 | (nani o tabemasu ka.) ¿Qué comes?
だれ | dare | quién | あの ひと は だれ ですか。 | (ano hito wa dare desu ka.) ¿Quién es esa persona?
どこ | doko | dónde | えき は どこ ですか。 | (eki wa doko desu ka.) ¿Dónde está la estación?
どちら | dochira | cuál (de dos) | どちら が すき ですか。 | (dochira ga suki desu ka.) ¿Cuál te gusta más?
どう | dō | cómo | いかが ですか。 どう ですか。 | (ikaga desu ka. dō desu ka.) ¿Qué tal?
なぜ | naze | por qué | なぜ いきませんか。 | (naze ikimasen ka.) ¿Por qué no vas?
いくつ | ikutsu | cuántos | いくつ ありますか。 | (ikutsu arimasu ka.) ¿Cuántos hay?
どれ | dore | cuál | どれ が いい ですか。 | (dore ga ii desu ka.) ¿Cuál es mejor?
'''),
'A1:35': ('Cortesía y frases útiles', '''
おねがいします | onegaishimasu | por favor (petición) | みず を おねがいします。 | (mizu o onegaishimasu.) Agua, por favor.
どうぞ | dōzo | adelante | どうぞ、はいって ください。 | (dōzo, haitte kudasai.) Adelante, pase.
どういたしまして | dō itashimashite | de nada | どういたしまして。 | (dō itashimashite.) De nada.
だいじょうぶ | daijōbu | está bien | だいじょうぶ です か。 | (daijōbu desu ka.) ¿Estás bien?
わかりました | wakarimashita | entendido | はい、わかりました。 | (hai, wakarimashita.) Sí, entendido.
わかりません | wakarimasen | no entiendo | すみません、わかりません。 | (sumimasen, wakarimasen.) Perdón, no entiendo.
もう いちど | mō ichido | otra vez | もう いちど おねがいします。 | (mō ichido onegaishimasu.) Otra vez, por favor.
ちょっと まって | chotto matte | espera un momento | ちょっと まって ください。 | (chotto matte kudasai.) Espere un momento, por favor.
'''),
})

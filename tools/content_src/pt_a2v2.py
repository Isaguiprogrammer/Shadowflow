import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pt_vhelp import V

VOC = V({
'A2:18': ('Emociones', """
feliz | fe-LIS | feliz | Estou muito feliz hoje. | Estoy muy feliz hoy.
triste | TRIS-chi | triste | Ele ficou triste com a notícia. | Se puso triste con la noticia.
bravo | BRA-vu | enfadado (Brasil) | Minha mãe ficou brava. | Mi madre se enfadó.
nervoso | ner-VO-zu | nervioso | Estou nervoso com a entrevista. | Estoy nervioso por la entrevista.
preocupado | preo-ku-PA-du | preocupado | Fiquei preocupada com você. | Me preocupé por ti.
animado | a-ni-MA-du | ilusionado, con ganas | Estou animado para a viagem. | Tengo muchas ganas del viaje.
com saudade | kom sau-DA-ji | echar de menos | Estou com saudade de você. | Te echo de menos.
envergonhado | en-ver-go-NHA-du | avergonzado | Fiquei envergonhado. | Me dio vergüenza.
aliviado | a-li-vi-A-du | aliviado | Que alívio! Estou aliviada. | ¡Qué alivio! Estoy aliviada.
com medo | kom ME-du | con miedo | Estou com medo de altura. | Tengo miedo a las alturas.
"""),
'A2:19': ('Personalidad', """
simpático | sin-PA-chi-ku | simpático, amable | Ela é muito simpática. | Ella es muy simpática.
legal | le-GAU | majo, chévere | Seu irmão é legal. | Tu hermano es majo.
chato | CHA-tu | pesado, aburrido | Que filme chato! | ¡Qué película más aburrida!
engraçado | en-gra-SA-du | gracioso | Ele é muito engraçado. | Es muy gracioso.
tímido | CHI-mi-du | tímido | Eu era tímido na escola. | Era tímido en la escuela.
teimoso | tei-MO-zu | terco | Não seja teimoso! | ¡No seas terco!
esperto | es-PÉR-tu | listo, astuto | Que criança esperta! | ¡Qué niño tan listo!
preguiçoso | pre-gi-SO-zu | perezoso | Hoje estou preguiçoso. | Hoy estoy perezoso.
educado | e-du-KA-du | educado | Ele é muito educado. | Es muy educado.
mal-humorado | MAU u-mo-RA-du | malhumorado | Ele acorda mal-humorado. | Se despierta de mal humor.
"""),
'A2:20': ('Describir personas', """
alto | AU-tu | alto | Meu pai é alto. | Mi padre es alto.
baixo | BAI-chu | bajo | Ela é baixinha. | Ella es bajita.
magro | MA-gru | delgado | Ele está mais magro. | Está más delgado.
cabelo | ka-BE-lu | pelo | Ela tem cabelo cacheado. | Tiene el pelo rizado.
olhos | Ó-lhus | ojos | Tem olhos verdes. | Tiene ojos verdes.
barba | BAR-ba | barba | Ele deixou a barba crescer. | Se dejó crecer la barba.
loiro | LOI-ru | rubio | O menino é loiro. | El niño es rubio.
moreno | mo-RE-nu | moreno | Sou moreno. | Soy moreno.
óculos | Ó-ku-lus | gafas | Uso óculos para ler. | Uso gafas para leer.
parecido | pa-re-SI-du | parecido | Você é parecido com sua mãe. | Te pareces a tu madre.
"""),
'A2:21': ('Ciudad y campo', """
cidade | si-DA-ji | ciudad | Moro numa cidade grande. | Vivo en una ciudad grande.
interior | in-te-ri-OR | interior, campo | Meus avós moram no interior. | Mis abuelos viven en el campo.
fazenda | fa-ZEN-da | hacienda, granja | Passamos férias na fazenda. | Pasamos las vacaciones en la granja.
bairro | BAI-hu | barrio | Meu bairro é tranquilo. | Mi barrio es tranquilo.
centro | SEN-tru | centro | Trabalho no centro. | Trabajo en el centro.
trânsito | TRAN-zi-tu | tráfico | O trânsito está parado. | El tráfico está parado.
barulho | ba-RU-lhu | ruido | Tem muito barulho aqui. | Aquí hay mucho ruido.
tranquilo | tran-KUI-lu | tranquilo | O campo é tranquilo. | El campo es tranquilo.
rio | HI-u | río | Tem um rio perto da casa. | Hay un río cerca de la casa.
morro | MO-hu | cerro, colina | Subimos o morro a pé. | Subimos el cerro a pie.
"""),
'A2:22': ('Cocinar', """
cozinhar | ko-zi-NHAR | cocinar | Adoro cozinhar. | Me encanta cocinar.
panela | pa-NÉ-la | olla | Coloque na panela. | Ponlo en la olla.
frigideira | fri-ji-DEI-ra | sartén | Esquente a frigideira. | Calienta la sartén.
forno | FOR-nu | horno | O bolo está no forno. | La torta está en el horno.
fogão | fo-GÃU | cocina (aparato) | Desliga o fogão. | Apaga la cocina.
cortar | kor-TAR | cortar | Corte a cebola. | Corta la cebolla.
ferver | fer-VER | hervir | Espere a água ferver. | Espera a que hierva el agua.
temperar | tem-pe-RAR | sazonar | Tempere com sal e alho. | Sazona con sal y ajo.
receita | he-SEI-ta | receta | Me passa a receita? | ¿Me pasas la receta?
gostoso | gos-TO-zu | rico, sabroso | Que bolo gostoso! | ¡Qué torta tan rica!
"""),
'A2:23': ('Ejercicio', """
exercício | e-zer-SI-siu | ejercicio | Faço exercício todo dia. | Hago ejercicio todos los días.
malhar | ma-LHAR | entrenar (gimnasio) | Vou malhar depois do trabalho. | Voy a entrenar después del trabajo.
caminhar | ka-mi-NHAR | caminar | Caminho na praia de manhã. | Camino en la playa por la mañana.
alongar | a-lon-GAR | estirar | Alongue antes de correr. | Estira antes de correr.
pedalar | pe-da-LAR | andar en bici | Pedalo nos fins de semana. | Ando en bici los fines de semana.
nadar | na-DAR | nadar | Aprendi a nadar cedo. | Aprendí a nadar pronto.
cansado | kan-SA-du | cansado | Fiquei muito cansado. | Quedé muy cansado.
suar | su-AR | sudar | Suei muito hoje. | Sudé mucho hoy.
treino | TREI-nu | entrenamiento | O treino foi pesado. | El entrenamiento fue duro.
em forma | ein FÓR-ma | en forma | Quero ficar em forma. | Quiero ponerme en forma.
"""),
'A2:24': ('Celebraciones (tradiciones)', """
Festa Junina | FÉS-ta ju-NI-na | fiesta de junio | Na Festa Junina tem quadrilha. | En la Fiesta Junina hay baile típico.
fantasia | fan-ta-ZI-a | disfraz | Qual é sua fantasia de Carnaval? | ¿Cuál es tu disfraz de Carnaval?
bloco | BLÓ-ku | comparsa | Fomos a um bloco de rua. | Fuimos a una comparsa callejera.
fogos | FÓ-gus | fuegos artificiales | Os fogos foram lindos. | Los fuegos fueron preciosos.
Páscoa | PAS-koa | Pascua | Na Páscoa damos ovos de chocolate. | En Pascua damos huevos de chocolate.
ceia | SEI-a | cena (de Navidad) | A ceia de Natal é à meia-noite. | La cena de Navidad es a medianoche.
parabéns | pa-ra-BÊINS | felicidades | Parabéns pelo seu aniversário! | ¡Felicidades por tu cumpleaños!
bolo | BO-lu | pastel, torta | Cortamos o bolo. | Cortamos la torta.
vela | VÉ-la | vela | Assopra as velas! | ¡Sopla las velas!
desfile | des-FI-li | desfile | O desfile das escolas de samba. | El desfile de las escuelas de samba.
"""),
'A2:25': ('La infancia', """
infância | in-FAN-sia | infancia | Tive uma infância feliz. | Tuve una infancia feliz.
brincar | brin-KAR | jugar (niños) | Brincávamos na rua. | Jugábamos en la calle.
brinquedo | brin-KE-du | juguete | Meu brinquedo favorito era uma bola. | Mi juguete favorito era una pelota.
criança | kri-AN-sa | niño, niña | Quando eu era criança… | Cuando era niño…
lembrar | lem-BRAR | recordar | Lembro bem dessa época. | Recuerdo bien esa época.
escola primária | es-KÓ-la pri-MA-ria | escuela primaria | Minha escola primária era pequena. | Mi escuela primaria era pequeña.
travessura | tra-ve-SU-ra | travesura | Fiz muita travessura. | Hice muchas travesuras.
crescer | kre-SER | crecer | Cresci no interior. | Crecí en el campo.
saudade | sau-DA-ji | nostalgia, añoranza | Que saudade daquele tempo! | ¡Qué nostalgia de aquel tiempo!
apelido | a-pe-LI-du | apodo | Meu apelido era Juju. | Mi apodo era Juju.
"""),
'A2:26': ('Planes y futuro', """
futuro | fu-TU-ru | futuro | Penso muito no futuro. | Pienso mucho en el futuro.
sonho | SO-nhu | sueño (meta) | Meu sonho é morar na praia. | Mi sueño es vivir en la playa.
pretender | pre-ten-DER | tener intención | Pretendo estudar fora. | Tengo pensado estudiar fuera.
economizar | e-ko-no-mi-ZAR | ahorrar | Estou economizando para a viagem. | Estoy ahorrando para el viaje.
mudar | mu-DAR | mudarse; cambiar | Vou mudar de cidade. | Me voy a mudar de ciudad.
meta | MÉ-ta | meta | Minha meta é falar português. | Mi meta es hablar portugués.
daqui a | da-KI a | dentro de | Daqui a um ano, eu me formo. | Dentro de un año me gradúo.
talvez | tau-VÊS | quizás | Talvez eu viaje em julho. | Quizás viaje en julio.
planejar | pla-ne-JAR | planear | Estamos planejando o casamento. | Estamos planeando la boda.
próximo | PRÓ-si-mu | próximo | No próximo ano vou mudar. | El próximo año me mudo.
"""),
'A2:27': ('Mascotas', """
cachorro | ka-CHO-hu | perro | Tenho um cachorro. | Tengo un perro.
gato | GA-tu | gato | O gato dorme o dia todo. | El gato duerme todo el día.
bicho de estimação | BI-chu de es-chi-ma-SÃU | mascota | Você tem bicho de estimação? | ¿Tienes mascota?
passarinho | pa-sa-RI-nhu | pajarito | O passarinho canta de manhã. | El pajarito canta por la mañana.
passear com | pa-se-AR kom | sacar a pasear | Passeio com o cachorro à noite. | Saco a pasear al perro de noche.
ração | ha-SÃU | pienso, comida | Acabou a ração do gato. | Se acabó la comida del gato.
veterinário | ve-te-ri-NA-riu | veterinario | Levei o cachorro ao veterinário. | Llevé al perro al veterinario.
latir | la-CHIR | ladrar | O cachorro late muito. | El perro ladra mucho.
coleira | ko-LEI-ra | collar (de perro) | Põe a coleira nele. | Ponle el collar.
adotar | a-do-TAR | adoptar | Adotamos uma gatinha. | Adoptamos una gatita.
"""),
'A2:28': ('Dinero y precios', """
dinheiro | ji-NHEI-ru | dinero | Não tenho dinheiro agora. | No tengo dinero ahora.
caro | KA-ru | caro | Está caro demais. | Está demasiado caro.
barato | ba-RA-tu | barato | Esse é mais barato. | Este es más barato.
troco | TRO-ku | cambio, vuelto | Pode ficar com o troco. | Puede quedarse con el cambio.
cartão | kar-TÃU | tarjeta | Pago com cartão. | Pago con tarjeta.
à vista | a VIS-ta | al contado | Se pagar à vista tem desconto. | Si paga al contado hay descuento.
parcelar | par-se-LAR | pagar a plazos | Parcelei em dez vezes. | Lo pagué en diez cuotas.
desconto | des-KÕ-tu | descuento | Tem desconto para estudante? | ¿Hay descuento para estudiantes?
gastar | gas-TAR | gastar | Gastei muito este mês. | Gasté mucho este mes.
conta | KÕ-ta | cuenta, factura | Chegou a conta de luz. | Llegó la factura de la luz.
"""),
'A2:29': ('Emergencias', """
socorro | so-KO-hu | socorro | Socorro! Alguém me ajuda! | ¡Socorro! ¡Que alguien me ayude!
emergência | e-mer-JEN-sia | emergencia | É uma emergência! | ¡Es una emergencia!
ambulância | am-bu-LAN-sia | ambulancia | Chame uma ambulância! | ¡Llame una ambulancia!
polícia | po-LI-sia | policía | Liguei para a polícia. | Llamé a la policía.
bombeiros | bom-BEI-rus | bomberos | Os bombeiros chegaram rápido. | Los bomberos llegaron rápido.
acidente | a-si-DEN-chi | accidente | Houve um acidente na estrada. | Hubo un accidente en la carretera.
roubar | hou-BAR | robar | Roubaram minha bolsa. | Me robaron el bolso.
ferido | fe-RI-du | herido | Tem alguém ferido? | ¿Hay algún herido?
incêndio | in-SEN-djiu | incendio | Houve um incêndio no prédio. | Hubo un incendio en el edificio.
pronto-socorro | PRON-tu so-KO-hu | urgencias | Levaram ele ao pronto-socorro. | Lo llevaron a urgencias.
"""),
'A2:30': ('Problemas en el hotel', """
reclamar | he-kla-MAR | quejarse | Quero reclamar do barulho. | Quiero quejarme del ruido.
quebrado | ke-BRA-du | roto | O chuveiro está quebrado. | La ducha está rota.
sujo | SU-ju | sucio | O banheiro está sujo. | El baño está sucio.
chuveiro | chu-VEI-ru | ducha | O chuveiro não esquenta. | La ducha no calienta.
ar-condicionado | AR kon-di-sio-NA-du | aire acondicionado | O ar-condicionado faz barulho. | El aire acondicionado hace ruido.
trocar de quarto | tro-KAR de KUAR-tu | cambiar de habitación | Posso trocar de quarto? | ¿Puedo cambiar de habitación?
vazamento | va-za-MEN-tu | fuga de agua | Tem um vazamento na pia. | Hay una fuga en el lavabo.
lençol | len-SÓU | sábana | Pode trocar o lençol? | ¿Puede cambiar la sábana?
travesseiro | tra-ve-SEI-ru | almohada | Preciso de outro travesseiro. | Necesito otra almohada.
gerente | je-REN-chi | gerente | Quero falar com o gerente. | Quiero hablar con el gerente.
"""),
'A2:31': ('Redes sociales', """
rede social | HE-ji so-si-AU | red social | Uso pouco as redes sociais. | Uso poco las redes sociales.
postar | pos-TAR | publicar | Postei uma foto da viagem. | Publiqué una foto del viaje.
curtir | kur-CHIR | dar me gusta; disfrutar | Curti sua foto. | Le di me gusta a tu foto.
seguir | se-GIR | seguir | Te sigo no Instagram. | Te sigo en Instagram.
seguidor | se-gi-DOR | seguidor | Ela tem muitos seguidores. | Ella tiene muchos seguidores.
comentar | ko-men-TAR | comentar | Comentei no seu post. | Comenté en tu publicación.
compartilhar | kom-par-chi-LHAR | compartir | Compartilha o link? | ¿Compartes el enlace?
perfil | per-FIU | perfil | Mudei a foto do perfil. | Cambié la foto de perfil.
grupo | GRU-pu | grupo | Te adicionei no grupo. | Te añadí al grupo.
bloquear | blo-ke-AR | bloquear | Bloqueei esse número. | Bloqueé ese número.
"""),
'A2:32': ('Vecinos', """
vizinho | vi-ZI-nhu | vecino | Meu vizinho é muito simpático. | Mi vecino es muy simpático.
prédio | PRÉ-djiu | edificio | Moro num prédio antigo. | Vivo en un edificio antiguo.
porteiro | por-TEI-ru | portero | O porteiro recebeu o pacote. | El portero recibió el paquete.
andar | an-DAR | piso, planta | Moro no quinto andar. | Vivo en el quinto piso.
elevador | e-le-va-DOR | ascensor | O elevador está quebrado. | El ascensor está roto.
condomínio | kon-do-MI-niu | comunidad de vecinos | A reunião do condomínio é hoje. | La reunión de vecinos es hoy.
barulhento | ba-ru-LHEN-tu | ruidoso | O vizinho de cima é barulhento. | El vecino de arriba es ruidoso.
emprestar | em-pres-TAR | prestar | Pode me emprestar uma escada? | ¿Me prestas una escalera?
favor | fa-VOR | favor | Pode me fazer um favor? | ¿Me haces un favor?
garagem | ga-RA-jem | garaje | O carro está na garagem. | El coche está en el garaje.
"""),
'A2:33': ('Problemas de transporte', """
atrasado | a-tra-ZA-du | retrasado | O ônibus está atrasado. | El bus está retrasado.
cancelado | kan-se-LA-du | cancelado | O voo foi cancelado. | El vuelo fue cancelado.
lotado | lo-TA-du | abarrotado | O metrô está lotado. | El metro está abarrotado.
greve | GRÉ-vi | huelga | Tem greve de ônibus hoje. | Hay huelga de buses hoy.
engarrafamento | en-ga-ha-fa-MEN-tu | atasco | Peguei um engarrafamento. | Me agarró un atasco.
perder | per-DER | perder | Perdi o último trem. | Perdí el último tren.
pneu furado | PNÊU fu-RA-du | rueda pinchada | O carro está com pneu furado. | El coche tiene una rueda pinchada.
quebrar | ke-BRAR | averiarse | O ônibus quebrou no caminho. | El bus se averió en el camino.
desvio | des-VI-u | desvío | Tem um desvio na avenida. | Hay un desvío en la avenida.
baldeação | bau-dea-SÃU | transbordo | Faça a baldeação na Sé. | Haga transbordo en Sé.
"""),
'A2:34': ('Invitaciones', """
convidar | kon-vi-DAR | invitar | Quero te convidar para jantar. | Quiero invitarte a cenar.
aceitar | a-sei-TAR | aceptar | Aceito o convite! | ¡Acepto la invitación!
recusar | he-ku-ZAR | rechazar | Tive que recusar. | Tuve que rechazar.
infelizmente | in-fe-liz-MEN-chi | lamentablemente | Infelizmente não posso. | Lamentablemente no puedo.
com certeza | kom ser-TE-za | por supuesto | Com certeza, eu vou! | ¡Por supuesto, voy!
quem sabe | kein SA-bi | quizás | Quem sabe na próxima? | ¿Quizás la próxima?
compromisso | kom-pro-MI-su | compromiso | Já tenho um compromisso. | Ya tengo un compromiso.
aparecer | a-pa-re-SER | pasarse, aparecer | Aparece lá em casa! | ¡Pásate por casa!
levar | le-VAR | llevar | Posso levar alguma coisa? | ¿Puedo llevar algo?
confirmar | kon-fir-MAR | confirmar | Confirma até sexta? | ¿Confirmas hasta el viernes?
"""),
'A2:35': ('Expresiones útiles', """
tá bom | ta BÕ | está bien, vale | Tá bom, te espero. | Vale, te espero.
beleza | be-LE-za | genial, vale | Beleza, combinado! | ¡Vale, quedamos así!
de nada | ji NA-da | de nada | Obrigado! — De nada. | ¡Gracias! — De nada.
imagina | i-ma-JI-na | no hay de qué | Obrigada pela ajuda! — Imagina! | ¡Gracias por la ayuda! — ¡No hay de qué!
com licença | kom li-SEN-sa | con permiso, disculpe | Com licença, posso passar? | Disculpe, ¿puedo pasar?
desculpa | des-KUL-pa | perdón | Desculpa o atraso. | Perdón por el retraso.
que pena | ki PE-na | qué pena | Que pena que você não veio. | Qué pena que no viniste.
nossa | NÓ-sa | ¡vaya!, ¡guau! | Nossa, que lindo! | ¡Guau, qué bonito!
pois não | POIS NÃU | ¿en qué le ayudo? | Pois não, senhor? | ¿En qué le ayudo, señor?
fica à vontade | FI-ka a von-TA-ji | ponte cómodo | Entra, fica à vontade! | ¡Pasa, ponte cómodo!
"""),
})

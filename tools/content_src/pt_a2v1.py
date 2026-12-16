import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pt_vhelp import V

VOC = V({
'A2:0': ('Viajes y transporte', """
viagem | vi-A-jem | viaje | A viagem foi longa. | El viaje fue largo.
passagem | pa-SA-jem | pasaje, billete | Comprei a passagem online. | Compré el pasaje por internet.
mala | MA-la | maleta | Minha mala está pesada. | Mi maleta está pesada.
mochila | mo-CHI-la | mochila | Levo só uma mochila. | Llevo solo una mochila.
voo | VO-u | vuelo | O voo sai às nove. | El vuelo sale a las nueve.
ônibus | Ô-ni-bus | bus | Vamos de ônibus. | Vamos en bus.
trem | TRÊIN | tren | O trem está atrasado. | El tren está retrasado.
estrada | es-TRA-da | carretera | A estrada é perigosa à noite. | La carretera es peligrosa de noche.
pegar | pe-GAR | tomar (un transporte) | Peguei um táxi no aeroporto. | Tomé un taxi en el aeropuerto.
chegada | che-GA-da | llegada | A chegada é às seis. | La llegada es a las seis.
"""),
'A2:1': ('Hoteles y vacaciones', """
férias | FÉ-ri-as | vacaciones | Vou tirar férias em julho. | Voy a tomarme vacaciones en julio.
pousada | pou-ZA-da | posada, hostal | Ficamos numa pousada na praia. | Nos quedamos en una posada en la playa.
quarto de casal | KUAR-tu de ka-ZAU | habitación doble | Quero um quarto de casal. | Quiero una habitación doble.
diária | di-A-ria | tarifa por noche | A diária custa duzentos reais. | La noche cuesta doscientos reales.
café da manhã incluso | ka-FÉ da ma-NHÃ in-KLU-zu | desayuno incluido | O café da manhã está incluso? | ¿El desayuno está incluido?
recepção | he-cep-SÃU | recepción | Deixe a chave na recepção. | Deje la llave en la recepción.
toalha | to-A-lha | toalla | Pode trazer outra toalha? | ¿Puede traer otra toalla?
piscina | pi-SI-na | piscina | O hotel tem piscina. | El hotel tiene piscina.
praia | PRAI-a | playa | A praia fica a cinco minutos. | La playa queda a cinco minutos.
roteiro | ho-TEI-ru | itinerario | Já fiz o roteiro da viagem. | Ya hice el itinerario del viaje.
"""),
'A2:2': ('Restaurantes', """
cardápio | kar-DA-pi-u | carta, menú | Pode trazer o cardápio? | ¿Puede traer la carta?
garçom | gar-SÕ | camarero | O garçom foi muito simpático. | El camarero fue muy amable.
prato do dia | PRA-tu du DI-a | plato del día | Qual é o prato do dia? | ¿Cuál es el plato del día?
sobremesa | so-bre-ME-za | postre | De sobremesa, pudim. | De postre, flan.
gorjeta | gor-JE-ta | propina | A gorjeta já está inclusa. | La propina ya está incluida.
pedir | pe-DIR | pedir | Vamos pedir uma pizza? | ¿Pedimos una pizza?
porção | por-SÃU | ración | Uma porção de batata frita. | Una ración de papas fritas.
mal passado | mau pa-SA-du | poco hecho | Quero a carne mal passada. | Quiero la carne poco hecha.
a conta | a KÕ-ta | la cuenta | A conta, por favor. | La cuenta, por favor.
self-service | sel-fi SÊR-vis | bufé (por kilo) | Almoço num self-service perto do trabalho. | Almuerzo en un bufé cerca del trabajo.
"""),
'A2:3': ('Trabajos', """
emprego | em-PRE-gu | empleo | Estou procurando emprego. | Estoy buscando empleo.
trabalho | tra-BA-lhu | trabajo | O trabalho é perto de casa. | El trabajo está cerca de casa.
chefe | CHE-fi | jefe | Minha chefe é muito justa. | Mi jefa es muy justa.
salário | sa-LA-riu | sueldo | O salário é bom. | El sueldo es bueno.
advogado | a-dvo-GA-du | abogado | Ela é advogada. | Ella es abogada.
enfermeiro | en-fer-MEI-ru | enfermero | Meu irmão é enfermeiro. | Mi hermano es enfermero.
vendedor | ven-de-DOR | vendedor | O vendedor me ajudou. | El vendedor me ayudó.
garçonete | gar-so-NE-chi | camarera | Ela trabalha como garçonete. | Ella trabaja de camarera.
escritório | es-kri-TÓ-riu | oficina | Trabalho num escritório. | Trabajo en una oficina.
folga | FÓU-ga | día libre | Amanhã é minha folga. | Mañana es mi día libre.
"""),
'A2:4': ('Escuela y estudio', """
aula | AU-la | clase | A aula começa às oito. | La clase empieza a las ocho.
prova | PRÓ-va | examen | Tenho prova amanhã. | Tengo examen mañana.
nota | NÓ-ta | nota | Tirei uma nota boa. | Saqué una buena nota.
lição de casa | li-SÃU de KA-za | tarea | Já fez a lição de casa? | ¿Ya hiciste la tarea?
faculdade | fa-kul-DA-ji | universidad | Estudo Direito na faculdade. | Estudio Derecho en la universidad.
matéria | ma-TÉ-ria | asignatura | Minha matéria favorita é história. | Mi asignatura favorita es historia.
caderno | ka-DÊR-nu | cuaderno | Esqueci o caderno. | Olvidé el cuaderno.
estudar | es-tu-DAR | estudiar | Preciso estudar mais. | Necesito estudiar más.
passar de ano | pa-SAR de A-nu | aprobar el curso | Ele passou de ano. | Él aprobó el curso.
colega | ko-LÉ-ga | compañero | Minha colega me ajudou. | Mi compañera me ayudó.
"""),
'A2:5': ('Salud y cuerpo', """
saúde | sa-U-ji | salud | Saúde é o mais importante. | La salud es lo más importante.
médico | MÉ-ji-ku | médico | Vou ao médico hoje. | Voy al médico hoy.
dor | DOR | dolor | Estou com dor nas costas. | Me duele la espalda.
febre | FÉ-bri | fiebre | Ela está com febre. | Ella tiene fiebre.
gripe | GRI-pi | gripe | Peguei uma gripe forte. | Agarré una gripe fuerte.
remédio | he-MÉ-djiu | medicamento | Tomei o remédio. | Tomé el medicamento.
farmácia | far-MA-sia | farmacia | A farmácia abre 24 horas. | La farmacia abre 24 horas.
cabeça | ka-BE-sa | cabeza | Minha cabeça dói. | Me duele la cabeza.
barriga | ba-HI-ga | barriga, estómago | Estou com dor de barriga. | Me duele el estómago.
melhorar | me-lho-RAR | mejorar | Espero que você melhore. | Espero que mejores.
"""),
'A2:6': ('Tecnología', """
celular | se-lu-LAR | móvil | Meu celular está sem bateria. | Mi móvil no tiene batería.
carregador | ka-he-ga-DOR | cargador | Você tem carregador? | ¿Tienes cargador?
computador | kom-pu-ta-DOR | ordenador | O computador travou. | El ordenador se colgó.
senha | SE-nha | contraseña | Esqueci a senha. | Olvidé la contraseña.
baixar | bai-CHAR | descargar | Baixa o aplicativo. | Descarga la aplicación.
aplicativo | a-pli-ka-CHI-vu | aplicación | Uso um aplicativo de mapas. | Uso una aplicación de mapas.
tela | TÉ-la | pantalla | A tela quebrou. | Se rompió la pantalla.
travar | tra-VAR | colgarse, bloquearse | O celular travou de novo. | El móvil se colgó otra vez.
mandar | man-DAR | enviar | Me manda a foto? | ¿Me mandas la foto?
rede | HE-ji | red | A rede está lenta. | La red está lenta.
"""),
'A2:7': ('Celebraciones', """
festa | FÉS-ta | fiesta | A festa foi ótima. | La fiesta fue genial.
aniversário | a-ni-ver-SA-riu | cumpleaños | Hoje é meu aniversário. | Hoy es mi cumpleaños.
presente | pre-ZEN-chi | regalo | Comprei um presente pra ela. | Le compré un regalo.
convidado | kon-vi-DA-du | invitado | Tinha cem convidados. | Había cien invitados.
casamento | ka-za-MEN-tu | boda | O casamento é em maio. | La boda es en mayo.
Natal | na-TAU | Navidad | No Natal a família se reúne. | En Navidad la familia se reúne.
Ano-Novo | A-nu NO-vu | Año Nuevo | Passamos o Ano-Novo na praia. | Pasamos el Año Nuevo en la playa.
Carnaval | kar-na-VAU | Carnaval | O Carnaval de Salvador é enorme. | El Carnaval de Salvador es enorme.
comemorar | ko-me-mo-RAR | celebrar | Vamos comemorar sua promoção! | ¡Vamos a celebrar tu ascenso!
brinde | BRIN-ji | brindis | Um brinde aos noivos! | ¡Un brindis por los novios!
"""),
'A2:8': ('Direcciones', """
esquina | es-KI-na | esquina | Vire na próxima esquina. | Gire en la próxima esquina.
quarteirão | kuar-tei-RÃU | cuadra, manzana | Fica a dois quarteirões. | Queda a dos cuadras.
seguir em frente | se-GIR ein FREN-chi | seguir recto | Siga em frente até o semáforo. | Siga recto hasta el semáforo.
virar | vi-RAR | girar | Vire à esquerda. | Gire a la izquierda.
semáforo | se-MA-fo-ru | semáforo | Pare no semáforo. | Pare en el semáforo.
perto | PÉR-tu | cerca | O metrô fica perto. | El metro queda cerca.
longe | LÕ-ji | lejos | É longe para ir a pé. | Está lejos para ir a pie.
do lado de | du LA-du de | al lado de | O banco fica do lado da farmácia. | El banco está al lado de la farmacia.
em frente a | ein FREN-chi a | enfrente de | A loja fica em frente ao parque. | La tienda está enfrente del parque.
atravessar | a-tra-ve-SAR | cruzar | Atravesse a rua com cuidado. | Cruce la calle con cuidado.
"""),
'A2:9': ('TV, cine y música', """
filme | FIU-mi | película | Vamos ver um filme? | ¿Vemos una película?
série | SÉ-ri | serie | Estou viciado nessa série. | Estoy enganchado a esta serie.
novela | no-VÉ-la | telenovela | Minha avó assiste à novela. | Mi abuela ve la telenovela.
assistir | a-sis-CHIR | ver (TV, película) | Assisti a um documentário. | Vi un documental.
cantor | kan-TOR | cantante | Ela é uma cantora famosa. | Ella es una cantante famosa.
show | CHOU | concierto | Fui ao show do Caetano. | Fui al concierto de Caetano.
música | MU-zi-ka | música, canción | Adoro essa música! | ¡Me encanta esta canción!
ingresso | in-GRE-su | entrada | Comprei os ingressos. | Compré las entradas.
legenda | le-JEN-da | subtítulo | Prefiro com legenda. | Prefiero con subtítulos.
estreia | es-TRÉI-a | estreno | A estreia é sexta. | El estreno es el viernes.
"""),
'A2:10': ('Deporte', """
futebol | fu-chi-BÓU | fútbol | O futebol é paixão nacional. | El fútbol es pasión nacional.
jogo | JO-gu | partido | O jogo começa às quatro. | El partido empieza a las cuatro.
time | CHI-mi | equipo | Qual é o seu time? | ¿Cuál es tu equipo?
torcedor | tor-se-DOR | hincha | Os torcedores cantaram muito. | Los hinchas cantaron mucho.
gol | GÓU | gol | Que golaço! | ¡Qué golazo!
ganhar | ga-NHAR | ganar | Nosso time ganhou. | Nuestro equipo ganó.
perder | per-DER | perder | Perdemos por dois a um. | Perdimos dos a uno.
empatar | em-pa-TAR | empatar | O jogo empatou. | El partido empató.
academia | a-ka-de-MI-a | gimnasio | Vou à academia três vezes por semana. | Voy al gimnasio tres veces por semana.
correr | ko-HER | correr | Corro no parque todo dia. | Corro en el parque todos los días.
"""),
'A2:11': ('Planes', """
plano | PLA-nu | plan | Qual é o plano pra hoje? | ¿Cuál es el plan para hoy?
combinar | kom-bi-NAR | quedar, acordar | Combinamos às oito. | Quedamos a las ocho.
marcar | mar-KAR | quedar, fijar | Vamos marcar um café? | ¿Quedamos para un café?
convite | kon-VI-chi | invitación | Obrigado pelo convite! | ¡Gracias por la invitación!
fim de semana | FIN de se-MA-na | fin de semana | O que vai fazer no fim de semana? | ¿Qué vas a hacer el fin de semana?
desmarcar | dez-mar-KAR | cancelar (una cita) | Tive que desmarcar. | Tuve que cancelar.
topar | to-PAR | apuntarse | Você topa? | ¿Te apuntas?
sair | sa-IR | salir | Vamos sair hoje à noite? | ¿Salimos esta noche?
encontro | en-KÕ-tru | encuentro, cita | Tenho um encontro hoje. | Tengo una cita hoy.
disponível | dis-po-NI-veu | disponible | Você está disponível sábado? | ¿Estás disponible el sábado?
"""),
'A2:12': ('Ropa y tallas', """
camiseta | ka-mi-ZE-ta | camiseta | Uma camiseta branca. | Una camiseta blanca.
calça | KAU-sa | pantalón | Essa calça ficou larga. | Este pantalón me queda ancho.
vestido | ves-CHI-du | vestido | Que vestido lindo! | ¡Qué vestido tan bonito!
casaco | ka-ZA-ku | abrigo | Leva um casaco, faz frio. | Lleva un abrigo, hace frío.
tênis | TÊ-nis | zapatillas | Comprei um tênis novo. | Compré zapatillas nuevas.
tamanho | ta-MA-nhu | talla | Qual é o seu tamanho? | ¿Cuál es tu talla?
experimentar | es-pe-ri-men-TAR | probarse | Posso experimentar? | ¿Me lo puedo probar?
provador | pro-va-DOR | probador | O provador fica ali. | El probador está allí.
apertado | a-per-TA-du | apretado | Ficou apertado. | Me queda apretado.
liquidação | li-ki-da-SÃU | rebajas | A loja está em liquidação. | La tienda está de rebajas.
"""),
'A2:13': ('Estaciones y clima', """
verão | ve-RÃU | verano | O verão aqui é quente. | El verano aquí es caluroso.
inverno | in-VÉR-nu | invierno | No inverno faz frio. | En invierno hace frío.
outono | ou-TO-nu | otoño | O outono é agradável. | El otoño es agradable.
primavera | pri-ma-VÉ-ra | primavera | Na primavera tem flores. | En primavera hay flores.
chuva | CHU-va | lluvia | Que chuva forte! | ¡Qué lluvia tan fuerte!
calor | ka-LOR | calor | Está muito calor. | Hace mucho calor.
frio | FRI-u | frío | Estou com frio. | Tengo frío.
nublado | nu-BLA-du | nublado | O céu está nublado. | El cielo está nublado.
guarda-chuva | GUAR-da CHU-va | paraguas | Esqueci o guarda-chuva. | Olvidé el paraguas.
previsão do tempo | pre-vi-ZÃU du TEN-pu | pronóstico del tiempo | Vi a previsão do tempo. | Vi el pronóstico del tiempo.
"""),
'A2:14': ('Direcciones (en la ciudad)', """
rua | HU-a | calle | Moro nesta rua. | Vivo en esta calle.
avenida | a-ve-NI-da | avenida | A avenida Paulista é famosa. | La avenida Paulista es famosa.
praça | PRA-sa | plaza | Nos vemos na praça. | Nos vemos en la plaza.
calçada | kau-SA-da | acera | Ande na calçada. | Camina por la acera.
faixa de pedestres | FAI-cha de pe-DES-tris | paso de peatones | Atravesse na faixa. | Cruza por el paso de peatones.
ponto de ônibus | PÕ-tu de Ô-ni-bus | parada de bus | O ponto fica na esquina. | La parada está en la esquina.
estação | es-ta-SÃU | estación | A estação de metrô é ali. | La estación de metro está allí.
mapa | MA-pa | mapa | Vou olhar no mapa. | Voy a mirar en el mapa.
perdido | per-DJI-du | perdido | Acho que estou perdido. | Creo que estoy perdido.
caminho | ka-MI-nhu | camino | Esse é o caminho certo? | ¿Este es el camino correcto?
"""),
'A2:15': ('Tiempo libre', """
passear | pa-se-AR | pasear | Vamos passear no parque? | ¿Paseamos por el parque?
descansar | des-kan-SAR | descansar | Hoje quero descansar. | Hoy quiero descansar.
ler | LER | leer | Gosto de ler à noite. | Me gusta leer de noche.
hobby | RÓ-bi | pasatiempo | Meu hobby é fotografia. | Mi pasatiempo es la fotografía.
barzinho | bar-ZI-nhu | bar pequeño | Vamos num barzinho? | ¿Vamos a un bar?
churrasco | chu-HAS-ku | asado | Domingo tem churrasco. | El domingo hay asado.
shopping | CHÓ-pin | centro comercial | Fui ao shopping. | Fui al centro comercial.
desenhar | de-ze-NHAR | dibujar | Ela desenha muito bem. | Ella dibuja muy bien.
tocar | to-KAR | tocar (instrumento) | Toco violão. | Toco la guitarra.
violão | vio-LÃU | guitarra acústica | Aprendi violão sozinho. | Aprendí guitarra solo.
"""),
'A2:16': ('Teléfonos y tecnología', """
ligar | li-GAR | llamar; encender | Te ligo mais tarde. | Te llamo más tarde.
ligação | li-ga-SÃU | llamada | A ligação caiu. | Se cortó la llamada.
mensagem | men-SA-jem | mensaje | Mandei uma mensagem. | Mandé un mensaje.
recado | he-KA-du | recado | Quer deixar recado? | ¿Quiere dejar un recado?
áudio | AU-djiu | audio (nota de voz) | Ela mandou um áudio enorme. | Mandó un audio enorme.
carregar | ka-he-GAR | cargar | Preciso carregar o celular. | Necesito cargar el móvil.
sinal | si-NAU | señal | Aqui não tem sinal. | Aquí no hay señal.
fone de ouvido | FO-ni de ou-VI-du | auriculares | Esqueci o fone de ouvido. | Olvidé los auriculares.
atualizar | a-tua-li-ZAR | actualizar | Atualiza o aplicativo. | Actualiza la aplicación.
desligar | dez-li-GAR | colgar; apagar | Desliga o celular no cinema. | Apaga el móvil en el cine.
"""),
'A2:17': ('Música y cine', """
banda | BAN-da | banda, grupo | Qual é sua banda favorita? | ¿Cuál es tu grupo favorito?
samba | SAN-ba | samba | O samba nasceu no Rio. | La samba nació en Río.
letra | LE-tra | letra (de canción) | Sei a letra de cor. | Me sé la letra de memoria.
ator | a-TOR | actor | Ele é um ator brasileiro. | Es un actor brasileño.
diretor | ji-re-TOR | director | O diretor ganhou um prêmio. | El director ganó un premio.
dublado | du-BLA-du | doblado | Prefiro não dublado. | Prefiero no doblado.
cena | SE-na | escena | Que cena incrível! | ¡Qué escena increíble!
sessão | se-SÃU | sesión (de cine) | A próxima sessão é às oito. | La próxima sesión es a las ocho.
pipoca | pi-PÓ-ka | palomitas | Vamos comprar pipoca? | ¿Compramos palomitas?
fila | FI-la | cola, fila | A fila está enorme. | La cola es enorme.
"""),
})

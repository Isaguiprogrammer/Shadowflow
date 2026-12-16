import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pt_vhelp import V

VOC = V({
'B1:0': ('Opiniones y acuerdos', """
opinião | o-pi-NIÃU | opinión | Qual é a sua opinião? | ¿Cuál es tu opinión?
concordar | kon-kor-DAR | estar de acuerdo | Concordo com você. | Estoy de acuerdo contigo.
discordar | dis-kor-DAR | discrepar | Discordo dessa ideia. | No estoy de acuerdo con esa idea.
ponto de vista | PÕ-tu de VIS-ta | punto de vista | Respeito seu ponto de vista. | Respeto tu punto de vista.
argumento | ar-gu-MEN-tu | argumento | É um bom argumento. | Es un buen argumento.
convencer | kon-ven-SER | convencer | Você me convenceu. | Me convenciste.
fazer sentido | fa-ZER sen-CHI-du | tener sentido | Isso faz sentido. | Eso tiene sentido.
ter razão | TER ha-ZÃU | tener razón | Você tem razão. | Tienes razón.
polêmico | po-LÊ-mi-ku | polémico | É um tema polêmico. | Es un tema polémico.
de jeito nenhum | ji JEI-tu ne-NHUM | de ninguna manera | De jeito nenhum! | ¡De ninguna manera!
"""),
'B1:1': ('Medio ambiente', """
meio ambiente | MEI-u am-bi-EN-chi | medio ambiente | Precisamos proteger o meio ambiente. | Tenemos que proteger el medio ambiente.
poluição | po-lui-SÃU | contaminación | A poluição do ar piorou. | La contaminación del aire empeoró.
reciclar | he-si-KLAR | reciclar | Você recicla o lixo? | ¿Reciclas la basura?
lixo | LI-chu | basura | Joga o lixo na lixeira. | Tira la basura a la papelera.
desmatamento | dez-ma-ta-MEN-tu | deforestación | O desmatamento da Amazônia preocupa. | La deforestación de la Amazonía preocupa.
aquecimento global | a-ke-si-MEN-tu glo-BAU | calentamiento global | O aquecimento global é real. | El calentamiento global es real.
energia renovável | e-ner-JI-a he-no-VA-veu | energía renovable | Investir em energia renovável. | Invertir en energía renovable.
economizar água | e-ko-no-mi-ZAR A-gua | ahorrar agua | Feche a torneira para economizar água. | Cierra el grifo para ahorrar agua.
sacola plástica | sa-KÓ-la PLAS-chi-ka | bolsa de plástico | Evito sacola plástica. | Evito las bolsas de plástico.
sustentável | sus-ten-TA-veu | sostenible | Uma vida mais sustentável. | Una vida más sostenible.
"""),
'B1:2': ('Noticias y medios', """
notícia | no-CHI-sia | noticia | Viu a notícia? | ¿Viste la noticia?
jornal | jor-NAU | periódico; noticiero | Leio o jornal de manhã. | Leo el periódico por la mañana.
manchete | man-CHÉ-chi | titular | A manchete é sobre política. | El titular es sobre política.
jornalista | jor-na-LIS-ta | periodista | Ela é jornalista. | Ella es periodista.
fonte | FÕ-chi | fuente | Qual é a fonte? | ¿Cuál es la fuente?
notícia falsa | no-CHI-sia FAU-sa | noticia falsa | Cuidado com notícia falsa. | Cuidado con las noticias falsas.
entrevista | en-tre-VIS-ta | entrevista | Vi a entrevista do ministro. | Vi la entrevista del ministro.
ao vivo | au VI-vu | en directo | O jogo passa ao vivo. | El partido se emite en directo.
assinante | a-si-NAN-chi | suscriptor | Sou assinante do jornal. | Soy suscriptor del periódico.
divulgar | di-vul-GAR | difundir | A empresa divulgou os resultados. | La empresa difundió los resultados.
"""),
'B1:3': ('Sentimientos y personalidad', """
ciúme | si-U-mi | celos | Ele sente ciúme da irmã. | Él siente celos de su hermana.
inveja | in-VÉ-ja | envidia | Que inveja da sua viagem! | ¡Qué envidia de tu viaje!
orgulho | or-GU-lhu | orgullo | Tenho orgulho de você. | Estoy orgulloso de ti.
decepcionado | de-sep-sio-NA-du | decepcionado | Fiquei decepcionado com o resultado. | Me decepcionó el resultado.
grato | GRA-tu | agradecido | Sou muito grato pela ajuda. | Estoy muy agradecido por la ayuda.
ansioso | an-si-O-zu | ansioso | Estou ansioso pela viagem. | Estoy ansioso por el viaje.
sensível | sen-SI-veu | sensible | Ela é muito sensível. | Ella es muy sensible.
confiável | kon-fi-A-veu | fiable | É uma pessoa confiável. | Es una persona fiable.
egoísta | e-go-IS-ta | egoísta | Não seja egoísta. | No seas egoísta.
paciente | pa-si-EN-chi | paciente | Seja paciente comigo. | Ten paciencia conmigo.
"""),
'B1:4': ('Dinero y banca', """
conta corrente | KÕ-ta ko-HEN-chi | cuenta corriente | Abri uma conta corrente. | Abrí una cuenta corriente.
poupança | pou-PAN-sa | ahorro | Coloquei dinheiro na poupança. | Puse dinero en el ahorro.
empréstimo | em-PRÉS-chi-mu | préstamo | Pedi um empréstimo ao banco. | Pedí un préstamo al banco.
juros | JU-rus | intereses | Os juros estão altos. | Los intereses están altos.
dívida | DJI-vi-da | deuda | Paguei todas as dívidas. | Pagué todas las deudas.
boleto | bo-LE-tu | recibo bancario | Paguei o boleto no aplicativo. | Pagué el recibo en la app.
fatura | fa-TU-ra | factura (tarjeta) | A fatura do cartão chegou. | Llegó la factura de la tarjeta.
investir | in-ves-CHIR | invertir | Quero investir em ações. | Quiero invertir en acciones.
transferência | trans-fe-REN-sia | transferencia | Fiz a transferência ontem. | Hice la transferencia ayer.
orçamento | or-sa-MEN-tu | presupuesto | Fiz um orçamento mensal. | Hice un presupuesto mensual.
"""),
'B1:5': ('Educación y carreras', """
graduação | gra-dua-SÃU | grado universitario | Fiz graduação em Letras. | Hice el grado en Letras.
pós-graduação | PÓS gra-dua-SÃU | posgrado | Estou fazendo pós-graduação. | Estoy haciendo un posgrado.
mestrado | mes-TRA-du | máster | Ela tem mestrado em Economia. | Tiene un máster en Economía.
bolsa de estudos | BOU-sa de es-TU-dus | beca | Ganhei uma bolsa de estudos. | Gané una beca.
vestibular | ves-chi-bu-LAR | examen de acceso | Passei no vestibular. | Aprobé el examen de acceso.
formado | for-MA-du | graduado, licenciado | Sou formado em Direito. | Soy licenciado en Derecho.
estágio | es-TA-jiu | prácticas | Estou fazendo estágio numa empresa. | Estoy haciendo prácticas en una empresa.
diploma | dji-PLO-ma | título | Recebi o diploma. | Recibí el título.
carreira | ka-HEI-ra | carrera profesional | Quero mudar de carreira. | Quiero cambiar de carrera.
trancar a matrícula | tran-KAR a ma-TRI-ku-la | suspender la matrícula | Tranquei a matrícula por um semestre. | Suspendí la matrícula un semestre.
"""),
'B1:6': ('Vivienda y barrio', """
moradia | mo-ra-DJI-a | vivienda | O preço da moradia subiu. | El precio de la vivienda subió.
apartamento | a-par-ta-MEN-tu | piso | Moro num apartamento pequeno. | Vivo en un piso pequeño.
condomínio fechado | kon-do-MI-niu fe-CHA-du | urbanización cerrada | Eles moram num condomínio fechado. | Viven en una urbanización cerrada.
mudança | mu-DAN-sa | mudanza | A mudança é sábado. | La mudanza es el sábado.
reforma | he-FÓR-ma | reforma | A casa está em reforma. | La casa está en reforma.
encanador | en-ka-na-DOR | fontanero | Chamei o encanador. | Llamé al fontanero.
eletricista | e-le-tri-SIS-ta | electricista | O eletricista vem amanhã. | El electricista viene mañana.
vizinhança | vi-zi-NHAN-sa | vecindario | A vizinhança é tranquila. | El vecindario es tranquilo.
padaria | pa-da-RI-a | panadería | Tem uma padaria na esquina. | Hay una panadería en la esquina.
infraestrutura | in-fra-es-tru-TU-ra | infraestructura | O bairro tem boa infraestrutura. | El barrio tiene buena infraestructura.
"""),
'B1:7': ('Cocina', """
tempero | tem-PE-ru | condimento | Esse tempero é caseiro. | Este condimento es casero.
alho | A-lhu | ajo | Refogue o alho. | Sofría el ajo.
cebola | se-BO-la | cebolla | Corte a cebola em cubos. | Corte la cebolla en cubos.
feijão | fei-JÃU | frijoles | Arroz com feijão todo dia. | Arroz con frijoles todos los días.
mandioca | man-di-Ó-ka | yuca | Mandioca frita é uma delícia. | La yuca frita es una delicia.
assar | a-SAR | asar, hornear | Vou assar um frango. | Voy a asar un pollo.
grelhar | gre-LHAR | hacer a la parrilla | Grelhe o peixe. | Haz el pescado a la parrilla.
picar | pi-KAR | picar | Pique a salsinha. | Pica el perejil.
cru | KRU | crudo | O peixe está cru. | El pescado está crudo.
no ponto | nu PÕ-tu | en su punto | A carne está no ponto. | La carne está en su punto.
"""),
'B1:8': ('Problemas de viaje', """
extraviar | es-tra-vi-AR | extraviar | A companhia extraviou minha mala. | La aerolínea extravió mi maleta.
overbooking | o-ver-BU-kin | sobreventa | Teve overbooking no voo. | Hubo sobreventa en el vuelo.
remarcar | he-mar-KAR | cambiar la fecha | Preciso remarcar a passagem. | Necesito cambiar la fecha del pasaje.
reembolso | he-em-BOU-su | reembolso | Pedi o reembolso. | Pedí el reembolso.
seguro viagem | se-GU-ru vi-A-jem | seguro de viaje | Fiz seguro viagem. | Contraté un seguro de viaje.
fuso horário | FU-zu o-RA-riu | huso horario | O fuso horário é diferente. | El huso horario es distinto.
alfândega | au-FAN-de-ga | aduana | Passei pela alfândega. | Pasé por la aduana.
visto | VIS-tu | visado | Precisa de visto? | ¿Hace falta visado?
conexão | ko-ne-K-SÃU | escala, conexión | A conexão é em Brasília. | La escala es en Brasilia.
achados e perdidos | a-CHA-dus i per-DJI-dus | objetos perdidos | Fui aos achados e perdidos. | Fui a objetos perdidos.
"""),
'B1:9': ('Relaciones', """
namorado | na-mo-RA-du | novio | Meu namorado é chileno. | Mi novio es chileno.
namorar | na-mo-RAR | ser novios, salir con | Eles namoram há dois anos. | Son novios desde hace dos años.
ficar com | fi-KAR kom | enrollarse con | Ela ficou com ele na festa. | Ella se enrolló con él en la fiesta.
terminar | ter-mi-NAR | romper (pareja) | Eles terminaram. | Rompieron.
casar | ka-ZAR | casarse | Vamos casar em junho. | Nos casamos en junio.
noivo | NOI-vu | prometido | Esse é meu noivo. | Este es mi prometido.
brigar | bri-GAR | pelear | Eles brigaram de novo. | Se pelearon otra vez.
fazer as pazes | fa-ZER as PA-zis | reconciliarse | Já fizeram as pazes. | Ya se reconciliaron.
confiança | kon-fi-AN-sa | confianza | A confiança é tudo. | La confianza lo es todo.
paquerar | pa-ke-RAR | coquetear | Ele estava paquerando você! | ¡Estaba coqueteando contigo!
"""),
'B1:10': ('Consumo y quejas', """
consumidor | kon-su-mi-DOR | consumidor | Conheça seus direitos de consumidor. | Conoce tus derechos de consumidor.
garantia | ga-ran-CHI-a | garantía | Está na garantia? | ¿Está en garantía?
reclamação | he-kla-ma-SÃU | queja | Fiz uma reclamação. | Puse una queja.
atendimento | a-ten-dji-MEN-tu | atención al cliente | O atendimento foi péssimo. | La atención fue pésima.
defeito | de-FEI-tu | defecto | O produto veio com defeito. | El producto vino con defecto.
prazo de entrega | PRA-zu de en-TRE-ga | plazo de entrega | O prazo de entrega é de cinco dias. | El plazo de entrega es de cinco días.
nota fiscal | NÓ-ta fis-KAU | factura, ticket | Guarde a nota fiscal. | Guarda la factura.
trocar | tro-KAR | cambiar | Quero trocar o tamanho. | Quiero cambiar la talla.
cancelar | kan-se-LAR | cancelar | Quero cancelar a assinatura. | Quiero cancelar la suscripción.
cobrança indevida | ko-BRAN-sa in-de-VI-da | cobro indebido | Recebi uma cobrança indevida. | Recibí un cobro indebido.
"""),
'B1:11': ('Cultura y ocio', """
exposição | es-po-zi-SÃU | exposición | Fomos a uma exposição de arte. | Fuimos a una exposición de arte.
museu | mu-ZÊU | museo | O museu abre aos domingos. | El museo abre los domingos.
peça de teatro | PÉ-sa de te-A-tru | obra de teatro | Vimos uma peça ótima. | Vimos una obra genial.
espetáculo | es-pe-TA-ku-lu | espectáculo | O espetáculo foi lindo. | El espectáculo fue precioso.
ingresso esgotado | in-GRE-su ez-go-TA-du | entradas agotadas | Os ingressos estão esgotados. | Las entradas están agotadas.
festival | fes-chi-VAU | festival | Vamos ao festival de música? | ¿Vamos al festival de música?
roda de samba | HÓ-da de SAN-ba | rueda de samba | Toda sexta tem roda de samba. | Cada viernes hay rueda de samba.
artesanato | ar-te-za-NA-tu | artesanía | Comprei artesanato na feira. | Compré artesanía en la feria.
feira | FEI-ra | feria, mercadillo | A feira é aos sábados. | El mercadillo es los sábados.
programação | pro-gra-ma-SÃU | programación | Vi a programação do fim de semana. | Vi la programación del fin de semana.
"""),
'B1:12': ('Experiencias de viaje', """
mochilão | mo-chi-LÃU | viaje de mochilero | Fiz um mochilão pela América do Sul. | Hice un viaje de mochilero por Sudamérica.
paisagem | pai-ZA-jem | paisaje | Que paisagem incrível! | ¡Qué paisaje increíble!
trilha | TRI-lha | sendero | Fizemos uma trilha na serra. | Hicimos un sendero en la sierra.
cachoeira | ka-cho-EI-ra | cascada | Tomamos banho de cachoeira. | Nos bañamos en una cascada.
pôr do sol | POR du SÓU | atardecer | O pôr do sol foi lindo. | El atardecer fue precioso.
lembrança | lem-BRAN-sa | recuerdo (souvenir) | Trouxe uma lembrança pra você. | Te traje un recuerdo.
conhecer | ko-nhe-SER | conocer (lugar) | Quero conhecer o Pantanal. | Quiero conocer el Pantanal.
hospitaleiro | os-pi-ta-LEI-ru | hospitalario | O povo é muito hospitaleiro. | La gente es muy hospitalaria.
inesquecível | i-nes-ke-SI-veu | inolvidable | Foi uma viagem inesquecível. | Fue un viaje inolvidable.
aventura | a-ven-TU-ra | aventura | Que aventura! | ¡Qué aventura!
"""),
'B1:13': ('La oficina', """
reunião | heu-ni-ÃU | reunión | Tenho reunião às dez. | Tengo reunión a las diez.
prazo | PRA-zu | plazo | O prazo é sexta. | El plazo es el viernes.
relatório | he-la-TÓ-riu | informe | Terminei o relatório. | Terminé el informe.
planilha | pla-NI-lha | hoja de cálculo | Atualize a planilha. | Actualiza la hoja de cálculo.
equipe | e-KI-pi | equipo | Nossa equipe é ótima. | Nuestro equipo es genial.
colega de trabalho | ko-LÉ-ga de tra-BA-lhu | compañero de trabajo | Meu colega de trabalho me ajudou. | Mi compañero de trabajo me ayudó.
cargo | KAR-gu | puesto | Qual é o seu cargo? | ¿Cuál es tu puesto?
promoção | pro-mo-SÃU | ascenso | Ganhei uma promoção. | Me ascendieron.
hora extra | Ó-ra ES-tra | hora extra | Fiz hora extra ontem. | Hice horas extra ayer.
home office | rom Ó-fis | teletrabajo | Hoje estou de home office. | Hoy teletrabajo.
"""),
'B1:14': ('Vida sana', """
alimentação | a-li-men-ta-SÃU | alimentación | Uma alimentação equilibrada. | Una alimentación equilibrada.
dieta | dji-É-ta | dieta | Estou de dieta. | Estoy a dieta.
sedentário | se-den-TA-riu | sedentario | A vida sedentária faz mal. | La vida sedentaria es perjudicial.
sono | SO-nu | sueño (dormir) | Preciso de oito horas de sono. | Necesito ocho horas de sueño.
estresse | es-TRÉ-si | estrés | O estresse afeta a saúde. | El estrés afecta a la salud.
hidratar | i-dra-TAR | hidratar | Lembre de se hidratar. | Acuérdate de hidratarte.
evitar | e-vi-TAR | evitar | Evito açúcar. | Evito el azúcar.
hábito | A-bi-tu | hábito | Mudei meus hábitos. | Cambié mis hábitos.
check-up | che-KÃ-pi | revisión médica | Fiz um check-up completo. | Me hice una revisión completa.
fazer bem | fa-ZER BÊIN | sentar bien | Caminhar faz bem. | Caminar sienta bien.
"""),
'B1:15': ('Relaciones (familia y amigos)', """
parente | pa-REN-chi | pariente | Tenho muitos parentes no Sul. | Tengo muchos parientes en el Sur.
sogra | SÓ-gra | suegra | Minha sogra cozinha muito bem. | Mi suegra cocina muy bien.
cunhado | ku-NHA-du | cuñado | Meu cunhado é engenheiro. | Mi cuñado es ingeniero.
afilhado | a-fi-LHA-du | ahijado | Sou madrinha do meu afilhado. | Soy madrina de mi ahijado.
melhor amigo | me-LHOR a-MI-gu | mejor amigo | Ele é meu melhor amigo. | Es mi mejor amigo.
conviver | kon-vi-VER | convivir | É fácil conviver com ela. | Es fácil convivir con ella.
apoiar | a-po-IAR | apoyar | Minha família sempre me apoiou. | Mi familia siempre me apoyó.
se dar bem | si DAR BÊIN | llevarse bien | Eu me dou bem com meu irmão. | Me llevo bien con mi hermano.
afastar-se | a-fas-TAR si | alejarse | A gente se afastou. | Nos alejamos.
reencontrar | he-en-kon-TRAR | reencontrar | Reencontrei um amigo de infância. | Me reencontré con un amigo de la infancia.
"""),
'B1:16': ('Internet', """
navegar | na-ve-GAR | navegar | Passo horas navegando. | Paso horas navegando.
site | SAI-chi | sitio web | Entrei no site da empresa. | Entré en la web de la empresa.
link | LIN-ki | enlace | Me manda o link? | ¿Me mandas el enlace?
cadastro | ka-DAS-tru | registro | Faça seu cadastro. | Haz tu registro.
login | LÓ-gin | inicio de sesión | Não consigo fazer login. | No consigo iniciar sesión.
nuvem | NU-vem | nube | Salvei na nuvem. | Lo guardé en la nube.
hacker | RÉ-ker | pirata informático | Um hacker invadiu a conta. | Un pirata entró en la cuenta.
golpe | GÓU-pi | estafa | Cuidado, é golpe! | ¡Cuidado, es una estafa!
privacidade | pri-va-si-DA-ji | privacidad | Proteja sua privacidade. | Protege tu privacidad.
viralizar | vi-ra-li-ZAR | hacerse viral | O vídeo viralizou. | El vídeo se hizo viral.
"""),
'B1:17': ('Delito y ley', """
crime | KRI-mi | delito | Isso é crime. | Eso es delito.
assalto | a-SAU-tu | atraco | Houve um assalto no ônibus. | Hubo un atraco en el bus.
ladrão | la-DRÃU | ladrón | O ladrão fugiu. | El ladrón huyó.
boletim de ocorrência | bo-le-CHIN de o-ko-HEN-sia | denuncia | Fiz um boletim de ocorrência. | Puse una denuncia.
testemunha | tes-te-MU-nha | testigo | Você foi testemunha? | ¿Fuiste testigo?
lei | LEI | ley | Todos são iguais perante a lei. | Todos son iguales ante la ley.
multa | MUL-ta | multa | Levei uma multa. | Me pusieron una multa.
juiz | ju-IS | juez | O juiz decidiu hoje. | El juez decidió hoy.
advogado | a-dvo-GA-du | abogado | Contratei um advogado. | Contraté a un abogado.
preso | PRE-zu | detenido, preso | O suspeito foi preso. | El sospechoso fue detenido.
"""),
})

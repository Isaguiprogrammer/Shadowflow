import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pt_vhelp import V

VOC = V({
'C1:18': ('Medicina', """
prognóstico | prog-NÓS-chi-ku | pronóstico | Um prognóstico favorável. | Un pronóstico favorable.
crônico | KRÔ-ni-ku | crónico | Uma doença crônica. | Una enfermedad crónica.
sintoma | sin-TO-ma | síntoma | Sintomas persistentes. | Síntomas persistentes.
efeito colateral | e-FEI-tu ko-la-te-RAU | efecto secundario | Efeitos colaterais leves. | Efectos secundarios leves.
internação | in-ter-na-SÃU | hospitalización | Precisou de internação. | Necesitó hospitalización.
cirurgia | si-rur-JI-a | cirugía | Uma cirurgia complexa. | Una cirugía compleja.
anestesia | a-nes-te-ZI-a | anestesia | Anestesia geral. | Anestesia general.
prescrever | pres-kre-VER | recetar | O médico prescreveu antibióticos. | El médico recetó antibióticos.
recaída | he-ka-I-da | recaída | Teve uma recaída. | Tuvo una recaída.
imunidade | i-mu-ni-DA-ji | inmunidad | Fortalecer a imunidade. | Fortalecer la inmunidad.
"""),
'C1:19': ('Lingüística', """
fonética | fo-NÉ-chi-ka | fonética | A fonética do português. | La fonética del portugués.
morfologia | mor-fo-lo-JI-a | morfología | Morfologia verbal. | Morfología verbal.
sintaxe | sin-TA-si | sintaxis | Erros de sintaxe. | Errores de sintaxis.
semântica | se-MAN-chi-ka | semántica | Uma questão semântica. | Una cuestión semántica.
variação linguística | va-ria-SÃU lin-GUIS-chi-ka | variación lingüística | Respeitar a variação linguística. | Respetar la variación lingüística.
norma culta | NÓR-ma KUL-ta | norma culta | A norma culta da língua. | La norma culta de la lengua.
neologismo | ne-o-lo-JIS-mu | neologismo | Um neologismo recente. | Un neologismo reciente.
estrangeirismo | es-tran-jei-RIS-mu | extranjerismo | Uso excessivo de estrangeirismos. | Uso excesivo de extranjerismos.
preconceito linguístico | pre-kon-SEI-tu lin-GUIS-chi-ku | prejuicio lingüístico | Combater o preconceito linguístico. | Combatir el prejuicio lingüístico.
sotaque | so-TA-ki | acento | Sotaque nordestino. | Acento nordestino.
"""),
'C1:20': ('Arquitectura', """
arquitetura | ar-ki-te-TU-ra | arquitectura | A arquitetura de Niemeyer. | La arquitectura de Niemeyer.
fachada | fa-CHA-da | fachada | Uma fachada histórica. | Una fachada histórica.
planta baixa | PLAN-ta BAI-cha | plano de planta | A planta baixa do apartamento. | El plano del piso.
concreto armado | kon-KRE-tu ar-MA-du | hormigón armado | Estrutura de concreto armado. | Estructura de hormigón armado.
tombado | tom-BA-du | protegido (patrimonio) | Um prédio tombado. | Un edificio protegido.
restauração | hes-tau-ra-SÃU | restauración | A restauração da igreja. | La restauración de la iglesia.
urbanismo | ur-ba-NIS-mu | urbanismo | Urbanismo moderno. | Urbanismo moderno.
pé-direito | PÉ dji-REI-tu | altura del techo | Pé-direito alto. | Techo alto.
projetar | pro-je-TAR | diseñar | Ele projetou o museu. | Él diseñó el museo.
modernista | mo-der-NIS-ta | modernista | Arquitetura modernista de Brasília. | Arquitectura modernista de Brasilia.
"""),
'C1:21': ('Historia', """
colonização | ko-lo-ni-za-SÃU | colonización | A colonização portuguesa. | La colonización portuguesa.
escravidão | es-kra-vi-DÃU | esclavitud | A abolição da escravidão. | La abolición de la esclavitud.
Império | im-PÉ-riu | Imperio | O Império do Brasil. | El Imperio de Brasil.
independência | in-de-pen-DEN-sia | independencia | A independência em 1822. | La independencia en 1822.
ditadura | dji-ta-DU-ra | dictadura | A ditadura militar. | La dictadura militar.
redemocratização | he-de-mo-kra-chi-za-SÃU | redemocratización | A redemocratização nos anos 80. | La redemocratización en los 80.
quilombo | ki-LÕ-bu | comunidad de esclavos fugitivos | O quilombo dos Palmares. | El quilombo de Palmares.
bandeirante | ban-dei-RAN-chi | explorador colonial | Os bandeirantes paulistas. | Los exploradores paulistas.
legado | le-GA-du | legado | O legado histórico. | El legado histórico.
época | É-po-ka | época | Naquela época. | En aquella época.
"""),
'C1:22': ('Sociología', """
estratificação | es-tra-chi-fi-ka-SÃU | estratificación | Estratificação social. | Estratificación social.
mobilidade social | mo-bi-li-DA-ji so-si-AU | movilidad social | Baixa mobilidade social. | Baja movilidad social.
racismo estrutural | ha-SIS-mu es-tru-tu-RAU | racismo estructural | O racismo estrutural no Brasil. | El racismo estructural en Brasil.
meritocracia | me-ri-to-kra-SI-a | meritocracia | O mito da meritocracia. | El mito de la meritocracia.
periferização | pe-ri-fe-ri-za-SÃU | periferización | A periferização das cidades. | La periferización de las ciudades.
coesão social | ko-e-ZÃU so-si-AU | cohesión social | Fortalecer a coesão social. | Fortalecer la cohesión social.
exclusão | es-klu-ZÃU | exclusión | Exclusão digital. | Exclusión digital.
vulnerabilidade social | vul-ne-ra-bi-li-DA-ji so-si-AU | vulnerabilidad social | Famílias em vulnerabilidade social. | Familias en vulnerabilidad social.
consumismo | kon-su-MIS-mu | consumismo | Uma sociedade do consumismo. | Una sociedad del consumismo.
anomia | a-no-MI-a | anomia | O conceito de anomia. | El concepto de anomia.
"""),
'C1:23': ('Política ambiental', """
licenciamento ambiental | li-sen-sia-MEN-tu am-bien-TAU | licencia ambiental | Processo de licenciamento ambiental. | Proceso de licencia ambiental.
área de preservação | A-rea de pre-zer-va-SÃU | área protegida | Uma área de preservação permanente. | Un área de protección permanente.
crédito de carbono | KRÉ-dji-tu de kar-BO-nu | crédito de carbono | Mercado de créditos de carbono. | Mercado de créditos de carbono.
fiscalização ambiental | fis-ka-li-za-SÃU am-bien-TAU | inspección ambiental | Reforçar a fiscalização ambiental. | Reforzar la inspección ambiental.
grilagem | gri-LA-jem | apropiación ilegal de tierras | Grilagem na Amazônia. | Apropiación ilegal de tierras en la Amazonía.
garimpo ilegal | ga-RIN-pu i-le-GAU | minería ilegal | Combate ao garimpo ilegal. | Lucha contra la minería ilegal.
demarcação | de-mar-ka-SÃU | demarcación | Demarcação de terras indígenas. | Demarcación de tierras indígenas.
Acordo de Paris | a-KOR-du de pa-RIS | Acuerdo de París | Metas do Acordo de Paris. | Metas del Acuerdo de París.
desmatamento zero | dez-ma-ta-MEN-tu ZÉ-ru | deforestación cero | Meta de desmatamento zero. | Meta de deforestación cero.
agronegócio | a-gro-ne-GÓ-siu | agronegocio | A força do agronegócio. | La fuerza del agronegocio.
"""),
'C1:24': ('Liderazgo (gestión del cambio)', """
gestão de mudança | jes-TÃU de mu-DAN-sa | gestión del cambio | Liderar a gestão de mudança. | Liderar la gestión del cambio.
resistência | he-zis-TEN-sia | resistencia | Resistência à mudança. | Resistencia al cambio.
alinhamento | a-li-nha-MEN-tu | alineación | Alinhamento estratégico. | Alineación estratégica.
mentoria | men-to-RI-a | mentoría | Programa de mentoria. | Programa de mentoría.
inspirar | ins-pi-RAR | inspirar | Inspirar pelo exemplo. | Inspirar con el ejemplo.
transparência | trans-pa-REN-sia | transparencia | Comunicar com transparência. | Comunicar con transparencia.
autonomia | au-to-no-MI-a | autonomía | Dar autonomia à equipe. | Dar autonomía al equipo.
reconhecimento | he-ko-nhe-si-MEN-tu | reconocimiento | Falta de reconhecimento. | Falta de reconocimiento.
conflito | kon-FLI-tu | conflicto | Gerir conflitos. | Gestionar conflictos.
legado | le-GA-du | legado | Deixar um legado. | Dejar un legado.
"""),
'C1:25': ('Persuasión', """
apelo | a-PE-lu | llamamiento | Um apelo emocional. | Un llamamiento emocional.
credibilidade | kre-di-bi-li-DA-ji | credibilidad | Ganhar credibilidade. | Ganar credibilidad.
argumentação | ar-gu-men-ta-SÃU | argumentación | Uma argumentação sólida. | Una argumentación sólida.
contundente | kon-tun-DEN-chi | contundente | Uma resposta contundente. | Una respuesta contundente.
cativar | ka-chi-VAR | cautivar | Cativar o público. | Cautivar al público.
refutar | he-fu-TAR | refutar | Refutar a objeção. | Refutar la objeción.
objeção | ob-je-SÃU | objeción | Antecipar objeções. | Anticipar objeciones.
convicção | kon-vik-SÃU | convicción | Falar com convicção. | Hablar con convicción.
manipular | ma-ni-pu-LAR | manipular | Não manipule os dados. | No manipules los datos.
eloquente | e-lo-KUEN-chi | elocuente | Um discurso eloquente. | Un discurso elocuente.
"""),
'C1:26': ('Matices', """
de certa forma | ji SÉR-ta FÓR-ma | en cierto modo | De certa forma, você tem razão. | En cierto modo, tienes razón.
até certo ponto | a-TÉ SÉR-tu PÕ-tu | hasta cierto punto | Concordo até certo ponto. | Estoy de acuerdo hasta cierto punto.
nem tanto | nein TAN-tu | no tanto | Nem tanto ao céu, nem tanto à terra. | Ni tanto ni tan calvo.
meio que | MEI-u ki | más o menos, como que | Eu meio que entendi. | Más o menos lo entendí.
por assim dizer | por a-SIN dji-ZER | por así decirlo | Foi, por assim dizer, um desastre. | Fue, por así decirlo, un desastre.
a rigor | a hi-GOR | en rigor | A rigor, não é ilegal. | En rigor, no es ilegal.
em tese | ein TÉ-zi | en teoría | Em tese, funciona. | En teoría, funciona.
digamos | dji-GA-mus | digamos | É, digamos, polêmico. | Es, digamos, polémico.
relativamente | he-la-chi-va-MEN-chi | relativamente | Relativamente simples. | Relativamente sencillo.
ligeiramente | li-jei-ra-MEN-chi | ligeramente | Ligeiramente diferente. | Ligeramente distinto.
"""),
'C1:27': ('Registro formal', """
outrossim | ou-tro-SIN | asimismo | Outrossim, informamos que… | Asimismo, informamos que…
mediante | me-dji-AN-chi | mediante | Mediante apresentação do documento. | Mediante presentación del documento.
vigente | vi-JEN-chi | vigente | A legislação vigente. | La legislación vigente.
supracitado | su-pra-si-TA-du | susodicho | O documento supracitado. | El documento susodicho.
deferir | de-fe-RIR | conceder, aprobar | O pedido foi deferido. | La solicitud fue aprobada.
indeferir | in-de-fe-RIR | denegar | O recurso foi indeferido. | El recurso fue denegado.
mister | mis-TÉR | necesario | Faz-se mister agir. | Es necesario actuar.
porquanto | por-KUAN-tu | puesto que | Porquanto não houve resposta… | Puesto que no hubo respuesta…
outorgar | ou-tor-GAR | otorgar | Outorgar poderes. | Otorgar poderes.
ensejar | en-se-JAR | dar lugar a | Isso pode ensejar multa. | Esto puede dar lugar a multa.
"""),
'C1:28': ('Modismos avanzados', """
chover no molhado | cho-VER nu mo-LHA-du | llover sobre mojado | Isso é chover no molhado. | Eso es llover sobre mojado.
dar nó em pingo d'água | DAR NÓ ein PIN-gu DA-gua | hacer malabares | Ela dá nó em pingo d'água. | Ella hace malabares para todo.
tirar o cavalinho da chuva | chi-RAR u ka-va-LI-nhu da CHU-va | olvidarse de algo | Pode tirar o cavalinho da chuva. | Ya puedes olvidarte.
fazer vista grossa | fa-ZER VIS-ta GRÓ-sa | hacer la vista gorda | O chefe fez vista grossa. | El jefe hizo la vista gorda.
procurar pelo em ovo | pro-ku-RAR PE-lu ein O-vu | buscarle tres pies al gato | Você procura pelo em ovo. | Le buscas tres pies al gato.
entrar por um ouvido e sair pelo outro | en-TRAR por un ou-VI-du | entrar por un oído y salir por el otro | O conselho entrou por um ouvido e saiu pelo outro. | El consejo le entró por un oído y le salió por el otro.
ficar em cima do muro | fi-KAR ein SI-ma du MU-ru | no mojarse | Ele sempre fica em cima do muro. | Él nunca se moja.
lavar as mãos | la-VAR as MÃUS | lavarse las manos | Ele lavou as mãos. | Se lavó las manos.
a vaca foi pro brejo | a VA-ka foi pru BRÉ-ju | todo se fue al traste | E aí a vaca foi pro brejo. | Y entonces todo se fue al traste.
matar dois coelhos com uma cajadada só | ma-TAR DOIS ko-E-lhus | matar dos pájaros de un tiro | Matei dois coelhos com uma cajadada só. | Maté dos pájaros de un tiro.
"""),
'C1:29': ('Formación de palabras', """
desburocratizar | dez-bu-ro-kra-chi-ZAR | desburocratizar | Desburocratizar os processos. | Desburocratizar los procesos.
imprevisível | im-pre-vi-ZI-veu | imprevisible | Um resultado imprevisível. | Un resultado imprevisible.
reestruturar | he-es-tru-tu-RAR | reestructurar | Reestruturar a empresa. | Reestructurar la empresa.
inviabilizar | in-via-bi-li-ZAR | hacer inviable | Isso inviabiliza o projeto. | Esto hace inviable el proyecto.
antiético | an-chi-É-chi-ku | poco ético | Um comportamento antiético. | Un comportamiento poco ético.
supervalorizar | su-per-va-lo-ri-ZAR | sobrevalorar | Supervalorizar um problema. | Sobrevalorar un problema.
subestimar | su-bes-chi-MAR | subestimar | Não subestime a concorrência. | No subestimes a la competencia.
interdisciplinar | in-ter-di-si-pli-NAR | interdisciplinario | Uma abordagem interdisciplinar. | Un enfoque interdisciplinario.
desmistificar | dez-mis-chi-fi-KAR | desmitificar | Desmistificar a ciência. | Desmitificar la ciencia.
ressignificar | he-sig-ni-fi-KAR | resignificar | Ressignificar o passado. | Resignificar el pasado.
"""),
'C1:30': ('Metáforas', """
ponta do iceberg | PÕ-ta du ais-BÉR-gui | punta del iceberg | É só a ponta do iceberg. | Es solo la punta del iceberg.
faca de dois gumes | FA-ka de DOIS GU-mis | arma de doble filo | A tecnologia é uma faca de dois gumes. | La tecnología es un arma de doble filo.
luz no fim do túnel | LUS nu FIN du TU-neu | luz al final del túnel | Há luz no fim do túnel. | Hay luz al final del túnel.
bola de neve | BÓ-la de NÉ-vi | bola de nieve | A dívida virou uma bola de neve. | La deuda se convirtió en una bola de nieve.
divisor de águas | di-vi-ZOR de A-guas | punto de inflexión | Foi um divisor de águas. | Fue un punto de inflexión.
calcanhar de Aquiles | kau-ka-NHAR de a-KI-lis | talón de Aquiles | O ponto fraco é seu calcanhar de Aquiles. | Su punto débil es su talón de Aquiles.
caixa-preta | KAI-cha PRE-ta | caja negra | O algoritmo é uma caixa-preta. | El algoritmo es una caja negra.
efeito dominó | e-FEI-tu do-mi-NÓ | efecto dominó | Um efeito dominó na economia. | Un efecto dominó en la economía.
terreno fértil | te-HE-nu FÉR-chiu | terreno abonado | Terreno fértil para fake news. | Terreno abonado para las noticias falsas.
pedra no sapato | PÉ-dra nu sa-PA-tu | piedra en el zapato | Esse problema é uma pedra no sapato. | Este problema es una piedra en el zapato.
"""),
'C1:31': ('Periodismo', """
reportagem investigativa | he-por-TA-jem in-ves-chi-ga-CHI-va | reportaje de investigación | Uma reportagem investigativa premiada. | Un reportaje de investigación premiado.
apuração | a-pu-ra-SÃU | investigación periodística | A apuração durou meses. | La investigación duró meses.
pauteiro | pau-TEI-ru | jefe de agenda | O pauteiro sugeriu o tema. | El jefe de agenda sugirió el tema.
lide | LI-dji | entradilla | Um lide bem escrito. | Una entradilla bien escrita.
off | ÓF | extraoficial | A fonte falou em off. | La fuente habló extraoficialmente.
direito de resposta | dji-REI-tu de hes-PÓS-ta | derecho de réplica | Pediu direito de resposta. | Pidió derecho de réplica.
redação | he-da-SÃU | redacción | A redação do jornal. | La redacción del periódico.
colunista | ko-lu-NIS-ta | columnista | Um colunista político. | Un columnista político.
furo de reportagem | FU-ru de he-por-TA-jem | primicia | Deu um furo de reportagem. | Dio una primicia.
imparcialidade | im-par-sia-li-DA-ji | imparcialidad | Defender a imparcialidade. | Defender la imparcialidad.
"""),
'C1:32': ('Ética tecnológica', """
responsabilidade algorítmica | hes-pon-sa-bi-li-DA-ji au-go-RI-chi-mi-ka | responsabilidad algorítmica | Exigir responsabilidade algorítmica. | Exigir responsabilidad algorítmica.
reconhecimento facial | he-ko-nhe-si-MEN-tu fa-si-AU | reconocimiento facial | Os riscos do reconhecimento facial. | Los riesgos del reconocimiento facial.
explicabilidade | es-pli-ka-bi-li-DA-ji | explicabilidad | A explicabilidade dos modelos. | La explicabilidad de los modelos.
monopólio | mo-no-PÓ-liu | monopolio | O monopólio das big techs. | El monopolio de las grandes tecnológicas.
LGPD | ÉLE-JÊ-PÊ-DÊ | ley brasileña de protección de datos | A LGPD protege seus dados. | La LGPD protege tus datos.
mineração de dados | mi-ne-ra-SÃU de DA-dus | minería de datos | Mineração de dados pessoais. | Minería de datos personales.
discriminação algorítmica | dis-kri-mi-na-SÃU | discriminación algorítmica | Casos de discriminação algorítmica. | Casos de discriminación algorítmica.
autorregulação | au-to-he-gu-la-SÃU | autorregulación | A autorregulação não basta. | La autorregulación no basta.
rastreabilidade | has-trea-bi-li-DA-ji | trazabilidad | Rastreabilidade das decisões. | Trazabilidad de las decisiones.
dilema ético | dji-LE-ma É-chi-ku | dilema ético | Um dilema ético da IA. | Un dilema ético de la IA.
"""),
'C1:33': ('Globalización (debate)', """
protecionismo | pro-te-sio-NIS-mu | proteccionismo | O avanço do protecionismo. | El avance del proteccionismo.
deslocalização | dez-lo-ka-li-za-SÃU | deslocalización | Deslocalização de fábricas. | Deslocalización de fábricas.
hegemonia | e-je-mo-NI-a | hegemonía | Hegemonia econômica. | Hegemonía económica.
geopolítica | jeo-po-LI-chi-ka | geopolítica | Tensões geopolíticas. | Tensiones geopolíticas.
desglobalização | dez-glo-ba-li-za-SÃU | desglobalización | Sinais de desglobalização. | Señales de desglobalización.
bloco econômico | BLÓ-ku e-ko-NÔ-mi-ku | bloque económico | O Mercosul é um bloco econômico. | Mercosur es un bloque económico.
homogeneização | o-mo-je-nei-za-SÃU | homogeneización | Homogeneização cultural. | Homogeneización cultural.
soft power | sóft PÁ-uer | poder blando | O soft power brasileiro. | El poder blando brasileño.
emergente | e-mer-JEN-chi | emergente | Países emergentes. | Países emergentes.
interdependente | in-ter-de-pen-DEN-chi | interdependiente | Economias interdependentes. | Economías interdependientes.
"""),
'C1:34': ('Urbanismo', """
plano diretor | PLA-nu dji-re-TOR | plan de ordenación urbana | O novo plano diretor da cidade. | El nuevo plan de ordenación de la ciudad.
adensamento | a-den-sa-MEN-tu | densificación | Adensamento urbano. | Densificación urbana.
espraiamento | es-prai-a-MEN-tu | expansión urbana dispersa | O espraiamento das metrópoles. | La expansión dispersa de las metrópolis.
requalificação urbana | he-kua-li-fi-ka-SÃU ur-BA-na | regeneración urbana | Projeto de requalificação urbana. | Proyecto de regeneración urbana.
uso misto | U-zu MIS-tu | uso mixto | Edifícios de uso misto. | Edificios de uso mixto.
cidade inteligente | si-DA-ji in-te-li-JEN-chi | ciudad inteligente | Rumo à cidade inteligente. | Hacia la ciudad inteligente.
habitação social | a-bi-ta-SÃU so-si-AU | vivienda social | Programas de habitação social. | Programas de vivienda social.
ocupação irregular | o-ku-pa-SÃU i-he-gu-LAR | asentamiento irregular | Áreas de ocupação irregular. | Zonas de asentamientos irregulares.
zoneamento | zo-nea-MEN-tu | zonificación | Regras de zoneamento. | Normas de zonificación.
caminhabilidade | ka-mi-nha-bi-li-DA-ji | caminabilidad | Melhorar a caminhabilidade. | Mejorar la caminabilidad.
"""),
'C1:35': ('Pensamiento crítico', """
questionar | kes-tio-NAR | cuestionar | Questionar as fontes. | Cuestionar las fuentes.
falácia | fa-LA-sia | falacia | Identificar falácias. | Identificar falacias.
generalização | je-ne-ra-li-za-SÃU | generalización | Cuidado com generalizações. | Cuidado con las generalizaciones.
correlação | ko-he-la-SÃU | correlación | Correlação não é causalidade. | Correlación no es causalidad.
causalidade | kau-za-li-DA-ji | causalidad | Provar a causalidade. | Probar la causalidad.
viés de confirmação | vi-ÉS de kon-fir-ma-SÃU | sesgo de confirmación | Evitar o viés de confirmação. | Evitar el sesgo de confirmación.
ceticismo | se-chi-SIS-mu | escepticismo | Um ceticismo saudável. | Un escepticismo sano.
premissa falsa | pre-MI-sa FAU-sa | premisa falsa | Partir de uma premissa falsa. | Partir de una premisa falsa.
inferir | in-fe-RIR | inferir | Não podemos inferir isso. | No podemos inferir eso.
discernimento | di-ser-ni-MEN-tu | discernimiento | Usar o discernimento. | Usar el discernimiento.
"""),
})

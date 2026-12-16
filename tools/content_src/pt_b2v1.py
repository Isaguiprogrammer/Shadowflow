import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pt_vhelp import V

VOC = V({
'B2:0': ('Ciencia', """
hipótese | i-PÓ-te-zi | hipótesis | A hipótese foi confirmada. | La hipótesis se confirmó.
evidência | e-vi-DEN-sia | prueba, evidencia | Não há evidências suficientes. | No hay pruebas suficientes.
amostra | a-MÓS-tra | muestra | A amostra era pequena. | La muestra era pequeña.
comprovação | kom-pro-va-SÃU | comprobación | Falta comprovação científica. | Falta comprobación científica.
avanço | a-VAN-su | avance | Um grande avanço na medicina. | Un gran avance en medicina.
revisão por pares | he-vi-ZÃU por PA-ris | revisión por pares | O estudo passou por revisão por pares. | El estudio pasó revisión por pares.
genética | je-NÉ-chi-ka | genética | A genética explica parte disso. | La genética explica parte de eso.
financiamento | fi-nan-sia-MEN-tu | financiación | Faltou financiamento para a pesquisa. | Faltó financiación para la investigación.
resultado | he-zul-TA-du | resultado | Os resultados são promissores. | Los resultados son prometedores.
refutar | he-fu-TAR | refutar | O estudo refutou a teoria. | El estudio refutó la teoría.
"""),
'B2:1': ('Sociedad', """
cidadania | si-da-da-NI-a | ciudadanía | Votar é um ato de cidadania. | Votar es un acto de ciudadanía.
preconceito | pre-kon-SEI-tu | prejuicio | Precisamos combater o preconceito. | Tenemos que combatir el prejuicio.
inclusão | in-klu-ZÃU | inclusión | Políticas de inclusão. | Políticas de inclusión.
diversidade | di-ver-si-DA-ji | diversidad | A diversidade enriquece. | La diversidad enriquece.
desigualdade | de-zi-gual-DA-ji | desigualdad | A desigualdade cresceu. | La desigualdad creció.
classe média | KLA-si MÉ-dia | clase media | A classe média encolheu. | La clase media se redujo.
envelhecimento | en-ve-lhe-si-MEN-tu | envejecimiento | O envelhecimento da população. | El envejecimiento de la población.
movimento social | mo-vi-MEN-tu so-si-AU | movimiento social | Um movimento social forte. | Un movimiento social fuerte.
direitos humanos | dji-REI-tus u-MA-nus | derechos humanos | Respeito aos direitos humanos. | Respeto a los derechos humanos.
marginalizado | mar-ji-na-li-ZA-du | marginado | Grupos marginalizados. | Grupos marginados.
"""),
'B2:2': ('Innovación y negocios', """
startup | is-TAR-tã-pi | startup | Ele fundou uma startup. | Fundó una startup.
inovação | i-no-va-SÃU | innovación | Investimos em inovação. | Invertimos en innovación.
lucro | LU-kru | beneficio, ganancia | A empresa teve lucro. | La empresa tuvo beneficios.
prejuízo | pre-JUI-zu | pérdida | Tivemos prejuízo este ano. | Tuvimos pérdidas este año.
investidor | in-ves-chi-DOR | inversor | Procuramos investidores. | Buscamos inversores.
mercado | mer-KA-du | mercado | O mercado está aquecido. | El mercado está en auge.
concorrente | kon-ko-HEN-chi | competidor | O concorrente baixou os preços. | El competidor bajó los precios.
escalar | es-ka-LAR | escalar (un negocio) | O desafio é escalar o negócio. | El reto es escalar el negocio.
patente | pa-TEN-chi | patente | Registraram a patente. | Registraron la patente.
fatura | fa-TU-ra | factura | Emiti a fatura. | Emití la factura.
"""),
'B2:3': ('Bienestar', """
bem-estar | BÊIN es-TAR | bienestar | O bem-estar dos funcionários. | El bienestar de los empleados.
saúde mental | sa-U-ji men-TAU | salud mental | Cuide da sua saúde mental. | Cuida tu salud mental.
ansiedade | an-sie-DA-ji | ansiedad | Sofro de ansiedade. | Sufro de ansiedad.
esgotamento | ez-go-ta-MEN-tu | agotamiento, burnout | Teve um esgotamento. | Sufrió un agotamiento.
meditar | me-dji-TAR | meditar | Medito dez minutos por dia. | Medito diez minutos al día.
terapia | te-ra-PI-a | terapia | Faço terapia há um ano. | Voy a terapia desde hace un año.
autoestima | au-to-es-CHI-ma | autoestima | Trabalhar a autoestima. | Trabajar la autoestima.
equilíbrio | e-ki-LI-briu | equilibrio | Busco equilíbrio. | Busco equilibrio.
descanso | des-KAN-su | descanso | O descanso é essencial. | El descanso es esencial.
autocuidado | au-to-kui-DA-du | autocuidado | Tempo para autocuidado. | Tiempo para el autocuidado.
"""),
'B2:4': ('Crimen y ley', """
corrupção | ko-hup-SÃU | corrupción | Um escândalo de corrupção. | Un escándalo de corrupción.
investigação | in-ves-chi-ga-SÃU | investigación | A investigação continua. | La investigación continúa.
suspeito | sus-PEI-tu | sospechoso | O suspeito foi liberado. | El sospechoso fue liberado.
réu | HÉU | acusado | O réu negou as acusações. | El acusado negó las acusaciones.
julgamento | jul-ga-MEN-tu | juicio | O julgamento será em março. | El juicio será en marzo.
sentença | sen-TEN-sa | sentencia | O juiz deu a sentença. | El juez dictó sentencia.
condenado | kon-de-NA-du | condenado | Foi condenado a dez anos. | Fue condenado a diez años.
absolvido | ab-sou-VI-du | absuelto | O réu foi absolvido. | El acusado fue absuelto.
fraude | FRAU-ji | fraude | Uma fraude milionária. | Un fraude millonario.
impunidade | im-pu-ni-DA-ji | impunidad | A impunidade revolta. | La impunidad indigna.
"""),
'B2:5': ('Globalización', """
globalização | glo-ba-li-za-SÃU | globalización | Os efeitos da globalização. | Los efectos de la globalización.
comércio exterior | ko-MÉR-siu es-te-ri-OR | comercio exterior | O comércio exterior cresceu. | El comercio exterior creció.
exportação | es-por-ta-SÃU | exportación | A soja é a principal exportação. | La soja es la principal exportación.
importação | im-por-ta-SÃU | importación | Taxas de importação. | Aranceles de importación.
multinacional | mul-chi-na-sio-NAU | multinacional | Trabalho numa multinacional. | Trabajo en una multinacional.
terceirizar | ter-sei-ri-ZAR | externalizar | A empresa terceirizou o serviço. | La empresa externalizó el servicio.
cadeia produtiva | ka-DEI-a pro-du-CHI-va | cadena productiva | A cadeia produtiva global. | La cadena productiva global.
interdependência | in-ter-de-pen-DEN-sia | interdependencia | A interdependência entre países. | La interdependencia entre países.
acordo comercial | a-KOR-du ko-mer-si-AU | acuerdo comercial | Assinaram um acordo comercial. | Firmaron un acuerdo comercial.
câmbio | KAN-biu | tipo de cambio | O câmbio afeta as exportações. | El tipo de cambio afecta a las exportaciones.
"""),
'B2:6': ('Persuasión y debate', """
persuadir | per-sua-DIR | persuadir | Tentou me persuadir. | Intentó persuadirme.
retórica | he-TÓ-ri-ka | retórica | Um discurso cheio de retórica. | Un discurso lleno de retórica.
contra-argumento | KÕ-tra ar-gu-MEN-tu | contraargumento | Apresente um contra-argumento. | Presenta un contraargumento.
rebater | he-ba-TER | rebatir | Ele rebateu a crítica. | Él rebatió la crítica.
falácia | fa-LA-sia | falacia | Isso é uma falácia. | Eso es una falacia.
embasado | em-ba-ZA-du | fundamentado | Um argumento bem embasado. | Un argumento bien fundamentado.
ceder | se-DER | ceder | Ninguém quis ceder. | Nadie quiso ceder.
convincente | kon-vin-SEN-chi | convincente | Foi muito convincente. | Fue muy convincente.
ponderar | pon-de-RAR | sopesar | É preciso ponderar os riscos. | Hay que sopesar los riesgos.
consenso | kon-SEN-su | consenso | Chegamos a um consenso. | Llegamos a un consenso.
"""),
'B2:7': ('Vida urbana (gestión)', """
urbanização | ur-ba-ni-za-SÃU | urbanización | A urbanização acelerada. | La urbanización acelerada.
mobilidade urbana | mo-bi-li-DA-ji ur-BA-na | movilidad urbana | Problemas de mobilidade urbana. | Problemas de movilidad urbana.
saneamento básico | sa-nea-MEN-tu BA-zi-ku | saneamiento básico | Falta saneamento básico. | Falta saneamiento básico.
especulação imobiliária | es-pe-ku-la-SÃU i-mo-bi-li-A-ria | especulación inmobiliaria | A especulação imobiliária expulsa moradores. | La especulación inmobiliaria expulsa vecinos.
gentrificação | jen-tri-fi-ka-SÃU | gentrificación | O bairro sofre gentrificação. | El barrio sufre gentrificación.
prefeitura | pre-fei-TU-ra | ayuntamiento | A prefeitura anunciou obras. | El ayuntamiento anunció obras.
transporte coletivo | trans-POR-chi ko-le-CHI-vu | transporte público | Investir em transporte coletivo. | Invertir en transporte público.
espaço público | es-PA-su PU-bli-ku | espacio público | Revitalizar o espaço público. | Revitalizar el espacio público.
zeladoria | ze-la-do-RI-a | mantenimiento urbano | A zeladoria da cidade melhorou. | El mantenimiento de la ciudad mejoró.
planejamento urbano | pla-ne-ja-MEN-tu ur-BA-nu | planificación urbana | Falta planejamento urbano. | Falta planificación urbana.
"""),
'B2:8': ('Arte y diseño', """
obra de arte | Ó-bra de AR-chi | obra de arte | Uma obra de arte única. | Una obra de arte única.
acervo | a-SÊR-vu | colección, fondo | O acervo do museu é enorme. | La colección del museo es enorme.
curador | ku-ra-DOR | comisario | A curadora da exposição. | La comisaria de la exposición.
vanguarda | van-GUAR-da | vanguardia | Artistas de vanguarda. | Artistas de vanguardia.
estética | es-TÉ-chi-ka | estética | A estética minimalista. | La estética minimalista.
paleta | pa-LE-ta | paleta | Uma paleta de cores suaves. | Una paleta de colores suaves.
escultura | es-kul-TU-ra | escultura | Uma escultura de bronze. | Una escultura de bronce.
grafite | gra-FI-chi | grafiti | O grafite em São Paulo é arte. | El grafiti en São Paulo es arte.
inspiração | ins-pi-ra-SÃU | inspiración | Fonte de inspiração. | Fuente de inspiración.
retratar | he-tra-TAR | retratar | O quadro retrata o sertão. | El cuadro retrata el sertón.
"""),
'B2:9': ('Mundo digital', """
algoritmo | au-go-RI-chi-mu | algoritmo | O algoritmo decide o que você vê. | El algoritmo decide lo que ves.
dados pessoais | DA-dus pe-so-AIS | datos personales | Proteção de dados pessoais. | Protección de datos personales.
inteligência artificial | in-te-li-JEN-sia ar-chi-fi-si-AU | inteligencia artificial | A inteligência artificial avança. | La inteligencia artificial avanza.
nuvem | NU-vem | nube | Armazenamento na nuvem. | Almacenamiento en la nube.
vazamento de dados | va-za-MEN-tu de DA-dus | filtración de datos | Houve um vazamento de dados. | Hubo una filtración de datos.
desinformação | de-zin-for-ma-SÃU | desinformación | Combater a desinformação. | Combatir la desinformación.
engajamento | en-ga-ja-MEN-tu | interacción (redes) | O post teve muito engajamento. | La publicación tuvo mucha interacción.
criptomoeda | krip-to-mo-É-da | criptomoneda | Investiu em criptomoedas. | Invirtió en criptomonedas.
cibersegurança | si-ber-se-gu-RAN-sa | ciberseguridad | Especialista em cibersegurança. | Especialista en ciberseguridad.
conectividade | ko-nek-chi-vi-DA-ji | conectividad | Falta conectividade no interior. | Falta conectividad en el interior.
"""),
'B2:10': ('Crecimiento personal', """
autoconhecimento | au-to-ko-nhe-si-MEN-tu | autoconocimiento | O autoconhecimento é libertador. | El autoconocimiento es liberador.
meta | MÉ-ta | meta | Definir metas claras. | Definir metas claras.
disciplina | dji-si-PLI-na | disciplina | Disciplina vence talento. | La disciplina vence al talento.
superação | su-pe-ra-SÃU | superación | Uma história de superação. | Una historia de superación.
resiliência | he-zi-li-EN-sia | resiliencia | Ela mostrou resiliência. | Ella mostró resiliencia.
zona de conforto | ZO-na de kon-FOR-tu | zona de confort | Sair da zona de conforto. | Salir de la zona de confort.
propósito | pro-PÓ-zi-tu | propósito | Viver com propósito. | Vivir con propósito.
amadurecer | a-ma-du-re-SER | madurar | Amadureci muito. | Maduré mucho.
procrastinar | pro-kras-chi-NAR | procrastinar | Parei de procrastinar. | Dejé de procrastinar.
gratidão | gra-chi-DÃU | gratitud | Pratico a gratidão. | Practico la gratitud.
"""),
'B2:11': ('Trabajo y productividad', """
produtividade | pro-du-chi-vi-DA-ji | productividad | Aumentar a produtividade. | Aumentar la productividad.
gestão do tempo | jes-TÃU du TEN-pu | gestión del tiempo | Curso de gestão do tempo. | Curso de gestión del tiempo.
entrega | en-TRE-ga | entrega, resultado | A entrega é na sexta. | La entrega es el viernes.
demanda | de-MAN-da | tarea, demanda | Tenho muitas demandas. | Tengo muchas tareas.
delegar | de-le-GAR | delegar | Aprenda a delegar. | Aprende a delegar.
sobrecarga | so-bre-KAR-ga | sobrecarga | Sobrecarga de trabalho. | Sobrecarga de trabajo.
desempenho | de-zem-PE-nhu | rendimiento | Avaliação de desempenho. | Evaluación del rendimiento.
foco | FÓ-ku | concentración | Perdi o foco. | Perdí la concentración.
otimizar | o-chi-mi-ZAR | optimizar | Otimizar processos. | Optimizar procesos.
pendência | pen-DEN-sia | asunto pendiente | Resolvi todas as pendências. | Resolví todos los pendientes.
"""),
'B2:12': ('Problemas globales', """
pobreza | po-BRE-za | pobreza | Erradicar a pobreza. | Erradicar la pobreza.
fome | FO-mi | hambre | A fome ainda é um problema. | El hambre todavía es un problema.
refugiado | he-fu-ji-A-du | refugiado | Milhares de refugiados. | Miles de refugiados.
conflito armado | kon-FLI-tu ar-MA-du | conflicto armado | Um conflito armado na região. | Un conflicto armado en la región.
pandemia | pan-de-MI-a | pandemia | Durante a pandemia. | Durante la pandemia.
escassez | es-ka-SÊS | escasez | Escassez de água. | Escasez de agua.
crise humanitária | KRI-zi u-ma-ni-TA-ria | crisis humanitaria | Uma crise humanitária grave. | Una crisis humanitaria grave.
emissões | e-mi-SÕIS | emisiones | Reduzir as emissões. | Reducir las emisiones.
ajuda humanitária | a-JU-da u-ma-ni-TA-ria | ayuda humanitaria | Enviaram ajuda humanitária. | Enviaron ayuda humanitaria.
erradicar | e-ha-dji-KAR | erradicar | Erradicar doenças. | Erradicar enfermedades.
"""),
'B2:13': ('Política', """
eleição | e-lei-SÃU | elección | As eleições são em outubro. | Las elecciones son en octubre.
candidato | kan-dji-DA-tu | candidato | O candidato fez promessas. | El candidato hizo promesas.
governo | go-VER-nu | gobierno | O governo anunciou medidas. | El gobierno anunció medidas.
oposição | o-po-zi-SÃU | oposición | A oposição criticou. | La oposición criticó.
deputado | de-pu-TA-du | diputado | O deputado votou contra. | El diputado votó en contra.
Congresso | kon-GRÉ-su | Congreso | O Congresso aprovou a lei. | El Congreso aprobó la ley.
mandato | man-DA-tu | mandato | No segundo mandato. | En el segundo mandato.
pesquisa eleitoral | pes-KI-za e-lei-to-RAU | encuesta electoral | A pesquisa eleitoral mostra empate. | La encuesta electoral muestra empate.
reforma | he-FÓR-ma | reforma | A reforma tributária. | La reforma tributaria.
voto | VÓ-tu | voto | O voto é obrigatório no Brasil. | El voto es obligatorio en Brasil.
"""),
'B2:14': ('Economía y negocios', """
inflação | in-fla-SÃU | inflación | A inflação subiu. | La inflación subió.
PIB | PI-bi | PIB | O PIB cresceu 2%. | El PIB creció un 2 %.
taxa de juros | TA-cha de JU-rus | tipo de interés | A taxa de juros caiu. | El tipo de interés bajó.
desemprego | de-zem-PRE-gu | desempleo | O desemprego diminuiu. | El desempleo disminuyó.
recessão | he-se-SÃU | recesión | O país entrou em recessão. | El país entró en recesión.
imposto | im-POS-tu | impuesto | Pagar impostos. | Pagar impuestos.
consumo | kon-SU-mu | consumo | O consumo das famílias. | El consumo de los hogares.
poder de compra | po-DER de KÕ-pra | poder adquisitivo | O poder de compra caiu. | El poder adquisitivo cayó.
bolsa de valores | BOU-sa de va-LO-ris | bolsa de valores | A bolsa de valores subiu. | La bolsa subió.
dívida pública | DJI-vi-da PU-bli-ka | deuda pública | A dívida pública aumentou. | La deuda pública aumentó.
"""),
'B2:15': ('Psicología', """
comportamento | kom-por-ta-MEN-tu | comportamiento | Mudança de comportamento. | Cambio de comportamiento.
emoção | e-mo-SÃU | emoción | Controlar as emoções. | Controlar las emociones.
inconsciente | in-kon-si-EN-chi | inconsciente | O inconsciente coletivo. | El inconsciente colectivo.
trauma | TRAU-ma | trauma | Superar um trauma. | Superar un trauma.
empatia | em-pa-CHI-a | empatía | Falta empatia. | Falta empatía.
motivação | mo-chi-va-SÃU | motivación | Perdi a motivação. | Perdí la motivación.
viés | vi-ÉS | sesgo | Viés de confirmação. | Sesgo de confirmación.
percepção | per-sep-SÃU | percepción | A percepção é subjetiva. | La percepción es subjetiva.
lidar com | li-DAR kom | lidiar con | Aprender a lidar com o estresse. | Aprender a lidiar con el estrés.
autoconfiança | au-to-kon-fi-AN-sa | confianza en sí mismo | Ganhei autoconfiança. | Gané confianza en mí mismo.
"""),
'B2:16': ('Arte y diseño (diseño)', """
design | dji-ZAIN | diseño | Design de interiores. | Diseño de interiores.
tipografia | chi-po-gra-FI-a | tipografía | Uma tipografia elegante. | Una tipografía elegante.
layout | lei-AU-chi | maquetación | O layout está limpo. | La maquetación está limpia.
protótipo | pro-TÓ-chi-pu | prototipo | Fizemos um protótipo. | Hicimos un prototipo.
identidade visual | i-den-chi-DA-ji vi-zu-AU | identidad visual | A nova identidade visual da marca. | La nueva identidad visual de la marca.
esboço | ez-BO-su | boceto | Um esboço a lápis. | Un boceto a lápiz.
contraste | kon-TRAS-chi | contraste | Aumente o contraste. | Aumenta el contraste.
funcional | fun-sio-NAU | funcional | Um design funcional. | Un diseño funcional.
usabilidade | u-za-bi-li-DA-ji | usabilidad | Testes de usabilidade. | Pruebas de usabilidad.
moldura | mou-DU-ra | marco | Uma moldura de madeira. | Un marco de madera.
"""),
'B2:17': ('Los medios', """
mídia | MI-dia | medios | A mídia cobriu o evento. | Los medios cubrieron el evento.
imprensa | im-PREN-sa | prensa | Liberdade de imprensa. | Libertad de prensa.
cobertura | ko-ber-TU-ra | cobertura | Cobertura ao vivo. | Cobertura en directo.
emissora | e-mi-SO-ra | cadena de TV | A emissora exibiu o debate. | La cadena emitió el debate.
audiência | au-di-EN-sia | audiencia | Recorde de audiência. | Récord de audiencia.
pauta | PAU-ta | tema de agenda | O tema está em pauta. | El tema está en la agenda.
censura | sen-SU-ra | censura | Contra a censura. | Contra la censura.
parcialidade | par-sia-li-DA-ji | parcialidad | Acusaram o jornal de parcialidade. | Acusaron al periódico de parcialidad.
furo | FU-ru | exclusiva | O jornal deu o furo. | El periódico dio la exclusiva.
apurar | a-pu-RAR | investigar (periodismo) | A polícia apura o caso. | La policía investiga el caso.
"""),
})

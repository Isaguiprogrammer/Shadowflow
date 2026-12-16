import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pt_vhelp import V

VOC = V({
'B2:18': ('Emprendimiento', """
empreender | em-pre-en-DER | emprender | Decidi empreender. | Decidí emprender.
empreendedor | em-pre-en-de-DOR | emprendedor | Ela é empreendedora. | Ella es emprendedora.
plano de negócios | PLA-nu de ne-GÓ-sius | plan de negocio | Fiz um plano de negócios. | Hice un plan de negocio.
capital de giro | ka-pi-TAU de JI-ru | capital circulante | Falta capital de giro. | Falta capital circulante.
faturamento | fa-tu-ra-MEN-tu | facturación | O faturamento dobrou. | La facturación se duplicó.
nicho | NI-chu | nicho | Encontrar um nicho. | Encontrar un nicho.
sócio | SÓ-siu | socio | Meu sócio cuida das finanças. | Mi socio lleva las finanzas.
abrir uma empresa | a-BRIR U-ma em-PRE-za | crear una empresa | Abri uma empresa em 2022. | Creé una empresa en 2022.
falir | fa-LIR | quebrar (negocio) | A loja faliu. | La tienda quebró.
arriscar | a-his-KAR | arriesgar | Quem não arrisca não petisca. | El que no arriesga no gana.
"""),
'B2:19': ('Salud pública', """
saúde pública | sa-U-ji PU-bli-ka | salud pública | Um problema de saúde pública. | Un problema de salud pública.
SUS | SUS | sistema público de salud | O SUS atende milhões. | El SUS atiende a millones.
vacinação | va-si-na-SÃU | vacunación | Campanha de vacinação. | Campaña de vacunación.
prevenção | pre-ven-SÃU | prevención | Prevenção é melhor que cura. | Más vale prevenir que curar.
epidemia | e-pi-de-MI-a | epidemia | Uma epidemia de dengue. | Una epidemia de dengue.
posto de saúde | POS-tu de sa-U-ji | centro de salud | Vá ao posto de saúde. | Ve al centro de salud.
fila de espera | FI-la de es-PÉ-ra | lista de espera | A fila de espera é longa. | La lista de espera es larga.
contágio | kon-TA-jiu | contagio | Risco de contágio. | Riesgo de contagio.
sanitário | sa-ni-TA-riu | sanitario | Medidas sanitárias. | Medidas sanitarias.
atenção básica | a-ten-SÃU BA-zi-ka | atención primaria | Investir em atenção básica. | Invertir en atención primaria.
"""),
'B2:20': ('Educación', """
ensino | en-SI-nu | enseñanza | Ensino público de qualidade. | Enseñanza pública de calidad.
evasão escolar | e-va-ZÃU es-ko-LAR | abandono escolar | A evasão escolar aumentou. | El abandono escolar aumentó.
alfabetização | au-fa-be-chi-za-SÃU | alfabetización | Programas de alfabetização. | Programas de alfabetización.
currículo | ku-HI-ku-lu | plan de estudios; CV | O novo currículo escolar. | El nuevo plan de estudios.
ensino a distância | en-SI-nu a dis-TAN-sia | educación a distancia | Curso de ensino a distância. | Curso a distancia.
mensalidade | men-sa-li-DA-ji | mensualidad | A mensalidade é cara. | La mensualidad es cara.
cotas | KÓ-tas | cuotas (acción afirmativa) | Sistema de cotas nas universidades. | Sistema de cuotas en las universidades.
docente | do-SEN-chi | docente | O corpo docente. | El cuerpo docente.
aprendizagem | a-pren-dji-ZA-jem | aprendizaje | Dificuldades de aprendizagem. | Dificultades de aprendizaje.
reprovar | he-pro-VAR | suspender | Ele reprovou em matemática. | Suspendió matemáticas.
"""),
'B2:21': ('Migración', """
imigrante | i-mi-GRAN-chi | inmigrante | Muitos imigrantes chegaram. | Llegaron muchos inmigrantes.
emigrar | e-mi-GRAR | emigrar | Meus avós emigraram. | Mis abuelos emigraron.
fronteira | fron-TEI-ra | frontera | Atravessaram a fronteira. | Cruzaron la frontera.
asilo | a-ZI-lu | asilo | Pediu asilo político. | Pidió asilo político.
integração | in-te-gra-SÃU | integración | A integração dos imigrantes. | La integración de los inmigrantes.
xenofobia | che-no-fo-BI-a | xenofobia | Combater a xenofobia. | Combatir la xenofobia.
documentação | do-ku-men-ta-SÃU | documentación | Regularizar a documentação. | Regularizar la documentación.
diáspora | dji-AS-po-ra | diáspora | A diáspora brasileira. | La diáspora brasileña.
saudade | sau-DA-ji | añoranza | A saudade de casa. | La añoranza de casa.
acolher | a-ko-LHER | acoger | O país acolheu refugiados. | El país acogió refugiados.
"""),
'B2:22': ('Tecnología y ética', """
ética | É-chi-ka | ética | Questões de ética. | Cuestiones éticas.
privacidade | pri-va-si-DA-ji | privacidad | Direito à privacidade. | Derecho a la privacidad.
vigilância | vi-ji-LAN-sia | vigilancia | Vigilância em massa. | Vigilancia masiva.
consentimento | kon-sen-chi-MEN-tu | consentimiento | Sem consentimento do usuário. | Sin consentimiento del usuario.
regulamentação | he-gu-la-men-ta-SÃU | regulación | Falta regulamentação. | Falta regulación.
automação | au-to-ma-SÃU | automatización | A automação elimina empregos. | La automatización elimina empleos.
transparência | trans-pa-REN-sia | transparencia | Mais transparência nos algoritmos. | Más transparencia en los algoritmos.
manipulação | ma-ni-pu-la-SÃU | manipulación | Manipulação de dados. | Manipulación de datos.
responsabilizar | hes-pon-sa-bi-li-ZAR | responsabilizar | Responsabilizar as plataformas. | Responsabilizar a las plataformas.
deepfake | dip-FEIK | deepfake | Um vídeo deepfake. | Un vídeo deepfake.
"""),
'B2:23': ('Soluciones climáticas', """
energia solar | e-ner-JI-a so-LAR | energía solar | Painéis de energia solar. | Paneles de energía solar.
eólica | e-Ó-li-ka | eólica | Parques eólicos no Nordeste. | Parques eólicos en el Nordeste.
reflorestamento | he-flo-res-ta-MEN-tu | reforestación | Projetos de reflorestamento. | Proyectos de reforestación.
carbono | kar-BO-nu | carbono | Neutralidade de carbono. | Neutralidad de carbono.
transição energética | tran-zi-SÃU e-ner-JÉ-chi-ka | transición energética | A transição energética é urgente. | La transición energética es urgente.
carro elétrico | KA-hu e-LÉ-tri-ku | coche eléctrico | Comprei um carro elétrico. | Compré un coche eléctrico.
compostagem | kom-pos-TA-jem | compostaje | Faço compostagem em casa. | Hago compostaje en casa.
biocombustível | bio-kom-bus-CHI-veu | biocombustible | O etanol é um biocombustível. | El etanol es un biocombustible.
pegada ecológica | pe-GA-da e-ko-LÓ-ji-ka | huella ecológica | Reduzir a pegada ecológica. | Reducir la huella ecológica.
preservar | pre-zer-VAR | preservar | Preservar a Amazônia. | Preservar la Amazonía.
"""),
'B2:24': ('Turismo', """
turismo sustentável | tu-RIS-mu sus-ten-TA-veu | turismo sostenible | Apoiar o turismo sustentável. | Apoyar el turismo sostenible.
temporada | tem-po-RA-da | temporada | Na alta temporada é caro. | En temporada alta es caro.
pacote | pa-KÓ-chi | paquete turístico | Compramos um pacote. | Compramos un paquete.
guia | GI-a | guía | A guia falava espanhol. | La guía hablaba español.
excursão | es-kur-SÃU | excursión | Uma excursão de barco. | Una excursión en barco.
hospedagem | os-pe-DA-jem | alojamiento | A hospedagem está incluída. | El alojamiento está incluido.
ponto turístico | PÕ-tu tu-RIS-chi-ku | lugar turístico | O Cristo é o ponto turístico mais famoso. | El Cristo es el lugar turístico más famoso.
superlotado | su-per-lo-TA-du | masificado | A praia estava superlotada. | La playa estaba masificada.
ecoturismo | e-ko-tu-RIS-mu | ecoturismo | Ecoturismo em Bonito. | Ecoturismo en Bonito.
roteiro | ho-TEI-ru | itinerario | Um roteiro de sete dias. | Un itinerario de siete días.
"""),
'B2:25': ('Equilibrio vida-trabajo', """
jornada de trabalho | jor-NA-da de tra-BA-lhu | jornada laboral | Reduzir a jornada de trabalho. | Reducir la jornada laboral.
flexibilidade | fle-ksi-bi-li-DA-ji | flexibilidad | Horário com flexibilidade. | Horario con flexibilidad.
desconectar | des-ko-nek-TAR | desconectar | Preciso desconectar no fim de semana. | Necesito desconectar el fin de semana.
licença-maternidade | li-SEN-sa ma-ter-ni-DA-ji | baja por maternidad | Ela está de licença-maternidade. | Está de baja por maternidad.
qualidade de vida | kua-li-DA-ji de VI-da | calidad de vida | Mais qualidade de vida. | Más calidad de vida.
hora de almoço | Ó-ra de au-MO-su | hora de comer | Respeite a hora de almoço. | Respeta la hora de comer.
férias remuneradas | FÉ-rias he-mu-ne-RA-das | vacaciones pagadas | Trinta dias de férias remuneradas. | Treinta días de vacaciones pagadas.
cobrança | ko-BRAN-sa | presión, exigencia | Muita cobrança no trabalho. | Mucha presión en el trabajo.
priorizar | prio-ri-ZAR | priorizar | Priorizar a família. | Priorizar a la familia.
limite | li-MI-chi | límite | Saber colocar limites. | Saber poner límites.
"""),
'B2:26': ('Negociación', """
negociar | ne-go-si-AR | negociar | Vamos negociar o prazo. | Negociemos el plazo.
proposta | pro-PÓS-ta | propuesta, oferta | Recebi uma proposta. | Recibí una oferta.
contraproposta | kon-tra-pro-PÓS-ta | contraoferta | Fizemos uma contraproposta. | Hicimos una contraoferta.
concessão | kon-se-SÃU | concesión | Ambos fizeram concessões. | Ambos hicieron concesiones.
impasse | im-PA-si | punto muerto | A negociação chegou a um impasse. | La negociación llegó a un punto muerto.
cláusula | KLAU-zu-la | cláusula | Uma cláusula do contrato. | Una cláusula del contrato.
vantagem | van-TA-jem | ventaja | Qual é a vantagem? | ¿Cuál es la ventaja?
fechar negócio | fe-CHAR ne-GÓ-siu | cerrar un trato | Fechamos negócio. | Cerramos el trato.
margem | MAR-jem | margen | Pouca margem de lucro. | Poco margen de beneficio.
intermediar | in-ter-me-dji-AR | mediar | Ele intermediou o acordo. | Él medió en el acuerdo.
"""),
'B2:27': ('Presentaciones', """
apresentação | a-pre-zen-ta-SÃU | presentación | Minha apresentação é amanhã. | Mi presentación es mañana.
slide | is-LAI-ji | diapositiva | Passe para o próximo slide. | Pasa a la siguiente diapositiva.
público | PU-bli-ku | público | O público fez perguntas. | El público hizo preguntas.
roteiro | ho-TEI-ru | guion | Segui o roteiro. | Seguí el guion.
ensaiar | en-sai-AR | ensayar | Ensaiei a apresentação. | Ensayé la presentación.
nervosismo | ner-vo-ZIS-mu | nervios | Controlar o nervosismo. | Controlar los nervios.
destacar | des-ta-KAR | destacar | Quero destacar três pontos. | Quiero destacar tres puntos.
gráfico | GRA-fi-ku | gráfico | O gráfico mostra o crescimento. | El gráfico muestra el crecimiento.
encerrar | en-se-HAR | cerrar, concluir | Para encerrar, obrigado. | Para cerrar, gracias.
oratória | o-ra-TÓ-ria | oratoria | Fiz um curso de oratória. | Hice un curso de oratoria.
"""),
'B2:28': ('Modismos frecuentes', """
pagar o pato | pa-GAR u PA-tu | pagar los platos rotos | Eu que paguei o pato. | Fui yo quien pagó los platos rotos.
pisar na bola | pi-ZAR na BÓ-la | meter la pata | Pisei na bola com ela. | Metí la pata con ella.
dar um jeito | DAR un JEI-tu | arreglárselas | A gente dá um jeito. | Ya nos las arreglamos.
quebrar o galho | ke-BRAR u GA-lhu | echar un cable | Você quebrou um galho! | ¡Me echaste un cable!
cara de pau | KA-ra de PAU | caradura | Que cara de pau! | ¡Qué caradura!
ficar de olho | fi-KAR de Ó-lhu | vigilar | Fica de olho nele. | Vigílalo.
encher linguiça | en-CHER lin-GUI-sa | rellenar, enrollarse | Ele só enche linguiça. | Solo se enrolla para rellenar.
chutar o balde | chu-TAR u BAU-ji | mandarlo todo a paseo | Chutei o balde e pedi demissão. | Lo mandé todo a paseo y dimití.
botar a mão na massa | bo-TAR a MÃU na MA-sa | poner manos a la obra | Vamos botar a mão na massa! | ¡Manos a la obra!
custar os olhos da cara | kus-TAR us Ó-lhus da KA-ra | costar un ojo de la cara | Custou os olhos da cara. | Costó un ojo de la cara.
"""),
'B2:29': ('Expresiones avanzadas', """
em contrapartida | ein kon-tra-par-CHI-da | en cambio | Em contrapartida, o custo é alto. | En cambio, el coste es alto.
via de regra | VI-a de HÉ-gra | por regla general | Via de regra, chove em março. | Por regla general, llueve en marzo.
a princípio | a prin-SI-piu | en principio | A princípio, parece bom. | En principio, parece bueno.
de antemão | ji an-te-MÃU | de antemano | Agradeço de antemão. | Agradezco de antemano.
à toa | a TO-a | sin motivo, en vano | Não foi à toa. | No fue en vano.
a respeito de | a hes-PEI-tu de | respecto a | A respeito da reunião… | Respecto a la reunión…
de qualquer forma | ji kual-KÉR FÓR-ma | de todos modos | De qualquer forma, obrigado. | De todos modos, gracias.
sem sombra de dúvida | sein SÕ-bra de DU-vi-da | sin lugar a dudas | Sem sombra de dúvida, é o melhor. | Sin lugar a dudas, es el mejor.
na medida do possível | na me-DJI-da du po-SI-veu | en la medida de lo posible | Ajudo na medida do possível. | Ayudo en la medida de lo posible.
por sinal | por si-NAU | por cierto | Por sinal, você viu o jogo? | Por cierto, ¿viste el partido?
"""),
'B2:30': ('Emails formales', """
prezado | pre-ZA-du | estimado | Prezado Sr. Lima, | Estimado Sr. Lima:
em anexo | ein a-NÉ-ksu | adjunto | Segue em anexo o arquivo. | Adjunto el archivo.
atenciosamente | a-ten-sio-za-MEN-chi | atentamente | Atenciosamente, Ana | Atentamente, Ana
conforme combinado | kon-FOR-mi kom-bi-NA-du | según lo acordado | Conforme combinado, envio o contrato. | Según lo acordado, envío el contrato.
fico no aguardo | FI-ku nu a-GUAR-du | quedo a la espera | Fico no aguardo do seu retorno. | Quedo a la espera de su respuesta.
solicitar | so-li-si-TAR | solicitar | Gostaria de solicitar uma reunião. | Quisiera solicitar una reunión.
encaminhar | en-ka-mi-NHAR | reenviar, remitir | Vou encaminhar o e-mail. | Voy a reenviar el correo.
cópia | KÓ-pia | copia (CC) | Coloquei o diretor em cópia. | Puse al director en copia.
prazo | PRA-zu | plazo | Dentro do prazo. | Dentro del plazo.
esclarecer | es-kla-re-SER | aclarar | Gostaria de esclarecer uma dúvida. | Quisiera aclarar una duda.
"""),
'B2:31': ('Lenguaje para debatir', """
defender | de-fen-DER | defender | Defendo outra posição. | Defiendo otra postura.
questionar | kes-tio-NAR | cuestionar | Questiono esses dados. | Cuestiono esos datos.
admitir | ad-mi-CHIR | admitir | Admito que errei. | Admito que me equivoqué.
sustentar | sus-ten-TAR | sostener | Não dá para sustentar isso. | No se puede sostener eso.
contestar | kon-tes-TAR | impugnar | Ele contestou a decisão. | Impugnó la decisión.
alegar | a-le-GAR | alegar | Ela alegou falta de tempo. | Alegó falta de tiempo.
divergir | di-ver-JIR | discrepar | Nossas opiniões divergem. | Nuestras opiniones discrepan.
fundamentar | fun-da-men-TAR | fundamentar | Fundamente sua resposta. | Fundamenta tu respuesta.
réplica | HÉ-pli-ka | réplica | Direito de réplica. | Derecho de réplica.
mediador | me-dia-DOR | moderador | O mediador deu a palavra. | El moderador dio la palabra.
"""),
'B2:32': ('Investigación', """
pesquisador | pes-ki-za-DOR | investigador | Ela é pesquisadora na USP. | Es investigadora en la USP.
metodologia | me-to-do-lo-JI-a | metodología | A metodologia é clara. | La metodología es clara.
levantamento | le-van-ta-MEN-tu | encuesta, estudio | Um levantamento recente. | Un estudio reciente.
entrevistado | en-tre-vis-TA-du | encuestado | 60% dos entrevistados. | El 60 % de los encuestados.
bibliografia | bi-bli-o-gra-FI-a | bibliografía | Consulte a bibliografia. | Consulta la bibliografía.
citar | si-TAR | citar | Cite a fonte. | Cita la fuente.
análise | a-NA-li-zi | análisis | Uma análise detalhada. | Un análisis detallado.
conclusão | kon-klu-ZÃU | conclusión | A conclusão do estudo. | La conclusión del estudio.
orientador | o-rien-ta-DOR | director de tesis | Meu orientador aprovou. | Mi director de tesis lo aprobó.
tese | TÉ-zi | tesis | Defendi a tese. | Defendí la tesis.
"""),
'B2:33': ('Ley y justicia', """
justiça | jus-CHI-sa | justicia | Buscar justiça. | Buscar justicia.
processo | pro-SÉ-su | demanda, proceso | Abriu um processo contra a empresa. | Demandó a la empresa.
processar | pro-se-SAR | demandar | Vou processar a empresa. | Voy a demandar a la empresa.
tribunal | tri-bu-NAU | tribunal | O caso foi ao tribunal. | El caso fue al tribunal.
recurso | he-KUR-su | recurso, apelación | Entrou com recurso. | Presentó un recurso.
direito | dji-REI-tu | derecho | Estudo Direito. | Estudio Derecho.
legislação | le-jis-la-SÃU | legislación | A legislação trabalhista. | La legislación laboral.
inconstitucional | in-kons-chi-tu-sio-NAU | inconstitucional | A lei foi considerada inconstitucional. | La ley fue declarada inconstitucional.
testemunho | tes-te-MU-nhu | testimonio | O testemunho foi decisivo. | El testimonio fue decisivo.
indenizar | in-de-ni-ZAR | indemnizar | A empresa teve que indenizar. | La empresa tuvo que indemnizar.
"""),
'B2:34': ('Cambio social', """
transformação | trans-for-ma-SÃU | transformación | Uma transformação social profunda. | Una transformación social profunda.
conscientização | kons-sien-chi-za-SÃU | concienciación | Campanha de conscientização. | Campaña de concienciación.
ativismo | a-chi-VIS-mu | activismo | O ativismo digital. | El activismo digital.
protesto | pro-TÉS-tu | protesta | Um protesto pacífico. | Una protesta pacífica.
reivindicar | hei-vin-dji-KAR | reivindicar | Reivindicar direitos. | Reivindicar derechos.
igualdade de gênero | i-gual-DA-ji de JÊ-ne-ru | igualdad de género | Lutar pela igualdade de gênero. | Luchar por la igualdad de género.
representatividade | he-pre-zen-ta-chi-vi-DA-ji | representatividad | Mais representatividade na mídia. | Más representatividad en los medios.
retrocesso | he-tro-SÉ-su | retroceso | Um retrocesso nos direitos. | Un retroceso en los derechos.
mobilização | mo-bi-li-za-SÃU | movilización | A mobilização popular. | La movilización popular.
engajar-se | en-ga-JAR si | comprometerse | Engajar-se em causas sociais. | Comprometerse con causas sociales.
"""),
'B2:35': ('Combinaciones avanzadas', """
levar em conta | le-VAR ein KÕ-ta | tener en cuenta | Leve em conta os custos. | Ten en cuenta los costes.
pôr em prática | POR ein PRA-chi-ka | poner en práctica | Pôr em prática o plano. | Poner en práctica el plan.
dar prioridade a | DAR prio-ri-DA-ji a | dar prioridad a | Dar prioridade à saúde. | Dar prioridad a la salud.
tirar conclusões | chi-RAR kon-klu-ZÕIS | sacar conclusiones | Não tire conclusões precipitadas. | No saques conclusiones precipitadas.
cumprir prazos | kum-PRIR PRA-zus | cumplir plazos | É importante cumprir prazos. | Es importante cumplir plazos.
chamar a atenção | cha-MAR a a-ten-SÃU | llamar la atención | O caso chamou a atenção. | El caso llamó la atención.
ter em vista | TER ein VIS-ta | tener en mente | Tendo em vista os dados… | Teniendo en cuenta los datos…
abrir mão de | a-BRIR MÃU de | renunciar a | Abri mão do aumento. | Renuncié al aumento.
fazer jus a | fa-ZER JUS a | hacer honor a | Ele faz jus ao prêmio. | Hace honor al premio.
correr atrás | ko-HER a-TRÁS | ir a por, luchar por | Corra atrás dos seus sonhos. | Lucha por tus sueños.
"""),
})

import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pt_vhelp import V

VOC = V({
'B1:18': ('Cultura y tradiciones', """
tradição | tra-di-SÃU | tradición | É uma tradição da família. | Es una tradición familiar.
costume | kos-TU-mi | costumbre | É costume tirar o sapato. | Es costumbre quitarse los zapatos.
folclore | fou-KLÓ-ri | folclore | O folclore brasileiro é rico. | El folclore brasileño es rico.
quadrilha | kua-DRI-lha | baile de Festa Junina | Dançamos quadrilha em junho. | Bailamos la cuadrilla en junio.
capoeira | ka-po-EI-ra | capoeira | Ele treina capoeira. | Él entrena capoeira.
herança | e-RAN-sa | herencia | Herança africana na música. | Herencia africana en la música.
religião | he-li-JIÃU | religión | O Brasil tem muitas religiões. | Brasil tiene muchas religiones.
celebrar | se-le-BRAR | celebrar | Celebramos o Dia de Iemanjá. | Celebramos el Día de Yemayá.
patrimônio | pa-tri-MÔ-niu | patrimonio | É patrimônio da humanidade. | Es patrimonio de la humanidad.
regional | he-jio-NAU | regional | A culinária regional é variada. | La cocina regional es variada.
"""),
'B1:19': ('Hábitos de comida', """
lanche | LAN-chi | merienda, tentempié | Vamos fazer um lanche? | ¿Merendamos?
marmita | mar-MI-ta | táper con comida | Levo marmita para o trabalho. | Llevo táper al trabajo.
vegetariano | ve-je-ta-ri-A-nu | vegetariano | Sou vegetariana. | Soy vegetariana.
integral | in-te-GRAU | integral | Prefiro pão integral. | Prefiero pan integral.
fritura | fri-TU-ra | fritura | Evito fritura. | Evito los fritos.
beliscar | be-lis-KAR | picotear | Fico beliscando o dia todo. | Me paso el día picoteando.
comer fora | ko-MER FÓ-ra | comer fuera | Comemos fora no domingo. | Comemos fuera el domingo.
delivery | de-LI-ve-ri | comida a domicilio | Pedimos delivery. | Pedimos comida a domicilio.
porção | por-SÃU | ración | Uma porção pequena. | Una ración pequeña.
alergia | a-ler-JI-a | alergia | Tenho alergia a amendoim. | Tengo alergia al cacahuete.
"""),
'B1:20': ('Alquilar vivienda', """
alugar | a-lu-GAR | alquilar | Quero alugar um apartamento. | Quiero alquilar un piso.
aluguel | a-lu-GÉU | alquiler | O aluguel aumentou. | El alquiler subió.
inquilino | in-ki-LI-nu | inquilino | Sou inquilino há dois anos. | Soy inquilino desde hace dos años.
proprietário | pro-prie-TA-riu | propietario | O proprietário é gente boa. | El propietario es buena gente.
imobiliária | i-mo-bi-li-A-ria | inmobiliaria | Fui à imobiliária. | Fui a la inmobiliaria.
contrato | kon-TRA-tu | contrato | Assinei o contrato. | Firmé el contrato.
fiador | fi-a-DOR | aval | Preciso de um fiador. | Necesito un aval.
caução | kau-SÃU | fianza | Paguei três meses de caução. | Pagué tres meses de fianza.
vistoria | vis-to-RI-a | inspección | Fizeram a vistoria do apartamento. | Hicieron la inspección del piso.
reajuste | hea-JUS-chi | actualización de precio | O reajuste é anual. | La actualización es anual.
"""),
'B1:21': ('Consumo', """
consumir | kon-su-MIR | consumir | Consumimos demais. | Consumimos demasiado.
compra por impulso | KÕ-pra por im-PUL-su | compra impulsiva | Foi uma compra por impulso. | Fue una compra impulsiva.
marca | MAR-ka | marca | Qual é a marca? | ¿Cuál es la marca?
promoção | pro-mo-SÃU | oferta | Comprei na promoção. | Lo compré en oferta.
pechinchar | pe-chin-CHAR | regatear | Na feira dá para pechinchar. | En el mercadillo se puede regatear.
frete grátis | FRE-chi GRA-chis | envío gratis | O frete é grátis. | El envío es gratis.
compras online | KÕ-pras on-LAIN | compras por internet | Faço compras online. | Hago compras por internet.
carrinho | ka-HI-nhu | carrito | Coloquei no carrinho. | Lo puse en el carrito.
devolver | de-vou-VER | devolver | Vou devolver a camisa. | Voy a devolver la camisa.
custo-benefício | KUS-tu be-ne-FI-siu | relación calidad-precio | Tem um ótimo custo-benefício. | Tiene una excelente relación calidad-precio.
"""),
'B1:22': ('Competencia', """
competição | kom-pe-chi-SÃU | competición | Ganhou a competição. | Ganó la competición.
concorrência | kon-ko-HEN-sia | competencia (rivales) | A concorrência é grande. | La competencia es grande.
adversário | a-dver-SA-riu | rival | O adversário é forte. | El rival es fuerte.
campeonato | kam-peo-NA-tu | campeonato | Campeonato Brasileiro. | Campeonato Brasileño.
vencer | ven-SER | vencer | Vencemos por três a zero. | Vencimos tres a cero.
derrota | de-HÓ-ta | derrota | Foi uma derrota dolorosa. | Fue una derrota dolorosa.
prêmio | PRÊ-miu | premio | Ela ganhou um prêmio. | Ella ganó un premio.
desafio | de-za-FI-u | reto, desafío | Aceito o desafio! | ¡Acepto el reto!
superar | su-pe-RAR | superar | Superei meus limites. | Superé mis límites.
torcida | tor-SI-da | afición | A torcida lotou o estádio. | La afición llenó el estadio.
"""),
'B1:23': ('Libros y lectura', """
livro | LI-vru | libro | Estou lendo um livro ótimo. | Estoy leyendo un libro genial.
romance | ho-MAN-si | novela | É um romance histórico. | Es una novela histórica.
autor | au-TOR | autor | Quem é o autor? | ¿Quién es el autor?
capítulo | ka-PI-tu-lu | capítulo | Li dois capítulos hoje. | Leí dos capítulos hoy.
personagem | per-so-NA-jem | personaje | A personagem principal é forte. | El personaje principal es fuerte.
enredo | en-HE-du | trama | O enredo é complicado. | La trama es complicada.
livraria | li-vra-RI-a | librería | Comprei na livraria. | Lo compré en la librería.
biblioteca | bi-blio-TÉ-ka | biblioteca | Peguei emprestado na biblioteca. | Lo tomé prestado en la biblioteca.
emprestar | em-pres-TAR | prestar | Pode me emprestar o livro? | ¿Me prestas el libro?
devorar | de-vo-RAR | devorar (leer rápido) | Devorei o livro em dois dias. | Devoré el libro en dos días.
"""),
'B1:24': ('Ciencia básica', """
pesquisa | pes-KI-za | investigación | A pesquisa durou anos. | La investigación duró años.
cientista | si-en-CHIS-ta | científico | Ela é cientista. | Ella es científica.
experimento | es-pe-ri-MEN-tu | experimento | Fizemos um experimento. | Hicimos un experimento.
descoberta | des-ko-BÉR-ta | descubrimiento | Uma descoberta importante. | Un descubrimiento importante.
laboratório | la-bo-ra-TÓ-riu | laboratorio | Trabalho num laboratório. | Trabajo en un laboratorio.
dado | DA-du | dato | Os dados mostram uma mudança. | Los datos muestran un cambio.
teoria | teo-RI-a | teoría | É só uma teoria. | Es solo una teoría.
espaço | es-PA-su | espacio | A exploração do espaço. | La exploración del espacio.
vacina | va-SI-na | vacuna | Tomei a vacina. | Me puse la vacuna.
comprovar | kom-pro-VAR | comprobar | Ainda não foi comprovado. | Todavía no se ha comprobado.
"""),
'B1:25': ('El clima (fenómenos)', """
temporal | tem-po-RAU | temporal | Um temporal atingiu a cidade. | Un temporal azotó la ciudad.
enchente | en-CHEN-chi | inundación | A enchente deixou desabrigados. | La inundación dejó damnificados.
seca | SE-ka | sequía | A seca afeta o Nordeste. | La sequía afecta al Nordeste.
onda de calor | Õ-da de ka-LOR | ola de calor | Estamos numa onda de calor. | Estamos en una ola de calor.
granizo | gra-NI-zu | granizo | Caiu granizo ontem. | Cayó granizo ayer.
raio | HAI-u | rayo | Um raio caiu na árvore. | Un rayo cayó en el árbol.
umidade | u-mi-DA-ji | humedad | A umidade está baixa. | La humedad está baja.
frente fria | FREN-chi FRI-a | frente frío | Vem uma frente fria. | Llega un frente frío.
garoa | ga-RO-a | llovizna | Uma garoa fina. | Una llovizna fina.
alerta | a-LÉR-ta | alerta | Alerta de chuva forte. | Alerta por lluvia fuerte.
"""),
'B1:26': ('Voluntariado', """
voluntário | vo-lun-TA-riu | voluntario | Sou voluntária numa ONG. | Soy voluntaria en una ONG.
ONG | Ó-ENE-JÊ | ONG | Ele trabalha numa ONG. | Trabaja en una ONG.
doar | do-AR | donar | Doei roupas. | Doné ropa.
doação | doa-SÃU | donación | Aceitamos doações. | Aceptamos donaciones.
comunidade | ko-mu-ni-DA-ji | comunidad | Ajudamos a comunidade. | Ayudamos a la comunidad.
carente | ka-REN-chi | necesitado | Crianças carentes. | Niños necesitados.
solidariedade | so-li-da-rie-DA-ji | solidaridad | Um gesto de solidariedade. | Un gesto de solidaridad.
campanha | kam-PA-nha | campaña | Uma campanha de agasalho. | Una campaña de ropa de abrigo.
abrigo | a-BRI-gu | refugio | Um abrigo de animais. | Un refugio de animales.
fazer a diferença | fa-ZER a dji-fe-REN-sa | marcar la diferencia | Pequenas ações fazem a diferença. | Las pequeñas acciones marcan la diferencia.
"""),
'B1:27': ('Aprender idiomas', """
sotaque | so-TA-ki | acento | Você tem sotaque carioca. | Tienes acento carioca.
fluente | flu-EN-chi | fluido | Ela é fluente em inglês. | Habla inglés con fluidez.
pronúncia | pro-NUN-sia | pronunciación | A pronúncia é difícil. | La pronunciación es difícil.
vocabulário | vo-ka-bu-LA-riu | vocabulario | Aumentei meu vocabulário. | Amplié mi vocabulario.
gramática | gra-MA-chi-ka | gramática | A gramática é parecida. | La gramática es parecida.
treinar | trei-NAR | practicar | Treino conversação todo dia. | Practico conversación a diario.
intercâmbio | in-ter-KAN-biu | intercambio | Fiz intercâmbio em Portugal. | Hice un intercambio en Portugal.
nativo | na-CHI-vu | nativo | Falo com nativos. | Hablo con nativos.
errar | e-HAR | equivocarse | Não tenha medo de errar. | No tengas miedo de equivocarte.
dominar | do-mi-NAR | dominar | Quero dominar o português. | Quiero dominar el portugués.
"""),
'B1:28': ('Vida urbana', """
metrópole | me-TRÓ-po-li | metrópoli | São Paulo é uma metrópole. | São Paulo es una metrópoli.
periferia | pe-ri-fe-RI-a | periferia | Moro na periferia. | Vivo en la periferia.
favela | fa-VÉ-la | barrio marginal | A favela fica no morro. | La favela está en el cerro.
calçadão | kau-sa-DÃU | paseo peatonal | Caminhamos no calçadão. | Caminamos por el paseo.
ciclovia | si-klo-VI-a | carril bici | A cidade tem ciclovias. | La ciudad tiene carriles bici.
horário de pico | o-RA-riu de PI-ku | hora punta | Evite o horário de pico. | Evita la hora punta.
segurança | se-gu-RAN-sa | seguridad | A segurança melhorou. | La seguridad mejoró.
arranha-céu | a-HA-nha SÉU | rascacielos | Um arranha-céu enorme. | Un rascacielos enorme.
camelô | ka-me-LÔ | vendedor ambulante | Comprei de um camelô. | Se lo compré a un vendedor ambulante.
caótico | ka-Ó-chi-ku | caótico | O trânsito é caótico. | El tráfico es caótico.
"""),
'B1:29': ('Publicidad', """
propaganda | pro-pa-GAN-da | publicidad, anuncio | Vi a propaganda na TV. | Vi el anuncio en la tele.
anúncio | a-NUN-siu | anuncio | Coloquei um anúncio. | Puse un anuncio.
comercial | ko-mer-si-AU | anuncio de TV | O comercial é engraçado. | El anuncio es gracioso.
público-alvo | PU-bli-ku AU-vu | público objetivo | Qual é o público-alvo? | ¿Cuál es el público objetivo?
slogan | is-LÔ-gan | eslogan | Um slogan marcante. | Un eslogan memorable.
influenciador | in-flu-en-sia-DOR | influencer | Ela é influenciadora digital. | Es influencer.
patrocinar | pa-tro-si-NAR | patrocinar | A marca patrocina o time. | La marca patrocina al equipo.
divulgação | di-vul-ga-SÃU | difusión | Precisamos de divulgação. | Necesitamos difusión.
enganoso | en-ga-NO-zu | engañoso | Propaganda enganosa. | Publicidad engañosa.
campanha | kam-PA-nha | campaña | Uma campanha de marketing. | Una campaña de marketing.
"""),
'B1:30': ('La fama', """
famoso | fa-MO-zu | famoso | Ele ficou famoso cedo. | Se hizo famoso pronto.
celebridade | se-le-bri-DA-ji | celebridad | Encontrei uma celebridade. | Me encontré con una celebridad.
fã | FÃ | fan | Sou fã dela. | Soy fan de ella.
autógrafo | au-TÓ-gra-fu | autógrafo | Pedi um autógrafo. | Pedí un autógrafo.
fofoca | fo-FÓ-ka | cotilleo | Isso é fofoca. | Eso es cotilleo.
paparazzi | pa-pa-HA-tsi | paparazzi | Os paparazzi seguiram ela. | Los paparazzi la siguieron.
sucesso | su-SÉ-su | éxito | A música fez sucesso. | La canción tuvo éxito.
carreira | ka-HEI-ra | carrera | Uma carreira longa. | Una carrera larga.
holofote | o-lo-FÓ-chi | foco, atención | Ela gosta dos holofotes. | Le gusta ser el centro de atención.
anônimo | a-NÔ-ni-mu | anónimo | Prefiro ser anônimo. | Prefiero ser anónimo.
"""),
'B1:31': ('Problemas y soluciones', """
problema | pro-BLE-ma | problema | Temos um problema. | Tenemos un problema.
solução | so-lu-SÃU | solución | Encontramos uma solução. | Encontramos una solución.
resolver | he-zou-VER | resolver | Vamos resolver isso. | Vamos a resolver esto.
dar um jeito | dar un JEI-tu | arreglárselas | A gente dá um jeito. | Ya nos las arreglamos.
obstáculo | obs-TA-ku-lu | obstáculo | Superamos o obstáculo. | Superamos el obstáculo.
alternativa | au-ter-na-CHI-va | alternativa | Não há alternativa. | No hay alternativa.
causa | KAU-za | causa | Qual é a causa? | ¿Cuál es la causa?
consequência | kon-se-KUEN-sia | consecuencia | As consequências são graves. | Las consecuencias son graves.
prioridade | prio-ri-DA-ji | prioridad | É prioridade. | Es prioridad.
enfrentar | en-fren-TAR | enfrentar | Enfrentamos a crise juntos. | Enfrentamos la crisis juntos.
"""),
'B1:32': ('Quejas', """
reclamar | he-kla-MAR | quejarse | Ele reclama de tudo. | Se queja de todo.
insatisfeito | in-sa-chis-FEI-tu | insatisfecho | Estou insatisfeito. | Estoy insatisfecho.
absurdo | ab-SUR-du | absurdo | Isso é um absurdo! | ¡Esto es un absurdo!
inaceitável | i-na-sei-TA-veu | inaceptable | É inaceitável. | Es inaceptable.
exigir | e-zi-JIR | exigir | Exijo uma explicação. | Exijo una explicación.
paciência | pa-si-EN-sia | paciencia | Perdi a paciência. | Perdí la paciencia.
demora | de-MÓ-ra | tardanza | Que demora! | ¡Qué tardanza!
direito | dji-REI-tu | derecho | É meu direito. | Es mi derecho.
indenização | in-de-ni-za-SÃU | indemnización | Pedi uma indenização. | Pedí una indemnización.
descaso | des-KA-zu | dejadez, desprecio | Foi um descaso total. | Fue una dejadez total.
"""),
'B1:33': ('Atención al cliente', """
atendente | a-ten-DEN-chi | operador, dependiente | A atendente foi gentil. | La operadora fue amable.
protocolo | pro-to-KÓ-lu | número de caso | Anote o número do protocolo. | Anote el número de caso.
aguardar | a-guar-DAR | esperar | Aguarde na linha. | Espere en línea.
transferir | trans-fe-RIR | transferir | Vou transferir a ligação. | Voy a transferir la llamada.
solicitação | so-li-si-ta-SÃU | solicitud | Sua solicitação foi registrada. | Su solicitud fue registrada.
resolver | he-zou-VER | resolver | Já resolvemos o problema. | Ya resolvimos el problema.
gentileza | jen-chi-LE-za | amabilidad | Por gentileza, aguarde. | Por favor, espere.
pois não | POIS NÃU | ¿en qué le ayudo? | Pois não, em que posso ajudar? | Dígame, ¿en qué puedo ayudarle?
disponível | dis-po-NI-veu | disponible | O produto não está disponível. | El producto no está disponible.
retorno | he-TOR-nu | respuesta | Daremos retorno em 48 horas. | Responderemos en 48 horas.
"""),
'B1:34': ('Expresiones cotidianas', """
fazer questão | fa-ZER kes-TÃU | insistir en | Faço questão de pagar. | Insisto en pagar.
dar conta | DAR KÕ-ta | poder con | Não dou conta de tudo. | No puedo con todo.
estar a fim de | es-TAR a FIN de | tener ganas de | Tô a fim de sair. | Tengo ganas de salir.
pegar no pé | pe-GAR nu PÉ | agobiar, criticar | Para de pegar no meu pé! | ¡Deja de agobiarme!
tanto faz | TAN-tu FAS | da igual | Tanto faz pra mim. | Me da igual.
de vez em quando | de VÊS ein KUAN-du | de vez en cuando | De vez em quando eu vou. | De vez en cuando voy.
ficar sabendo | fi-KAR sa-BEN-du | enterarse | Fiquei sabendo ontem. | Me enteré ayer.
pelo jeito | PE-lu JEI-tu | por lo visto | Pelo jeito vai chover. | Por lo visto va a llover.
na verdade | na ver-DA-ji | en realidad | Na verdade, eu não sei. | En realidad, no lo sé.
sem querer | sein ke-RER | sin querer | Foi sem querer. | Fue sin querer.
"""),
'B1:35': ('Combinaciones frecuentes', """
tomar uma decisão | to-MAR U-ma de-si-ZÃU | tomar una decisión | Preciso tomar uma decisão. | Necesito tomar una decisión.
fazer uma pergunta | fa-ZER U-ma per-GUN-ta | hacer una pregunta | Posso fazer uma pergunta? | ¿Puedo hacer una pregunta?
prestar atenção | pres-TAR a-ten-SÃU | prestar atención | Preste atenção! | ¡Presta atención!
correr o risco | ko-HER u HIS-ku | correr el riesgo | Não quero correr o risco. | No quiero correr el riesgo.
pedir desculpas | pe-DIR des-KUL-pas | pedir disculpas | Ele pediu desculpas. | Él pidió disculpas.
ter vontade de | TER von-TA-ji de | tener ganas de | Tenho vontade de viajar. | Tengo ganas de viajar.
dar certo | DAR SÉR-tu | salir bien | Vai dar certo! | ¡Va a salir bien!
levar a sério | le-VAR a SÉ-riu | tomarse en serio | Leve isso a sério. | Tómatelo en serio.
cometer um erro | ko-me-TER un E-hu | cometer un error | Cometi um erro. | Cometí un error.
chegar a uma conclusão | che-GAR a U-ma kon-klu-ZÃU | llegar a una conclusión | Chegamos a uma conclusão. | Llegamos a una conclusión.
"""),
})

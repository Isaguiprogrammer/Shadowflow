import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pt_vhelp import V

VOC = V({
'C1:0': ('Ideas abstractas', """
conceito | kon-SEI-tu | concepto | Um conceito difícil de definir. | Un concepto difícil de definir.
paradigma | pa-ra-DJIG-ma | paradigma | Uma mudança de paradigma. | Un cambio de paradigma.
premissa | pre-MI-sa | premisa | A premissa está errada. | La premisa es errónea.
abstrato | abs-TRA-tu | abstracto | Um raciocínio abstrato. | Un razonamiento abstracto.
essência | e-SEN-sia | esencia | A essência do problema. | La esencia del problema.
dicotomia | dji-ko-to-MI-a | dicotomía | A dicotomia entre razão e emoção. | La dicotomía entre razón y emoción.
pressuposto | pre-su-POS-tu | supuesto | Partimos de um pressuposto. | Partimos de un supuesto.
abrangente | a-bran-JEN-chi | amplio, global | Uma visão abrangente. | Una visión amplia.
intrínseco | in-TRIN-se-ku | intrínseco | Um valor intrínseco. | Un valor intrínseco.
subjacente | sub-ja-SEN-chi | subyacente | A ideia subjacente ao texto. | La idea subyacente al texto.
"""),
'C1:1': ('Economía', """
desaceleração | de-za-se-le-ra-SÃU | desaceleración | A desaceleração da economia. | La desaceleración de la economía.
arrecadação | a-he-ka-da-SÃU | recaudación | A arrecadação de impostos caiu. | La recaudación de impuestos cayó.
déficit fiscal | DÉ-fi-sit fis-KAU | déficit fiscal | O déficit fiscal aumentou. | El déficit fiscal aumentó.
política monetária | po-LI-chi-ka mo-ne-TA-ria | política monetaria | A política monetária do Banco Central. | La política monetaria del Banco Central.
cotação | ko-ta-SÃU | cotización | A cotação do dólar. | La cotización del dólar.
estagnação | es-tag-na-SÃU | estancamiento | Um período de estagnação. | Un periodo de estancamiento.
commodities | ko-MÓ-di-chis | materias primas | O Brasil exporta commodities. | Brasil exporta materias primas.
superávit | su-pe-RA-vit | superávit | Superávit na balança comercial. | Superávit en la balanza comercial.
endividamento | en-di-vi-da-MEN-tu | endeudamiento | O endividamento das famílias. | El endeudamiento de los hogares.
aquecimento | a-ke-si-MEN-tu | calentamiento (económico) | Sinais de aquecimento do mercado. | Señales de calentamiento del mercado.
"""),
'C1:2': ('Medicina y ética', """
bioética | bio-É-chi-ka | bioética | Um dilema de bioética. | Un dilema de bioética.
eutanásia | eu-ta-NA-zia | eutanasia | O debate sobre a eutanásia. | El debate sobre la eutanasia.
consentimento informado | kon-sen-chi-MEN-tu in-for-MA-du | consentimiento informado | Assinar o consentimento informado. | Firmar el consentimiento informado.
ensaio clínico | en-SAI-u KLI-ni-ku | ensayo clínico | Participou de um ensaio clínico. | Participó en un ensayo clínico.
transplante | trans-PLAN-chi | trasplante | Fila de transplante. | Lista de espera de trasplante.
sigilo médico | si-JI-lu MÉ-dji-ku | secreto médico | Respeitar o sigilo médico. | Respetar el secreto médico.
edição genética | e-dji-SÃU je-NÉ-chi-ka | edición genética | Os limites da edição genética. | Los límites de la edición genética.
paliativo | pa-lia-CHI-vu | paliativo | Cuidados paliativos. | Cuidados paliativos.
diagnóstico | dji-ag-NÓS-chi-ku | diagnóstico | Um diagnóstico precoce. | Un diagnóstico precoz.
dilema | dji-LE-ma | dilema | Um dilema ético. | Un dilema ético.
"""),
'C1:3': ('Política', """
governabilidade | go-ver-na-bi-li-DA-ji | gobernabilidad | Crise de governabilidade. | Crisis de gobernabilidad.
coalizão | ko-a-li-ZÃU | coalición | Um governo de coalizão. | Un gobierno de coalición.
polarização | po-la-ri-za-SÃU | polarización | A polarização política. | La polarización política.
populismo | po-pu-LIS-mu | populismo | O avanço do populismo. | El avance del populismo.
impeachment | im-PÍT-chi-men-chi | destitución | O processo de impeachment. | El proceso de destitución.
fisiologismo | fi-zio-lo-JIS-mu | clientelismo | Críticas ao fisiologismo. | Críticas al clientelismo.
plebiscito | ple-bi-SI-tu | plebiscito | Convocar um plebiscito. | Convocar un plebiscito.
legitimidade | le-ji-chi-mi-DA-ji | legitimidad | A legitimidade do governo. | La legitimidad del gobierno.
articulação política | ar-chi-ku-la-SÃU po-LI-chi-ka | negociación política | Falta articulação política. | Falta negociación política.
pleito | PLEI-tu | comicios | O pleito municipal. | Los comicios municipales.
"""),
'C1:4': ('Sostenibilidad', """
sustentabilidade | sus-ten-ta-bi-li-DA-ji | sostenibilidad | Metas de sustentabilidade. | Metas de sostenibilidad.
economia circular | e-ko-no-MI-a sir-ku-LAR | economía circular | Modelo de economia circular. | Modelo de economía circular.
mitigação | mi-chi-ga-SÃU | mitigación | Medidas de mitigação. | Medidas de mitigación.
descarbonizar | des-kar-bo-ni-ZAR | descarbonizar | Descarbonizar a indústria. | Descarbonizar la industria.
biodiversidade | bio-di-ver-si-DA-ji | biodiversidad | Perda de biodiversidade. | Pérdida de biodiversidad.
greenwashing | grin-UÓ-chin | lavado verde | Acusada de greenwashing. | Acusada de lavado verde.
ESG | É-ESI-JÊ | criterios ASG | Investimentos ESG. | Inversiones ASG.
resíduo | he-ZI-du-u | residuo | Gestão de resíduos. | Gestión de residuos.
matriz energética | ma-TRIS e-ner-JÉ-chi-ka | matriz energética | A matriz energética brasileira é limpa. | La matriz energética brasileña es limpia.
neutralizar | neu-tra-li-ZAR | neutralizar | Neutralizar as emissões. | Neutralizar las emisiones.
"""),
'C1:5': ('Psicología', """
cognição | kog-ni-SÃU | cognición | Estudos sobre a cognição. | Estudios sobre la cognición.
dissonância cognitiva | di-so-NAN-sia kog-ni-CHI-va | disonancia cognitiva | Um caso de dissonância cognitiva. | Un caso de disonancia cognitiva.
projeção | pro-je-SÃU | proyección | Isso é projeção. | Eso es proyección.
mecanismo de defesa | me-ka-NIS-mu de de-FE-za | mecanismo de defensa | Um mecanismo de defesa. | Un mecanismo de defensa.
introspecção | in-tros-pek-SÃU | introspección | Momento de introspecção. | Momento de introspección.
vulnerabilidade | vul-ne-ra-bi-li-DA-ji | vulnerabilidad | Mostrar vulnerabilidade. | Mostrar vulnerabilidad.
compulsão | kom-pul-SÃU | compulsión | Compulsão por compras. | Compulsión por las compras.
autossabotagem | au-to-sa-bo-TA-jem | autosabotaje | Padrões de autossabotagem. | Patrones de autosabotaje.
inteligência emocional | in-te-li-JEN-sia e-mo-sio-NAU | inteligencia emocional | Desenvolver inteligência emocional. | Desarrollar inteligencia emocional.
resiliência | he-zi-li-EN-sia | resiliencia | Capacidade de resiliência. | Capacidad de resiliencia.
"""),
'C1:6': ('Literatura y lenguaje', """
narrador | na-ha-DOR | narrador | Um narrador não confiável. | Un narrador poco fiable.
metáfora | me-TA-fo-ra | metáfora | Uma metáfora poderosa. | Una metáfora poderosa.
verossímil | ve-ro-SI-miu | verosímil | Uma história verossímil. | Una historia verosímil.
desfecho | des-FE-chu | desenlace | Um desfecho surpreendente. | Un desenlace sorprendente.
prosa | PRÓ-za | prosa | A prosa de Clarice Lispector. | La prosa de Clarice Lispector.
eu lírico | eu LI-ri-ku | yo poético | O eu lírico do poema. | El yo poético del poema.
intertextualidade | in-ter-tes-tua-li-DA-ji | intertextualidad | Há intertextualidade com Camões. | Hay intertextualidad con Camões.
registro | he-JIS-tru | registro (lingüístico) | Registro formal. | Registro formal.
ambiguidade | am-bi-gui-DA-ji | ambigüedad | A ambiguidade do final. | La ambigüedad del final.
modernismo | mo-der-NIS-mu | modernismo | O modernismo brasileiro de 1922. | El modernismo brasileño de 1922.
"""),
'C1:7': ('Retórica y matices', """
eufemismo | eu-fe-MIS-mu | eufemismo | Um eufemismo para demissão. | Un eufemismo para despido.
hipérbole | i-PÉR-bo-li | hipérbole | Isso é uma hipérbole. | Eso es una hipérbole.
nuance | nu-AN-si | matiz | Há nuances importantes. | Hay matices importantes.
subentendido | su-ben-ten-DJI-du | sobreentendido | Fica subentendido. | Queda sobreentendido.
insinuar | in-si-nu-AR | insinuar | O que você está insinuando? | ¿Qué estás insinuando?
atenuar | a-te-nu-AR | atenuar | Atenuar uma crítica. | Atenuar una crítica.
ênfase | ÊN-fa-zi | énfasis | Com ênfase na educação. | Con énfasis en la educación.
retórico | he-TÓ-ri-ku | retórico | Uma pergunta retórica. | Una pregunta retórica.
entrelinhas | en-tre-LI-nhas | entre líneas | Leia nas entrelinhas. | Lee entre líneas.
conotação | ko-no-ta-SÃU | connotación | Uma conotação negativa. | Una connotación negativa.
"""),
'C1:8': ('IA y futuro', """
aprendizado de máquina | a-pren-dji-ZA-du de MA-ki-na | aprendizaje automático | Algoritmos de aprendizado de máquina. | Algoritmos de aprendizaje automático.
viés algorítmico | vi-ÉS au-go-RI-chi-mi-ku | sesgo algorítmico | Combater o viés algorítmico. | Combatir el sesgo algorítmico.
automatizar | au-to-ma-chi-ZAR | automatizar | Tarefas automatizadas. | Tareas automatizadas.
singularidade | sin-gu-la-ri-DA-ji | singularidad | A singularidade tecnológica. | La singularidad tecnológica.
requalificação | he-kua-li-fi-ka-SÃU | recualificación | Requalificação profissional. | Recualificación profesional.
obsoleto | ob-so-LE-tu | obsoleto | Profissões obsoletas. | Profesiones obsoletas.
governança | go-ver-NAN-sa | gobernanza | Governança da inteligência artificial. | Gobernanza de la inteligencia artificial.
modelo de linguagem | mo-DE-lu de lin-GUA-jem | modelo de lenguaje | Um modelo de linguagem avançado. | Un modelo de lenguaje avanzado.
disruptivo | dis-hup-CHI-vu | disruptivo | Uma tecnologia disruptiva. | Una tecnología disruptiva.
distopia | dis-to-PI-a | distopía | Um futuro distópico. | Un futuro distópico.
"""),
'C1:9': ('Migración e identidad', """
identidade | i-den-chi-DA-ji | identidad | Crise de identidade. | Crisis de identidad.
pertencimento | per-ten-si-MEN-tu | pertenencia | Sentimento de pertencimento. | Sentimiento de pertenencia.
desenraizado | de-zen-hai-ZA-du | desarraigado | Sentir-se desenraizado. | Sentirse desarraigado.
miscigenação | mi-si-je-na-SÃU | mestizaje | A miscigenação no Brasil. | El mestizaje en Brasil.
ancestralidade | an-ses-tra-li-DA-ji | ancestralidad | Valorizar a ancestralidade. | Valorar la ancestralidad.
assimilação | a-si-mi-la-SÃU | asimilación | Assimilação cultural. | Asimilación cultural.
hibridismo | i-bri-DIS-mu | hibridismo | Hibridismo cultural. | Hibridismo cultural.
deslocamento | dez-lo-ka-MEN-tu | desplazamiento | Deslocamento forçado. | Desplazamiento forzado.
alteridade | au-te-ri-DA-ji | alteridad | O respeito à alteridade. | El respeto a la alteridad.
estigma | es-CHIG-ma | estigma | Combater o estigma. | Combatir el estigma.
"""),
'C1:10': ('Análisis de medios', """
viés editorial | vi-ÉS e-di-to-ri-AU | línea editorial sesgada | O viés editorial do jornal. | El sesgo editorial del periódico.
enquadramento | en-kua-dra-MEN-tu | encuadre | O enquadramento da notícia. | El encuadre de la noticia.
sensacionalismo | sen-sa-sio-na-LIS-mu | sensacionalismo | Críticas ao sensacionalismo. | Críticas al sensacionalismo.
checagem | che-KA-jem | verificación | Agência de checagem. | Agencia de verificación.
pós-verdade | PÓS ver-DA-ji | posverdad | A era da pós-verdade. | La era de la posverdad.
câmara de eco | KA-ma-ra de É-ku | cámara de eco | As redes criam câmaras de eco. | Las redes crean cámaras de eco.
manchete caça-cliques | man-CHÉ-chi KA-sa KLI-kis | titular cebo | Manchetes caça-cliques. | Titulares cebo.
fonte primária | FÕ-chi pri-MA-ria | fuente primaria | Consultar a fonte primária. | Consultar la fuente primaria.
contextualizar | kon-tes-tua-li-ZAR | contextualizar | É preciso contextualizar os dados. | Hay que contextualizar los datos.
narrativa | na-ha-CHI-va | relato, narrativa | Disputa de narrativas. | Disputa de relatos.
"""),
'C1:11': ('Liderazgo', """
liderança | li-de-RAN-sa | liderazgo | Uma liderança inspiradora. | Un liderazgo inspirador.
gestor | jes-TOR | gestor | O gestor da equipe. | El gestor del equipo.
delegação | de-le-ga-SÃU | delegación | Saber fazer delegação. | Saber delegar.
feedback | fid-BÉ-ki | retroalimentación | Dar feedback construtivo. | Dar retroalimentación constructiva.
engajamento | en-ga-ja-MEN-tu | compromiso | Engajamento da equipe. | Compromiso del equipo.
visão estratégica | vi-ZÃU es-tra-TÉ-ji-ka | visión estratégica | Falta visão estratégica. | Falta visión estratégica.
empoderar | em-po-de-RAR | empoderar | Empoderar os colaboradores. | Empoderar a los colaboradores.
colaborador | ko-la-bo-ra-DOR | empleado | Nossos colaboradores. | Nuestros empleados.
tomada de decisão | to-MA-da de de-si-ZÃU | toma de decisiones | Agilidade na tomada de decisão. | Agilidad en la toma de decisiones.
cultura organizacional | kul-TU-ra or-ga-ni-za-sio-NAU | cultura organizativa | Mudar a cultura organizacional. | Cambiar la cultura organizativa.
"""),
'C1:12': ('Vocabulario académico', """
corroborar | ko-ho-bo-RAR | corroborar | Os dados corroboram a tese. | Los datos corroboran la tesis.
elucidar | e-lu-si-DAR | elucidar | Elucidar a questão. | Elucidar la cuestión.
salientar | sa-lien-TAR | subrayar | Cabe salientar que… | Cabe subrayar que…
abordagem | a-bor-DA-jem | enfoque | Uma abordagem qualitativa. | Un enfoque cualitativo.
pressupor | pre-su-POR | presuponer | Isso pressupõe mudanças. | Eso presupone cambios.
inerente | i-ne-REN-chi | inherente | Riscos inerentes ao processo. | Riesgos inherentes al proceso.
viabilizar | via-bi-li-ZAR | hacer viable | Viabilizar o projeto. | Hacer viable el proyecto.
ressalva | he-SAU-va | salvedad | Com algumas ressalvas. | Con algunas salvedades.
suscitar | su-si-TAR | suscitar | Suscitar o debate. | Suscitar el debate.
embasamento | em-ba-za-MEN-tu | fundamentación | Embasamento teórico. | Fundamentación teórica.
"""),
'C1:13': ('Ideas abstractas (pensamiento)', """
raciocínio | ha-si-O-si-niu | razonamiento | Um raciocínio lógico. | Un razonamiento lógico.
contradição | kon-tra-dji-SÃU | contradicción | Cair em contradição. | Caer en contradicción.
paradoxo | pa-ra-DÓ-ksu | paradoja | Um paradoxo interessante. | Una paradoja interesante.
relativizar | he-la-chi-vi-ZAR | relativizar | Não dá para relativizar isso. | No se puede relativizar eso.
transcender | tran-sen-DER | trascender | Transcender as diferenças. | Trascender las diferencias.
pragmático | prag-MA-chi-ku | pragmático | Uma abordagem pragmática. | Un enfoque pragmático.
utópico | u-TÓ-pi-ku | utópico | Um ideal utópico. | Un ideal utópico.
dogma | DÓG-ma | dogma | Questionar dogmas. | Cuestionar dogmas.
coerência | ko-e-REN-sia | coherencia | Falta coerência. | Falta coherencia.
complexidade | kom-ple-ksi-DA-ji | complejidad | A complexidade do tema. | La complejidad del tema.
"""),
'C1:14': ('Filosofía', """
ética | É-chi-ka | ética | Ética e moral. | Ética y moral.
existencialismo | e-zis-ten-sia-LIS-mu | existencialismo | O existencialismo de Sartre. | El existencialismo de Sartre.
livre-arbítrio | LI-vri ar-BI-triu | libre albedrío | O livre-arbítrio existe? | ¿Existe el libre albedrío?
epistemologia | e-pis-te-mo-lo-JI-a | epistemología | Questões de epistemologia. | Cuestiones de epistemología.
empírico | em-PI-ri-ku | empírico | Evidência empírica. | Evidencia empírica.
metafísica | me-ta-FI-zi-ka | metafísica | Problemas de metafísica. | Problemas de metafísica.
dialética | dia-LÉ-chi-ka | dialéctica | O método dialético. | El método dialéctico.
virtude | vir-TU-ji | virtud | A virtude segundo Aristóteles. | La virtud según Aristóteles.
niilismo | ni-i-LIS-mu | nihilismo | O niilismo de Nietzsche. | El nihilismo de Nietzsche.
indagar | in-da-GAR | indagar | Indagar sobre o sentido da vida. | Indagar sobre el sentido de la vida.
"""),
'C1:15': ('Literatura', """
romancista | ho-man-SIS-ta | novelista | Machado de Assis, o grande romancista. | Machado de Assis, el gran novelista.
cânone | KA-no-ni | canon | O cânone literário. | El canon literario.
crônica | KRÔ-ni-ka | crónica (género) | Uma crônica de Rubem Braga. | Una crónica de Rubem Braga.
verso | VÉR-su | verso | Versos livres. | Versos libres.
estrofe | es-TRÓ-fi | estrofa | A segunda estrofe. | La segunda estrofa.
protagonista | pro-ta-go-NIS-ta | protagonista | A protagonista é complexa. | La protagonista es compleja.
enredo | en-HE-du | trama | Um enredo bem construído. | Una trama bien construida.
obra-prima | Ó-bra PRI-ma | obra maestra | Uma obra-prima da literatura. | Una obra maestra de la literatura.
regionalismo | he-jio-na-LIS-mu | regionalismo | O regionalismo de Graciliano Ramos. | El regionalismo de Graciliano Ramos.
releitura | he-lei-TU-ra | reinterpretación | Uma releitura moderna. | Una reinterpretación moderna.
"""),
'C1:16': ('Finanzas', """
rentabilidade | hen-ta-bi-li-DA-ji | rentabilidad | A rentabilidade do fundo. | La rentabilidad del fondo.
carteira de investimentos | kar-TEI-ra de in-ves-chi-MEN-tus | cartera de inversiones | Diversificar a carteira de investimentos. | Diversificar la cartera de inversiones.
renda fixa | HEN-da FI-ksa | renta fija | Aplicar em renda fixa. | Invertir en renta fija.
renda variável | HEN-da va-ri-A-veu | renta variable | Risco da renda variável. | Riesgo de la renta variable.
liquidez | li-kui-DÊS | liquidez | Um ativo com liquidez. | Un activo con liquidez.
dividendo | di-vi-DEN-du | dividendo | Pagar dividendos. | Pagar dividendos.
inadimplência | i-na-dim-PLEN-sia | morosidad | A inadimplência subiu. | La morosidad subió.
aplicar | a-pli-KAR | invertir (dinero) | Apliquei na poupança. | Invertí en la cuenta de ahorro.
volatilidade | vo-la-chi-li-DA-ji | volatilidad | Alta volatilidade do mercado. | Alta volatilidad del mercado.
patrimônio | pa-tri-MÔ-niu | patrimonio | O patrimônio da empresa. | El patrimonio de la empresa.
"""),
'C1:17': ('Diplomacia', """
diplomacia | dji-plo-ma-SI-a | diplomacia | A diplomacia brasileira. | La diplomacia brasileña.
embaixada | em-bai-CHA-da | embajada | A embaixada do Brasil. | La embajada de Brasil.
embaixador | em-bai-cha-DOR | embajador | O embaixador foi convocado. | El embajador fue convocado.
cúpula | KU-pu-la | cumbre | A cúpula do G20. | La cumbre del G20.
tratado | tra-TA-du | tratado | Assinar um tratado. | Firmar un tratado.
soberania | so-be-ra-NI-a | soberanía | Respeito à soberania. | Respeto a la soberanía.
sanções | san-SÕIS | sanciones | Impor sanções. | Imponer sanciones.
multilateral | mul-chi-la-te-RAU | multilateral | Acordo multilateral. | Acuerdo multilateral.
chancelaria | chan-se-la-RI-a | cancillería | Nota da chancelaria. | Nota de la cancillería.
mediação | me-dia-SÃU | mediación | Mediação do conflito. | Mediación del conflicto.
"""),
})

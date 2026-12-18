from lp_h import Q,L
TEXTS=[
L("A semana de quatro dias","Trabalho","interview",[
("F","Nossa convidada de hoje é a professora Helena Marsh, que estuda a semana de trabalho de quatro dias. Professora, o que as pesquisas mostraram?"),
("W","Acompanhamos sessenta empresas durante seis meses. Os funcionários trabalhavam quatro dias em vez de cinco, sem redução de salário. Os resultados surpreenderam até a gente: a produtividade ficou praticamente igual e, em alguns casos, até aumentou."),
("F","Como isso é possível? Trabalhar menos não deveria produzir menos?"),
("W","Essa é a suposição, mas nem sempre é verdade. Quando as pessoas sabem que terão um fim de semana prolongado, perdem menos tempo em reuniões e se distraem menos. As faltas por doença também caíram quase um terço."),
("F","E existem desvantagens?"),
("W","Claro. Alguns funcionários acharam os dias mais intensos, e em áreas como a saúde, onde sempre precisa haver alguém, é muito mais difícil se organizar. Mesmo assim, cerca de noventa por cento das empresas decidiram continuar."),
("F","Então esse é o futuro do trabalho?"),
("W","Eu seria cautelosa. Depende do setor, mas acredito que a semana de cinco dias deixará de ser vista como algo natural.")],
[Q('d',0,'Como era o salário no estudo?','Não diminuiu','Caiu vinte por cento','Dobrou','Dependia das horas','« Sem redução de salário. »'),
 Q('d',0,'O que aconteceu com a produtividade?','Ficou igual ou aumentou','Caiu muito','Dobrou','Não foi medida','« Ficou praticamente igual. »'),
 Q('d',0,'Por que as pessoas perdem menos tempo?','Sabem que terão um fim de semana prolongado','Ganham mais','Trabalham em casa','Têm menos trabalho','« Perdem menos tempo em reuniões. »'),
 Q('d',0,'Qual desvantagem é citada?','Dias mais intensos e dificuldade na saúde','Salário menor','Prejuízo','Colegas antipáticos','« Dias mais intensos... saúde... mais difícil. »'),
 Q('i',0,'Qual é a opinião dela sobre o futuro?','A semana de cinco dias deixará de ser natural','Todos trabalharão quatro dias','Nada mudará','Cinco dias é melhor','« Eu seria cautelosa... deixará de ser vista como algo natural. »')]),
L("Barulho nas cidades","Meio ambiente","monologue",[
("F","Quando falamos de saúde nas cidades, pensamos logo na poluição do ar, mas o barulho pode ser tão perigoso quanto ela. Segundo um estudo europeu recente, cerca de uma em cada cinco pessoas que vivem em cidades está exposta a níveis de ruído considerados prejudiciais pela Organização Mundial da Saúde. A longo prazo, o ruído está associado a problemas de sono, estresse e até doenças do coração. O pior é que raramente notamos o dano: simplesmente nos acostumamos. Algumas cidades já agem. Em Paris, por exemplo, sensores medem o barulho das motos e os motoristas que passam do limite são multados. Outras cidades instalam asfalto mais silencioso e plantam árvores, o que pode reduzir o ruído em vários decibéis. São medidas modestas, mas podem melhorar a vida de milhões de pessoas.")],
[Q('d',0,'Quantos moradores estão expostos a ruído nocivo?','Cerca de um em cada cinco','Um em cada dois','Quase ninguém','Um em cada cinquenta','« Uma em cada cinco pessoas. »'),
 Q('d',0,'Que problemas estão ligados ao ruído?','Sono, estresse e doenças do coração','Só surdez','Ossos quebrados','Doenças de pele','« Problemas de sono, estresse e doenças do coração. »'),
 Q('d',0,'Por que a situação é pior?','Nos acostumamos e não notamos o dano','O ruído cresce rápido','Os médicos ignoram','As cidades não medem','« Simplesmente nos acostumamos. »'),
 Q('d',0,'O que faz Paris?','Mede o barulho das motos e multa','Proíbe carros','Fecha o aeroporto','Constrói túneis','« Sensores... multados. »'),
 Q('m',0,'Qual é a ideia principal?','O ruído é um problema de saúde subestimado, mas reduzível','O ruído não é problema','A poluição do ar é inofensiva','É preciso sair das cidades','O texto apresenta o ruído como risco real e com solução.')]),
]

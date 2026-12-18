from lp_h import Q,L
TEXTS=[
L("A ética da inteligência artificial","Sociedade e tecnologia","interview",[
("M","Conosco hoje, a pesquisadora Amara Okafor, especialista em ética da inteligência artificial. Muita gente teme que os algoritmos acabem com os empregos. Esse medo se justifica?"),
("W","Em parte. A automação vai eliminar algumas funções, principalmente as repetitivas. Mas a história mostra que a tecnologia também cria novos tipos de trabalho. O que mais me preocupa não é o desemprego, e sim a responsabilidade. Quando um algoritmo nega um empréstimo, quem responde por isso?"),
("M","O programador? O banco?"),
("W","Essa é justamente a dificuldade. A responsabilidade se dilui. As empresas costumam alegar que o sistema é complexo demais para ser explicado, o que é inaceitável quando está em jogo o sustento das pessoas."),
("M","Deveria haver regulamentação?"),
("W","Sem dúvida, mas uma regulamentação inteligente. Regras rígidas demais sufocariam a inovação, enquanto a ausência de regras deixaria os cidadãos desprotegidos. Defendo a transparência: se uma decisão afeta a sua vida, você tem o direito de saber como ela foi tomada."),
("M","A senhora se considera otimista?"),
("W","Com cautela. A tecnologia em si é neutra. O que importa são as escolhas que fazemos, como sociedade, sobre como usá-la.")],
[Q('d',0,'O que mais preocupa a pesquisadora?','Quem responde pelas decisões dos algoritmos','O desemprego em massa','Robôs perigosos','O custo da tecnologia','« Não é o desemprego, e sim a responsabilidade. »'),
 Q('d',0,'Que funções devem desaparecer?','As repetitivas','As criativas','Os médicos','Os professores','« Principalmente as repetitivas. »'),
 Q('i',0,'O que pensa das empresas que dizem que o sistema é complexo demais?','É inaceitável','É compreensível','É uma boa desculpa','Prova que é seguro','« O que é inaceitável. »'),
 Q('d',0,'Qual é a posição dela sobre a regulamentação?','Necessária, mas não rígida demais','Desnecessária','Proibir algoritmos','Deixar com as empresas','« Regras rígidas demais sufocariam a inovação. »'),
 Q('t',0,'Como é a atitude dela?','Otimista com cautela','Muito pessimista','Indiferente','Entusiasmada sem reservas','« Com cautela. »')]),
L("A memória não é uma câmera","Psicologia","monologue",[
("M","Muitos de nós supomos que a memória funciona como uma câmera de vídeo, que registra fielmente tudo o que acontece. Décadas de pesquisa, porém, contam outra história. A memória é reconstrutiva: toda vez que lembramos de um evento, nós o reconstruímos a partir de fragmentos, e detalhes podem ser alterados, acrescentados ou perdidos. Um experimento clássico ilustra isso. Os participantes assistiram a um filme de um acidente de carro e depois foram perguntados a que velocidade os carros estavam quando se « esmagaram ». A outros perguntou-se a velocidade quando os carros « bateram ». O primeiro grupo estimou uma velocidade muito maior, e uma semana depois muitos diziam ter visto vidro quebrado, embora não houvesse nenhum no filme. As implicações são consideráveis, sobretudo para a Justiça, onde o testemunho ocular costuma ser tratado como decisivo.")],
[Q('m',0,'Qual é a ideia principal?','A memória é reconstruída e pode ser alterada','A memória é um registro perfeito','Testemunhas sempre acertam','Filmes influenciam a lei','« A memória é reconstrutiva. »'),
 Q('d',0,'O que mudou entre os grupos?','Uma palavra na pergunta','O filme','A idade','A hora do teste','« Esmagaram » contra « bateram ».'),
 Q('d',0,'O que muitos do primeiro grupo disseram ter visto?','Vidro quebrado que não existia','O nome dos motoristas','A cor dos carros','O nome da rua','« Vidro quebrado, embora não houvesse nenhum. »'),
 Q('i',0,'Por que o palestrante menciona a Justiça?','O testemunho ocular pode ser pouco confiável','Juízes esquecem','Leis mudam a memória','Advogados treinam testemunhas','« Costuma ser tratado como decisivo. »'),
 Q('t',0,'Qual é o tom do palestrante?','Informativo e equilibrado','Humorístico','Agressivo','Triste','Expõe um experimento e suas implicações.')]),
]

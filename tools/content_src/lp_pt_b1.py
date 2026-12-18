from lp_h import Q,L
TEXTS=[
L("Mudar de cidade","Vida","interview",[
("F","Hoje conversamos com o Daniel, que se mudou de São Paulo para Curitiba no ano passado. Daniel, por que decidiu mudar?"),
("M","Eu trabalhava no mesmo escritório havia seis anos e sentia necessidade de uma mudança. A empresa me ofereceu um trabalho em Curitiba, e eu aceitei na hora."),
("F","Foi difícil no início?"),
("M","Um pouco. Eu não conhecia ninguém e me perdia nas ruas. Mas as pessoas foram muito simpáticas e, depois de três meses, eu já me sentia em casa."),
("F","O que mais faz falta de São Paulo?"),
("M","A minha família e o sol de todos os dias. Aqui chove bastante, mas já me acostumei."),
("F","O senhor recomendaria mudar de cidade?"),
("M","Sem dúvida, desde que a pessoa esteja preparada para sair da zona de conforto.")],
[Q('d',0,'Por que Daniel mudou de cidade?','A empresa lhe ofereceu um trabalho','Foi estudar','Casou-se','Perdeu o emprego','« A empresa me ofereceu um trabalho em Curitiba. »'),
 Q('d',0,'Quanto tempo trabalhava no mesmo escritório?','Seis anos','Dois anos','Dez anos','Um ano','« Havia seis anos. »'),
 Q('d',0,'Qual foi a dificuldade no início?','Não conhecia ninguém e se perdia','A língua','O trabalho','A comida','« Eu não conhecia ninguém e me perdia nas ruas. »'),
 Q('d',0,'O que faz falta a ele de São Paulo?','A família e o sol','As praias','O trabalho','A comida','« A minha família e o sol. »'),
 Q('i',0,'Qual é a opinião dele sobre mudar de cidade?','Positiva, se estiver preparado','Negativa','Indiferente','Muito negativa','« Sem dúvida, desde que a pessoa esteja preparada. »')]),
L("Mensagem do proprietário","Habitação","monologue",[
("M","Bom dia, aqui é o seu Almeida, o proprietário. Estou ligando por causa do vazamento no banheiro. Já chamei um encanador, que vem na quinta-feira de manhã, entre oito e meio-dia. Precisa ter alguém em casa para abrir a porta pra ele. Se não for possível, me avise até quarta à noite que eu remarco para a semana que vem. Aproveito para lembrar que o aluguel sobe trinta reais no mês que vem. Qualquer dúvida, é só me ligar. Obrigado.")],
[Q('d',0,'Qual é o problema?','Um vazamento no banheiro','Uma janela quebrada','Sem aquecimento','Barulho','« O vazamento no banheiro. »'),
 Q('d',0,'Quando vem o encanador?','Na quinta-feira de manhã','Na quarta à noite','Na sexta','Na semana seguinte','« Na quinta-feira de manhã. »'),
 Q('d',0,'O que deve fazer o inquilino se não puder estar em casa?','Avisar até quarta à noite','Deixar a chave','Pagar o encanador','Nada','« Me avise até quarta à noite. »'),
 Q('d',0,'Quanto sobe o aluguel?','Trinta reais','Três reais','Trezentos reais','Treze reais','« Trinta reais no mês que vem. »'),
 Q('m',0,'Por que o proprietário liga?','Para organizar um conserto e avisar de um aumento','Para vender a casa','Para cancelar o contrato','Para convidar para jantar','Fala do vazamento e do aluguel.')]),
]

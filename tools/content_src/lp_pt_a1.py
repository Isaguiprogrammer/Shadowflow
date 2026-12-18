from lp_h import Q,L
TEXTS=[
L("Na padaria","Pedir comida","dialogue",[
("F","Bom dia! O que o senhor deseja?"),
("M","Bom dia. Um café com leite e um pão com queijo, por favor."),
("F","Mais alguma coisa?"),
("M","Não, obrigado. Quanto é?"),
("F","São seis reais e cinquenta."),
("M","Aqui está. Obrigado!"),
("F","De nada. Tenha um bom dia!")],
[Q('d',0,'O que o homem pede?','Café com leite e pão com queijo','Chá e bolo','Suco e sanduíche','Água e biscoito','Ele pede « um café com leite e um pão com queijo ».'),
 Q('d',0,'Quanto custa tudo?','Seis reais e cinquenta','Dezesseis reais','Cinco reais','Sessenta reais','« São seis reais e cinquenta. »'),
 Q('d',0,'O homem quer mais alguma coisa?','Não','Sim, um bolo','Sim, um suco','Sim, uma água','« Não, obrigado. »'),
 Q('d',0,'Onde estão?','Numa padaria','Numa escola','Num hospital','Num ônibus','Ele pede café e pão.'),
 Q('d',0,'O que a mulher diz no final?','Que tenha um bom dia','Que volte amanhã','Que pague de novo','Nada','« Tenha um bom dia! »')]),
L("Meu nome é Ana","Apresentar-se","monologue",[
("F","Olá! Meu nome é Ana. Eu tenho vinte e cinco anos. Moro em São Paulo com minha família. Eu sou enfermeira e trabalho num hospital grande. No fim de semana, eu gosto de ir ao parque com meu cachorro. Minha comida favorita é feijoada.")],
[Q('d',0,'Como se chama a mulher?','Ana','Maria','Júlia','Carla','« Meu nome é Ana. »'),
 Q('d',0,'Quantos anos ela tem?','Vinte e cinco','Quinze','Trinta e cinco','Vinte e dois','« Eu tenho vinte e cinco anos. »'),
 Q('d',0,'Onde ela mora?','Em São Paulo','No Rio','Em Lisboa','Em Salvador','« Moro em São Paulo. »'),
 Q('d',0,'Qual é a profissão dela?','Enfermeira','Professora','Médica','Cozinheira','« Eu sou enfermeira. »'),
 Q('d',0,'O que ela faz no fim de semana?','Vai ao parque com o cachorro','Vai à praia','Estuda','Viaja','« Gosto de ir ao parque com meu cachorro. »')]),
]

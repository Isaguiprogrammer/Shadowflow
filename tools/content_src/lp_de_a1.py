from lp_h import Q,L
TEXTS=[
L("Im Café","Bestellen","dialogue",[
("F","Guten Morgen! Was möchten Sie?"),
("M","Guten Morgen. Einen Kaffee mit Milch und ein Käsebrötchen, bitte."),
("F","Sonst noch etwas?"),
("M","Nein, danke. Was kostet das?"),
("F","Das macht vier Euro fünfzig."),
("M","Hier, bitte. Stimmt so."),
("F","Vielen Dank! Einen schönen Tag noch!")],
[Q('d',0,'Was bestellt der Mann?','Einen Kaffee mit Milch und ein Käsebrötchen','Einen Tee und einen Kuchen','Einen Saft und ein Sandwich','Eine heiße Schokolade','Er bestellt Kaffee mit Milch und ein Käsebrötchen.'),
 Q('d',0,'Wie viel kostet es?','Vier Euro fünfzig','Fünf Euro','Vierzehn Euro','Vierzig Euro','„Vier Euro fünfzig.“'),
 Q('d',0,'Was sagt der Mann zum Wechselgeld?','Stimmt so','Ich brauche es','Es ist falsch','Nichts','„Stimmt so.“'),
 Q('d',0,'Wo sind sie?','In einem Café','In einer Schule','Im Krankenhaus','Am Bahnhof','Er bestellt Essen und Trinken.'),
 Q('d',0,'Was sagt die Frau am Ende?','Einen schönen Tag noch','Bis morgen','Auf Wiedersehen, Chef','Nichts','„Einen schönen Tag noch!“')]),
L("Ich stelle mich vor","Sich vorstellen","monologue",[
("F","Hallo! Ich heiße Lena. Ich bin zweiundzwanzig Jahre alt und komme aus Hamburg. Jetzt wohne ich in Berlin und studiere Medizin. Am Wochenende treffe ich gern Freunde. Ich spiele auch Gitarre. Mein Lieblingsessen ist Pizza.")],
[Q('d',0,'Wie heißt die Frau?','Lena','Anna','Julia','Sarah','„Ich heiße Lena.“'),
 Q('d',0,'Wie alt ist sie?','Zweiundzwanzig','Zwölf','Zweiunddreißig','Siebzehn','„Zweiundzwanzig Jahre alt.“'),
 Q('d',0,'Woher kommt sie?','Aus Hamburg','Aus Berlin','Aus München','Aus Köln','„Ich komme aus Hamburg.“'),
 Q('d',0,'Was studiert sie?','Medizin','Kunst','Jura','Musik','„Studiere Medizin.“'),
 Q('d',0,'Welches Instrument spielt sie?','Gitarre','Klavier','Geige','Schlagzeug','„Ich spiele auch Gitarre.“')]),
]

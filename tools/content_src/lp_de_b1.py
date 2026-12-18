from lp_h import Q,L
TEXTS=[
L("Umzug in eine neue Stadt","Leben","interview",[
("F","Heute spreche ich mit Daniel, der letztes Jahr von Hamburg nach München gezogen ist. Daniel, warum haben Sie sich dazu entschieden?"),
("M","Ich hatte sechs Jahre im selben Büro gearbeitet und wollte etwas Neues. Dann hat mir meine Firma eine Stelle in München angeboten, und ich habe sofort zugesagt."),
("F","War der Anfang schwer?"),
("M","Ein bisschen. Ich kannte niemanden, und der Dialekt war am Anfang schwer zu verstehen. Aber die Leute waren sehr freundlich, und nach drei Monaten habe ich mich zu Hause gefühlt."),
("F","Was vermissen Sie am meisten?"),
("M","Meine Familie und das Meer. Dafür sind die Berge im Winter ein großer Vorteil."),
("F","Würden Sie anderen empfehlen, umzuziehen?"),
("M","Auf jeden Fall, wenn man bereit ist, seine Komfortzone zu verlassen.")],
[Q('d',0,'Warum ist Daniel umgezogen?','Seine Firma hat ihm eine Stelle angeboten','Er wollte studieren','Er hat geheiratet','Er hatte keine Arbeit','„Meine Firma hat mir eine Stelle in München angeboten.“'),
 Q('d',0,'Wie lange hatte er im selben Büro gearbeitet?','Sechs Jahre','Zwei Jahre','Zehn Jahre','Ein Jahr','„Sechs Jahre im selben Büro.“'),
 Q('d',0,'Was war am Anfang schwierig?','Er kannte niemanden und verstand den Dialekt kaum','Die Wohnung','Die Arbeit','Das Essen','„Ich kannte niemanden, und der Dialekt war schwer.“'),
 Q('d',0,'Was vermisst er?','Seine Familie und das Meer','Seine Arbeit','Die Sonne','Seine Freunde im Büro','„Meine Familie und das Meer.“'),
 Q('i',0,'Wie ist seine Meinung zum Umzug?','Positiv, wenn man bereit ist','Negativ','Gleichgültig','Sehr negativ','„Auf jeden Fall, wenn man bereit ist.“')]),
L("Nachricht vom Vermieter","Wohnen","monologue",[
("M","Guten Tag, hier spricht Herr Weber, Ihr Vermieter. Ich rufe wegen des Wasserschadens im Badezimmer an. Ich habe einen Klempner bestellt. Er kommt am Donnerstagvormittag, zwischen acht und zwölf Uhr. Es muss jemand zu Hause sein, der ihm die Tür öffnet. Wenn das nicht geht, sagen Sie mir bitte bis Mittwochabend Bescheid, dann verschiebe ich den Termin auf nächste Woche. Außerdem möchte ich Sie daran erinnern, dass die Miete im nächsten Monat um dreißig Euro steigt. Bei Fragen können Sie mich gern zurückrufen. Vielen Dank.")],
[Q('d',0,'Was ist das Problem?','Ein Wasserschaden im Badezimmer','Ein kaputtes Fenster','Keine Heizung','Lärm','„Wasserschaden im Badezimmer.“'),
 Q('d',0,'Wann kommt der Klempner?','Donnerstagvormittag','Mittwochabend','Freitag','Nächste Woche','„Am Donnerstagvormittag.“'),
 Q('d',0,'Was soll der Mieter tun, wenn niemand da ist?','Bis Mittwochabend Bescheid sagen','Den Schlüssel liegen lassen','Den Klempner bezahlen','Nichts','„Bis Mittwochabend Bescheid sagen.“'),
 Q('d',0,'Um wie viel steigt die Miete?','Um dreißig Euro','Um drei Euro','Um dreihundert Euro','Um dreizehn Euro','„Um dreißig Euro.“'),
 Q('m',0,'Warum ruft der Vermieter an?','Wegen einer Reparatur und einer Mieterhöhung','Um die Wohnung zu verkaufen','Um zu kündigen','Um zum Essen einzuladen','Er spricht über den Schaden und die Miete.')]),
]

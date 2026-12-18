from lp_h import Q,L
TEXTS=[
L("Die Ethik der künstlichen Intelligenz","Gesellschaft und Technik","interview",[
("M","Bei uns ist die Forscherin Amara Okafor, Expertin für die Ethik künstlicher Intelligenz. Viele befürchten, dass Algorithmen Arbeitsplätze vernichten. Ist diese Angst berechtigt?"),
("W","Teilweise. Die Automatisierung wird manche Tätigkeiten ersetzen, vor allem repetitive. Aber die Geschichte zeigt, dass Technik auch neue Arbeit schafft. Was mich viel mehr beunruhigt, ist nicht die Arbeitslosigkeit, sondern die Verantwortung. Wenn ein Algorithmus einen Kredit ablehnt, wer ist dafür verantwortlich?"),
("M","Der Programmierer? Die Bank?"),
("W","Genau das ist das Problem. Die Verantwortung verwischt. Unternehmen behaupten oft, das System sei zu komplex, um es zu erklären, was inakzeptabel ist, wenn es um die Existenz von Menschen geht."),
("M","Sollte es Regeln geben?"),
("W","Ohne Zweifel, aber kluge. Zu starre Vorschriften würden Innovation ersticken, keine Vorschriften würden die Bürger schutzlos lassen. Ich plädiere für Transparenz: Wenn eine Entscheidung Ihr Leben betrifft, haben Sie ein Recht zu erfahren, wie sie zustande kam."),
("M","Sind Sie Optimistin?"),
("W","Eine vorsichtige. Die Technik selbst ist neutral. Entscheidend sind die Entscheidungen, die wir als Gesellschaft treffen.")],
[Q('d',0,'Was beunruhigt die Forscherin am meisten?','Wer für algorithmische Entscheidungen verantwortlich ist','Massenarbeitslosigkeit','Gefährliche Roboter','Die Kosten der Technik','„Nicht die Arbeitslosigkeit, sondern die Verantwortung.“'),
 Q('d',0,'Welche Tätigkeiten verschwinden eher?','Repetitive','Kreative','Ärzte','Lehrer','„Vor allem repetitive.“'),
 Q('i',0,'Was hält sie von dem Argument, ein System sei zu komplex?','Es ist inakzeptabel','Es ist verständlich','Es ist eine gute Ausrede','Es beweist Sicherheit','„Inakzeptabel.“'),
 Q('d',0,'Wie sieht sie Regulierung?','Nötig, aber nicht zu starr','Unnötig','Algorithmen verbieten','Den Firmen überlassen','„Zu starre Vorschriften würden Innovation ersticken.“'),
 Q('t',0,'Wie ist ihre Haltung?','Vorsichtig optimistisch','Sehr pessimistisch','Gleichgültig','Uneingeschränkt begeistert','„Eine vorsichtige [Optimistin].“')]),
L("Das Gedächtnis ist keine Kamera","Psychologie","monologue",[
("M","Viele von uns nehmen an, das Gedächtnis funktioniere wie eine Videokamera, die alles getreu aufzeichnet. Jahrzehnte der Forschung erzählen jedoch eine ganz andere Geschichte. Das Gedächtnis ist rekonstruktiv: Jedes Mal, wenn wir uns an ein Ereignis erinnern, bauen wir es aus Bruchstücken neu zusammen, und dabei können Details verändert, hinzugefügt oder vergessen werden. Ein klassisches Experiment zeigt das. Die Teilnehmer sahen einen Film über einen Autounfall und wurden gefragt, wie schnell die Wagen waren, als sie ineinander „krachten“. Anderen fragte man nach der Geschwindigkeit, als die Wagen aufeinander „stießen“. Die erste Gruppe schätzte die Geschwindigkeit deutlich höher, und eine Woche später behaupteten viele, zerbrochenes Glas gesehen zu haben, obwohl im Film keines zu sehen war. Die Folgen sind erheblich, vor allem für die Justiz, wo Zeugenaussagen oft als entscheidend gelten.")],
[Q('m',0,'Was ist die Hauptidee?','Das Gedächtnis wird neu aufgebaut und kann verändert werden','Das Gedächtnis ist eine perfekte Aufnahme','Zeugen haben immer recht','Filme beeinflussen Gesetze','„Das Gedächtnis ist rekonstruktiv.“'),
 Q('d',0,'Was unterschied die beiden Gruppen?','Ein Wort in der Frage','Der Film','Das Alter','Die Uhrzeit','„Krachten“ gegen „stießen“.'),
 Q('d',0,'Was behaupteten viele der ersten Gruppe später?','Zerbrochenes Glas gesehen zu haben, das es nicht gab','Die Namen der Fahrer','Die Farbe der Autos','Den Straßennamen','„Zerbrochenes Glas... obwohl keines zu sehen war.“'),
 Q('i',0,'Warum wird die Justiz erwähnt?','Zeugenaussagen können unzuverlässig sein','Richter vergessen','Gesetze verändern Erinnerung','Anwälte trainieren Zeugen','„Oft als entscheidend.“'),
 Q('t',0,'Welchen Ton hat der Vortrag?','Sachlich und differenziert','Humorvoll','Aggressiv','Traurig','Er beschreibt ein Experiment und seine Folgen.')]),
]

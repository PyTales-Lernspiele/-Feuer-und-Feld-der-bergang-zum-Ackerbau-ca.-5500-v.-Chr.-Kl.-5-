const story = {
  "title": "Feuer und Feld",
  "subtitle": "Ein Jahr zwischen Saat und Vorratskammer",
  "period": "Mitteleuropa · um 5300 v. Chr.",
  "role": "Mitteleuropa · um 5300 v. Chr. · Eine spielbare historische Erzählung",
  "intro": "Zwei Hälften eines Mahlsteins liegen vor deinem Bruder. In seiner Faust stecken die letzten guten Körner. Zermalmt ihr sie alle, werdet ihr heute satt. Im Frühjahr fehlt euch dann die Saat. Was wirst du ihm ein Jahr später in die Hand legen können?",
  "images": [
    "Ein Langhaus mit Lehmwänden am Waldrand.",
    "Holzbearbeitung mit einem Steinbeil.",
    "Menschen bei der Getreideernte.",
    "Eine Töpferin bei ihren Gefäßen.",
    "Die Uferbank nach dem Regen.",
    "Die Saatgruppe prüft einen Hang.",
    "Geerntete Ähren auf einer Matte.",
    "Holzarbeiten vor einem Langhaus.",
    "Tongefäße am Rand des Hauses.",
    "Die Familie prüft die Vorräte.",
    "Die Familie prüft den zerbrochenen Mahlstein.",
    "Eine junge Person untersucht Getreide am Feldrand.",
    "Ein Tongefäß vor der Tür eines Langhauses.",
    "Zwei Kinder betrachten einen Keimling."
  ],
  "sources": [
    [
      "Landesmuseum für Vorgeschichte Halle",
      "Archäologische Funde und früher Ackerbau",
      "https://www.landesmuseum-vorgeschichte.de/",
      ""
    ],
    [
      "Archäologisches Landesmuseum Baden-Württemberg",
      "Lebenswelten der Jungsteinzeit",
      "https://www.alm-bw.de/",
      ""
    ]
  ],
  "scenes": {
    "start-0": {
      "chapter": 1,
      "place": "Der gebrochene Mahlstein",
      "title": "Die Vorräte mit Ina zählen",
      "art": 1,
      "text": "Unter der obersten Lage ist das Korn noch trocken. Ina unterscheidet zwei Häufchen. Aus einem soll Brot werden, aus dem anderen die nächste Saat.",
      "note": "In Mitteleuropa lebten um 5500 v. Chr. frühe bäuerliche Gemeinschaften neben Gruppen mit anderen Lebensweisen. Namen und Gespräche sind erfunden.",
      "choices": [
        {
          "label": "Die Saat getrennt abfüllen",
          "result": "Ina bindet einen andersfarbigen Faden um den Saatkorb.",
          "target": "weg-1"
        },
        {
          "label": "Mit den Kindern die Spelzen lesen",
          "result": "Eine Schale essbarer Körner kommt zusammen, ohne die Saat anzutasten.",
          "target": "weg-1"
        }
      ],
      "recalls": {}
    },
    "start-1": {
      "chapter": 1,
      "place": "Der gebrochene Mahlstein",
      "title": "Am Fluss nach Stein suchen",
      "art": 1,
      "text": "Ein schwerer Sandstein liegt unter Weidenwurzeln. Du bekommst ihn allein keinen Schritt weit.",
      "note": "In Mitteleuropa lebten um 5500 v. Chr. frühe bäuerliche Gemeinschaften neben Gruppen mit anderen Lebensweisen. Namen und Gespräche sind erfunden.",
      "choices": [
        {
          "label": "Hilfe zum Tragen holen",
          "result": "Zwei Erwachsene bringen den Stein bis zur Feuerstelle.",
          "target": "weg-1"
        },
        {
          "label": "Kleine Bruchstücke erproben",
          "result": "Ein flaches Stück taugt zum Reiben kleiner Mengen. Den großen Stein markierst du mit einem Ast.",
          "target": "weg-1"
        }
      ],
      "recalls": {}
    },
    "start": {
      "chapter": 1,
      "place": "Mitteleuropa",
      "title": "Der gebrochene Mahlstein",
      "art": 10,
      "text": "Im Frühling bricht beim Mahlen eine Ecke vom Stein. Dein kleiner Bruder hält die Schale unter den Riss. Die letzte Ernte muss bis zur nächsten reichen. Deine Tante Ina bittet dich, ein Stück Land und einen Platz zum Aufbewahren der Körner zu finden.",
      "note": "In Mitteleuropa lebten um 5500 v. Chr. frühe bäuerliche Gemeinschaften neben Gruppen mit anderen Lebensweisen. Namen und Gespräche sind erfunden.",
      "choices": [
        {
          "label": "Die Vorräte mit Ina zählen",
          "result": "",
          "target": "start-0",
          "immediate": true
        },
        {
          "label": "Am Fluss nach Stein suchen",
          "result": "",
          "target": "start-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-1-0": {
      "chapter": 2,
      "place": "Die dunkle Scherbe",
      "title": "Die Bruchkante ansehen",
      "art": 3,
      "text": "Zwischen den Fingern fühlst du kleine Steinchen im Ton. Die Außenseite ist glatter als der Bruch.",
      "note": "Archäologen ordnen Funde anhand von Material, Form, Verzierung und Fundzusammenhang ein. Ein Muster verrät selten die Identität eines Menschen.",
      "choices": [
        {
          "label": "Mit einem alten Topf vergleichen",
          "result": "Ihr erkennt ähnliche Zuschläge, ohne beide Töpfe derselben Person zuzuschreiben.",
          "target": "weg-2"
        },
        {
          "label": "Die Lage merken",
          "result": "Du kannst später zeigen, an welcher Pfostenstelle die Scherbe auftauchte.",
          "target": "weg-2"
        }
      ],
      "recalls": {}
    },
    "weg-1-1": {
      "chapter": 2,
      "place": "Die dunkle Scherbe",
      "title": "Eine Töpferin fragen",
      "art": 3,
      "text": "Sie fährt mit einem Stäbchen über weichen Ton und zeigt, wie eine ähnliche Linie entsteht.",
      "note": "Archäologen ordnen Funde anhand von Material, Form, Verzierung und Fundzusammenhang ein. Ein Muster verrät selten die Identität eines Menschen.",
      "choices": [
        {
          "label": "Die Bewegung nachmachen",
          "result": "Deine Linie sieht trotz derselben Handbewegung etwas anders aus.",
          "target": "weg-2"
        },
        {
          "label": "Zwei Werkzeuge vergleichen",
          "result": "Beide ergeben ähnliche Linien. Das Werkzeug bleibt eine begründete Vermutung.",
          "target": "weg-2"
        }
      ],
      "recalls": {}
    },
    "weg-1": {
      "chapter": 2,
      "place": "Mitteleuropa",
      "title": "Die dunkle Scherbe",
      "art": 3,
      "text": "Beim Graben für einen Pfosten findest du eine Scherbe mit eingeritzten Linien. Dein Bruder will wissen, wem sie gehört hat. Du kannst sie mit euren Gefäßen vergleichen, aber ihre frühere Besitzerin kennst du nicht.",
      "note": "Archäologen ordnen Funde anhand von Material, Form, Verzierung und Fundzusammenhang ein. Ein Muster verrät selten die Identität eines Menschen.",
      "choices": [
        {
          "label": "Die Bruchkante ansehen",
          "result": "",
          "target": "weg-1-0",
          "immediate": true
        },
        {
          "label": "Eine Töpferin fragen",
          "result": "",
          "target": "weg-1-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-2-0": {
      "chapter": 3,
      "place": "Zwei Plätze am Bach",
      "title": "Mit den Leuten aufs Feld ziehen",
      "art": 0,
      "text": "Taro zeigt dir auflaufendes Gras zwischen alten Stoppeln. Für jede freie Stelle braucht ihr Zeit.",
      "note": "Langhäuser, Gruben, Pflanzenreste und Geräte liefern archäologische Hinweise auf Wirtschaft und Siedlung.",
      "choices": [
        {
          "label": "Eine kleine Fläche gründlich lockern",
          "result": "Du bleibst bei Taro. Die erste Reihe entsteht dicht beim Haus.",
          "target": "bogen-0-0",
          "previousTarget": "weg-3"
        },
        {
          "label": "Die Fläche mit zwei Familien teilen",
          "result": "Ihr bestellt einen längeren Streifen und müsst euch über die Arbeit einigen.",
          "target": "bogen-0-0",
          "previousTarget": "weg-3"
        }
      ],
      "recalls": {}
    },
    "weg-2-1": {
      "chapter": 3,
      "place": "Zwei Plätze am Bach",
      "title": "Bei den Vorräten bleiben",
      "art": 0,
      "text": "Ina zieht einen Korb vom feuchten Boden hoch. Mäuse haben die untersten Halme zernagt.",
      "note": "Langhäuser, Gruben, Pflanzenreste und Geräte liefern archäologische Hinweise auf Wirtschaft und Siedlung.",
      "choices": [
        {
          "label": "Ein höheres Gestell bauen",
          "result": "Du bleibst beim Haus. Der Korb steht jetzt über der feuchten Erde.",
          "target": "bogen-1-0",
          "previousTarget": "weg-6"
        },
        {
          "label": "Töpfe in der trockensten Ecke sammeln",
          "result": "Die Körner sind geschützt, aber die Familie hat weniger Gefäße für Wasser.",
          "target": "bogen-1-0",
          "previousTarget": "weg-6"
        }
      ],
      "recalls": {}
    },
    "weg-2": {
      "chapter": 3,
      "place": "Mitteleuropa",
      "title": "Zwei Plätze am Bach",
      "art": 0,
      "text": "Ina drückt dir eine Handvoll Erde in die Hand. Am Hang fällt sie locker auseinander. Am Bach klebt sie nass an deinen Fingern. Eine Gruppe will säen, die andere den Vorrat am Haus schützen.",
      "note": "Langhäuser, Gruben, Pflanzenreste und Geräte liefern archäologische Hinweise auf Wirtschaft und Siedlung.",
      "choices": [
        {
          "label": "Mit den Leuten aufs Feld ziehen",
          "result": "",
          "target": "weg-2-0",
          "immediate": true
        },
        {
          "label": "Bei den Vorräten bleiben",
          "result": "",
          "target": "weg-2-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-3-0": {
      "chapter": 12,
      "place": "Die erste Saat",
      "title": "Eine Versuchsreihe anlegen",
      "art": 2,
      "text": "Deine Reihe ist kurz genug, um sie später wiederzufinden.",
      "note": "Emmer und Einkorn zählen zu den frühen Getreidearten. Archäobotanik erkennt sie unter anderem an verkohlten Resten.",
      "choices": [
        {
          "label": "Mit Stöcken markieren",
          "result": "Ihr könnt die Keimlinge später vergleichen.",
          "target": "weg-4"
        },
        {
          "label": "Am Feldrand säen",
          "result": "Vom Haus aus siehst du die Stelle bei jedem Gang.",
          "target": "weg-4"
        }
      ],
      "recalls": {}
    },
    "weg-3-1": {
      "chapter": 12,
      "place": "Die erste Saat",
      "title": "Den Boden vergleichen",
      "art": 2,
      "text": "Oben am Hang ist es schon trocken, unten steht Wasser in kleinen Mulden.",
      "note": "Emmer und Einkorn zählen zu den frühen Getreidearten. Archäobotanik erkennt sie unter anderem an verkohlten Resten.",
      "choices": [
        {
          "label": "Oben beginnen",
          "result": "Ihr müsst bei Trockenheit besonders auf die Saat achten.",
          "target": "weg-4"
        },
        {
          "label": "Die feuchten Mulden auslassen",
          "result": "Ein Streifen bleibt frei. Ein Kind benutzt ihn später als Weg.",
          "target": "weg-4"
        }
      ],
      "recalls": {}
    },
    "weg-3": {
      "chapter": 12,
      "place": "Mitteleuropa",
      "title": "Die erste Saat",
      "art": 2,
      "text": "Das ist der Boden, den ihr geprüft habt. Jetzt lässt sich mit jeder Handvoll Saat etwas verlieren, das niemand ersetzen kann. Taro hebt den Grabstock; in einem unbewachten Moment pickt ein Vogel hinter ihm auf der Erde.",
      "note": "Emmer und Einkorn zählen zu den frühen Getreidearten. Archäobotanik erkennt sie unter anderem an verkohlten Resten.",
      "choices": [
        {
          "label": "Eine Versuchsreihe anlegen",
          "result": "",
          "target": "weg-3-0",
          "immediate": true
        },
        {
          "label": "Den Boden vergleichen",
          "result": "",
          "target": "weg-3-1",
          "immediate": true
        }
      ],
      "recalls": {
        "bogen-0-10:0": "Ina stellt den geschlossenen Rest sichtbar neben den reparierten Mahlplatz.",
        "bogen-0-10:1": "Die Nachbarn säen einen eigenen kleinen Streifen und sagen Hilfe beim Vergleichen zu."
      },
      "previousText": "Taro macht ein Loch mit dem Grabstock. Hinter ihm pickt ein Vogel. Wenn ihr alle Körner breit verteilt, ist der Hang schnell bestellt. Engere Reihen lassen sich leichter kontrollieren."
    },
    "weg-4-0": {
      "chapter": 13,
      "place": "Spuren im Beet",
      "title": "Am Rand nachsehen",
      "art": 2,
      "text": "Ein Zweig steckt im weichen Boden. Dahinter findest du dieselbe Spur.",
      "note": "Schweine, Rinder, Schafe und Ziegen gehörten regional zum gehaltenen Vieh. Wildtiere blieben Teil der Umwelt.",
      "choices": [
        {
          "label": "Eine Lücke schließen",
          "result": "Am nächsten Morgen ist der weiche Streifen unberührt.",
          "target": "weg-5"
        },
        {
          "label": "Mit Taro Wache halten",
          "result": "Ihr hört in der Dämmerung Tiere jenseits der Hecke.",
          "target": "weg-5"
        }
      ],
      "recalls": {}
    },
    "weg-4-1": {
      "chapter": 13,
      "place": "Spuren im Beet",
      "title": "Die zertretenen Pflanzen retten",
      "art": 2,
      "text": "Einige Halme richten sich wieder auf. Andere sind ganz aus dem Boden gerissen.",
      "note": "Schweine, Rinder, Schafe und Ziegen gehörten regional zum gehaltenen Vieh. Wildtiere blieben Teil der Umwelt.",
      "choices": [
        {
          "label": "Nur kahle Stellen nachsäen",
          "result": "Ein Teil der Saatreserve bleibt für später.",
          "target": "weg-5"
        },
        {
          "label": "Die Setzlinge mit Erde stützen",
          "result": "Eine kleine Reihe übersteht die nächsten Tage ohne neue Saat.",
          "target": "weg-5"
        }
      ],
      "recalls": {}
    },
    "weg-4": {
      "chapter": 13,
      "place": "Mitteleuropa",
      "title": "Spuren im Beet",
      "art": 2,
      "text": "Noch gestern konntest du jede neue Reihe zeigen. Heute fehlen Pflanzen. Der Verlust auf dem Feld wird im Haus als weniger Mehl ankommen. Eine Reihe ist zertreten. Du hast Spuren, aber niemand hat die Tiere dabei gesehen.",
      "note": "Schweine, Rinder, Schafe und Ziegen gehörten regional zum gehaltenen Vieh. Wildtiere blieben Teil der Umwelt.",
      "choices": [
        {
          "label": "Am Rand nachsehen",
          "result": "",
          "target": "weg-4-0",
          "immediate": true
        },
        {
          "label": "Die zertretenen Pflanzen retten",
          "result": "",
          "target": "weg-4-1",
          "immediate": true
        }
      ],
      "recalls": {},
      "previousText": "Kleine Hufe haben eine Reihe zerdrückt. Die Tiere sind fort. Niemand hat gesehen, ob sie vom Wald oder vom Gehege kamen."
    },
    "weg-5-0": {
      "chapter": 14,
      "place": "Der trockene Hang",
      "title": "Den oberen Streifen schneiden",
      "art": 2,
      "text": "Die Halme fallen dir in die Hand. Einige Ähren verlieren bereits Körner.",
      "note": "Sicheleinsätze aus Feuerstein zeigen mitunter Glanzspuren vom Schneiden kieselsäurehaltiger Pflanzen.",
      "choices": [
        {
          "label": "Auf einer Matte bündeln",
          "result": "Die Matte fängt die losen Körner auf.",
          "target": "weg-9"
        },
        {
          "label": "Erst die reifen Köpfe nehmen",
          "result": "Viele Halme bleiben zum späteren Schneiden stehen.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-5-1": {
      "chapter": 14,
      "place": "Der trockene Hang",
      "title": "Die Garben unterstellen",
      "art": 2,
      "text": "Unter dem Dach ist Platz für wenige Bündel. Ein alter Korb ist flach genug zum Trocknen.",
      "note": "Sicheleinsätze aus Feuerstein zeigen mitunter Glanzspuren vom Schneiden kieselsäurehaltiger Pflanzen.",
      "choices": [
        {
          "label": "Die Garben dünn ausbreiten",
          "result": "Nach dem Regen riecht das Innere noch frisch.",
          "target": "weg-9"
        },
        {
          "label": "Die Nachbarn um Platz bitten",
          "result": "Die Ernte verteilt sich auf zwei Dächer. Ihr müsst später wieder gerecht teilen.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-5": {
      "chapter": 14,
      "place": "Mitteleuropa",
      "title": "Der trockene Hang",
      "art": 6,
      "text": "Monate später stehst du zwischen grünen und reifen Halmen. Ob dein Bruder im Winter mahlen kann, hängt jetzt am Tag des Schnitts. Oben rascheln schon die reifen Halme. Weiter unten steht das Korn noch grün, während sich Wolken sammeln.",
      "note": "Sicheleinsätze aus Feuerstein zeigen mitunter Glanzspuren vom Schneiden kieselsäurehaltiger Pflanzen.",
      "choices": [
        {
          "label": "Den oberen Streifen schneiden",
          "result": "",
          "target": "weg-5-0",
          "immediate": true
        },
        {
          "label": "Die Garben unterstellen",
          "result": "",
          "target": "weg-5-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-3-0:0": "Ihr könnt die Keimlinge später vergleichen.",
        "weg-3-0:1": "Vom Haus aus siehst du die Stelle bei jedem Gang.",
        "weg-3-1:0": "Ihr müsst bei Trockenheit besonders auf die Saat achten.",
        "weg-3-1:1": "Ein Streifen bleibt frei. Ein Kind benutzt ihn später als Weg."
      },
      "previousText": "Wo du gesät hast, ist das Korn noch grün. Am oberen Rand knistert es schon gelb. Ein Gewitter zieht auf. Taro fragt, ob ihr jetzt mit der Ernte anfangen sollt."
    },
    "weg-6-0": {
      "chapter": 12,
      "place": "Die Wand aus Lehm",
      "title": "Lehm am Bach holen",
      "art": 0,
      "text": "An einer Stelle ist der Lehm fein, daneben steckt grober Sand darin.",
      "note": "Befunde von Pfosten und gebranntem Hüttenlehm helfen bei der Rekonstruktion früher Häuser. Viele Einzelheiten bleiben unsicher.",
      "choices": [
        {
          "label": "Eine kleine Mischung erproben",
          "result": "Das Probestück hält am Geflecht. Ihr holt mehr davon.",
          "target": "weg-7"
        },
        {
          "label": "Alte Wandstücke vergleichen",
          "result": "Im Bruch erkennst du Pflanzenreste. Ina mischt ähnliche unter den neuen Lehm.",
          "target": "weg-7"
        }
      ],
      "recalls": {}
    },
    "weg-6-1": {
      "chapter": 12,
      "place": "Die Wand aus Lehm",
      "title": "Zuerst die Körbe schützen",
      "art": 0,
      "text": "Die Körner können nicht bis zum Trocknen der Wand liegen bleiben.",
      "note": "Befunde von Pfosten und gebranntem Hüttenlehm helfen bei der Rekonstruktion früher Häuser. Viele Einzelheiten bleiben unsicher.",
      "choices": [
        {
          "label": "Auf Bretter heben",
          "result": "Die Matte trocknet, während die Körbe erhöht stehen.",
          "target": "weg-7"
        },
        {
          "label": "Vorübergehend zum Nachbarhaus tragen",
          "result": "Ihr müsst die Körbe markieren, damit später jede Familie ihre Saat findet.",
          "target": "weg-7"
        }
      ],
      "recalls": {}
    },
    "weg-6": {
      "chapter": 12,
      "place": "Mitteleuropa",
      "title": "Die Wand aus Lehm",
      "art": 12,
      "text": "Der erste Saatkorb hat einen Platz. Doch beim nächsten Regen läuft es an einer anderen Wand herein. Der Schutz muss für das ganze Haus taugen. Lehm löst sich aus dem Geflecht. Bevor die neue Wand trocknet, müssen die Körbe aus dem Spritzwasser.",
      "note": "Befunde von Pfosten und gebranntem Hüttenlehm helfen bei der Rekonstruktion früher Häuser. Viele Einzelheiten bleiben unsicher.",
      "choices": [
        {
          "label": "Lehm am Bach holen",
          "result": "",
          "target": "weg-6-0",
          "immediate": true
        },
        {
          "label": "Zuerst die Körbe schützen",
          "result": "",
          "target": "weg-6-1",
          "immediate": true
        }
      ],
      "recalls": {
        "bogen-1-10:0": "Du kennst die feuchte Stelle und bemerkst künftig früh, wenn ein Korb umgesetzt werden muss.",
        "bogen-1-10:1": "Er übernimmt beim Vorrat seine erste Aufgabe, die auch anderen hilft."
      },
      "previousText": "Im Langhaus bröckelt Lehm aus dem Geflecht. Durch das Loch weht Regen auf die Vorratsmatte. Ina will noch vor Abend eine neue Schicht auftragen."
    },
    "weg-7-0": {
      "chapter": 13,
      "place": "Der zerbrochene Topf",
      "title": "Ton zu Wülsten rollen",
      "art": 3,
      "text": "Die erste Wand wird dünner, wo dein Daumen zu kräftig drückt.",
      "note": "Die frühe Bandkeramik trägt charakteristische eingeritzte Verzierungen. Töpfe wurden von Hand aufgebaut.",
      "choices": [
        {
          "label": "Den Rand noch einmal aufbauen",
          "result": "Der kleine Topf bekommt einen kräftigen Rand.",
          "target": "weg-8"
        },
        {
          "label": "Eine kleine Schale formen",
          "result": "Deine Schale trocknet schneller und reicht zum Abmessen.",
          "target": "weg-8"
        }
      ],
      "recalls": {}
    },
    "weg-7-1": {
      "chapter": 13,
      "place": "Der zerbrochene Topf",
      "title": "Beim Brennplatz helfen",
      "art": 3,
      "text": "Neben den trockenen Gefäßen liegt Holz. Ein noch feuchter Topf fühlt sich kalt an.",
      "note": "Die frühe Bandkeramik trägt charakteristische eingeritzte Verzierungen. Töpfe wurden von Hand aufgebaut.",
      "choices": [
        {
          "label": "Den kalten Topf zurückstellen",
          "result": "Die Töpferin wartet mit ihm bis zum nächsten Brand.",
          "target": "weg-8"
        },
        {
          "label": "Die trockenen Stücke sortieren",
          "result": "Die fertigen Gefäße liegen getrennt von den ungebrannten.",
          "target": "weg-8"
        }
      ],
      "recalls": {}
    },
    "weg-7": {
      "chapter": 13,
      "place": "Mitteleuropa",
      "title": "Der zerbrochene Topf",
      "art": 3,
      "text": "Die Körner sind trocken. Nun zeigt ein Riss im einzigen großen Wassertopf, was der Haushalt für den sicheren Saatplatz zurückgestellt hat. Die Körbe halten Körner, aber kein Wasser. Die Töpferin hat noch Ton für ein kleines Gefäß.",
      "note": "Die frühe Bandkeramik trägt charakteristische eingeritzte Verzierungen. Töpfe wurden von Hand aufgebaut.",
      "choices": [
        {
          "label": "Ton zu Wülsten rollen",
          "result": "",
          "target": "weg-7-0",
          "immediate": true
        },
        {
          "label": "Beim Brennplatz helfen",
          "result": "",
          "target": "weg-7-1",
          "immediate": true
        }
      ],
      "recalls": {},
      "previousText": "Am Herd liegt ein Riss quer durch den Wassertopf. Die Körbe helfen beim Tragen von Korn, aber nicht beim Wasserholen. Eine erfahrene Töpferin zeigt dir ihre Hände."
    },
    "weg-8-0": {
      "chapter": 14,
      "place": "Ein Besuch von der anderen Seite",
      "title": "Stein für die Mahlstelle ansehen",
      "art": 0,
      "text": "Ein Gast fährt mit der Hand über euren rauen Mahlstein und zeigt ein gleichmäßigeres Stück.",
      "note": "Kontakte zwischen Gemeinschaften sind durch Rohstoffe und andere Funde fassbar. Ihre Gespräche und Regeln können wir nicht rekonstruieren.",
      "choices": [
        {
          "label": "Einen Tausch anbieten",
          "result": "Ihr gebt einen Teil eures Getreides ab und bekommt das brauchbare Steinstück.",
          "target": "weg-9"
        },
        {
          "label": "Gemeinsam einen Fundort besuchen",
          "result": "Nun kennst du den Weg, brauchst für den Transport aber noch Hilfe.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-8-1": {
      "chapter": 14,
      "place": "Ein Besuch von der anderen Seite",
      "title": "Eine Mahlzeit teilen",
      "art": 0,
      "text": "Ina kocht Getreidebrei. Die Gäste bringen geröstete Nüsse mit an die Feuerstelle.",
      "note": "Kontakte zwischen Gemeinschaften sind durch Rohstoffe und andere Funde fassbar. Ihre Gespräche und Regeln können wir nicht rekonstruieren.",
      "choices": [
        {
          "label": "Nach dem Sammelplatz fragen",
          "result": "Ein Gast führt dich bis zum Waldrand und zeigt die Sträucher.",
          "target": "weg-9"
        },
        {
          "label": "Eure Vorratshaltung zeigen",
          "result": "Die Besucher vergleichen euren erhöhten Korb mit den eigenen Behältern.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-8": {
      "chapter": 14,
      "place": "Mitteleuropa",
      "title": "Ein Besuch von der anderen Seite",
      "art": 0,
      "text": "Eure Nachbarn am Fluss bringen Stein und Nahrung aus anderen Quellen. Ein Tausch könnte das Problem des gebrochenen Mahlsteins dauerhaft lösen. Die Gäste kennen einen guten Fundort für Stein. Sie bringen auch Nüsse zum Teilen mit.",
      "note": "Kontakte zwischen Gemeinschaften sind durch Rohstoffe und andere Funde fassbar. Ihre Gespräche und Regeln können wir nicht rekonstruieren.",
      "choices": [
        {
          "label": "Stein für die Mahlstelle ansehen",
          "result": "",
          "target": "weg-8-0",
          "immediate": true
        },
        {
          "label": "Eine Mahlzeit teilen",
          "result": "",
          "target": "weg-8-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-6-0:0": "Das Probestück hält am Geflecht. Ihr holt mehr davon.",
        "weg-6-0:1": "Im Bruch erkennst du Pflanzenreste. Ina mischt ähnliche unter den neuen Lehm.",
        "weg-6-1:0": "Die Matte trocknet, während die Körbe erhöht stehen.",
        "weg-6-1:1": "Ihr müsst die Körbe markieren, damit später jede Familie ihre Saat findet."
      },
      "previousText": "Am Fluss kommt eine Familie mit Haselnüssen und gutem Stein vorbei. Sie kennt die Wege im Wald besser als ihr. Ihr wisst noch nicht, ob sie länger bleiben wird."
    },
    "weg-9-0": {
      "chapter": 15,
      "place": "Ein Herbst mit zwei Ernten",
      "title": "Die Körbe nach Verwendung teilen",
      "art": 2,
      "text": "Neben deiner Hand stehen Saat, Nahrung und eine leere Schale für die Nachbarn.",
      "note": "Landwirtschaft ersetzte Sammeln, Fischen und Jagen nicht schlagartig. Mischungen unterschieden sich örtlich.",
      "choices": [
        {
          "label": "Die nächste Saat zuerst sichern",
          "result": "Eine kleine Schale verschwindet tief in der trockenen Kammer.",
          "target": "weg-10"
        },
        {
          "label": "Die Helfenden zuerst auszahlen",
          "result": "Die Nachbarn tragen ihren Anteil heim und wollen im Frühjahr wiederkommen.",
          "target": "weg-10"
        }
      ],
      "recalls": {}
    },
    "weg-9-1": {
      "chapter": 15,
      "place": "Ein Herbst mit zwei Ernten",
      "title": "Mit beiden Familien beraten",
      "art": 2,
      "text": "Nicht jede Familie hat gleich viele Menschen und gleich viel Ernte. Es gibt keinen erhaltenen Bericht über eine solche Beratung.",
      "note": "Landwirtschaft ersetzte Sammeln, Fischen und Jagen nicht schlagartig. Mischungen unterschieden sich örtlich.",
      "choices": [
        {
          "label": "Nach Bedarf verteilen",
          "result": "Die größere Familie erhält mehr für den Winter.",
          "target": "weg-10"
        },
        {
          "label": "Einen gemeinsamen Rest lassen",
          "result": "Über einen kleinen Vorrat könnt ihr später gemeinsam entscheiden.",
          "target": "weg-10"
        }
      ],
      "recalls": {}
    },
    "weg-9": {
      "chapter": 15,
      "place": "Mitteleuropa",
      "title": "Ein Herbst mit zwei Ernten",
      "art": 2,
      "text": "Zum ersten Mal seit dem Bruch liegen Essen und Saat für das nächste Jahr tatsächlich vor euch. Dieselben Körner haben jetzt verschiedene Empfänger. Auf der Matte müssen drei Dinge auseinandergehalten werden: Saat, Winteressen und der Anteil der Helfenden.",
      "note": "Landwirtschaft ersetzte Sammeln, Fischen und Jagen nicht schlagartig. Mischungen unterschieden sich örtlich.",
      "choices": [
        {
          "label": "Die Körbe nach Verwendung teilen",
          "result": "",
          "target": "weg-9-0",
          "immediate": true
        },
        {
          "label": "Mit beiden Familien beraten",
          "result": "",
          "target": "weg-9-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-2-0:0": "Taro erkennt deine gründlich gelockerte Reihe am Ertrag. Wie viel davon zum Teilen bleibt, könnt ihr jetzt am echten Korb sehen.",
        "weg-2-0:1": "Die zweite Familie hat bei der Aussaat einen Streifen übernommen. Jetzt sitzt sie beim Verteilen der Ernte mit am Feuer.",
        "weg-2-1:0": "Weil du die Körbe angehoben hast, ist ein Teil der Saat trocken geblieben. Beim Teilen kann Ina etwas zurücklegen, ohne erst alles auszusortieren.",
        "weg-2-1:1": "Die Töpfe aus der trockenen Ecke stehen beim Feuer. Dass sie nicht zum Wasserholen da waren, war im Sommer mühsam. Jetzt lässt sich ihr Inhalt teilen."
      },
      "previousText": "Als die Nächte kühler werden, treffen Taro und Ina am selben Feuer zusammen. Auf der Matte liegen Korn und gesammelte Früchte. Ein Teil muss für den Winter bleiben, ein Teil für Menschen, die geholfen haben."
    },
    "weg-10-0": {
      "chapter": 16,
      "place": "Die entfernte Feuerstelle",
      "title": "Die Schalen sortieren",
      "art": 0,
      "text": "Manche Stücke passen zu Haselnüssen. Daneben liegt ein einzelnes Getreidekorn.",
      "note": "Verkohlte Pflanzenreste können sich lange erhalten. Ihre Bedeutung hängt vom Fundzusammenhang ab.",
      "choices": [
        {
          "label": "Beides getrennt betrachten",
          "result": "Du erkennst zwei Arten von Pflanzenresten, aber noch keine fertige Mahlzeit.",
          "target": "weg-11"
        },
        {
          "label": "Die Schalen zusammensetzen",
          "result": "Die Brüche zeigen, dass mehrere Nüsse geöffnet wurden.",
          "target": "weg-11"
        }
      ],
      "recalls": {}
    },
    "weg-10-1": {
      "chapter": 16,
      "place": "Die entfernte Feuerstelle",
      "title": "Den Platz um das Feuer ansehen",
      "art": 0,
      "text": "Der Rand ist an einer Seite abgetragen. Der Bach könnte kleine Dinge verlagert haben.",
      "note": "Verkohlte Pflanzenreste können sich lange erhalten. Ihre Bedeutung hängt vom Fundzusammenhang ab.",
      "choices": [
        {
          "label": "Die Lage am Wasser beachten",
          "result": "Du hältst offen, ob das Korn ursprünglich dort lag.",
          "target": "weg-11"
        },
        {
          "label": "Mit der eigenen Feuerstelle vergleichen",
          "result": "Auch zu Hause landet mehr als nur Essen im Feuer.",
          "target": "weg-11"
        }
      ],
      "recalls": {}
    },
    "weg-10-spur": {
      "chapter": 16,
      "place": "Die entfernte Feuerstelle",
      "title": "Zur Fundstelle der Scherbe zurückgehen",
      "art": 0,
      "text": "Beim alten Pfosten sitzt die markierte Scherbe noch im Boden. Die Erde um den Pfosten ist fester als der Rand am Bach. Dein Bruder sieht nun, warum Dinge an einem Ort besser zusammenbleiben als am anderen.",
      "note": "Verkohlte Pflanzenreste können sich lange erhalten. Ihre Bedeutung hängt vom Fundzusammenhang ab.",
      "choices": [
        {
          "label": "Die beiden Plätze zeichnen",
          "result": "Mit einem Stock zeichnet er seine erste kleine Karte in den Boden.",
          "target": "weg-11"
        },
        {
          "label": "Ein eigenes Gefäß zum Vergleich holen",
          "result": "Ihr vergleicht sichtbare Spuren und lasst die früheren Menschen namenlos.",
          "target": "weg-11"
        }
      ],
      "recalls": {}
    },
    "weg-10": {
      "chapter": 16,
      "place": "Mitteleuropa",
      "title": "Die entfernte Feuerstelle",
      "art": 0,
      "text": "Dein Bruder sammelt am alten Feuerplatz Schalen auf. Er will verstehen, wie andere Menschen hier vor euch durch den Winter kamen. Eine Handvoll dunkler Schalen liegt neben verkohltem Korn. Beides kann gemeinsam ins Feuer geraten sein oder zu verschiedenen Zeiten.",
      "note": "Verkohlte Pflanzenreste können sich lange erhalten. Ihre Bedeutung hängt vom Fundzusammenhang ab.",
      "choices": [
        {
          "label": "Die Schalen sortieren",
          "result": "",
          "target": "weg-10-0",
          "immediate": true
        },
        {
          "label": "Den Platz um das Feuer ansehen",
          "result": "",
          "target": "weg-10-1",
          "immediate": true
        },
        {
          "label": "Zur Fundstelle der Scherbe zurückgehen",
          "result": "",
          "target": "weg-10-spur",
          "immediate": true,
          "requires": "weg-1-0"
        }
      ],
      "recalls": {},
      "previousText": "Nach der Herbstberatung entdeckst du am Bach eine alte Feuerstelle. Darin liegen dunkle Schalen. Taro hält sie für Reste einer Mahlzeit. Ina meint, es könnten Abfälle gewesen sein."
    },
    "weg-11-0": {
      "chapter": 17,
      "place": "Das nächste Frühjahr",
      "title": "Mit ihm zum Hang gehen",
      "art": 13,
      "text": "Zwischen den alten Stoppeln ist die Erde wieder weich. An einer Stelle erkennst du die Markierung vom Vorjahr.",
      "note": "Vergangene Lebensweisen werden aus Funden erschlossen. Ein einzelnes Dorf steht nicht für alle Menschen der Jungsteinzeit.",
      "choices": [
        {
          "label": "Eine Reihe gemeinsam säen",
          "result": "Er kann von nun an beobachten, was aus seinen Körnern wird.",
          "target": "schluss-0"
        },
        {
          "label": "Bodenproben vergleichen",
          "result": "Er lernt, dass zwei Stellen am selben Hang verschieden sind.",
          "target": "schluss-0"
        }
      ],
      "recalls": {}
    },
    "weg-11-1": {
      "chapter": 17,
      "place": "Das nächste Frühjahr",
      "title": "Die Vorratskammer öffnen",
      "art": 13,
      "text": "Auf dem Boden liegt trockener Staub. Ein gut verschlossener Korb enthält noch keimfähige Saat.",
      "note": "Vergangene Lebensweisen werden aus Funden erschlossen. Ein einzelnes Dorf steht nicht für alle Menschen der Jungsteinzeit.",
      "choices": [
        {
          "label": "Den alten Faden zeigen",
          "result": "Dein Bruder erkennt, warum ein Teil der Ernte unangetastet blieb.",
          "target": "schluss-1"
        },
        {
          "label": "Den Nachbarn Saat bringen",
          "result": "Eine zweite Familie kann ebenfalls anfangen, obwohl ihr Vorrat knapp geworden ist.",
          "target": "schluss-1"
        }
      ],
      "recalls": {}
    },
    "weg-11": {
      "chapter": 17,
      "place": "Mitteleuropa",
      "title": "Das nächste Frühjahr",
      "art": 13,
      "text": "Das Korn hat einen Winter überstanden. Dein Bruder will wissen, was er selbst damit anfangen kann. Du kannst ihm jetzt einen Ort zeigen, an dem deine Entscheidungen Spuren hinterlassen haben. Er schiebt dir ein Korn hin und wartet, dass du es in die Erde drückst.",
      "note": "Vergangene Lebensweisen werden aus Funden erschlossen. Ein einzelnes Dorf steht nicht für alle Menschen der Jungsteinzeit.",
      "choices": [
        {
          "label": "Mit ihm zum Hang gehen",
          "result": "",
          "target": "weg-11-0",
          "immediate": true
        },
        {
          "label": "Die Vorratskammer öffnen",
          "result": "",
          "target": "weg-11-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-2-0:0": "Du bleibst bei Taro. Die erste Reihe entsteht dicht beim Haus.",
        "weg-2-0:1": "Ihr bestellt einen längeren Streifen und müsst euch über die Arbeit einigen.",
        "weg-2-1:0": "Du bleibst beim Haus. Der Korb steht jetzt über der feuchten Erde.",
        "weg-2-1:1": "Die Körner sind geschützt, aber die Familie hat weniger Gefäße für Wasser."
      },
      "previousText": "Dein Bruder kann jetzt selbst mahlen. Vor dem Haus drückt er ein Korn in den Boden und fragt, ob daraus ein ganzes Feld wird. Du kannst ihm zeigen, was während eines Jahres dazugehört."
    },
    "bogen-0-0": {
      "chapter": 4,
      "art": 4,
      "note": "Hochwasser konnte kleinräumig sehr verschiedene Anbaubedingungen schaffen. Der erzählte Feldversuch ist eine Rekonstruktion.",
      "place": "Mitteleuropa",
      "title": "Der verschwundene Pfahl",
      "text": "Am Morgen fehlt der Pfahl, mit dem Taro die erste Saatfläche abgesteckt hat. Am Bach liegt ein nasser Streifen bis weit über die geplante Reihe. Ina hat euch einen einzigen Saatkorb anvertraut. Wenn ihr jetzt am falschen Ort beginnt, mahlt dein Bruder im nächsten Winter leere Spelzen.",
      "choices": [
        {
          "label": "Den Rand des Wassers abschreiten",
          "result": "Am Stamm einer Erle findest du frischen Schlamm über deiner Handbreit.",
          "target": "bogen-0-1"
        },
        {
          "label": "Den Korb auf den Hang tragen",
          "result": "Die Körner bleiben trocken. Von oben erkennst du eine zweite, flache Rinne.",
          "target": "bogen-0-1"
        }
      ],
      "recalls": {}
    },
    "bogen-0-1": {
      "chapter": 5,
      "art": 4,
      "note": "Hochwasser konnte kleinräumig sehr verschiedene Anbaubedingungen schaffen. Der erzählte Feldversuch ist eine Rekonstruktion.",
      "place": "Mitteleuropa",
      "title": "Zwei Hände für einen Korb",
      "text": "Taro reibt den Schlamm zwischen den Fingern. Er würde am Bach bleiben und die feinen Böden nutzen. Seine Schwester Sia will mit dir höher hinauf, wo weniger Boden unter dem Gras liegt. Bis zum Abend könnt ihr nur eine Fläche gründlich prüfen.",
      "choices": [
        {
          "label": "Mit Taro die Uferbank untersuchen",
          "result": "Ihr nehmt einen Stab und steigt hinunter, während Sia am Hang wartet.",
          "target": "bogen-0-2"
        },
        {
          "label": "Mit Sia den Rücken des Hangs prüfen",
          "result": "Ihr tragt Wasser und einen Grabstock hinauf. Taro bleibt bei den Körben.",
          "target": "bogen-0-5"
        }
      ],
      "recalls": {}
    },
    "bogen-0-2": {
      "chapter": 6,
      "art": 4,
      "note": "Hochwasser konnte kleinräumig sehr verschiedene Anbaubedingungen schaffen. Der erzählte Feldversuch ist eine Rekonstruktion.",
      "place": "Mitteleuropa",
      "title": "Die alte Wasserlinie",
      "text": "Unter der jungen Weide stecken Halme in einer Astgabel. Der letzte Regen ist schon fort, die Halme hängen noch da. Taro hatte hier säen wollen. Du musst ihm zeigen, wie weit das Wasser stand, ohne zu behaupten, dass es jeden Frühling so steigt.",
      "choices": [
        {
          "label": "Den Stab an der Weide anlegen",
          "result": "Die Höhe lässt sich auch morgen wiederfinden.",
          "target": "bogen-0-3"
        },
        {
          "label": "In der Rinne nach ähnlichen Halmen suchen",
          "result": "Weiter vom Ufer findest du eine zweite Stelle, an der der Strom langsamer wurde.",
          "target": "bogen-0-3"
        }
      ],
      "recalls": {}
    },
    "bogen-0-3": {
      "chapter": 7,
      "art": 11,
      "note": "Hochwasser konnte kleinräumig sehr verschiedene Anbaubedingungen schaffen. Der erzählte Feldversuch ist eine Rekonstruktion.",
      "place": "Mitteleuropa",
      "title": "Taros Streit mit dem Bruder",
      "text": "Taros Bruder trägt den letzten Mistkorb genau an die tiefste Stelle. „Hier hat unser Vater gesät.“ Taro hält den Korb fest. Den anderen fehlen beide Männer bei der Arbeit. Du hast eine Beobachtung in der Hand, aber noch keine Ernte, mit der du recht behalten könntest.",
      "choices": [
        {
          "label": "Die feuchten Stellen gemeinsam abgehen",
          "result": "Der Bruder fühlt das Wasser unter seinem eigenen Fuß und trägt den Korb zurück.",
          "target": "bogen-0-4"
        },
        {
          "label": "Eine kleine Probe abteilen",
          "result": "Der Bruder behält einen kleinen Versuchsstreifen. Für den großen Rest sucht ihr höheres Land.",
          "target": "bogen-0-4"
        }
      ],
      "recalls": {}
    },
    "bogen-0-4": {
      "chapter": 8,
      "art": 4,
      "note": "Hochwasser konnte kleinräumig sehr verschiedene Anbaubedingungen schaffen. Der erzählte Feldversuch ist eine Rekonstruktion.",
      "place": "Mitteleuropa",
      "title": "Der zweite Bacharm",
      "text": "Bei Sonnenaufgang liegt die Erlenbank im Schatten. Das Land daneben ist nur wenig höher, doch die trockene Kruste trägt dein Gewicht. Taro bittet dich, eine Grenze zu wählen, an der sein Bruder den Versuch im nächsten Jahr noch erkennen kann.",
      "choices": [
        {
          "label": "Die Weide als Anfang nehmen",
          "result": "Der niedrige Streifen bleibt als kleine Vergleichsfläche bei der Weide.",
          "target": "bogen-0-8"
        },
        {
          "label": "Zwei helle Steine ans obere Ende legen",
          "result": "Von oben her sieht die Gruppe die neue Grenze selbst bei nassem Wetter.",
          "target": "bogen-0-8"
        }
      ],
      "recalls": {}
    },
    "bogen-0-5": {
      "chapter": 6,
      "art": 5,
      "note": "Grabstöcke, rekonstruierte Arbeitsabläufe und Pflanzenreste helfen, den frühen Ackerbau zu verstehen. Eine namentliche Geschichte dieser Familie ist nicht überliefert.",
      "place": "Mitteleuropa",
      "title": "Das flache Gestein",
      "text": "Sias Grabstock trifft nach zwei Fingern Erde auf Stein. Ein ganzes Feld passt hier nicht hin. Zwischen den Platten liegen tiefere Taschen. Dein Bruder will in jede davon gleich ein Korn fallen lassen; ihr müsst erst wissen, wie viele Taschen überhaupt groß genug sind.",
      "choices": [
        {
          "label": "Mit dem Stock die Tiefe vergleichen",
          "result": "In drei benachbarten Taschen reicht die lockere Erde merklich tiefer.",
          "target": "bogen-0-6"
        },
        {
          "label": "Das Wasser aus dem Krug verteilen",
          "result": "Auf dem kahlen Stein läuft es fort, am Rand der Grasbüschel bleibt etwas zurück.",
          "target": "bogen-0-6"
        }
      ],
      "recalls": {}
    },
    "bogen-0-6": {
      "chapter": 7,
      "art": 5,
      "note": "Grabstöcke, rekonstruierte Arbeitsabläufe und Pflanzenreste helfen, den frühen Ackerbau zu verstehen. Eine namentliche Geschichte dieser Familie ist nicht überliefert.",
      "place": "Mitteleuropa",
      "title": "Das Versprechen am Waldrand",
      "text": "Sia findet eine bessere Stelle. Eine andere Familie sammelt dort jedoch Haselruten für den Hausbau. Räumt ihr alles frei, verliert sie ihr Baumaterial. Der Vater kommt mit einem Bündel frischer Ruten auf euch zu und verlangt eine Antwort, bevor ihr weitergrabt.",
      "choices": [
        {
          "label": "Einen schmalen Streifen anbieten",
          "result": "Die Familie kann ihre besten Ruten behalten. Sia muss das Saatmaß verkleinern.",
          "target": "bogen-0-7"
        },
        {
          "label": "Beim Rutenschneiden mithelfen",
          "result": "Die Familie räumt die abgemachte Stelle früher frei und lässt die lebenden Stöcke stehen.",
          "target": "bogen-0-7"
        }
      ],
      "recalls": {}
    },
    "bogen-0-7": {
      "chapter": 8,
      "art": 5,
      "note": "Grabstöcke, rekonstruierte Arbeitsabläufe und Pflanzenreste helfen, den frühen Ackerbau zu verstehen. Eine namentliche Geschichte dieser Familie ist nicht überliefert.",
      "place": "Mitteleuropa",
      "title": "Die Nacht ohne Regen",
      "text": "Wind hat die Erde am Hang getrocknet. Sia reibt einen Klumpen zwischen den Fingern und erinnert dich an die flachen Steinplatten. Das reicht zum Säen, wenn ihr die dünnsten Stellen auslasst. Den Saatkorb müsst ihr nun sichtbar aufteilen.",
      "choices": [
        {
          "label": "Die tiefen Taschen kennzeichnen",
          "result": "Ein Kind kann euch beim Säen folgen, ohne den flachen Stein zu treffen.",
          "target": "bogen-0-8"
        },
        {
          "label": "Die kleinste Fläche als Reserve lassen",
          "result": "Ihr nehmt nur so viel Saat mit, wie die sicheren Stellen brauchen.",
          "target": "bogen-0-8"
        }
      ],
      "recalls": {}
    },
    "bogen-0-8": {
      "chapter": 9,
      "art": 10,
      "note": "Hochwasser konnte kleinräumig sehr verschiedene Anbaubedingungen schaffen. Der erzählte Feldversuch ist eine Rekonstruktion.",
      "place": "Mitteleuropa",
      "title": "Der gedeckte Korb",
      "text": "Zurück im Haus hebt Ina den Deckel. Dein Bruder hat ein paar Körner zwischen den Hälften des gebrochenen Mahlsteins zerrieben. „Ich wollte sehen, ob es noch geht.“ Ihr braucht einen brauchbaren Stein für das Essen und genug lebende Körner für den Boden.",
      "choices": [
        {
          "label": "Ihm Mahlkorn in eine eigene Schale geben",
          "result": "Er kann mahlen helfen, ohne die Saat anzurühren.",
          "target": "bogen-0-9"
        },
        {
          "label": "Mit ihm die beiden Körbe kennzeichnen",
          "result": "Er erkennt am Griff, welcher Korb bis zur Aussaat geschlossen bleibt.",
          "target": "bogen-0-9"
        }
      ],
      "recalls": {
        "bogen-0-4:0": "Der niedrige Streifen bleibt als kleine Vergleichsfläche bei der Weide.",
        "bogen-0-4:1": "Von oben her sieht die Gruppe die neue Grenze selbst bei nassem Wetter.",
        "bogen-0-7:0": "Ein Kind kann euch beim Säen folgen, ohne den flachen Stein zu treffen.",
        "bogen-0-7:1": "Ihr nehmt nur so viel Saat mit, wie die sicheren Stellen brauchen."
      }
    },
    "bogen-0-9": {
      "chapter": 10,
      "art": 10,
      "note": "Hochwasser konnte kleinräumig sehr verschiedene Anbaubedingungen schaffen. Der erzählte Feldversuch ist eine Rekonstruktion.",
      "place": "Mitteleuropa",
      "title": "Ein Tag für den Stein",
      "text": "Taro hat einen passenden Stein am Ufer gefunden. Tragt ihr ihn heute, verliert ihr einen Tag Feldarbeit. Lasst ihr ihn liegen, muss Ina jeden Abend auf dem Bruchstück mahlen. Mehrere Hände könnten den Weg verkürzen, doch niemand hat sie einfach übrig.",
      "choices": [
        {
          "label": "Eine halbe Schicht tauschen",
          "result": "Ihr tragt den Stein vor Mittag. Danach hilfst du beim Herrichten der Fläche.",
          "target": "bogen-0-10"
        },
        {
          "label": "Mit einer kleinen Reibplatte beginnen",
          "result": "Ina kann Mehl für einen Topf machen. Der große Transport wartet auf mehr Hände.",
          "target": "bogen-0-10"
        }
      ],
      "recalls": {}
    },
    "bogen-0-10": {
      "chapter": 11,
      "art": 11,
      "note": "Hochwasser konnte kleinräumig sehr verschiedene Anbaubedingungen schaffen. Der erzählte Feldversuch ist eine Rekonstruktion.",
      "place": "Mitteleuropa",
      "title": "Der erste Strich im Boden",
      "text": "Du stehst mit dem Saatkorb dort, wo es nach euren Erkundungen Sinn hat. Dein Bruder bringt die Schale vom Morgen. Die Gruppe will wissen, was für sie übrig bleibt, wenn der Versuch misslingt. Jetzt legst du fest, worauf sie sich verlassen kann.",
      "choices": [
        {
          "label": "Einen Saatrest im Haus lassen",
          "result": "Ina stellt den geschlossenen Rest sichtbar neben den reparierten Mahlplatz.",
          "target": "weg-3"
        },
        {
          "label": "Eine zweite Familie am Versuch beteiligen",
          "result": "Die Nachbarn säen einen eigenen kleinen Streifen und sagen Hilfe beim Vergleichen zu.",
          "target": "weg-3"
        }
      ],
      "recalls": {}
    },
    "ausklang-0": {
      "chapter": 18,
      "art": 13,
      "note": "Hochwasser konnte kleinräumig sehr verschiedene Anbaubedingungen schaffen. Der erzählte Feldversuch ist eine Rekonstruktion.",
      "place": "Zwischen Mahlstein und Saatkorb",
      "title": "Der Stock an der Weide",
      "text": "Im neuen Frühjahr will dein Bruder Korn unmittelbar am Bach ausstreuen. Dort ist es feucht und locker. An der Weide bleibt der alte Wasserstand zu sehen. Jetzt musst du entscheiden, ob die Erfahrung mit Taro zu einer festen Grenze wird oder zu einem Versuch, den ihr wiederholt.",
      "choices": [
        {
          "label": "Nur oberhalb der Marke säen",
          "result": "",
          "target": "epilog-0-0",
          "immediateEnd": true
        },
        {
          "label": "Eine Handvoll als Vergleich unten säen",
          "result": "",
          "target": "epilog-0-1",
          "immediateEnd": true
        }
      ],
      "recalls": {
        "bogen-0-10:0": "Ina stellt den geschlossenen Rest sichtbar neben den reparierten Mahlplatz.",
        "bogen-0-10:1": "Die Nachbarn säen einen eigenen kleinen Streifen und sagen Hilfe beim Vergleichen zu."
      }
    },
    "ausklang-1": {
      "chapter": 18,
      "art": 13,
      "note": "Grabstöcke, rekonstruierte Arbeitsabläufe und Pflanzenreste helfen, den frühen Ackerbau zu verstehen. Eine namentliche Geschichte dieser Familie ist nicht überliefert.",
      "place": "Zwischen Mahlstein und Saatkorb",
      "title": "Sias schmales Feld",
      "text": "Am Rand der Haselstöcke führen kleine grüne Spitzen durch die Erde. Die Familie, die euch einen Streifen überlassen hat, braucht neue Ruten. Eine bloße Erinnerung an eure Abrede reicht im nächsten Frühjahr nicht mehr. Sia wartet, bis du deinen Bruder dazuholst.",
      "choices": [
        {
          "label": "Die Grenze mit beiden Familien abschreiten",
          "result": "",
          "target": "epilog-1-0",
          "immediateEnd": true
        },
        {
          "label": "Einen anderen Streifen tauschen",
          "result": "",
          "target": "epilog-1-1",
          "immediateEnd": true
        }
      ],
      "recalls": {
        "bogen-0-10:0": "Ina stellt den geschlossenen Rest sichtbar neben den reparierten Mahlplatz.",
        "bogen-0-10:1": "Die Nachbarn säen einen eigenen kleinen Streifen und sagen Hilfe beim Vergleichen zu."
      }
    },
    "bogen-1-0": {
      "chapter": 4,
      "art": 7,
      "note": "Pfostenlöcher und Hüttenlehm geben Hinweise auf den Hausbau. Die konkrete Vorratseinrichtung bleibt eine erzählerische Möglichkeit.",
      "place": "Mitteleuropa",
      "title": "Die feuchte Ecke",
      "text": "Im Langhaus liegt Mehlstaub auf dem gebrochenen Mahlstein. Unter der Matte daneben ist der Boden dunkel. Ina hört deinen Bruder husten und zieht den Saatkorb an die Feuerstelle. Zu nah an der Glut trocknet auch die Saat nicht gut. Für eine sichere Ecke habt ihr bis zum nächsten Regen Zeit.",
      "choices": [
        {
          "label": "Die Rückwand abtasten",
          "result": "Deine Finger werden an einer undichten Fuge nass.",
          "target": "bogen-1-1"
        },
        {
          "label": "Die Matte anheben",
          "result": "Unter dem Korb schimmelt das Stroh bereits. Du breitest es im Freien aus.",
          "target": "bogen-1-1"
        }
      ],
      "recalls": {}
    },
    "bogen-1-1": {
      "chapter": 5,
      "art": 7,
      "note": "Pfostenlöcher und Hüttenlehm geben Hinweise auf den Hausbau. Die konkrete Vorratseinrichtung bleibt eine erzählerische Möglichkeit.",
      "place": "Mitteleuropa",
      "title": "Zwei Orte für die Saat",
      "text": "Ina will ein Gestell im eigenen Haus bauen. Ihre Cousine Mera hat auf der anderen Seite der Siedlung eine leere trockene Kammer. Zum eigenen Gestell fehlt noch Holz; bei Mera müsstet ihr den Korb abgeben und später den richtigen wiederfinden.",
      "choices": [
        {
          "label": "Bei Ina ein Gestell bauen",
          "result": "Du holst die zugesagten Stangen an den Hauspfosten.",
          "target": "bogen-1-2"
        },
        {
          "label": "Mit Mera die Kammer herrichten",
          "result": "Ihr tragt die erste kleine Schale zu Mera hinüber.",
          "target": "bogen-1-5"
        }
      ],
      "recalls": {}
    },
    "bogen-1-2": {
      "chapter": 6,
      "art": 7,
      "note": "Pfostenlöcher und Hüttenlehm geben Hinweise auf den Hausbau. Die konkrete Vorratseinrichtung bleibt eine erzählerische Möglichkeit.",
      "place": "Mitteleuropa",
      "title": "Die krumme Stange",
      "text": "Eine Stange ist krumm, die zweite von Käfern durchzogen. Ina legt den vollen Korb zur Probe auf den Boden. Der soll nicht erst im Winter herabfallen. Am Nachbarhaus liegt ein gerades Stück, das dort für eine Schlafbank bestimmt war.",
      "choices": [
        {
          "label": "Die krumme Stange doppelt stützen",
          "result": "Ein zusätzlicher Fuß trägt das Gewicht und lässt die Bank des Nachbarn in Ruhe.",
          "target": "bogen-1-3"
        },
        {
          "label": "Um ein Tauschholz bitten",
          "result": "Der Nachbar gibt die gerade Stange gegen Hilfe beim Bau seiner Bank.",
          "target": "bogen-1-3"
        }
      ],
      "recalls": {}
    },
    "bogen-1-3": {
      "chapter": 7,
      "art": 9,
      "note": "Pfostenlöcher und Hüttenlehm geben Hinweise auf den Hausbau. Die konkrete Vorratseinrichtung bleibt eine erzählerische Möglichkeit.",
      "place": "Mitteleuropa",
      "title": "Das schwere Gefäß",
      "text": "Auf dem neuen Gestell wiegt ein einzelner Topf schon fast so viel wie ein Kind. Deine kleine Schwester will zum Helfen hinaufklettern. Ein Wackeln läuft durch die Hölzer. Was habt ihr beim ersten Versuch übersehen?",
      "choices": [
        {
          "label": "Mit kleinen Körben arbeiten",
          "result": "Die Last lässt sich auf zwei Auflagen verteilen.",
          "target": "bogen-1-4"
        },
        {
          "label": "Das Gestell weiter unten anbinden",
          "result": "Der Boden bleibt frei, die neue Ablage lässt sich vom Stand aus erreichen.",
          "target": "bogen-1-4"
        }
      ],
      "recalls": {}
    },
    "bogen-1-4": {
      "chapter": 8,
      "art": 7,
      "note": "Pfostenlöcher und Hüttenlehm geben Hinweise auf den Hausbau. Die konkrete Vorratseinrichtung bleibt eine erzählerische Möglichkeit.",
      "place": "Mitteleuropa",
      "title": "Inas Nachtprobe",
      "text": "Vor dem nächsten Schauer schiebt Ina ein trockenes Blatt unter das Gestell. Am Morgen ist eine Seite dunkel. Wasser tropft von der Dachkante auf das äußere Holz. Der erhöhte Korb löst nur die Hälfte des Problems.",
      "choices": [
        {
          "label": "Die äußerste Auflage freilassen",
          "result": "Am nassen Rand steht künftig nur die leere Waschschale.",
          "target": "bogen-1-8"
        },
        {
          "label": "Eine Rinne aus Rinde unterlegen",
          "result": "Das Tropfwasser fließt vom Saatplatz weg in eine Schüssel.",
          "target": "bogen-1-8"
        }
      ],
      "recalls": {}
    },
    "bogen-1-5": {
      "chapter": 6,
      "art": 9,
      "note": "Körbe und Schnüre sind weit seltener erhalten als Keramik. Ihre Nutzung ist in der Rekonstruktion plausibel, die Abrede der Familien ist erfunden.",
      "place": "Mitteleuropa",
      "title": "Zwei gleiche Körbe",
      "text": "Meras Schwester hat fast den gleichen Korb geflochten wie Ina. Auf dem Boden der Kammer stehen nun beide nebeneinander. Wenn ihr das Saatgut im Frühjahr vertauscht, weiß keine Familie mehr, was sie tatsächlich zurückgelegt hat.",
      "choices": [
        {
          "label": "Verschiedene Griffbindungen anbringen",
          "result": "Ein heller und ein dunkler Faden unterscheiden die Körbe selbst im Halbdunkel.",
          "target": "bogen-1-6"
        },
        {
          "label": "Die Besitzerinnen nebeneinander abstellen lassen",
          "result": "Jede Familie bekommt ihren eigenen Platz an einem Pfosten.",
          "target": "bogen-1-6"
        }
      ],
      "recalls": {}
    },
    "bogen-1-6": {
      "chapter": 7,
      "art": 8,
      "note": "Körbe und Schnüre sind weit seltener erhalten als Keramik. Ihre Nutzung ist in der Rekonstruktion plausibel, die Abrede der Familien ist erfunden.",
      "place": "Mitteleuropa",
      "title": "Das kleinere Maß",
      "text": "Mera möchte im Notfall aus beiden Vorräten etwas entnehmen können. Ina will verlässlich wissen, wie viel bei euch bleibt. Ihr probiert eine Schale aus. Der Unterschied zwischen gestrichen und gehäuft ist größer, als dein Bruder dachte.",
      "choices": [
        {
          "label": "Die Schale am Rand glattstreichen",
          "result": "Alle Beteiligten sehen die Menge für eine einzelne Entnahme.",
          "target": "bogen-1-7"
        },
        {
          "label": "Nur mit beiden Familien öffnen",
          "result": "Mera stimmt zu. Dafür braucht auch sie bei jeder Entnahme eine zweite Person.",
          "target": "bogen-1-7"
        }
      ],
      "recalls": {}
    },
    "bogen-1-7": {
      "chapter": 8,
      "art": 9,
      "note": "Körbe und Schnüre sind weit seltener erhalten als Keramik. Ihre Nutzung ist in der Rekonstruktion plausibel, die Abrede der Familien ist erfunden.",
      "place": "Mitteleuropa",
      "title": "Das Kind mit dem leeren Topf",
      "text": "Noch vor dem nächsten Regen steht ein Kind in Meras Tür. Es bringt einen Topf für die Abendmahlzeit. Mit dem Saatgut könnte man ihn füllen. Die geschlossene Kammer schützt die Körner nur so lange, wie auch für Essen gesorgt ist.",
      "choices": [
        {
          "label": "Zum gemeinsamen Mahlplatz gehen",
          "result": "Das Kind bekommt Mehl aus den Essvorräten. Die Saat bleibt in der Kammer.",
          "target": "bogen-1-8"
        },
        {
          "label": "Mera nach gesammelten Vorräten fragen",
          "result": "Getrocknete Früchte ergänzen die Mahlzeit und entlasten das Korn.",
          "target": "bogen-1-8"
        }
      ],
      "recalls": {}
    },
    "bogen-1-8": {
      "chapter": 9,
      "art": 10,
      "note": "Pfostenlöcher und Hüttenlehm geben Hinweise auf den Hausbau. Die konkrete Vorratseinrichtung bleibt eine erzählerische Möglichkeit.",
      "place": "Mitteleuropa",
      "title": "Der Stein in zwei Teilen",
      "text": "Zurück am eigenen Herd legt dein Bruder die Hälften des Mahlsteins zusammen. Beim Reiben rutschen sie auseinander. Er hat das Korn aus dem richtigen Esskorb genommen. Jetzt scheitert die Mahlzeit aus einem anderen Grund.",
      "choices": [
        {
          "label": "Eine flache Arbeitsmulde richten",
          "result": "Für kleine Mengen klemmt das Bruchstück sicher zwischen zwei Steinen.",
          "target": "bogen-1-9"
        },
        {
          "label": "Eine Reibplatte ausleihen",
          "result": "Die Nachbarin gibt sie bis morgen und bittet um eine Portion Mehl.",
          "target": "bogen-1-9"
        }
      ],
      "recalls": {
        "bogen-1-4:0": "Am nassen Rand steht künftig nur die leere Waschschale.",
        "bogen-1-4:1": "Das Tropfwasser fließt vom Saatplatz weg in eine Schüssel.",
        "bogen-1-7:0": "Das Kind bekommt Mehl aus den Essvorräten. Die Saat bleibt in der Kammer.",
        "bogen-1-7:1": "Getrocknete Früchte ergänzen die Mahlzeit und entlasten das Korn."
      }
    },
    "bogen-1-9": {
      "chapter": 10,
      "art": 9,
      "note": "Pfostenlöcher und Hüttenlehm geben Hinweise auf den Hausbau. Die konkrete Vorratseinrichtung bleibt eine erzählerische Möglichkeit.",
      "place": "Mitteleuropa",
      "title": "Der Ruf vom Feld",
      "text": "Taro kommt erschöpft zurück und bittet um neues Saatgut. Sein Fuß hat eine Probe im Schlamm umgestoßen. Er weiß selbst nicht, wie viel verschwunden ist. Die Kammer soll verlässlich bleiben, auch wenn Freunde etwas brauchen.",
      "choices": [
        {
          "label": "Die verlorene Schale nachmessen",
          "result": "Ihr ersetzt die erkennbare Menge und prüft den Rest am Feld.",
          "target": "bogen-1-10"
        },
        {
          "label": "Eine kleine Reserve herausgeben",
          "result": "Taro kann weiterarbeiten, für einen zweiten Verlust bleibt wenig Spielraum.",
          "target": "bogen-1-10"
        }
      ],
      "recalls": {}
    },
    "bogen-1-10": {
      "chapter": 11,
      "art": 9,
      "note": "Pfostenlöcher und Hüttenlehm geben Hinweise auf den Hausbau. Die konkrete Vorratseinrichtung bleibt eine erzählerische Möglichkeit.",
      "place": "Mitteleuropa",
      "title": "Was die Kammer bewahrt",
      "text": "Beim nächsten Regen sitzen alle unter dem Dach. Dein Bruder kann den Esskorb ohne Hilfe finden. Ina will festlegen, wer bis zur Ernte die Kammer prüft. Du kannst dein Wissen selbst weitertragen oder die Verantwortung auf mehrere Schultern verteilen.",
      "choices": [
        {
          "label": "Die wöchentliche Prüfung übernehmen",
          "result": "Du kennst die feuchte Stelle und bemerkst künftig früh, wenn ein Korb umgesetzt werden muss.",
          "target": "weg-6"
        },
        {
          "label": "Deinem Bruder die Kontrolle zeigen",
          "result": "Er übernimmt beim Vorrat seine erste Aufgabe, die auch anderen hilft.",
          "target": "weg-6"
        }
      ],
      "recalls": {}
    },
    "ausklang-2": {
      "chapter": 18,
      "art": 13,
      "note": "Pfostenlöcher und Hüttenlehm geben Hinweise auf den Hausbau. Die konkrete Vorratseinrichtung bleibt eine erzählerische Möglichkeit.",
      "place": "Zwischen Mahlstein und Saatkorb",
      "title": "Das Blatt unter dem Gestell",
      "text": "Am Ende des Winters legt Ina wieder ein trockenes Blatt unter das Gestell. Diesmal führt dein Bruder die Probe durch. Neben ihm liegt die kleine Reibplatte. Korn, das heute in die Schale fällt, kann morgen kein Saatkorn mehr sein.",
      "choices": [
        {
          "label": "Die Saat zuerst abteilen",
          "result": "",
          "target": "epilog-2-0",
          "immediateEnd": true
        },
        {
          "label": "Einen gemeinsamen Hüterkreis bilden",
          "result": "",
          "target": "epilog-2-1",
          "immediateEnd": true
        }
      ],
      "recalls": {
        "bogen-1-10:0": "Du kennst die feuchte Stelle und bemerkst künftig früh, wenn ein Korb umgesetzt werden muss.",
        "bogen-1-10:1": "Er übernimmt beim Vorrat seine erste Aufgabe, die auch anderen hilft."
      }
    },
    "ausklang-3": {
      "chapter": 18,
      "art": 13,
      "note": "Körbe und Schnüre sind weit seltener erhalten als Keramik. Ihre Nutzung ist in der Rekonstruktion plausibel, die Abrede der Familien ist erfunden.",
      "place": "Zwischen Mahlstein und Saatkorb",
      "title": "Ein Griff aus hellem Bast",
      "text": "Mera setzt die beiden Körbe vor die Tür. Auch nach einem Winter kann sie euren Korb zuordnen. In ihrem ist weniger Saat als erwartet. Dein Bruder greift bereits nach dem eigenen, dann schaut er dich an. Die Markierung löst eine Verwechslung, aber sie entscheidet nicht, wer morgen säen kann.",
      "choices": [
        {
          "label": "Saat ausleihen und die Menge zeigen",
          "result": "",
          "target": "epilog-3-0",
          "immediateEnd": true
        },
        {
          "label": "Gemeinsam einen kleineren Acker bestellen",
          "result": "",
          "target": "epilog-3-1",
          "immediateEnd": true
        }
      ],
      "recalls": {
        "bogen-1-10:0": "Du kennst die feuchte Stelle und bemerkst künftig früh, wenn ein Korb umgesetzt werden muss.",
        "bogen-1-10:1": "Er übernimmt beim Vorrat seine erste Aufgabe, die auch anderen hilft."
      }
    }
  },
  "endings": {
    "ende-0": {
      "title": "Die markierte Reihe",
      "text": "Im neuen Grün erkennt dein Bruder die erste Reihe selbst. Von Taro hast du gelernt, wie sehr eine Ernte von vielen kleinen Beobachtungen abhängt."
    },
    "ende-1": {
      "title": "Vom Hang in den Korb",
      "text": "Der Weg vom Feld endet diesmal an einem trockenen Korb. Was du bei der Saat gelernt hast, hilft nun beim Teilen der Ernte."
    },
    "ende-2": {
      "title": "Der Weg zum Saatplatz",
      "text": "Ina legt dir Saatkorn in die Hand. Der sichere Vorrat aus dem Winter wird für deinen Bruder zu einem neuen Anfang am Hang."
    },
    "ende-3": {
      "title": "Die Kammer im Langhaus",
      "text": "Das Dach wird wieder Regen abhalten müssen. Nun kennen mehrere Menschen die Zeichen an den Körben und können die nächste Saat gemeinsam bewahren."
    },
    "epilog-0-0": {
      "title": "Die Reihe über dem Wasser",
      "text": "Dein Bruder zieht die erste Furche oberhalb der Marke. Der Bach kann seinen Lauf noch ändern. Aber dieses Mal weiß er, warum der Platz so und nicht anders gewählt wurde."
    },
    "epilog-0-1": {
      "title": "Die kleine Versuchsreihe",
      "text": "Zwischen Weide und Acker bleiben zwei Reihen mit eigener Markierung. Dein Bruder kann an derselben Stelle eine neue Beobachtung machen, statt nur deine Regel zu übernehmen."
    },
    "epilog-1-0": {
      "title": "Die verabredete Grenze",
      "text": "Beide Familien können zeigen, wo gesät und wo geschnitten wird. Dein Bruder merkt sich den Weg, auf dem die Hölzer und die Halme nebeneinander Platz fanden."
    },
    "epilog-1-1": {
      "title": "Das getauschte Stück",
      "text": "Die Haselstöcke dürfen weiterwachsen. Eure nächste Saat liegt etwas weiter vom Haus, aber du hast einen Streit beendet, bevor er eure Ernte kostet."
    },
    "epilog-2-0": {
      "title": "Die ungemahlene Schale",
      "text": "Das erste Mehl des Frühjahrs riecht genauso wie im vergangenen Jahr. Der Unterschied steht daneben: eine volle, trockene Schale, die dein Bruder bis zum Säen unangetastet lässt."
    },
    "epilog-2-1": {
      "title": "Die offene Vorratskammer",
      "text": "Es hängt nicht mehr an Ina allein, ob eine Undichtigkeit rechtzeitig auffällt. Dein Bruder trägt die erste Nachricht aus der Kammer selbst zum Feld."
    },
    "epilog-3-0": {
      "title": "Ein Korb für zwei Felder",
      "text": "Meras Familie kann mitsäen. Die Nachbarn kennen die geliehene Menge und brauchen einander bei der Ernte wieder."
    },
    "epilog-3-1": {
      "title": "Der gemeinsame Streifen",
      "text": "Beide Körbe reichen für einen verabredeten Acker. Dein Bruder erlebt, warum ein sicher verwahrter Vorrat am Ende trotzdem eine Entscheidung zwischen Menschen bleibt."
    }
  },
  "afterword": {},
  "color": "#365641",
  "foil": "#ecc888",
  "chapters": 18,
  "endingRouteScene": "weg-2-1",
  "endArt": 13,
  "theme": "Zwischen Mahlstein und Saatkorb",
  "goal": "Die nächste Saat sichern, ohne die Familie beim Abendessen zu übergehen.",
  "coverArt": 10,
  "acts": [
    "Der gebrochene Stein",
    "Taros Saatplatz",
    "Inas Vorratskammer",
    "Was aus der Saat wird",
    "Der Wintervorrat",
    "Das nächste Frühjahr"
  ],
  "routeEndings": {
    "bogen-0-2": "ausklang-0",
    "bogen-0-5": "ausklang-1",
    "bogen-1-2": "ausklang-2",
    "bogen-1-5": "ausklang-3"
  }
};

const story = {
  "title": "Feuer und Feld",
  "subtitle": "Ein Jahr zwischen Saat und Vorratskammer",
  "period": "Mitteleuropa · um 5300 v. Chr.",
  "role": "Du lebst mit Ina und Taro an einem Bach. Ihr müsst einen Winter überstehen und genug Saat für den nächsten Frühling behalten.",
  "intro": "Im Frühling bricht beim Mahlen eine Ecke vom Stein. Dein kleiner Bruder hält die Schale unter den Riss. Die letzte Ernte muss bis zur nächsten reichen. Deine Tante Ina bittet dich, ein Stück Land und einen Platz zum Aufbewahren der Körner zu finden.",
  "images": [
    "Ein Langhaus mit Lehmwänden am Waldrand.",
    "Holzbearbeitung mit einem Steinbeil.",
    "Menschen bei der Getreideernte.",
    "Eine Töpferin bei ihren Gefäßen."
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
      "art": 1,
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
          "target": "weg-3"
        },
        {
          "label": "Die Fläche mit zwei Familien teilen",
          "result": "Ihr bestellt einen längeren Streifen und müsst euch über die Arbeit einigen.",
          "target": "weg-3"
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
          "target": "weg-6"
        },
        {
          "label": "Töpfe in der trockensten Ecke sammeln",
          "result": "Die Körner sind geschützt, aber die Familie hat weniger Gefäße für Wasser.",
          "target": "weg-6"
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
      "chapter": 4,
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
      "chapter": 4,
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
      "chapter": 4,
      "place": "Mitteleuropa",
      "title": "Die erste Saat",
      "art": 2,
      "text": "Taro macht ein Loch mit dem Grabstock. Hinter ihm pickt ein Vogel. Wenn ihr alle Körner breit verteilt, ist der Hang schnell bestellt. Engere Reihen lassen sich leichter kontrollieren.",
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
      "recalls": {}
    },
    "weg-4-0": {
      "chapter": 5,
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
      "chapter": 5,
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
      "chapter": 5,
      "place": "Mitteleuropa",
      "title": "Spuren im Beet",
      "art": 2,
      "text": "Kleine Hufe haben eine Reihe zerdrückt. Die Tiere sind fort. Niemand hat gesehen, ob sie vom Wald oder vom Gehege kamen.",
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
      "recalls": {}
    },
    "weg-5-0": {
      "chapter": 6,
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
      "chapter": 6,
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
      "chapter": 6,
      "place": "Mitteleuropa",
      "title": "Der trockene Hang",
      "art": 2,
      "text": "Wo du gesät hast, ist das Korn noch grün. Am oberen Rand knistert es schon gelb. Ein Gewitter zieht auf. Taro fragt, ob ihr jetzt mit der Ernte anfangen sollt.",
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
      }
    },
    "weg-6-0": {
      "chapter": 4,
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
      "chapter": 4,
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
      "chapter": 4,
      "place": "Mitteleuropa",
      "title": "Die Wand aus Lehm",
      "art": 0,
      "text": "Im Langhaus bröckelt Lehm aus dem Geflecht. Durch das Loch weht Regen auf die Vorratsmatte. Ina will noch vor Abend eine neue Schicht auftragen.",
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
      "recalls": {}
    },
    "weg-7-0": {
      "chapter": 5,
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
      "chapter": 5,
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
      "chapter": 5,
      "place": "Mitteleuropa",
      "title": "Der zerbrochene Topf",
      "art": 3,
      "text": "Am Herd liegt ein Riss quer durch den Wassertopf. Die Körbe helfen beim Tragen von Korn, aber nicht beim Wasserholen. Eine erfahrene Töpferin zeigt dir ihre Hände.",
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
      "recalls": {}
    },
    "weg-8-0": {
      "chapter": 6,
      "place": "Ein Besuch von der anderen Seite",
      "title": "Stein für die Mahlstelle ansehen",
      "art": 0,
      "text": "Ein Gast fährt mit der Hand über euren rauen Mahlstein und zeigt ein gleichmäßigeres Stück.",
      "note": "Kontakte zwischen Gemeinschaften sind durch Rohstoffe und andere Funde fassbar. Ihre Gespräche und Regeln können wir nicht rekonstruieren.",
      "choices": [
        {
          "label": "Einen Tausch anbieten",
          "result": "Ihr gebt einen Teil der Nüsse aus eurem Vorrat dazu und bekommt den Stein.",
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
      "chapter": 6,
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
      "chapter": 6,
      "place": "Mitteleuropa",
      "title": "Ein Besuch von der anderen Seite",
      "art": 0,
      "text": "Am Fluss kommt eine Familie mit Haselnüssen und gutem Stein vorbei. Sie kennt die Wege im Wald besser als ihr. Ihr wisst noch nicht, ob sie länger bleiben wird.",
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
      }
    },
    "weg-9-0": {
      "chapter": 7,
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
      "chapter": 7,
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
      "chapter": 7,
      "place": "Mitteleuropa",
      "title": "Ein Herbst mit zwei Ernten",
      "art": 2,
      "text": "Als die Nächte kühler werden, treffen Taro und Ina am selben Feuer zusammen. Auf der Matte liegen Korn und gesammelte Früchte. Ein Teil muss für den Winter bleiben, ein Teil für Menschen, die geholfen haben.",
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
      }
    },
    "weg-10-0": {
      "chapter": 8,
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
      "chapter": 8,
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
      "chapter": 8,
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
      "chapter": 8,
      "place": "Mitteleuropa",
      "title": "Die entfernte Feuerstelle",
      "art": 0,
      "text": "Nach der Herbstberatung entdeckst du am Bach eine alte Feuerstelle. Darin liegen dunkle Schalen. Taro hält sie für Reste einer Mahlzeit. Ina meint, es könnten Abfälle gewesen sein.",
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
      "recalls": {}
    },
    "weg-11-0": {
      "chapter": 9,
      "place": "Das nächste Frühjahr",
      "title": "Mit ihm zum Hang gehen",
      "art": 2,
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
      "chapter": 9,
      "place": "Das nächste Frühjahr",
      "title": "Die Vorratskammer öffnen",
      "art": 2,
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
      "chapter": 9,
      "place": "Mitteleuropa",
      "title": "Das nächste Frühjahr",
      "art": 2,
      "text": "Dein Bruder kann jetzt selbst mahlen. Vor dem Haus drückt er ein Korn in den Boden und fragt, ob daraus ein ganzes Feld wird. Du kannst ihm zeigen, was während eines Jahres dazugehört.",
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
    }
  },
  "afterword": {},
  "color": "#365641",
  "foil": "#ecc888",
  "chapters": 9,
  "endingRouteScene": "weg-2-1",
  "endArt": 2
};

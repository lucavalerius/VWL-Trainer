/* Lektion 2: Die unsichtbare Hand des Marktes
   Alle Inhalte dieser Lektion an einem Ort:
   - titel, worum, kapitel, merke: Überblick zur Lektion
   - einfach: der Bereich „Einfach erklärt“ (Abschnitte, Kurz-Check)
   - karten: Karteikarten (Begriff + Definition laut Skript; "merksatz" = gekürzte Fassung mit **fett** markierten Fachwörtern; "fett" = Schlüsselwörter)
   - pakete: Reihenfolge der Kartenpakete (Karten-ids ohne das Präfix "K2-")
   - fragen: Prüfungsfragen (typ "mc" = Multiple Choice, "offen", "ee" = Folienfrage);
     "kapitel": 2.3 = Rechenfrage zu Elastizitäten, wird als eigenes Kapitel gelernt (siehe KAPITEL in sammeln.js)
   - kernbegriffe: die 10 wichtigsten Begriffe mit Erklärung und Beispiel */
VWL.lektion({
  "nummer": 2,
  "titel": "Die unsichtbare Hand des Marktes",
  "worum": "Hier geht es um das wichtigste Modell der Mikroökonomie: Angebot und Nachfrage. Du lernst, warum Kurven sich verschieben oder man sich nur auf ihnen bewegt, wie sich ein Marktgleichgewicht einstellt und warum ein Wettbewerbsmarkt Ressourcen effizient verteilt. Zum Schluss misst du mit Elastizitäten, wie stark Mengen auf Preise reagieren.",
  "kapitel": [
    {
      "t": "2.1 Angebot und Nachfrage",
      "p": [
        "<b>Nachfrage:</b> Je billiger ein Gut, desto mehr wird gekauft (Gesetz der Nachfrage, ceteris paribus). Die Nachfragekurve fällt. Bei Ninas Bio-Milch ist 2 € der <b>Prohibitivpreis</b> (Menge 0) und 20 Liter die <b>Sättigungsmenge</b> (Preis 0). Die Marktnachfrage ist die Summe aller Einzelnachfragen bei jedem Preis.",
        "<b>Bewegung oder Verschiebung?</b> Ändert sich der Preis des Gutes selbst, bewegt man sich <i>entlang</i> der Kurve. Alles andere <i>verschiebt</i> die Kurve: Einkommen, Präferenzen, Bevölkerung, Werbung, Erwartungen und Preise verwandter Güter. Steigt der Preis eines <b>Substituts</b> (konventionelle Milch), wandert die Nachfrage nach Bio-Milch nach rechts. Steigt der Preis eines <b>Komplements</b> (Cornflakes), wandert die Milchnachfrage nach links. Erwartete Preissenkungen senken die heutige Nachfrage.",
        "<b>Angebot:</b> Je höher der Preis, desto mehr wird angeboten. Die Angebotskurve steigt. Nach <b>rechts</b> verschieben sie technischer Fortschritt, Markteintritte und positive Erwartungen. Nach <b>links</b> verschieben sie steigende Löhne und Materialkosten, Missernten und Marktaustritte."
      ]
    },
    {
      "t": "2.2 Marktgleichgewicht",
      "p": [
        "Im Schnittpunkt von Angebot und Nachfrage ist der Markt <b>geräumt</b>. Ist der Preis zu hoch, entsteht ein <b>Angebotsüberschuss</b> und der Preis sinkt. Ist er zu niedrig, entsteht ein <b>Nachfrageüberschuss</b> und der Preis steigt. Am Ende steht ein stationärer Zustand.",
        "Der <b>Wettbewerbsmarkt</b> setzt voraus: viele Anbieter und Nachfrager (alle Preisnehmer und Mengenanpasser), homogene Güter, vollständige Information, freier Marktein- und -austritt. Dann führt die <b>unsichtbare Hand</b> (Adam Smith) ohne Eingriff von außen zu einer effizienten, <b>pareto-optimalen</b> Allokation: Niemand kann bessergestellt werden, ohne dass ein anderer schlechtergestellt wird."
      ]
    },
    {
      "t": "2.3 Elastizitäten",
      "p": [
        "Die Elastizität sagt, um wie viel Prozent sich eine Größe ändert, wenn sich eine andere um 1 % ändert. <b>Preiselastizität der Nachfrage</b> = %-Änderung Menge ÷ %-Änderung Preis. Betrag größer 1: elastisch. Kleiner 1: unelastisch. Beispiel Benzin: Preis +10 %, Menge −5 % → 0,5, also unelastisch. Entscheidend ist, ob es <b>Substitute</b> gibt.",
        "Grenzfälle: völlig unelastisch (0) = senkrechte Kurve, völlig elastisch (∞) = waagerechte Kurve.",
        "<b>Einkommenselastizität:</b> positiv bei normalen Gütern, negativ bei inferioren Gütern (z. B. ÖPNV), deutlich positiv bei Luxusgütern. <b>Kreuzpreiselastizität:</b> positiv bei Substituten (Butter/Margarine), negativ bei Komplementen (Auto/Reifen). Die <b>Preiselastizität des Angebots</b> ist normalerweise positiv."
      ]
    },
    {
      "t": "2.4 Anwendung: Winterurlaub",
      "p": [
        "Neuschnee verschiebt die Nachfrage nach rechts. In der <b>Nebensaison</b> haben Hotels und Lifte freie Kapazitäten, das Angebot ist elastisch, der Preis steigt nur leicht (450 → 510 €). In der <b>Hauptsaison</b> ist das Angebot unelastisch, derselbe Nachfrageschub treibt den Preis stark. Eine Lawinenwarnung mit Ortssperrungen verschiebt das <b>Angebot</b> nach links."
      ]
    }
  ],
  "merke": [
    "Eigener Preis ändert sich → Bewegung auf der Kurve. Alles andere → Verschiebung.",
    "Elastizität: Betrag > 1 elastisch, < 1 unelastisch.",
    "Substitute: Kreuzpreiselastizität positiv; Komplemente: negativ."
  ],
  "einfach": {
    "satz": "Käufer wollen billig, Verkäufer wollen teuer. Wo sich Angebot und Nachfrage treffen, liegt das Marktgleichgewicht.",
    "teile": [
      {
        "t": "Die Nachfrage",
        "b": [
          [
            "x",
            "Fangen wir mit den Käufern an. Je billiger etwas ist, desto mehr wird gekauft. Das ist das Gesetz der Nachfrage:"
          ],
          [
            "d",
            "Gesetz der Nachfrage",
            "Steigt der Preis, sinkt die Menge. Wie stark sie sinkt, sagt das Gesetz nicht, das messen Elastizitäten."
          ],
          [
            "d",
            "Ceteris-paribus-Annahme",
            "Nur eine Größe ändert sich, alles andere bleibt konstant."
          ],
          [
            "x",
            "Beispiel aus dem Skript: Nina und Bio-Milch. Bei 2 € pro Liter kauft sie keine mehr, bei 0 € würde sie 20 Liter nehmen."
          ],
          [
            "d",
            "Prohibitivpreis",
            ""
          ],
          [
            "d",
            "Sättigungsmenge",
            ""
          ],
          [
            "d",
            "Nachfragekurve",
            "Sie fällt von links oben nach rechts unten. Die Marktnachfrage ergibt sich, indem man die Nachfragemengen aller Käufer zu jedem Preis addiert."
          ],
          [
            "svg",
            "nachfrage"
          ]
        ],
        "kurz": "Je niedriger der Preis, desto höher die nachgefragte Menge: Die Nachfragekurve fällt."
      },
      {
        "t": "Bewegen oder verschieben? (die wichtigste Unterscheidung)",
        "b": [
          [
            "x",
            "Hier passieren in der Klausur die meisten Fehler:<br>• <b>Ändert sich der Preis des Gutes selbst</b>, bewegt man sich nur <b>entlang</b> der Kurve.<br>• <b>Ändert sich etwas anderes</b>, <b>verschiebt</b> sich die ganze Kurve."
          ],
          [
            "x",
            "Andere Einflussfaktoren sind: Einkommen, Präferenzen, Bevölkerungsgröße und -struktur, Werbung, Erwartungen (wer sinkende Preise erwartet, fragt heute weniger nach) und Preise verwandter Güter."
          ],
          [
            "x",
            "Eselsbrücke: <b>Rechtsverschiebung</b> = bei jedem Preis mehr Menge. <b>Linksverschiebung</b> = bei jedem Preis weniger."
          ],
          [
            "svg",
            "verschiebung"
          ],
          [
            "svg",
            "nachfrage_beide"
          ],
          [
            "x",
            "Bei verwandten Gütern gibt es zwei Fälle:"
          ],
          [
            "d",
            "Substitutionsgüter",
            "Beispiel aus dem Skript: Wird konventionelle Milch teurer, steigt die Nachfrage nach Bio-Milch, deren Kurve wandert nach rechts."
          ],
          [
            "d",
            "Komplementärgüter",
            "Beispiel aus dem Skript: Werden Cornflakes teurer, sinkt die Nachfrage nach Milch, deren Kurve wandert nach links."
          ],
          [
            "alltag",
            "Substitute sind wie Cola und eine andere Cola-Marke: das eine ersetzt das andere. Komplemente sind wie Drucker und Druckerpatronen: das eine braucht das andere."
          ]
        ],
        "kurz": "Eigener Preis ändert sich → Bewegung entlang der Kurve. Andere Faktoren → Verschiebung."
      },
      {
        "t": "Das Angebot",
        "b": [
          [
            "x",
            "Bei den Verkäufern ist es umgekehrt: Je teurer etwas ist, desto mehr wird angeboten."
          ],
          [
            "d",
            "Gesetz des Angebots",
            ""
          ],
          [
            "d",
            "Angebotskurve",
            "Sie steigt von links unten nach rechts oben."
          ],
          [
            "svg",
            "angebotskurve"
          ],
          [
            "x",
            "Auch hier gilt: Andere Faktoren verschieben die Kurve.<br>• <b>Nach rechts</b>: technischer Fortschritt (z. B. effizientere Melkstände), Markteintritt neuer Anbieter, positive Erwartungen.<br>• <b>Nach links</b>: steigende Löhne und Materialkosten, Missernte, Marktaustritt."
          ],
          [
            "svg",
            "angebot_beide"
          ]
        ],
        "kurz": "Je höher der Preis, desto höher die angebotene Menge: Die Angebotskurve steigt."
      },
      {
        "t": "Das Marktgleichgewicht",
        "b": [
          [
            "x",
            "Zeichnet man beide Kurven in ein Bild, schneiden sie sich:"
          ],
          [
            "d",
            "Marktgleichgewicht",
            "Im Schnittpunkt wird genau so viel gekauft wie verkauft. Der Markt ist geräumt."
          ],
          [
            "svg",
            "gleichgewicht"
          ],
          [
            "x",
            "Was passiert, wenn der Preis nicht stimmt?"
          ],
          [
            "d",
            "Angebotsüberschuss",
            "Wer nicht verkaufen kann, senkt den Preis, und der Preis sinkt zum Gleichgewicht."
          ],
          [
            "d",
            "Nachfrageüberschuss",
            "Die Anbieter weiten ihre Menge aus und erhöhen unter Umständen die Preise, und der Preis steigt zum Gleichgewicht."
          ],
          [
            "d",
            "Marktmechanismus",
            ""
          ],
          [
            "d",
            "Stationärer Zustand",
            "Am Gleichgewicht ändert sich nichts mehr."
          ]
        ],
        "kurz": "Preis über dem Gleichgewicht → Angebotsüberschuss. Preis darunter → Nachfrageüberschuss. Der Marktmechanismus führt zum Gleichgewicht."
      },
      {
        "t": "Die unsichtbare Hand",
        "b": [
          [
            "d",
            "Wettbewerbsmarkt",
            "Die Annahmen dazu: viele Anbieter und Nachfrager (Preisnehmer und Mengenanpasser), homogene Güter, vollständige Information, freier Marktein- und -austritt."
          ],
          [
            "x",
            "Unter diesen Annahmen werden die knappen Ressourcen durch das freie Spiel der Marktkräfte ohne Eingriff von außen effizient verteilt. Dieses Bild der <b>unsichtbaren Hand</b> wird Adam Smith zugeschrieben."
          ],
          [
            "d",
            "Allokation",
            "Allokation heißt: Wohin gehen die knappen Ressourcen?"
          ],
          [
            "d",
            "Pareto-Optimum",
            "Es wird nichts mehr verschwendet: Jede Verbesserung für den einen ginge auf Kosten eines anderen."
          ]
        ],
        "kurz": "Auf dem Wettbewerbsmarkt führt die unsichtbare Hand zu einer effizienten, pareto-optimalen Allokation."
      },
      {
        "t": "Elastizitäten",
        "b": [
          [
            "d",
            "Elastizität",
            "Sie zeigt, wie empfindlich eine Größe auf eine andere reagiert."
          ],
          [
            "d",
            "Preiselastizität der Nachfrage",
            "Beispiel aus dem Skript: Benzin wird 10 % teurer, die Menge sinkt um 5 %: 5 ÷ 10 = 0,5, also preisunelastisch. Pendler müssen trotzdem tanken."
          ],
          [
            "f",
            "Beispiel Benzin",
            [
              [
                "−5 %",
                "+10 %"
              ],
              "−0,5",
              "§→ Betrag 0,5 < 1: preisunelastisch"
            ]
          ],
          [
            "x",
            "Entscheidend für die Elastizität ist die <b>Verfügbarkeit von Substitutionsgütern</b>: Gibt es guten Ersatz (konventionelle statt Bio-Milch), reagieren Käufer stark. Grenzfälle: völlig unelastisch (0) = senkrechte Kurve, völlig elastisch (∞) = waagerechte Kurve."
          ],
          [
            "svg",
            "elastisch"
          ],
          [
            "x",
            "Auf das Einkommen reagieren Güter unterschiedlich:"
          ],
          [
            "d",
            "Normales Gut",
            "Positive Einkommenselastizität. Luxusgüter haben relativ große positive Werte."
          ],
          [
            "d",
            "Inferiores Gut",
            "Negative Einkommenselastizität, Beispiel aus dem Skript: öffentlicher Nahverkehr."
          ],
          [
            "f",
            "Einkommenselastizität der Nachfrage",
            [
              [
                "Änderung der Nachfragemenge (in %)",
                "Einkommensänderung (in %)"
              ]
            ]
          ],
          [
            "d",
            "Kreuzpreiselastizität der Nachfrage",
            "Beispiele aus dem Skript: Butter/Margarine (Substitute, positiv), Autos/Autoreifen (Komplemente, negativ)."
          ],
          [
            "x",
            "Die <b>Preiselastizität des Angebots</b> ist im Normalfall positiv:"
          ],
          [
            "f",
            "Preiselastizität des Angebots",
            [
              [
                "Änderung der Angebotsmenge (in %)",
                "Preisänderung (in %)"
              ]
            ]
          ]
        ],
        "kurz": "Betrag > 1: preiselastisch, < 1: preisunelastisch. Das hängt vor allem von Substitutionsgütern ab."
      },
      {
        "t": "Das Beispiel Skiurlaub",
        "b": [
          [
            "x",
            "Neuschnee: Viele wollen Ski fahren, die Nachfragekurve verschiebt sich nach rechts."
          ],
          [
            "x",
            "In der <b>Nebensaison</b> haben Hotels und Lifte freie Kapazitäten, das Angebot ist <b>elastisch</b>. Der Preis steigt nur leicht, von 450 auf 510 €."
          ],
          [
            "x",
            "In der <b>Hauptsaison</b> ist alles ausgelastet, das Angebot ist <b>unelastisch</b>. Derselbe Nachfrageanstieg treibt den Preis stark nach oben."
          ],
          [
            "svg",
            "winter"
          ],
          [
            "x",
            "Eine Lawinenwarnung sperrt Orte: Übernachtungsmöglichkeiten fallen weg, die <b>Angebotskurve</b> verschiebt sich nach links."
          ],
          [
            "svg",
            "winter_neben"
          ]
        ],
        "kurz": "Elastisches Angebot → Preis steigt kaum. Unelastisches Angebot → Preis steigt stark."
      }
    ],
    "check": [
      {
        "f": "Der Preis von Äpfeln steigt. Verschiebt sich die Nachfragekurve für Äpfel?",
        "a": "Nein. Man bewegt sich nur entlang der Kurve."
      },
      {
        "f": "Was ist ein Angebotsüberschuss?",
        "a": "Liegt bei einem Preis oberhalb des Gleichgewichtspreises vor: Es gibt mehr Produzenten, die anbieten möchten, als Nachfrager, die die Waren erwerben wollen."
      },
      {
        "f": "Preis +10 %, Menge −20 %. Elastisch oder unelastisch?",
        "a": "20 ÷ 10 = 2, Betrag > 1, also preiselastisch."
      }
    ]
  },
  "karten": [
    {
      "id": "K2-prohibitivpreis",
      "begriff": "Prohibitivpreis",
      "definition": "Preis, bei dem die nachgefragte Menge gleich null ist.",
      "merksatz": "**Preis**, bei dem die **Nachfrage null** ist.",
      "fett": [
        "nachgefragte Menge gleich null"
      ]
    },
    {
      "id": "K2-saettigungsmenge",
      "begriff": "Sättigungsmenge",
      "definition": "Nachgefragte Menge eines Gutes bei einem Preis von null.",
      "merksatz": "**Nachgefragte Menge** bei einem **Preis von null**.",
      "fett": [
        "Nachgefragte Menge",
        "Preis von null"
      ]
    },
    {
      "id": "K2-gesetz-der-nachfrage",
      "begriff": "Gesetz der Nachfrage",
      "definition": "Das Gesetz der Nachfrage besagt, dass unter sonst gleichen Bedingungen (Ceteris-paribus-Annahme) die nachgefragte Menge eines Gutes bei sinkendem Preis steigt und umgekehrt.",
      "merksatz": "Ceteris paribus: **Preis sinkt → nachgefragte Menge steigt** (und umgekehrt)."
    },
    {
      "id": "K2-ceteris-paribus-annahme",
      "begriff": "Ceteris-paribus-Annahme",
      "definition": "Der lateinische Ausdruck „ceteris paribus“ bedeutet sinngemäß „unter sonst gleichen Bedingungen“ und wird in vereinfachten Modellen der Wirklichkeit häufig unterstellt.",
      "merksatz": "„**Unter sonst gleichen Bedingungen**“: Alles andere bleibt konstant.",
      "fett": [
        "unter sonst gleichen Bedingungen",
        "vereinfachten Modellen"
      ]
    },
    {
      "id": "K2-nachfragekurve",
      "begriff": "Nachfragekurve",
      "definition": "Grafische Darstellung des Zusammenhangs zwischen Preisen und nachgefragter Menge eines Gutes auf einem Markt.",
      "merksatz": "**Grafik**: Zusammenhang von **Preis und nachgefragter Menge**.",
      "fett": [
        "Grafische Darstellung",
        "Preisen und nachgefragter Menge"
      ]
    },
    {
      "id": "K2-gesetz-des-angebots",
      "begriff": "Gesetz des Angebots",
      "definition": "Dem Gesetz des Angebots zufolge steigt unter sonst gleichen Bedingungen (Ceteris-paribus-Annahme) die angebotene Menge eines Gutes bei steigendem Preis des Gutes und umgekehrt.",
      "merksatz": "Ceteris paribus: **Preis steigt → angebotene Menge steigt** (und umgekehrt).",
      "fett": [
        "angebotene Menge",
        "bei steigendem Preis",
        "und umgekehrt"
      ]
    },
    {
      "id": "K2-angebotskurve",
      "begriff": "Angebotskurve",
      "definition": "Stellt den Zusammenhang zwischen Preisen und angebotener Menge eines Gutes auf einem Markt grafisch dar.",
      "merksatz": "**Grafik**: Zusammenhang von **Preis und angebotener Menge**.",
      "fett": [
        "Preisen und angebotener Menge",
        "grafisch"
      ]
    },
    {
      "id": "K2-substitutionsgueter",
      "begriff": "Substitutionsgüter",
      "definition": "Zwei Güter, bei denen es anlässlich einer Preiserhöhung des einen Gutes zu einer Zunahme der Nachfrage nach dem anderen Gut kommt, nennt man Substitutionsgüter.",
      "merksatz": "Preis des einen **steigt** → Nachfrage nach dem anderen **steigt**."
    },
    {
      "id": "K2-komplementaergueter",
      "begriff": "Komplementärgüter",
      "definition": "Zwei Güter, bei denen es bei einer Preiserhöhung eines Gutes zu einer Abnahme der Nachfrage nach dem anderen Gut kommt, nennt man Komplementärgüter.",
      "merksatz": "Preis des einen **steigt** → Nachfrage nach dem anderen **sinkt**."
    },
    {
      "id": "K2-marktgleichgewicht",
      "begriff": "Marktgleichgewicht",
      "definition": "Marktsituation, in der die Angebotsmenge der Nachfragemenge entspricht.",
      "merksatz": "**Angebotsmenge = Nachfragemenge**."
    },
    {
      "id": "K2-stationaerer-zustand",
      "begriff": "Stationärer Zustand",
      "definition": "Zustand eines Systems, bei dem ein stabiles Gleichgewicht vorliegt und die einwirkenden Kräfte keine weitere Veränderung bewirken.",
      "merksatz": "**Stabiles Gleichgewicht**: Die Kräfte bewirken **keine Veränderung mehr**.",
      "fett": [
        "stabiles Gleichgewicht",
        "keine weitere Veränderung"
      ]
    },
    {
      "id": "K2-marktmechanismus",
      "begriff": "Marktmechanismus",
      "definition": "Tendenz auf einem (Wettbewerbs-)Markt, dass sich die Preise ändern, bis der Markt geräumt ist.",
      "merksatz": "**Preise ändern sich**, bis der **Markt geräumt** ist.",
      "fett": [
        "Preise ändern",
        "bis der Markt geräumt ist"
      ]
    },
    {
      "id": "K2-wettbewerbsmarkt",
      "begriff": "Wettbewerbsmarkt",
      "definition": "Markt mit sehr vielen Käufern und Verkäufern, wobei der Einzelne den Marktpreis nur geringfügig und nicht zielgerichtet beeinflussen kann.",
      "merksatz": "**Sehr viele Käufer und Verkäufer**, der Einzelne kann den **Preis kaum beeinflussen**.",
      "fett": [
        "sehr vielen Käufern und Verkäufern",
        "nur geringfügig und nicht zielgerichtet"
      ]
    },
    {
      "id": "K2-allokation",
      "begriff": "Allokation",
      "definition": "Zuordnung knapper Ressourcen auf verschiedene Verwendungsmöglichkeiten in einer Volkswirtschaft.",
      "merksatz": "**Zuordnung knapper Ressourcen** auf verschiedene **Verwendungen**.",
      "fett": [
        "Zuordnung knapper Ressourcen",
        "Verwendungsmöglichkeiten"
      ]
    },
    {
      "id": "K2-pareto-optimum",
      "begriff": "Pareto-Optimum",
      "definition": "Situation, in der es nicht möglich ist, eine Person besserzustellen, ohne zugleich eine andere schlechterzustellen.",
      "merksatz": "**Niemand** kann **bessergestellt** werden, **ohne einen anderen schlechterzustellen**."
    },
    {
      "id": "K2-elastizitaet",
      "begriff": "Elastizität",
      "definition": "Zahl, die als Maß der prozentualen Veränderung einer Variablen infolge einer Änderung einer anderen Variablen um ein Prozent dient.",
      "merksatz": "**Prozentuale Änderung** einer Variablen, wenn sich eine andere um **1 %** ändert.",
      "fett": [
        "prozentualen Veränderung einer Variablen",
        "um ein Prozent"
      ]
    },
    {
      "id": "K2-normales-gut",
      "begriff": "Normales Gut",
      "definition": "Gut, von dem absolut mehr konsumiert wird, wenn das Einkommen steigt.",
      "merksatz": "**Einkommen steigt → mehr** Konsum.",
      "fett": [
        "absolut mehr konsumiert",
        "Einkommen steigt"
      ]
    },
    {
      "id": "K2-inferiores-gut",
      "begriff": "Inferiores Gut",
      "definition": "Gut, von dem absolut weniger konsumiert wird, wenn das Einkommen steigt.",
      "merksatz": "**Einkommen steigt → weniger** Konsum."
    },
    {
      "id": "K2-angebotsueberschuss",
      "begriff": "Angebotsüberschuss",
      "definition": "Liegt bei einem Preis oberhalb des Gleichgewichtspreises vor. Zu diesem Preis gibt es mehr Produzenten, die ihre Waren anbieten möchten, als Nachfrager, die die Waren erwerben wollen.",
      "merksatz": "**Preis über dem Gleichgewichtspreis**: **Mehr angeboten als nachgefragt**.",
      "fliesstext": true
    },
    {
      "id": "K2-nachfrageueberschuss",
      "begriff": "Nachfrageüberschuss",
      "definition": "Liegt bei einem Preis unterhalb des Gleichgewichtspreises vor. Die angebotene Menge ist bei diesem Preis zu gering, sodass die Käufer nicht in der Lage sind, die Menge zu kaufen, die sie gerne kaufen möchten.",
      "merksatz": "**Preis unter dem Gleichgewichtspreis**: Käufer wollen **mehr kaufen, als angeboten** wird.",
      "fliesstext": true
    },
    {
      "id": "K2-preiselastizitaet-der-nachfrage",
      "begriff": "Preiselastizität der Nachfrage",
      "definition": "Betrag > 1: preiselastisch, Betrag < 1: preisunelastisch.",
      "fliesstext": true,
      "formel": [
        "Änderung der Nachfragemenge (in %)",
        "Preisänderung (in %)"
      ]
    },
    {
      "id": "K2-kreuzpreiselastizitaet-der-nachfrage",
      "begriff": "Kreuzpreiselastizität der Nachfrage",
      "definition": "Substitute: positiv, Komplemente: negativ.",
      "fliesstext": true,
      "formel": [
        "Änderung der Nachfragemenge nach Gut 1 (in %)",
        "Preisänderung von Gut 2 (in %)"
      ]
    }
  ],
  "pakete": [
    {
      "name": "Nachfrage",
      "karten": [
        "prohibitivpreis",
        "saettigungsmenge",
        "gesetz-der-nachfrage",
        "ceteris-paribus-annahme",
        "nachfragekurve"
      ]
    },
    {
      "name": "Angebot & verwandte Güter",
      "karten": [
        "gesetz-des-angebots",
        "angebotskurve",
        "substitutionsgueter",
        "komplementaergueter"
      ]
    },
    {
      "name": "Marktgleichgewicht",
      "karten": [
        "marktgleichgewicht",
        "angebotsueberschuss",
        "nachfrageueberschuss",
        "stationaerer-zustand"
      ]
    },
    {
      "name": "Wettbewerb & Effizienz",
      "karten": [
        "marktmechanismus",
        "wettbewerbsmarkt",
        "allokation",
        "pareto-optimum"
      ]
    },
    {
      "name": "Elastizitäten",
      "karten": [
        "elastizitaet",
        "preiselastizitaet-der-nachfrage",
        "kreuzpreiselastizitaet-der-nachfrage",
        "normales-gut",
        "inferiores-gut"
      ]
    }
  ],
  "fragen": [
    {
      "id": "L2-01",
      "lektion": 2,
      "thema": "Nachfrage",
      "typ": "mc",
      "frage": "Was besagt das Gesetz der Nachfrage?",
      "optionen": [
        "Ceteris paribus steigt die nachgefragte Menge, wenn der Preis sinkt, und umgekehrt",
        "Ceteris paribus steigt die nachgefragte Menge, wenn der Preis steigt, und umgekehrt",
        "Die nachgefragte Menge ist bei normalen Gütern unabhängig vom Preis des Gutes",
        "Bei steigendem Einkommen sinkt die nachgefragte Menge jedes Gutes automatisch"
      ],
      "richtig": 0,
      "erklaerung": "Preis und nachgefragte Menge hängen negativ zusammen. Die Nachfragekurve hat deshalb eine negative Steigung.",
      "afb": 1
    },
    {
      "id": "L2-02",
      "lektion": 2,
      "thema": "Nachfrage",
      "typ": "mc",
      "frage": "Was ist der Prohibitivpreis eines Gutes?",
      "optionen": [
        "Der Preis, bei dem die nachgefragte Menge gleich null ist",
        "Der Preis, bei dem die nachgefragte Menge maximal ist",
        "Der Preis, bei dem Angebot und Nachfrage übereinstimmen",
        "Der Preis, den der Staat als Höchstpreis festlegen darf"
      ],
      "richtig": 0,
      "erklaerung": "In Ninas Tabelle ist 2 € pro Liter Bio-Milch der Prohibitivpreis: Ab diesem Preis kauft sie keine Bio-Milch mehr.",
      "afb": 1
    },
    {
      "id": "L2-03",
      "lektion": 2,
      "thema": "Nachfrage",
      "typ": "mc",
      "frage": "Was bezeichnet die Sättigungsmenge?",
      "optionen": [
        "Die nachgefragte Menge eines Gutes bei einem Preis von null",
        "Die Menge, bei der der Markt vollständig geräumt ist",
        "Die maximale Menge, die ein Unternehmen produzieren kann",
        "Die Menge, die bei jedem beliebigen Preis nachgefragt wird"
      ],
      "richtig": 0,
      "erklaerung": "In Ninas Beispiel liegt die Sättigungsmenge bei 20 Litern pro Monat. Mehr könnte sie auch geschenkt nicht konsumieren.",
      "afb": 1
    },
    {
      "id": "L2-04",
      "lektion": 2,
      "thema": "Nachfrage",
      "typ": "mc",
      "frage": "Wie ergibt sich die Marktnachfrage?",
      "optionen": [
        "Durch Addition der Nachfragemengen aller Käufer zu jedem gegebenen Preis",
        "Durch Addition der Zahlungsbereitschaften aller Käufer zu jeder Menge",
        "Durch die Nachfragemenge des größten Käufers zum jeweiligen Preis",
        "Durch Subtraktion der angebotenen Menge vom gesamten Verbrauch"
      ],
      "richtig": 0,
      "erklaerung": "Marktnachfrage ist die Summe der Einzelnachfragen. Sie wird grafisch als Nachfragekurve mit Menge Q auf der waagerechten und Preis P auf der senkrechten Achse dargestellt.",
      "afb": 1
    },
    {
      "id": "L2-05",
      "lektion": 2,
      "thema": "Nachfrage",
      "typ": "mc",
      "frage": "Was bewirkt eine Preisänderung des Gutes selbst grafisch?",
      "optionen": [
        "Eine Bewegung entlang der Nachfragekurve",
        "Eine Verschiebung der Nachfragekurve nach rechts",
        "Eine Verschiebung der Nachfragekurve nach links",
        "Eine Drehung der Angebotskurve"
      ],
      "richtig": 0,
      "erklaerung": "Preisänderung = Bewegung entlang der Kurve. Andere Einflussfaktoren (z. B. Einkommen) verschieben die gesamte Kurve.",
      "afb": 2
    },
    {
      "id": "L2-06",
      "lektion": 2,
      "thema": "Nachfrage",
      "typ": "mc",
      "frage": "Was bedeutet die Ceteris-paribus-Annahme?",
      "optionen": [
        "Alle übrigen Einflussfaktoren bleiben gleich",
        "Alle Preise ändern sich im gleichen Verhältnis",
        "Der Markt befindet sich stets im Gleichgewicht",
        "Alle Marktteilnehmer sind vollständig informiert"
      ],
      "richtig": 0,
      "erklaerung": "„Ceteris paribus“ heißt „unter sonst gleichen Bedingungen“. Man betrachtet die Wirkung einer einzelnen Variablen isoliert.",
      "afb": 1
    },
    {
      "id": "L2-07",
      "lektion": 2,
      "thema": "Nachfrage",
      "typ": "mc",
      "frage": "Das Einkommen von Nina steigt (BAföG-Erhöhung). Was passiert bei Bio-Milch (normales Gut) mit der Nachfragekurve?",
      "optionen": [
        "Sie verschiebt sich nach rechts",
        "Sie verschiebt sich nach links",
        "Sie bleibt unverändert, Nina bewegt sich nur entlang der Kurve",
        "Sie wird horizontal"
      ],
      "richtig": 0,
      "erklaerung": "Ein höheres Einkommen erhöht bei jedem gegebenen Preis die Nachfrage. Dies zeigt sich als Rechtsverschiebung.",
      "afb": 2
    },
    {
      "id": "L2-08",
      "lektion": 2,
      "thema": "Nachfrage",
      "typ": "mc",
      "frage": "Welcher Faktor verschiebt die Nachfragekurve eines Gutes NICHT?",
      "optionen": [
        "Der Preis des Gutes selbst",
        "Die Präferenzen der Verbraucher",
        "Werbung der Unternehmen",
        "Die Erwartungen der Konsumenten über künftige Preise"
      ],
      "richtig": 0,
      "erklaerung": "Der Preis des Gutes selbst führt zu einer Bewegung entlang der Kurve. Verschiebungen entstehen durch Einkommen, Präferenzen, Bevölkerung, Werbung, Erwartungen und Preise verwandter Güter.",
      "afb": 2
    },
    {
      "id": "L2-09",
      "lektion": 2,
      "thema": "Nachfrage",
      "typ": "mc",
      "frage": "Verbraucher erwarten künftig sinkende Preise. Wie wirkt sich das auf die aktuelle Nachfrage aus?",
      "optionen": [
        "Die Nachfrage geht zurück (Linksverschiebung der Nachfragekurve)",
        "Die Nachfrage steigt (Rechtsverschiebung der Nachfragekurve)",
        "Das Angebot steigt (Rechtsverschiebung der Angebotskurve)",
        "Die Nachfrage steigt entlang der Kurve (Bewegung nach rechts unten)"
      ],
      "richtig": 0,
      "erklaerung": "Wer mit sinkenden Preisen rechnet, wartet ab und fragt heute weniger nach.",
      "afb": 2
    },
    {
      "id": "L2-10",
      "lektion": 2,
      "thema": "Nachfrage",
      "typ": "mc",
      "frage": "Der Preis für Milch aus konventioneller Landwirtschaft steigt. Wie reagiert die Nachfragekurve für Bio-Milch (Substitutionsgut)?",
      "optionen": [
        "Sie verschiebt sich nach rechts",
        "Sie verschiebt sich nach links",
        "Sie bleibt unverändert",
        "Sie dreht sich und wird flacher"
      ],
      "richtig": 0,
      "erklaerung": "Bei Substitutionsgütern führt ein Preisanstieg des einen Gutes zu mehr Nachfrage nach dem anderen.",
      "afb": 2
    },
    {
      "id": "L2-11",
      "lektion": 2,
      "thema": "Nachfrage",
      "typ": "mc",
      "frage": "Cornflakes und Milch sind Komplementärgüter. Der Preis für Cornflakes steigt. Was passiert mit der Nachfragekurve für Milch?",
      "optionen": [
        "Sie verschiebt sich nach links",
        "Sie verschiebt sich nach rechts",
        "Sie bleibt unverändert",
        "Es ändert sich nur die Angebotskurve"
      ],
      "richtig": 0,
      "erklaerung": "Bei Komplementärgütern sinkt bei einer Preiserhöhung des einen Gutes die Nachfrage nach dem anderen.",
      "afb": 2
    },
    {
      "id": "L2-12",
      "lektion": 2,
      "thema": "Angebot",
      "typ": "mc",
      "frage": "Was besagt das Gesetz des Angebots?",
      "optionen": [
        "Ceteris paribus steigt die angebotene Menge, wenn der Preis steigt",
        "Ceteris paribus sinkt die angebotene Menge, wenn der Preis steigt",
        "Die angebotene Menge ist unabhängig vom Preis des jeweiligen Gutes",
        "Die angebotene Menge steigt immer dann, wenn die Nachfrage sinkt"
      ],
      "richtig": 0,
      "erklaerung": "Preis und Angebotsmenge hängen positiv zusammen. Die Angebotskurve hat deshalb eine positive Steigung.",
      "afb": 1
    },
    {
      "id": "L2-13",
      "lektion": 2,
      "thema": "Angebot",
      "typ": "mc",
      "frage": "Welcher Faktor führt zu einer Rechtsverschiebung der Angebotskurve?",
      "optionen": [
        "Technischer Fortschritt, z. B. effizientere Melkstände",
        "Steigende Löhne sowie höhere Futter- und Materialkosten",
        "Eine Missernte, die das verfügbare Futter verknappt",
        "Der Austritt mehrerer Milchbauern aus dem Markt"
      ],
      "richtig": 0,
      "erklaerung": "Rechtsverschiebung (mehr Angebot): technischer Fortschritt, Markteintritt, positive Erwartungen. Linksverschiebung: Kostensteigerung, Missernte, Marktaustritt.",
      "afb": 2
    },
    {
      "id": "L2-14",
      "lektion": 2,
      "thema": "Angebot",
      "typ": "mc",
      "frage": "Die Löhne der Beschäftigten steigen deutlich. Was passiert mit der Angebotskurve?",
      "optionen": [
        "Sie verschiebt sich nach links",
        "Sie verschiebt sich nach rechts",
        "Die Nachfragekurve verschiebt sich nach links",
        "Es gibt eine Bewegung entlang der Angebotskurve"
      ],
      "richtig": 0,
      "erklaerung": "Höhere Faktorpreise verteuern die Produktion, Produzenten reduzieren die Ausbringungsmenge oder scheiden aus dem Markt aus.",
      "afb": 2
    },
    {
      "id": "L2-15",
      "lektion": 2,
      "thema": "Angebot",
      "typ": "mc",
      "frage": "Was bewirkt der Eintritt neuer Anbieter in einen Markt?",
      "optionen": [
        "Eine Rechtsverschiebung der Angebotskurve",
        "Eine Linksverschiebung der Angebotskurve",
        "Eine Rechtsverschiebung der Nachfragekurve",
        "Keine Veränderung, da Anbieter Preisnehmer sind"
      ],
      "richtig": 0,
      "erklaerung": "Die Anzahl der Anbieter beeinflusst das Marktangebot. Ein Eintritt erhöht es, ein Austritt verringert es.",
      "afb": 2
    },
    {
      "id": "L2-16",
      "lektion": 2,
      "thema": "Marktgleichgewicht",
      "typ": "mc",
      "frage": "Was ist das Marktgleichgewicht?",
      "optionen": [
        "Der Schnittpunkt von Angebots- und Nachfragekurve, an dem beide Mengen übereinstimmen",
        "Der Punkt, an dem der Preis null ist und die Nachfrage ihre Sättigungsmenge erreicht",
        "Der Punkt, an dem die Nachfrage maximal ist und alle Käufer vollständig versorgt sind",
        "Der Preis, den der Staat festlegt, damit Anbieter und Käufer zufrieden sind"
      ],
      "richtig": 0,
      "erklaerung": "Im Gleichgewicht ist der Markt geräumt: kein Angebots- und kein Nachfrageüberschuss. Preis und Menge heißen Gleichgewichtspreis und -menge.",
      "afb": 1
    },
    {
      "id": "L2-17",
      "lektion": 2,
      "thema": "Marktgleichgewicht",
      "typ": "mc",
      "frage": "Der Marktpreis liegt oberhalb des Gleichgewichtspreises. Was passiert?",
      "optionen": [
        "Es entsteht ein Angebotsüberschuss, und der Preis sinkt tendenziell",
        "Es entsteht ein Nachfrageüberschuss, und der Preis steigt tendenziell",
        "Es entsteht ein Angebotsüberschuss, und der Preis steigt tendenziell",
        "Der Markt ist geräumt, und Preis und Menge bleiben unverändert"
      ],
      "richtig": 0,
      "erklaerung": "Bei zu hohem Preis wollen mehr Produzenten anbieten, als Käufer kaufen wollen. Anbieter senken die Preise, bis das Gleichgewicht erreicht ist.",
      "afb": 2
    },
    {
      "id": "L2-18",
      "lektion": 2,
      "thema": "Marktgleichgewicht",
      "typ": "mc",
      "frage": "Der Marktpreis liegt unterhalb des Gleichgewichtspreises. Was folgt?",
      "optionen": [
        "Ein Nachfrageüberschuss, und der Preis steigt tendenziell",
        "Ein Angebotsüberschuss, und der Preis sinkt tendenziell",
        "Ein Nachfrageüberschuss, und der Preis sinkt tendenziell",
        "Der Markt ist geräumt, und der Preis bleibt konstant"
      ],
      "richtig": 0,
      "erklaerung": "Zu niedriger Preis: Die angebotene Menge ist zu gering, Käufer können nicht alles kaufen, was sie möchten. Die Preise steigen.",
      "afb": 2
    },
    {
      "id": "L2-19",
      "lektion": 2,
      "thema": "Marktgleichgewicht",
      "typ": "mc",
      "frage": "Was bedeutet „stationärer Zustand“ im Marktgleichgewicht?",
      "optionen": [
        "Die Marktkräfte streben nach keiner Veränderung mehr",
        "Der Preis ist staatlich festgeschrieben und darf sich nicht ändern",
        "Es wird kein Gut mehr gehandelt, weil der Markt gesättigt ist",
        "Das Angebot ist vollständig unelastisch und reagiert nicht mehr"
      ],
      "richtig": 0,
      "erklaerung": "Im stationären Zustand liegt ein stabiles Gleichgewicht vor, bei dem die einwirkenden Kräfte keine weitere Veränderung bewirken.",
      "afb": 2
    },
    {
      "id": "L2-20",
      "lektion": 2,
      "thema": "Wettbewerbsmarkt & Effizienz",
      "typ": "mc",
      "frage": "Welche Annahme gehört NICHT zum Modell des Wettbewerbsmarktes mit vollständiger Konkurrenz?",
      "optionen": [
        "Es bestehen hohe Markteintrittsbarrieren",
        "Viele Anbieter und Nachfrager, jeder mit kleinem Marktanteil",
        "Alle Verkäufer bieten homogene Produkte an",
        "Käufer und Verkäufer sind vollständig informiert"
      ],
      "richtig": 0,
      "erklaerung": "Auf dem Wettbewerbsmarkt herrscht freier Markteintritt und -austritt. Hohe Barrieren würden Marktmacht ermöglichen.",
      "afb": 2
    },
    {
      "id": "L2-21",
      "lektion": 2,
      "thema": "Wettbewerbsmarkt & Effizienz",
      "typ": "mc",
      "frage": "Was bedeutet es, dass Anbieter auf einem Wettbewerbsmarkt Preisnehmer und Mengenanpasser sind?",
      "optionen": [
        "Sie nehmen den Marktpreis als gegeben hin und passen nur ihre Menge an",
        "Sie legen den Preis selbst fest und passen die Menge der Nachfrage an",
        "Sie verhandeln den Preis mit jedem einzelnen Kunden neu aus",
        "Sie richten Preis und Menge nach staatlichen Vorgaben aus"
      ],
      "richtig": 0,
      "erklaerung": "Kein einzelner Marktteilnehmer hat genug Marktmacht, den Preis zu beeinflussen. Bei homogenen Produkten würden Kunden sonst zur Konkurrenz wechseln.",
      "afb": 2
    },
    {
      "id": "L2-22",
      "lektion": 2,
      "thema": "Wettbewerbsmarkt & Effizienz",
      "typ": "mc",
      "frage": "Wann ist eine Allokation pareto-optimal?",
      "optionen": [
        "Wenn niemand besser gestellt werden kann, ohne einen anderen schlechter zu stellen",
        "Wenn alle Akteure gleich viel besitzen und niemand gegenüber anderen benachteiligt ist",
        "Wenn der Staat die Güter nach Bedürftigkeit an die einzelnen Haushalte verteilt hat",
        "Wenn jeder besser gestellt werden kann, ohne dass ein anderer etwas abgeben muss"
      ],
      "richtig": 0,
      "erklaerung": "Das Pareto-Optimum bezeichnet eine Situation, in der es nicht möglich ist, eine Person besserzustellen, ohne zugleich eine andere schlechterzustellen.",
      "afb": 1
    },
    {
      "id": "L2-23",
      "lektion": 2,
      "thema": "Wettbewerbsmarkt & Effizienz",
      "typ": "mc",
      "frage": "Was ist mit der „unsichtbaren Hand des Marktes“ gemeint?",
      "optionen": [
        "Durch freies Wirken der Marktkräfte werden knappe Ressourcen ohne Eingriff effizient verteilt",
        "Der Staat lenkt die Märkte im Verborgenen, sodass die Ressourcen effizient verteilt werden",
        "Preise werden durch geheime Absprachen großer Anbieter bestimmt, nicht durch den Markt",
        "Unternehmen legen Preise gemeinsam fest, damit alle Anbieter einen Gewinn erzielen"
      ],
      "richtig": 0,
      "erklaerung": "Auf einem Wettbewerbsmarkt führen gegenseitig vorteilhafte Tauschgeschäfte zu einer effizienten Allokation. Das Bild wird Adam Smith zugeschrieben.",
      "afb": 2
    },
    {
      "id": "L2-24",
      "lektion": 2,
      "thema": "Wettbewerbsmarkt & Effizienz",
      "typ": "mc",
      "frage": "Was bezeichnet der Begriff Allokation?",
      "optionen": [
        "Die Verteilung knapper Ressourcen auf ihre möglichen Verwendungen",
        "Die Festlegung von Preisen und Mengen durch eine staatliche Stelle",
        "Die Aufteilung der Gewinne eines Unternehmens auf seine Eigentümer",
        "Die Menge, bei der ein Markt geräumt ist und kein Überschuss besteht"
      ],
      "richtig": 0,
      "erklaerung": "Allokation = Verteilung knapper Ressourcen auf mögliche Verwendungen.",
      "afb": 1
    },
    {
      "id": "L2-25",
      "lektion": 2,
      "thema": "Elastizitäten",
      "typ": "mc",
      "frage": "Was misst die Elastizität?",
      "optionen": [
        "Um wie viel Prozent sich eine Variable ändert, wenn sich eine andere um ein Prozent ändert",
        "Um wie viele Euro sich der Preis ändert, wenn sich die Menge um eine Einheit ändert",
        "Die Steigung der Nachfragekurve, gemessen in Mengeneinheiten pro Euro Preisänderung",
        "Die Höhe von Preis und Menge im Marktgleichgewicht nach einer Verschiebung"
      ],
      "richtig": 0,
      "erklaerung": "Die Preiselastizität der Nachfrage ist die prozentuale Änderung der nachgefragten Menge geteilt durch die prozentuale Preisänderung.",
      "afb": 1
    },
    {
      "id": "L2-26",
      "lektion": 2,
      "thema": "Elastizitäten rechnen",
      "kapitel": 2.3,
      "typ": "mc",
      "frage": "Der Preis sinkt um 5 %, die nachgefragte Menge steigt um 10 %. Wie hoch ist die Preiselastizität der Nachfrage (Betrag), und wie ist die Nachfrage einzustufen?",
      "optionen": [
        "2, preiselastisch",
        "0,5, preisunelastisch",
        "2, preisunelastisch",
        "0,5, preiselastisch"
      ],
      "richtig": 0,
      "erklaerung": "10 % / (−5 %) = −2, Betrag 2. Ein Betrag größer als 1 bedeutet: Die Mengenänderung ist prozentual größer als die Preisänderung, die Nachfrage ist elastisch.",
      "afb": 2
    },
    {
      "id": "L2-27",
      "lektion": 2,
      "thema": "Elastizitäten rechnen",
      "kapitel": 2.3,
      "typ": "mc",
      "frage": "Der Benzinpreis steigt um 10 %, die nachgefragte Menge sinkt von 100 auf 95 Liter. Wie hoch ist der Betrag der Preiselastizität, und wie ist die Nachfrage?",
      "optionen": [
        "0,5, preisunelastisch",
        "2, preiselastisch",
        "0,5, preiselastisch",
        "5, preiselastisch"
      ],
      "richtig": 0,
      "erklaerung": "Mengenänderung −5 %, Preisänderung +10 %: |−5 / 10| = 0,5. Kleiner als 1 = preisunelastisch.",
      "afb": 2
    },
    {
      "id": "L2-28",
      "lektion": 2,
      "thema": "Elastizitäten",
      "typ": "mc",
      "frage": "Wovon hängt es vor allem ab, ob die Nachfrage preiselastisch ist?",
      "optionen": [
        "Von verfügbaren Substitutionsgütern",
        "Von der Höhe des Gleichgewichtspreises",
        "Von der Anzahl der Anbieter am Markt",
        "Vom Einkommen und Alter der Verbraucher"
      ],
      "richtig": 0,
      "erklaerung": "Gibt es passende Ersatzgüter (z. B. konventionelle Milch statt Bio-Milch), ist die Nachfrage elastisch. Fehlen sie (z. B. Benzin für Pendler), ist sie eher unelastisch.",
      "afb": 2
    },
    {
      "id": "L2-29",
      "lektion": 2,
      "thema": "Elastizitäten",
      "typ": "mc",
      "frage": "Wie verläuft die Nachfragekurve bei einer völlig unelastischen Nachfrage (Elastizität = 0)? Die Menge steht wie üblich auf der waagerechten, der Preis auf der senkrechten Achse.",
      "optionen": [
        "Senkrecht (vertikal)",
        "Waagerecht (horizontal)",
        "Mit positiver Steigung",
        "Als Winkelzug"
      ],
      "richtig": 0,
      "erklaerung": "Bei vertikaler Nachfragekurve fragen Verbraucher unabhängig vom Preis stets dieselbe Menge nach. Bei völlig elastischer Nachfrage (∞) verläuft sie waagerecht.",
      "afb": 2
    },
    {
      "id": "L2-30",
      "lektion": 2,
      "thema": "Elastizitäten",
      "typ": "mc",
      "frage": "Was sagt eine negative Einkommenselastizität der Nachfrage aus?",
      "optionen": [
        "Es ist ein inferiores Gut: Mit steigendem Einkommen wird weniger nachgefragt",
        "Es ist ein Luxusgut: Mit steigendem Einkommen wird überproportional mehr nachgefragt",
        "Es ist ein Komplementärgut: Es wird nur zusammen mit einem anderen Gut nachgefragt",
        "Es ist ein normales Gut: Mit steigendem Einkommen wird etwas mehr nachgefragt"
      ],
      "richtig": 0,
      "erklaerung": "Normale Güter haben positive Einkommenselastizität. Inferiore Güter (z. B. öffentlicher Nahverkehr) haben negative. Luxusgüter haben relativ große positive Werte.",
      "afb": 2
    },
    {
      "id": "L2-31",
      "lektion": 2,
      "thema": "Elastizitäten",
      "typ": "mc",
      "frage": "Welches Vorzeichen hat die Kreuzpreiselastizität bei Substitutionsgütern, welches bei Komplementärgütern?",
      "optionen": [
        "Substitute: positiv, Komplemente: negativ",
        "Substitute: negativ, Komplemente: positiv",
        "Substitute: positiv, Komplemente: positiv",
        "Substitute: negativ, Komplemente: negativ"
      ],
      "richtig": 0,
      "erklaerung": "Butter/Margarine (Substitute): Steigt der Butterpreis, steigt die Nachfrage nach Margarine, also positiv. Autos/Autoreifen (Komplemente): negativ.",
      "afb": 2
    },
    {
      "id": "L2-32",
      "lektion": 2,
      "thema": "Elastizitäten rechnen",
      "kapitel": 2.3,
      "typ": "mc",
      "frage": "Bei einem Preisanstieg von 5 % nimmt die angebotene Menge um 10 % zu. Wie hoch ist die Preiselastizität des Angebots?",
      "optionen": [
        "2",
        "0,5",
        "−2",
        "5"
      ],
      "richtig": 0,
      "erklaerung": "10 % / 5 % = 2. Die Preiselastizität des Angebots ist im Normalfall positiv.",
      "afb": 2
    },
    {
      "id": "L2-33",
      "lektion": 2,
      "thema": "Anwendung: Winterurlaub",
      "typ": "mc",
      "frage": "Skiurlaub in der Nebensaison: Wegen Neuschnee verschiebt sich die Nachfragekurve nach rechts. Warum steigt der Preis nur von 450 auf 510 Euro?",
      "optionen": [
        "Weil das Angebot relativ elastisch ist: Hotels und Lifte haben freie Kapazitäten",
        "Weil die Nachfrage völlig unelastisch ist und kaum auf den Preis reagiert",
        "Weil der Staat die Übernachtungspreise in der Nebensaison begrenzt",
        "Weil das Angebot unelastisch ist: Hotels und Lifte sind bereits ausgelastet"
      ],
      "richtig": 0,
      "erklaerung": "Bei elastischem Angebot kann die Menge leicht ausgeweitet werden. In der Hauptsaison ist das Angebot dagegen unelastisch, sodass derselbe Nachfrageanstieg einen deutlich stärkeren Preisanstieg auslöst.",
      "afb": 3
    },
    {
      "id": "L2-34",
      "lektion": 2,
      "thema": "Anwendung: Winterurlaub",
      "typ": "mc",
      "frage": "Im Skiurlaub-Beispiel führt eine Lawinenwarnung zu Ortssperrungen. Wie wirkt sich das auf die Kurven aus?",
      "optionen": [
        "Die Angebotskurve verschiebt sich nach links",
        "Die Angebotskurve verschiebt sich nach rechts",
        "Die Nachfragekurve verschiebt sich nach links",
        "Es gibt keine Verschiebung, nur eine Bewegung entlang der Nachfragekurve"
      ],
      "richtig": 0,
      "erklaerung": "Entfallene Übernachtungsmöglichkeiten verringern das Angebot. Zusammen mit dem Nachfrageanstieg stieg der Preis auf 550 Euro, die Zahl der Skiurlauber auf 290.000.",
      "afb": 3
    },
    {
      "id": "L2-35",
      "lektion": 2,
      "thema": "Marktgleichgewicht",
      "typ": "offen",
      "frage": "Erläutern Sie, wie sich auf einem Wettbewerbsmarkt das Marktgleichgewicht einstellt, wenn der Preis zu hoch bzw. zu niedrig ist.",
      "stichworte": [
        "Gleichgewicht = Schnittpunkt Angebot/Nachfrage",
        "Preis zu hoch: Angebotsüberschuss, Preise sinken",
        "Preis zu niedrig: Nachfrageüberschuss, Preise steigen",
        "Bewegung entlang der Kurven",
        "Markt geräumt / stationärer Zustand"
      ],
      "musterantwort": "Im Gleichgewicht sind angebotene und nachgefragte Menge gleich (Markträumung). Liegt der Preis darüber, gibt es einen Angebotsüberschuss, Anbieter senken die Preise, das Angebot sinkt und die Nachfrage steigt entlang der Kurven. Liegt er darunter, herrscht Nachfrageüberschuss, die Preise steigen. Am Ende steht der stationäre Zustand ohne Überschuss.",
      "afb": 2,
      "punkte": 4,
      "fett": [
        "angebotene und nachgefragte Menge gleich",
        "Angebotsüberschuss",
        "senken die Preise",
        "Nachfrageüberschuss",
        "die Preise steigen",
        "stationäre Zustand"
      ]
    },
    {
      "id": "L2-36",
      "lektion": 2,
      "thema": "Nachfrage",
      "typ": "offen",
      "frage": "Erklären Sie den Unterschied zwischen einer Bewegung entlang der Nachfragekurve und einer Verschiebung der Nachfragekurve. Nennen Sie Einflussfaktoren.",
      "stichworte": [
        "Preisänderung des Gutes: Bewegung entlang der Kurve",
        "andere Faktoren: Verschiebung der Kurve",
        "Einkommen",
        "Präferenzen / Werbung / Bevölkerung",
        "Erwartungen",
        "Preise verwandter Güter (Substitute, Komplemente)"
      ],
      "musterantwort": "Ändert sich der Preis des Gutes selbst, bewegt man sich entlang der Nachfragekurve (Gesetz der Nachfrage). Verschiebungen entstehen bei jedem gegebenen Preis durch andere Faktoren: Einkommen, Präferenzen, Bevölkerungsgröße und -struktur, Werbung, Erwartungen und Preise verwandter Güter (Substitute und Komplemente).",
      "afb": 2,
      "punkte": 4,
      "fett": [
        "Preis des Gutes selbst",
        "entlang der Nachfragekurve",
        "Verschiebungen",
        "andere Faktoren",
        "Einkommen",
        "Präferenzen",
        "Werbung",
        "Erwartungen",
        "Preise verwandter Güter"
      ]
    },
    {
      "id": "L2-37",
      "lektion": 2,
      "thema": "Wettbewerbsmarkt & Effizienz",
      "typ": "offen",
      "frage": "Nennen Sie die Annahmen eines Wettbewerbsmarktes und erläutern Sie, warum die unsichtbare Hand dort zu einer pareto-optimalen Allokation führt.",
      "stichworte": [
        "viele Anbieter und Nachfrager, Preisnehmer",
        "homogene Güter",
        "vollständige Information",
        "freier Markteintritt und -austritt",
        "Marktgleichgewicht: effiziente Allokation",
        "Pareto-Optimum: niemand besser ohne anderen schlechter"
      ],
      "musterantwort": "Auf dem Wettbewerbsmarkt gibt es viele Anbieter und Nachfrager, die Preisnehmer sind, homogene Güter, vollständige Informationen und freien Marktein- und -austritt. Dann führt der Marktmechanismus zum Gleichgewicht, in dem alle vorteilhaften Tauschgeschäfte durchgeführt werden. Die Ressourcen werden wie von unsichtbarer Hand effizient verteilt: pareto-optimal, da niemand besser gestellt werden kann, ohne einen anderen schlechter zu stellen.",
      "afb": 3,
      "punkte": 6,
      "fett": [
        "viele Anbieter und Nachfrager",
        "Preisnehmer",
        "homogene Güter",
        "vollständige Informationen",
        "freien Marktein- und -austritt",
        "unsichtbarer Hand",
        "pareto-optimal",
        "niemand besser gestellt werden kann, ohne einen anderen schlechter zu stellen"
      ]
    },
    {
      "id": "L2-38",
      "lektion": 2,
      "thema": "Elastizitäten",
      "typ": "offen",
      "frage": "Erläutern Sie die Preiselastizität der Nachfrage (Formel, Interpretation, Einflussfaktor) an einem Beispiel.",
      "stichworte": [
        "Formel: % Mengenänderung / % Preisänderung",
        "Betrag > 1 elastisch, < 1 unelastisch",
        "Substitutionsgüter erhöhen Elastizität",
        "Beispiel (z. B. Bio-Milch elastisch, Benzin unelastisch)"
      ],
      "musterantwort": "Die Preiselastizität der Nachfrage ist die prozentuale Änderung der nachgefragten Menge geteilt durch die prozentuale Preisänderung. Ist der Betrag größer als 1, ist die Nachfrage elastisch, kleiner als 1 unelastisch. Gibt es Substitutionsgüter, ist die Nachfrage elastischer. Beispiel: Bio-Milch lässt sich durch konventionelle Milch ersetzen (elastisch), Benzin für Pendler kaum (unelastisch).",
      "afb": 2,
      "punkte": 4,
      "fett": [
        "prozentuale Änderung der nachgefragten Menge geteilt durch die prozentuale Preisänderung",
        "größer als 1",
        "elastisch",
        "kleiner als 1 unelastisch",
        "Substitutionsgüter"
      ]
    },
    {
      "id": "L2-O1",
      "lektion": 2,
      "thema": "Angebot",
      "frage": "Nennen Sie je zwei Faktoren, die eine Rechts- bzw. Linksverschiebung der Angebotskurve bewirken.",
      "stichworte": [
        "rechts: technischer Fortschritt",
        "rechts: Markteintritt neuer Anbieter / positive Erwartungen",
        "links: steigende Faktorpreise (Löhne, Material)",
        "links: Missernte / Marktaustritt"
      ],
      "musterantwort": "Nach rechts verschiebt sich die Angebotskurve z. B. durch technischen Fortschritt (effizientere Melkstände) oder den Markteintritt neuer Anbieter. Nach links verschiebt sie sich durch steigende Faktorpreise wie Löhne und Materialkosten oder durch eine Missernte bzw. den Austritt von Anbietern.",
      "afb": 1,
      "typ": "offen",
      "punkte": 2,
      "fett": [
        "Nach rechts",
        "technischen Fortschritt",
        "Markteintritt neuer Anbieter",
        "Nach links",
        "steigende Faktorpreise",
        "Missernte",
        "Austritt von Anbietern"
      ]
    },
    {
      "id": "L2-O2",
      "lektion": 2,
      "thema": "Nachfrage",
      "frage": "Erläutern Sie den Unterschied zwischen Substitutions- und Komplementärgütern und beschreiben Sie, wie sich jeweils die Nachfragekurve bei einer Preiserhöhung des anderen Gutes verschiebt.",
      "stichworte": [
        "Substitute: Preis des einen steigt, Nachfrage nach dem anderen steigt",
        "Rechtsverschiebung (z. B. Bio-Milch bei teurer konventioneller Milch)",
        "Komplemente: Preis des einen steigt, Nachfrage nach dem anderen sinkt",
        "Linksverschiebung (z. B. Milch bei teureren Cornflakes)"
      ],
      "musterantwort": "Substitutionsgüter ersetzen einander: Steigt der Preis des einen Gutes, steigt die Nachfrage nach dem anderen, seine Nachfragekurve verschiebt sich nach rechts (konventionelle Milch teurer, mehr Bio-Milch). Komplementärgüter werden gemeinsam genutzt: Steigt der Preis des einen, sinkt die Nachfrage nach dem anderen, die Kurve verschiebt sich nach links (Cornflakes teurer, weniger Milch).",
      "afb": 2,
      "typ": "offen",
      "punkte": 4,
      "fett": [
        "Substitutionsgüter ersetzen einander",
        "steigt die Nachfrage nach dem anderen",
        "nach rechts",
        "Komplementärgüter werden gemeinsam genutzt",
        "sinkt die Nachfrage nach dem anderen",
        "nach links"
      ]
    },
    {
      "id": "L2-O3",
      "lektion": 2,
      "thema": "Elastizitäten rechnen",
      "kapitel": 2.3,
      "frage": "Der Preis eines Gutes steigt um 10 %, die nachgefragte Menge sinkt um 5 %. Berechnen Sie die Preiselastizität der Nachfrage und interpretieren Sie das Ergebnis.",
      "stichworte": [
        "Formel: %-Änderung Menge / %-Änderung Preis",
        "−5 % / 10 % = −0,5, Betrag 0,5",
        "kleiner 1: preisunelastisch",
        "Menge reagiert prozentual schwächer als Preis",
        "kaum Substitute (z. B. Benzin)"
      ],
      "musterantwort": "Die Preiselastizität der Nachfrage ist die prozentuale Mengenänderung geteilt durch die prozentuale Preisänderung: −5 % / 10 % = −0,5, also Betrag 0,5. Da der Betrag kleiner als 1 ist, ist die Nachfrage preisunelastisch: Die Menge reagiert prozentual schwächer als der Preis. Typisch ist das bei Gütern ohne gute Substitute wie Benzin für Pendler.",
      "afb": 2,
      "typ": "offen",
      "punkte": 4,
      "fett": [
        "prozentuale Mengenänderung geteilt durch die prozentuale Preisänderung",
        "Betrag 0,5",
        "kleiner als 1",
        "preisunelastisch",
        "ohne gute Substitute"
      ]
    },
    {
      "id": "L2-O4",
      "lektion": 2,
      "thema": "Elastizitäten",
      "frage": "Erläutern Sie Einkommens- und Kreuzpreiselastizität und welche Güterarten sich daran erkennen lassen.",
      "stichworte": [
        "Einkommenselastizität: Mengenreaktion auf Einkommensänderung",
        "positiv: normales Gut, stark positiv: Luxusgut",
        "negativ: inferiores Gut",
        "Kreuzpreiselastizität: Reaktion auf Preis eines anderen Gutes",
        "positiv: Substitute, negativ: Komplemente"
      ],
      "musterantwort": "Die Einkommenselastizität misst die prozentuale Mengenänderung bei einer Einkommensänderung um 1 %. Ist sie positiv, liegt ein normales Gut vor, bei großen positiven Werten ein Luxusgut, bei negativen ein inferiores Gut. Die Kreuzpreiselastizität misst die Reaktion der Nachfrage nach Gut 1 auf eine Preisänderung von Gut 2: positiv bei Substituten (Butter/Margarine), negativ bei Komplementen (Autos/Reifen).",
      "afb": 2,
      "typ": "offen",
      "punkte": 4,
      "fett": [
        "Einkommenselastizität",
        "Einkommensänderung",
        "normales Gut",
        "Luxusgut",
        "inferiores Gut",
        "Kreuzpreiselastizität",
        "positiv bei Substituten",
        "negativ bei Komplementen"
      ]
    },
    {
      "id": "L2-O5",
      "lektion": 2,
      "thema": "Anwendung: Winterurlaub",
      "frage": "Neuschnee erhöht die Nachfrage nach Skiurlaub. Erläutern Sie, warum der Preis in der Nebensaison nur leicht, in der Hauptsaison aber stark steigt.",
      "stichworte": [
        "Nachfragekurve verschiebt sich nach rechts",
        "Nebensaison: freie Kapazitäten, Angebot elastisch",
        "Preis steigt nur leicht, Menge steigt deutlich",
        "Hauptsaison: Kapazitäten ausgelastet, Angebot unelastisch",
        "Preis steigt stark, Menge kaum"
      ],
      "musterantwort": "Neuschnee verschiebt die Nachfragekurve nach rechts. In der Nebensaison haben Hotels und Lifte freie Kapazitäten, das Angebot ist elastisch. Die Menge kann leicht ausgeweitet werden, der Preis steigt nur wenig (450 auf 510 €). In der Hauptsaison sind die Kapazitäten ausgelastet, das Angebot ist unelastisch, derselbe Nachfrageanstieg führt zu einem starken Preisanstieg.",
      "afb": 3,
      "typ": "offen",
      "punkte": 6,
      "fett": [
        "Nachfragekurve nach rechts",
        "Nebensaison",
        "freie Kapazitäten",
        "Angebot ist elastisch",
        "Preis steigt nur wenig",
        "Hauptsaison",
        "Kapazitäten ausgelastet",
        "Angebot ist unelastisch",
        "starken Preisanstieg"
      ]
    },
    {
      "id": "E2-01",
      "lektion": 2,
      "thema": "Folienfragen „Einfach erklären“",
      "typ": "ee",
      "frage": "Beschreiben Sie Nachfrageüberschuss und Angebotsüberschuss. Wie entstehen diese?",
      "stichworte": [
        "Angebotsüberschuss: Preis oberhalb des Gleichgewichtspreises, mehr Anbieter als Nachfrager",
        "Nachfrageüberschuss: Preis unterhalb des Gleichgewichtspreises, angebotene Menge zu gering",
        "entstehen durch Abweichung vom Gleichgewichtspreis",
        "Abbau Angebotsüberschuss: Preissenkungen, Nachfrage steigt",
        "Abbau Nachfrageüberschuss: Menge/Preise steigen, Nachfrage sinkt"
      ],
      "musterantwort": "Angebotsüberschuss: Liegt bei einem Preis oberhalb des Gleichgewichtspreises vor. Zu diesem Preis gibt es mehr Produzenten, die ihre Waren anbieten möchten, als Nachfrager, die die Waren erwerben wollen.\nNachfrageüberschuss: Liegt bei einem Preis unterhalb des Gleichgewichtspreises vor. Die angebotene Menge ist bei diesem Preis zu gering, sodass die Käufer nicht in der Lage sind, die Menge zu kaufen, die sie gerne kaufen möchten.\nWie entstehen Nachfrageüberschuss und Angebotsüberschuss? Immer dann, wenn der Preis vom Gleichgewichtspreis abweicht. Im Marktgleichgewicht (Angebotsmenge = Nachfragemenge) ist der Markt geräumt, es gibt weder Nachfrage- noch Angebotsüberschuss.\nWie werden sie abgebaut? (Bewegung entlang der Kurven) Angebotsüberschuss: Anbieter, die ihre Güter nicht verkaufen können, sind zu Preissenkungen bereit → das Angebot geht zurück, und nach dem Gesetz der Nachfrage fragen Nachfrager mehr nach → neues Gleichgewicht.\nNachfrageüberschuss: Anbieter weiten ihre Menge aus und erhöhen unter Umständen wegen höherer Kosten der Angebotsausweitung die Preise → mit steigenden Preisen reduzieren Nachfrager die nachgefragte Menge → neues Gleichgewicht.",
      "afb": 2,
      "punkte": 6,
      "fett": [
        "Preis oberhalb des Gleichgewichtspreises",
        "mehr Produzenten",
        "Preis unterhalb des Gleichgewichtspreises",
        "angebotene Menge ist bei diesem Preis zu gering",
        "vom Gleichgewichtspreis abweicht",
        "Markt geräumt",
        "Preissenkungen",
        "Nachfrager mehr nach",
        "Anbieter weiten ihre Menge aus",
        "reduzieren Nachfrager die nachgefragte Menge"
      ]
    },
    {
      "id": "L2-S01",
      "lektion": 2,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Der Preis für Butter steigt deutlich. Was passiert ceteris paribus auf dem Markt für Margarine?",
      "optionen": [
        "Die Nachfragekurve für Margarine verschiebt sich nach rechts, Preis und Menge steigen",
        "Die Nachfragekurve für Margarine verschiebt sich nach links, Preis und Menge sinken",
        "Man bewegt sich entlang der Nachfragekurve für Margarine, die Kurve bleibt, wo sie ist",
        "Die Angebotskurve für Margarine verschiebt sich nach rechts, der Preis sinkt"
      ],
      "richtig": 0,
      "erklaerung": "Butter und Margarine sind Substitute. Wird Butter teurer, kaufen mehr Leute Margarine, und zwar bei jedem Margarinepreis. Die Nachfrage nach Margarine verschiebt sich also nach rechts. Im neuen Gleichgewicht sind Preis und Menge höher. Das Angebot an Margarine ändert sich nicht.",
      "afb": 2
    },
    {
      "id": "L2-S02",
      "lektion": 2,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Kinokarten werden deutlich teurer. Was passiert ceteris paribus auf dem Markt für Popcorn im Kino?",
      "optionen": [
        "Die Nachfrage nach Popcorn verschiebt sich nach links, Preis und Menge sinken",
        "Die Nachfrage nach Popcorn verschiebt sich nach rechts, Preis und Menge steigen",
        "Das Angebot an Popcorn verschiebt sich nach links, der Preis steigt",
        "Nichts, denn Popcorn und Kinokarten sind unterschiedliche Güter"
      ],
      "richtig": 0,
      "erklaerung": "Kinokarten und Popcorn sind Komplemente: Man kauft sie zusammen. Gehen weniger Leute ins Kino, wird auch weniger Popcorn gekauft. Die Nachfragekurve für Popcorn verschiebt sich nach links, Preis und Menge sinken. Das Angebot bleibt unverändert.",
      "afb": 2
    },
    {
      "id": "L2-S03",
      "lektion": 2,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Der Benzinpreis steigt und Autofahrer tanken weniger. Wie stellt man das im Diagramm für den Benzinmarkt aus Sicht der Nachfrage dar?",
      "optionen": [
        "Als Bewegung entlang der Nachfragekurve nach links oben",
        "Als Verschiebung der Nachfragekurve nach links",
        "Als Verschiebung der Nachfragekurve nach rechts",
        "Als Drehung der Nachfragekurve um den Prohibitivpreis"
      ],
      "richtig": 0,
      "erklaerung": "Ändert sich der Preis des Gutes selbst, bewegt man sich auf der Kurve. Die Kurve verschiebt sich nur, wenn sich etwas anderes ändert, zum Beispiel Einkommen, Präferenzen oder Preise verwandter Güter.",
      "afb": 1
    },
    {
      "id": "L2-S04",
      "lektion": 2,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Ein später Frost vernichtet einen großen Teil der Orangenernte. Was passiert ceteris paribus auf dem Orangenmarkt?",
      "optionen": [
        "Das Angebot verschiebt sich nach links, der Preis steigt und die Menge sinkt",
        "Die Nachfrage verschiebt sich nach links, Preis und Menge sinken",
        "Das Angebot verschiebt sich nach rechts, der Preis sinkt und die Menge steigt",
        "Man bewegt sich entlang der Angebotskurve nach unten"
      ],
      "richtig": 0,
      "erklaerung": "Eine Missernte ist ein typischer Grund für eine Verschiebung des Angebots nach links: Bei jedem Preis wird weniger angeboten. Im neuen Gleichgewicht ist der Preis höher und die Menge kleiner. Die Nachfragekurve bleibt, wo sie ist.",
      "afb": 2
    },
    {
      "id": "L2-S05",
      "lektion": 2,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Eine neue Abfüllanlage senkt die Produktionskosten der Safthersteller. Was passiert ceteris paribus auf dem Saftmarkt?",
      "optionen": [
        "Das Angebot verschiebt sich nach rechts, der Preis sinkt und die Menge steigt",
        "Das Angebot verschiebt sich nach links, der Preis steigt und die Menge sinkt",
        "Die Nachfrage verschiebt sich nach rechts, Preis und Menge steigen",
        "Es ändert sich nichts, weil Käufer die Anlage nicht sehen"
      ],
      "richtig": 0,
      "erklaerung": "Technischer Fortschritt senkt die Kosten. Dann wird bei jedem Preis mehr angeboten, das Angebot verschiebt sich nach rechts. Der Gleichgewichtspreis sinkt, die Menge steigt.",
      "afb": 2
    },
    {
      "id": "L2-S06",
      "lektion": 2,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Auf dem Fahrradmarkt verschieben sich Angebots- und Nachfragekurve gleichzeitig und gleich stark nach links. Was folgt daraus?",
      "optionen": [
        "Der Preis bleibt gleich, die Menge sinkt",
        "Der Preis steigt, die Menge bleibt gleich",
        "Preis und Menge sinken beide",
        "Der Preis sinkt, die Menge steigt"
      ],
      "richtig": 0,
      "erklaerung": "Beide Kurven rücken um dasselbe Stück nach links. Der neue Schnittpunkt liegt genau links vom alten: gleiche Höhe, also gleicher Preis, aber kleinere Menge. Am besten zeichnest du es dir einmal auf.",
      "afb": 3
    },
    {
      "id": "L2-S07",
      "lektion": 2,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Gleichzeitig steigt die Nachfrage nach Kaffee (Verschiebung nach rechts) und eine Dürre senkt das Angebot (Verschiebung nach links). Was lässt sich ohne Angaben zur Stärke sicher sagen?",
      "optionen": [
        "Der Preis steigt, die Wirkung auf die Menge ist unklar",
        "Die Menge steigt, die Wirkung auf den Preis ist unklar",
        "Preis und Menge steigen beide",
        "Preis und Menge sinken beide"
      ],
      "richtig": 0,
      "erklaerung": "Beide Verschiebungen treiben den Preis nach oben, deshalb steigt er sicher. Bei der Menge ziehen sie in entgegengesetzte Richtungen: Mehr Nachfrage erhöht sie, weniger Angebot senkt sie. Was überwiegt, hängt davon ab, welche Kurve sich stärker verschiebt.",
      "afb": 3
    },
    {
      "id": "L2-S08",
      "lektion": 2,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Mehr Menschen ziehen in eine Stadt (Nachfrage nach Brötchen steigt) und gleichzeitig eröffnen neue Bäckereien (Angebot steigt). Was lässt sich ohne Angaben zur Stärke sicher sagen?",
      "optionen": [
        "Die Menge steigt, die Wirkung auf den Preis ist unklar",
        "Der Preis steigt, die Wirkung auf die Menge ist unklar",
        "Der Preis sinkt, die Menge bleibt gleich",
        "Preis und Menge sinken beide"
      ],
      "richtig": 0,
      "erklaerung": "Beide Kurven verschieben sich nach rechts. Beide Verschiebungen erhöhen die Menge, die steigt also sicher. Beim Preis wirken sie gegeneinander: Mehr Nachfrage hebt ihn, mehr Angebot drückt ihn. Wie er sich ändert, hängt von der Stärke der Verschiebungen ab.",
      "afb": 3
    },
    {
      "id": "L2-S09",
      "lektion": 2,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Viele Käufer erwarten, dass ein neues Smartphone in zwei Monaten deutlich billiger wird. Was passiert heute mit der Nachfrage nach diesem Smartphone?",
      "optionen": [
        "Sie verschiebt sich nach links, weil viele mit dem Kauf warten",
        "Sie verschiebt sich nach rechts, weil viele schnell noch kaufen wollen",
        "Man bewegt sich entlang der Nachfragekurve nach unten",
        "Sie bleibt gleich, weil sich der heutige Preis nicht ändert"
      ],
      "richtig": 0,
      "erklaerung": "Erwartungen verschieben die Kurve. Erwartete Preissenkungen senken die heutige Nachfrage: Wer günstiger kaufen kann, wenn er wartet, wartet. Die Nachfragekurve verschiebt sich nach links, obwohl sich der heutige Preis nicht geändert hat.",
      "afb": 2
    },
    {
      "id": "L2-S10",
      "lektion": 2,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Nach einer Gehaltserhöhung kauft Jonas weniger Billig-Nudeln und mehr Markennudeln. Was sind die Billig-Nudeln für ihn?",
      "optionen": [
        "Ein inferiores Gut mit negativer Einkommenselastizität",
        "Ein normales Gut mit positiver Einkommenselastizität",
        "Ein Komplement zu den Markennudeln",
        "Ein Luxusgut mit hoher Einkommenselastizität"
      ],
      "richtig": 0,
      "erklaerung": "Sinkt der Konsum, wenn das Einkommen steigt, ist das Gut inferior. Die Einkommenselastizität ist dann negativ. Das Skript nennt als Beispiel den öffentlichen Nahverkehr.",
      "afb": 2
    },
    {
      "id": "L2-S11",
      "lektion": 2,
      "thema": "Elastizitäten rechnen",
      "kapitel": 2.3,
      "typ": "mc",
      "frage": "Bustickets werden um 10 % teurer. Daraufhin werden 4 % mehr Leihfahrräder gebucht. Was lässt sich daraus schließen?",
      "optionen": [
        "Die Kreuzpreiselastizität beträgt +0,4, die Güter sind Substitute",
        "Die Kreuzpreiselastizität beträgt −0,4, die Güter sind Komplemente",
        "Die Preiselastizität der Nachfrage nach Bustickets beträgt 0,4",
        "Die Kreuzpreiselastizität beträgt 2,5, die Güter sind Substitute"
      ],
      "richtig": 0,
      "erklaerung": "Kreuzpreiselastizität = %-Änderung der Menge des einen Gutes ÷ %-Änderung des Preises des anderen Gutes = +4 % ÷ +10 % = +0,4. Positiv bedeutet: Substitute. Bei Komplementen wäre sie negativ.",
      "afb": 2
    },
    {
      "id": "L2-S12",
      "lektion": 2,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Für ein lebenswichtiges Medikament gibt es keinen Ersatz. Wie reagiert die Nachfrage auf Preisänderungen? Die Menge steht wie üblich auf der waagerechten, der Preis auf der senkrechten Achse.",
      "optionen": [
        "Sehr unelastisch: Der Betrag der Preiselastizität ist kleiner als 1, die Kurve ist steil",
        "Sehr elastisch: Der Betrag der Preiselastizität ist größer als 1, die Kurve ist flach",
        "Völlig elastisch: Die Nachfragekurve verläuft waagerecht",
        "Die Preiselastizität ist positiv, weil Kranke bei höherem Preis mehr kaufen"
      ],
      "richtig": 0,
      "erklaerung": "Wie elastisch die Nachfrage ist, hängt vor allem davon ab, ob es Substitute gibt. Ohne Ersatz kaufen die Leute fast gleich viel, auch wenn der Preis steigt. Die Nachfrage ist unelastisch, die Kurve steil. Im Extremfall (Elastizität 0) verläuft sie senkrecht.",
      "afb": 2
    },
    {
      "id": "L2-S13",
      "lektion": 2,
      "thema": "Elastizitäten rechnen",
      "kapitel": 2.3,
      "typ": "mc",
      "frage": "Die Preiselastizität der Nachfrage nach Zigaretten beträgt −0,4. Der Staat will den Konsum um 12 % senken. Um wie viel Prozent muss der Preis steigen?",
      "optionen": [
        "Um 30 %",
        "Um 4,8 %",
        "Um 12 %",
        "Um 3 %"
      ],
      "richtig": 0,
      "erklaerung": "Formel umstellen: %-Änderung Preis = %-Änderung Menge ÷ Elastizität = 12 % ÷ 0,4 = 30 %. Wer 12 × 0,4 = 4,8 rechnet, hat multipliziert statt geteilt. Probe: 0,4 × 30 % = 12 %.",
      "afb": 3
    },
    {
      "id": "L2-S14",
      "lektion": 2,
      "thema": "Elastizitäten rechnen",
      "kapitel": 2.3,
      "typ": "mc",
      "frage": "Eine Stunde Parken in der Innenstadt kostet 2,00 €. Die Preiselastizität der Nachfrage beträgt −0,8. Die Stadt will 20 % weniger Autos in der Innenstadt. Welcher Preis ist nötig?",
      "optionen": [
        "2,50 €",
        "2,32 €",
        "2,40 €",
        "1,60 €"
      ],
      "richtig": 0,
      "erklaerung": "Erst die nötige Preisänderung: 20 % ÷ 0,8 = 25 %. Dann den neuen Preis: 2,00 € × 1,25 = 2,50 €. 2,32 € entsteht, wenn man 20 × 0,8 = 16 % rechnet. 2,40 € entsteht, wenn man die Elastizität vergisst.",
      "afb": 3
    },
    {
      "id": "L2-S15",
      "lektion": 2,
      "thema": "Elastizitäten rechnen",
      "kapitel": 2.3,
      "typ": "mc",
      "frage": "Kurzfristig beträgt die Preiselastizität des Angebots an Mietwohnungen 0,2. Die Mieten steigen um 10 %. Die Politik wünscht sich 5 % mehr Wohnungen. Reicht der Mietanstieg?",
      "optionen": [
        "Nein: Das Angebot steigt nur um 2 %, für 5 % müssten die Mieten um 25 % steigen",
        "Ja: Das Angebot steigt um 50 %",
        "Nein: Das Angebot steigt um 2 %, für 5 % müssten die Mieten um 12,5 % steigen",
        "Ja: Das Angebot steigt genau um 5 %"
      ],
      "richtig": 0,
      "erklaerung": "Mengenänderung = Elastizität × Preisänderung = 0,2 × 10 % = 2 %. Das ist weniger als 5 %. Nötig wäre: 5 % ÷ 0,2 = 25 %. Das Angebot ist kurzfristig unelastisch, weil neue Wohnungen nicht so schnell gebaut werden können.",
      "afb": 3
    },
    {
      "id": "L2-S16",
      "lektion": 2,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Ein Veranstalter verlangt 150 € pro Konzertticket. Bei diesem Preis bleiben 2.000 Plätze leer. Wie beschreibt man die Lage?",
      "optionen": [
        "Angebotsüberschuss: Der Preis liegt über dem Gleichgewichtspreis und wird sinken",
        "Nachfrageüberschuss: Der Preis liegt unter dem Gleichgewichtspreis und wird steigen",
        "Marktgleichgewicht: Der Markt ist geräumt",
        "Stationärer Zustand: Es gibt keinen Grund für eine Preisänderung"
      ],
      "richtig": 0,
      "erklaerung": "Es wird mehr angeboten (Plätze) als nachgefragt (verkaufte Tickets). Das ist ein Angebotsüberschuss, der Preis liegt über dem Gleichgewichtspreis. Der Marktmechanismus drückt den Preis nach unten, bis der Markt geräumt ist.",
      "afb": 2
    },
    {
      "id": "L2-S17",
      "lektion": 2,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Tickets für ein Fußballspiel sind in Minuten ausverkauft und werden danach weit über dem Originalpreis weiterverkauft. Wie beschreibt man das?",
      "optionen": [
        "Nachfrageüberschuss: Der Originalpreis lag unter dem Gleichgewichtspreis",
        "Angebotsüberschuss: Der Originalpreis lag über dem Gleichgewichtspreis",
        "Marktgleichgewicht: Alle Tickets wurden verkauft",
        "Das Angebot ist völlig elastisch"
      ],
      "richtig": 0,
      "erklaerung": "Zum Originalpreis wollen mehr Leute Tickets kaufen, als es gibt. Das ist ein Nachfrageüberschuss, der Preis war zu niedrig. Die hohen Preise beim Weiterverkauf zeigen, wo der Preis auf einem freien Markt läge.",
      "afb": 2
    },
    {
      "id": "L2-S18",
      "lektion": 2,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Weil Erdbeeren auf dem Markt teurer geworden sind, ernten Bauern auch die Randflächen ab und bieten mehr an. Wie stellt man das dar?",
      "optionen": [
        "Als Bewegung entlang der Angebotskurve nach rechts oben",
        "Als Verschiebung der Angebotskurve nach rechts",
        "Als Verschiebung der Nachfragekurve nach rechts",
        "Als Verschiebung der Angebotskurve nach links"
      ],
      "richtig": 0,
      "erklaerung": "Die Bauern reagieren auf den Preis des Gutes selbst. Das ist eine Bewegung entlang der Angebotskurve (Gesetz des Angebots). Verschieben würde sich die Kurve nur durch andere Gründe, etwa Kosten, Technik oder Markteintritte.",
      "afb": 2
    },
    {
      "id": "L2-S19",
      "lektion": 2,
      "thema": "Situationen erkennen",
      "typ": "offen",
      "frage": "Der Weltmarktpreis für Kaffeebohnen steigt stark. Nennen Sie zwei konkrete Gründe auf der Angebotsseite, die dazu führen können, und erläutern Sie die Wirkung auf Gleichgewichtspreis und Gleichgewichtsmenge.",
      "stichworte": [
        "Dürre oder Schädlinge in den Anbauländern",
        "steigende Kosten für Löhne, Dünger oder Transport",
        "Angebotskurve verschiebt sich nach links",
        "Preis steigt",
        "Menge sinkt",
        "Nachfrage bleibt unverändert"
      ],
      "musterantwort": "Eine Dürre oder Schädlinge vernichten in den Anbauländern einen Teil der Ernte. Außerdem können steigende Kosten für Löhne, Dünger oder Transport den Anbau verteuern. In beiden Fällen wird bei jedem Preis weniger angeboten: Die Angebotskurve verschiebt sich nach links. Die Nachfrage bleibt unverändert, man bewegt sich auf ihr nach oben. Im neuen Gleichgewicht ist der Preis höher und die Menge kleiner.",
      "afb": 2,
      "punkte": 6,
      "fett": [
        "Dürre",
        "Kosten",
        "nach links",
        "Nachfrage bleibt unverändert",
        "Preis höher",
        "Menge kleiner"
      ]
    },
    {
      "id": "L2-S20",
      "lektion": 2,
      "thema": "Situationen erkennen",
      "typ": "offen",
      "frage": "Kaffeekapseln und Kapselmaschinen werden zusammen genutzt. Die Preise für Kapselmaschinen steigen stark. Erläutern Sie, was ceteris paribus auf dem Markt für Kaffeekapseln mit Nachfrage, Angebot, Preis und Menge passiert.",
      "stichworte": [
        "Komplemente",
        "weniger Kapselmaschinen gekauft",
        "Nachfrage nach Kapseln verschiebt sich nach links",
        "Angebot bleibt unverändert",
        "Preis sinkt",
        "Menge sinkt"
      ],
      "musterantwort": "Kapseln und Kapselmaschinen sind Komplemente. Werden die Maschinen teurer, werden weniger Kapselmaschinen gekauft und damit auch weniger Kapseln gebraucht. Die Nachfrage nach Kapseln verschiebt sich bei jedem Preis nach links. Das Angebot bleibt unverändert. Im neuen Gleichgewicht sinken Preis und Menge der Kapseln.",
      "afb": 2,
      "punkte": 6,
      "fett": [
        "Komplemente",
        "verschiebt sich",
        "nach links",
        "Angebot bleibt unverändert",
        "sinken Preis und Menge"
      ]
    },
    {
      "id": "L2-S21",
      "lektion": 2,
      "thema": "Elastizitäten rechnen",
      "kapitel": 2.3,
      "typ": "offen",
      "frage": "Die Preiselastizität der Stromnachfrage beträgt −0,2. Eine Kilowattstunde kostet 0,40 €. Der Staat will den Stromverbrauch um 6 % senken. Berechnen Sie, um wie viel Prozent und auf welchen Preis der Strompreis steigen muss. Geben Sie den Rechenweg an.",
      "stichworte": [
        "Preiselastizität = %-Änderung Menge / %-Änderung Preis",
        "%-Änderung Preis = %-Änderung Menge / Elastizität",
        "6 % / 0,2 = 30 %",
        "0,40 € × 1,3",
        "0,52 €"
      ],
      "musterantwort": "Preiselastizität = %-Änderung Menge / %-Änderung Preis. Umgestellt: %-Änderung Preis = %-Änderung Menge / Elastizität = 6 % / 0,2 = 30 %. Der Strompreis muss um 30 % steigen. Neuer Preis: 0,40 € × 1,3 = 0,52 € pro Kilowattstunde. Die Nachfrage ist sehr unelastisch, deshalb braucht es einen großen Preisanstieg für einen kleinen Rückgang des Verbrauchs.",
      "afb": 3,
      "punkte": 8,
      "fett": [
        "%-Änderung Preis = %-Änderung Menge / Elastizität",
        "30 %",
        "0,52 €"
      ]
    }
  ],
  "kernbegriffe": [
    {
      "id": "KB2-1",
      "lektion": 2,
      "thema": "Kernbegriffe",
      "typ": "kern",
      "afb": 1,
      "punkte": 2,
      "begriff": "Gesetz der Nachfrage",
      "frage": "Definieren Sie „Gesetz der Nachfrage“.",
      "musterantwort": "Das Gesetz der Nachfrage besagt, dass unter sonst gleichen Bedingungen (Ceteris-paribus-Annahme) die nachgefragte Menge eines Gutes bei sinkendem Preis steigt und umgekehrt.",
      "stichworte": [
        "unter sonst gleichen Bedingungen",
        "Ceteris-paribus",
        "sinkendem Preis steigt"
      ],
      "fett": [
        "unter sonst gleichen Bedingungen",
        "Ceteris-paribus",
        "sinkendem Preis steigt"
      ],
      "erkl": "Je billiger etwas ist, desto mehr wird gekauft, und umgekehrt. „Ceteris paribus“ heißt: Nur der Preis ändert sich, alles andere bleibt gleich. Grafisch: Die Nachfragekurve fällt. Wie stark die Menge reagiert, sagt das Gesetz nicht, das misst die Elastizität.",
      "bsp": "Nina kauft bei 2 € pro Liter keine Bio-Milch mehr (Prohibitivpreis), bei 0 € würde sie 20 Liter nehmen (Sättigungsmenge).",
      "eigen": "",
      "g": "nachfrage",
      "cid": "K2-gesetz-der-nachfrage"
    },
    {
      "id": "KB2-2",
      "lektion": 2,
      "thema": "Kernbegriffe",
      "typ": "kern",
      "afb": 1,
      "punkte": 2,
      "begriff": "Substitutionsgüter",
      "frage": "Definieren Sie „Substitutionsgüter“.",
      "musterantwort": "Zwei Güter, bei denen es anlässlich einer Preiserhöhung des einen Gutes zu einer Zunahme der Nachfrage nach dem anderen Gut kommt, nennt man Substitutionsgüter.",
      "stichworte": [
        "Preiserhöhung des einen Gutes",
        "Zunahme der Nachfrage nach dem anderen Gut"
      ],
      "fett": [
        "Preiserhöhung des einen Gutes",
        "Zunahme der Nachfrage nach dem anderen Gut"
      ],
      "erkl": "Substitute ersetzen einander. Wird das eine teurer, weichen Käufer auf das andere aus: Dessen Nachfragekurve verschiebt sich nach rechts. Die Kreuzpreiselastizität ist positiv.",
      "bsp": "Wird konventionelle Milch teurer, steigt die Nachfrage nach Bio-Milch. Weiteres Beispiel: Butter und Margarine.",
      "eigen": "",
      "g": "verschiebung",
      "cid": "K2-substitutionsgueter"
    },
    {
      "id": "KB2-3",
      "lektion": 2,
      "thema": "Kernbegriffe",
      "typ": "kern",
      "afb": 1,
      "punkte": 2,
      "begriff": "Komplementärgüter",
      "frage": "Definieren Sie „Komplementärgüter“.",
      "musterantwort": "Zwei Güter, bei denen es bei einer Preiserhöhung eines Gutes zu einer Abnahme der Nachfrage nach dem anderen Gut kommt, nennt man Komplementärgüter.",
      "stichworte": [
        "Preiserhöhung eines Gutes",
        "Abnahme der Nachfrage nach dem anderen Gut"
      ],
      "fett": [
        "Preiserhöhung eines Gutes",
        "Abnahme der Nachfrage nach dem anderen Gut"
      ],
      "erkl": "Komplemente werden zusammen genutzt. Wird das eine teurer, wird auch das andere weniger gekauft: Dessen Nachfragekurve verschiebt sich nach links. Die Kreuzpreiselastizität ist negativ.",
      "bsp": "Werden Cornflakes teurer, sinkt die Nachfrage nach Milch. Weiteres Beispiel: Autos und Autoreifen.",
      "eigen": "",
      "g": "verschiebung_links",
      "cid": "K2-komplementaergueter"
    },
    {
      "id": "KB2-4",
      "lektion": 2,
      "thema": "Kernbegriffe",
      "typ": "kern",
      "afb": 1,
      "punkte": 2,
      "begriff": "Marktgleichgewicht",
      "frage": "Definieren Sie „Marktgleichgewicht“.",
      "musterantwort": "Marktsituation, in der die Angebotsmenge der Nachfragemenge entspricht.",
      "stichworte": [
        "Angebotsmenge der Nachfragemenge entspricht"
      ],
      "fett": [
        "Angebotsmenge der Nachfragemenge entspricht"
      ],
      "erkl": "Grafisch der Schnittpunkt von Angebots- und Nachfragekurve. Dort wird genau so viel angeboten wie nachgefragt, der Markt ist geräumt, und es gibt keinen Grund mehr für Preisänderungen (stationärer Zustand).",
      "bsp": "Liegt der Preis darüber, entsteht ein Angebotsüberschuss, liegt er darunter, ein Nachfrageüberschuss. Der Marktmechanismus führt jeweils zurück zum Gleichgewicht.",
      "eigen": "",
      "g": "gleichgewicht",
      "cid": "K2-marktgleichgewicht"
    },
    {
      "id": "KB2-5",
      "lektion": 2,
      "thema": "Kernbegriffe",
      "typ": "kern",
      "afb": 1,
      "punkte": 2,
      "begriff": "Angebotsüberschuss",
      "frage": "Definieren Sie „Angebotsüberschuss“.",
      "musterantwort": "Liegt bei einem Preis oberhalb des Gleichgewichtspreises vor. Zu diesem Preis gibt es mehr Produzenten, die ihre Waren anbieten möchten, als Nachfrager, die die Waren erwerben wollen.",
      "stichworte": [
        "oberhalb des Gleichgewichtspreises",
        "mehr Produzenten",
        "als Nachfrager"
      ],
      "fett": [
        "oberhalb des Gleichgewichtspreises",
        "mehr Produzenten",
        "als Nachfrager"
      ],
      "erkl": "Der Preis ist zu hoch. Anbieter bleiben auf ihrer Ware sitzen und senken die Preise. Dabei geht das Angebot zurück und die Nachfrage steigt, bis das Gleichgewicht erreicht ist.",
      "bsp": "Abbau laut Skript: Anbieter, die nicht verkaufen können, sind zu Preissenkungen bereit; nach dem Gesetz der Nachfrage fragen die Käufer dann mehr nach.",
      "eigen": "",
      "g": "gleichgewicht",
      "cid": "K2-angebotsueberschuss"
    },
    {
      "id": "KB2-6",
      "lektion": 2,
      "thema": "Kernbegriffe",
      "typ": "kern",
      "afb": 1,
      "punkte": 2,
      "begriff": "Nachfrageüberschuss",
      "frage": "Definieren Sie „Nachfrageüberschuss“.",
      "musterantwort": "Liegt bei einem Preis unterhalb des Gleichgewichtspreises vor. Die angebotene Menge ist bei diesem Preis zu gering, sodass die Käufer nicht in der Lage sind, die Menge zu kaufen, die sie gerne kaufen möchten.",
      "stichworte": [
        "unterhalb des Gleichgewichtspreises",
        "angebotene Menge",
        "zu gering"
      ],
      "fett": [
        "unterhalb des Gleichgewichtspreises",
        "angebotene Menge",
        "zu gering"
      ],
      "erkl": "Der Preis ist zu niedrig. Es wollen mehr Leute kaufen, als angeboten wird. Anbieter weiten die Menge aus und erhöhen unter Umständen die Preise, bis das Gleichgewicht erreicht ist.",
      "bsp": "Abbau laut Skript: Mit steigenden Preisen reduzieren die Nachfrager ihre nachgefragte Menge, bis Angebots- und Nachfragemenge übereinstimmen.",
      "eigen": "",
      "g": "gleichgewicht",
      "cid": "K2-nachfrageueberschuss"
    },
    {
      "id": "KB2-7",
      "lektion": 2,
      "thema": "Kernbegriffe",
      "typ": "kern",
      "afb": 1,
      "punkte": 2,
      "begriff": "Pareto-Optimum",
      "frage": "Definieren Sie „Pareto-Optimum“.",
      "musterantwort": "Situation, in der es nicht möglich ist, eine Person besserzustellen, ohne zugleich eine andere schlechterzustellen.",
      "stichworte": [
        "nicht möglich",
        "eine Person besserzustellen",
        "eine andere schlechterzustellen"
      ],
      "fett": [
        "nicht möglich",
        "eine Person besserzustellen",
        "eine andere schlechterzustellen"
      ],
      "erkl": "Es wird nichts mehr verschwendet: Jede Verbesserung für den einen ginge auf Kosten eines anderen. Auf einem Wettbewerbsmarkt führt die „unsichtbare Hand“ zu einer solchen effizienten Allokation.",
      "bsp": "Voraussetzungen des Wettbewerbsmarkts laut Skript: viele Anbieter und Nachfrager (Preisnehmer), homogene Güter, vollständige Information, freier Marktein- und -austritt.",
      "eigen": "",
      "g": "",
      "cid": "K2-pareto-optimum"
    },
    {
      "id": "KB2-8",
      "lektion": 2,
      "thema": "Kernbegriffe",
      "typ": "kern",
      "afb": 1,
      "punkte": 2,
      "begriff": "Preiselastizität der Nachfrage",
      "frage": "Definieren Sie „Preiselastizität der Nachfrage“.",
      "musterantwort": "Formel: Änderung der Nachfragemenge (in %) geteilt durch Preisänderung (in %). Betrag > 1: preiselastisch, Betrag < 1: preisunelastisch.",
      "stichworte": [
        "Änderung der Nachfragemenge (in %)",
        "Preisänderung (in %)",
        "Betrag > 1: preiselastisch",
        "Betrag < 1: preisunelastisch"
      ],
      "fett": [
        "Änderung der Nachfragemenge (in %)",
        "Preisänderung (in %)",
        "Betrag > 1: preiselastisch",
        "Betrag < 1: preisunelastisch"
      ],
      "erkl": "Sie zeigt, wie stark die Käufer auf eine Preisänderung reagieren. Ob die Nachfrage elastisch ist, hängt vor allem davon ab, ob es Substitutionsgüter gibt. Grenzfälle: völlig unelastisch (senkrechte Kurve), völlig elastisch (waagerechte Kurve).",
      "bsp": "Benzin wird 10 % teurer, die Menge sinkt um 5 %: 5 ÷ 10 = 0,5, also preisunelastisch. Pendler müssen trotzdem tanken.",
      "eigen": "",
      "g": "elastisch",
      "cid": "K2-preiselastizitaet-der-nachfrage"
    },
    {
      "id": "KB2-9",
      "lektion": 2,
      "thema": "Kernbegriffe",
      "typ": "kern",
      "afb": 1,
      "punkte": 2,
      "begriff": "Kreuzpreiselastizität der Nachfrage",
      "frage": "Definieren Sie „Kreuzpreiselastizität der Nachfrage“.",
      "musterantwort": "Formel: Änderung der Nachfragemenge nach Gut 1 (in %) geteilt durch Preisänderung von Gut 2 (in %). Substitute: positiv, Komplemente: negativ.",
      "stichworte": [
        "Änderung der Nachfragemenge nach Gut 1 (in %)",
        "Preisänderung von Gut 2 (in %)",
        "Substitute: positiv",
        "Komplemente: negativ"
      ],
      "fett": [
        "Änderung der Nachfragemenge nach Gut 1 (in %)",
        "Preisänderung von Gut 2 (in %)",
        "Substitute: positiv",
        "Komplemente: negativ"
      ],
      "erkl": "Sie misst, wie die Nachfrage nach einem Gut reagiert, wenn sich der Preis eines anderen Gutes ändert. Am Vorzeichen erkennt man, ob die Güter Substitute oder Komplemente sind.",
      "bsp": "Butter und Margarine (Substitute): Steigt der Butterpreis, wird mehr Margarine gekauft, also positiv. Autos und Autoreifen (Komplemente): negativ.",
      "eigen": "",
      "g": "",
      "cid": "K2-kreuzpreiselastizitaet-der-nachfrage"
    },
    {
      "id": "KB2-10",
      "lektion": 2,
      "thema": "Kernbegriffe",
      "typ": "kern",
      "afb": 1,
      "punkte": 2,
      "begriff": "Inferiores Gut",
      "frage": "Definieren Sie „Inferiores Gut“.",
      "musterantwort": "Gut, von dem absolut weniger konsumiert wird, wenn das Einkommen steigt.",
      "stichworte": [
        "absolut weniger konsumiert",
        "Einkommen steigt"
      ],
      "fett": [
        "absolut weniger konsumiert",
        "Einkommen steigt"
      ],
      "erkl": "Bei steigendem Einkommen kauft man davon weniger, weil man auf Besseres umsteigt. Die Einkommenselastizität ist negativ. Gegenstück: normales Gut (positive Einkommenselastizität), bei großen positiven Werten Luxusgut.",
      "bsp": "Der öffentliche Nahverkehr: Mit höherem Einkommen steigen manche aufs eigene Auto um. In Lektion 3: Brot vom Supermarkt (statt vom Bäcker).",
      "eigen": "",
      "g": "einkommen",
      "cid": "K2-inferiores-gut"
    }
  ]
});

/* Lektion 4: Unternehmen I: Vollständiger Wettbewerb
   Alle Inhalte dieser Lektion an einem Ort:
   - titel, worum, kapitel, merke: Überblick zur Lektion
   - einfach: der Bereich „Einfach erklärt“ (Abschnitte, Kurz-Check)
   - karten: Karteikarten (Begriff + Definition laut Skript; "merksatz" = gekürzte Fassung mit **fett** markierten Fachwörtern; "fett" = Schlüsselwörter)
   - pakete: Reihenfolge der Kartenpakete (Karten-ids ohne das Präfix "K4-")
   - fragen: Prüfungsfragen (typ "mc" = Multiple Choice, "offen", "ee" = Folienfrage)
   - kernbegriffe: die 10 wichtigsten Begriffe mit Erklärung und Beispiel */
VWL.lektion({
  "nummer": 4,
  "titel": "Unternehmen I: Vollständiger Wettbewerb",
  "worum": "Jetzt wechselst du auf die Seite der Unternehmen. Am Beispiel der Speedfactory für Sportschuhe lernst du, wie ein Unternehmen Arbeit und Kapital kombiniert, wie es die günstigste Kombination findet und wie Durchschnitts- und Grenzkosten zusammenhängen. Am Ende steht die Frage: Wie viel produziert ein Unternehmen auf einem Wettbewerbsmarkt, und wie viel Gewinn bleibt langfristig?",
  "kapitel": [
    {
      "t": "4.1 Produktion",
      "p": [
        "Die <b>Produktionsfunktion</b> gibt an, wie viel Output maximal mit jeder Faktorkombination möglich ist (z. B. 30 Maschinen und 400 Arbeiter → 1 Mio. Paar Schuhe).",
        "Eine <b>Isoquante</b> verbindet alle Kombinationen mit gleichem Output, das Gegenstück zur Indifferenzkurve. Ihre Steigung ist die <b>GRTS</b>: Wie viel Kapital kann man sparen, wenn man eine Arbeitskraft mehr einsetzt? Beispiel: 100 Arbeiter mehr ersetzen 10 Maschinen → GRTS 0,1. Isoquanten sind konvex, weil die GRTS abnimmt.",
        "<b>Abnehmende Grenzerträge:</b> Erhöht man nur einen Faktor, bringt jede weitere Einheit weniger zusätzlichen Output (+200.000, dann nur +150.000 Paar). <b>Skalenerträge</b> betreffen dagegen die Erhöhung <i>aller</i> Faktoren: Verdopplung → mehr als doppelt (zunehmend, z. B. durch Spezialisierung), genau doppelt (konstant) oder weniger (abnehmend)."
      ]
    },
    {
      "t": "4.2 Kosten",
      "p": [
        "Die Faktorwahl ist ein <b>Minimierungsproblem</b>: Der gewünschte Output soll so billig wie möglich entstehen. Die <b>Isokostengerade</b> zeigt alle Kombinationen mit gleichen Gesamtkosten (z. B. 10.000 € je Arbeiter, 100.000 € je Maschine; 500 Arbeiter + 20 Maschinen = 7 Mio. €). Kostenminimum: Tangentialpunkt von Isoquante und <b>niedrigster</b> erreichbarer Isokostengerade. Die Verbindung dieser Punkte ist der <b>Expansionspfad</b>.",
        "<b>Durchschnittskosten</b> = Gesamtkosten ÷ Menge (6 Mio. € ÷ 900.000 Paar ≈ 6,67 €). <b>Grenzkosten</b> = Kosten der nächsten Einheit. Beide Kurven sind u-förmig, und die Grenzkostenkurve schneidet die Durchschnittskostenkurve in deren Minimum. Die Menge mit minimalen Durchschnittskosten heißt <b>effiziente Produktionsmenge</b>."
      ]
    },
    {
      "t": "4.3 Angebot bei vollständiger Konkurrenz",
      "p": [
        "Das Unternehmen ist <b>Preisnehmer</b>, also ist jede weitere Einheit genau den Marktpreis wert: <b>Grenzerlös = Preis</b>. Gewinnmaximum: <b>Grenzkosten = Grenzerlös = Preis</b> (Marginalprinzip). Bäckerbeispiel: Preis 4 €, Grenzkosten 3 € → backen, das bringt 1 € mehr Gewinn.",
        "<b>Gewinn</b> = (Preis − Durchschnittskosten) × Menge. Die Grenzkostenkurve ist die <b>Angebotskurve</b>, soweit sie über der Durchschnittskostenkurve liegt. Liegt der Preis dauerhaft darunter, entstehen Verluste und das Unternehmen scheidet aus.",
        "<b>Langfristig</b> locken Gewinne neue Anbieter an und Verluste vertreiben welche. Am Ende gilt: Preis = Grenzkosten = minimale Durchschnittskosten, <b>Gewinn null</b>."
      ]
    },
    {
      "t": "4.4 Anwendungen",
      "p": [
        "<b>Containerschiffe:</b> Nach dem Square-Cube-Law wächst die Oberfläche (Baukosten) quadratisch, das Volumen (Frachtkapazität) kubisch, das sind Größenvorteile. Größennachteile entstehen beim Be- und Entladen, wenn Häfen zu klein sind.",
        "<b>Löhne in der Sportartikelbranche:</b> Steigen die Löhne von 10.000 auf 30.000 €, dreht sich die Isokostengerade bei 6 Mio. € Budget nach innen. Erreichbar ist nur noch die Isoquante für 550.000 statt 900.000 Paar."
      ]
    }
  ],
  "merke": [
    "Grenzertrag: nur ein Faktor steigt. Skalenertrag: alle Faktoren steigen.",
    "Gewinnmaximum im Wettbewerb: Grenzkosten = Preis.",
    "Langfristig: Gewinn null im Minimum der Durchschnittskosten."
  ],
  "einfach": {
    "satz": "Ein Unternehmen will einen Output zu minimalen Kosten herstellen und die Menge wählen, bei der sein Gewinn am größten ist.",
    "teile": [
      {
        "t": "Worum es geht",
        "b": [
          [
            "x",
            "Jetzt wechseln wir auf die Seite der Unternehmen. Das Skript-Beispiel ist die „Speedfactory“ eines Sportschuhherstellers. Er muss drei Dinge klären:<br>1. Wie viele Maschinen (Kapital) und Arbeitskräfte (Arbeit) setzt er ein?<br>2. Wie gelingt das zu möglichst geringen Kosten?<br>3. Welche Menge maximiert den Gewinn?"
          ],
          [
            "x",
            "Es geht um <b>vollständigen Wettbewerb</b>: Kein Unternehmen kann den Preis beeinflussen."
          ]
        ],
        "kurz": "Produktion → Kosten → Gewinnmaximierung."
      },
      {
        "t": "Produktion: Produktionsfunktion und Isoquante",
        "b": [
          [
            "d",
            "Produktionsfunktion",
            "Beispiel aus dem Skript: 30 Maschinen und 400 Arbeitskräfte ergeben 1 Mio. Paar Schuhe. Kurz: q = F(K, L)."
          ],
          [
            "d",
            "Isoquante",
            "„Iso“ heißt gleich, „Quante“ heißt Menge. Sie ist das Gegenstück zur Indifferenzkurve aus Lektion 3."
          ],
          [
            "d",
            "Grenzrate der technischen Substitution (GRTS)",
            "Sie ist der Betrag der Steigung der Isoquante. Weil sie abnimmt, verlaufen Isoquanten konvex."
          ],
          [
            "f",
            "Beispiel aus dem Skript: GRTS",
            [
              [
                "10 Maschinen weniger",
                "100 Arbeiter mehr"
              ],
              "0,1"
            ]
          ],
          [
            "svg",
            "isoquanten"
          ]
        ],
        "kurz": "Isoquante = alle Faktorkombinationen mit gleichem Output. Ihre Steigung ist die GRTS."
      },
      {
        "t": "Grenzertrag und Skalenertrag (nicht verwechseln!)",
        "b": [
          [
            "d",
            "Grenzertrag",
            "Hier wird nur <b>ein</b> Faktor erhöht, der andere bleibt konstant."
          ],
          [
            "x",
            "Die Produktionsfaktoren weisen <b>abnehmende Grenzerträge</b> auf. Beispiel aus dem Skript bei 30 Maschinen: 100 → 200 Arbeiter bringen +200.000 Paar, 200 → 300 Arbeiter nur noch +150.000 Paar."
          ],
          [
            "d",
            "Skalenertrag",
            "Hier werden <b>alle</b> Faktoren erhöht."
          ],
          [
            "x",
            "Drei Fälle:<br>• <b>konstant</b>: Der Output steigt um denselben Faktor (Skript: 10 Maschinen + 100 Arbeiter → 20 + 200: 300.000 → 600.000 Paar).<br>• <b>zunehmend</b>: Er steigt um mehr als den Faktor (z. B. durch Spezialisierung).<br>• <b>abnehmend</b>: Er steigt um weniger als den Faktor."
          ],
          [
            "alltag",
            "Eine Küche, ein Herd: Der zweite Koch hilft viel, der fünfte steht im Weg (abnehmender Grenzertrag). Eine zweite Küche mit zweitem Team verdoppelt die Menge (konstanter Skalenertrag)."
          ]
        ],
        "kurz": "Grenzertrag: ein Faktor steigt. Skalenertrag: alle Faktoren steigen proportional."
      },
      {
        "t": "Kosten minimieren",
        "b": [
          [
            "x",
            "Die Wahl des Faktoreinsatzes ist ein <b>Minimierungsproblem</b>: Der gewünschte Output soll zu möglichst geringen Kosten entstehen."
          ],
          [
            "x",
            "Skript-Annahme: Ein Arbeiter kostet 10.000 €, eine Maschine 100.000 € pro Jahr (inkl. Finanzierung und Abschreibung). 500 Arbeiter + 20 Maschinen = 7 Mio. €."
          ],
          [
            "d",
            "Abschreibung",
            "Eine Maschine wird einmal bezahlt, aber viele Jahre genutzt."
          ],
          [
            "d",
            "Isokostengerade",
            "Sie ist das Gegenstück zur Budgetgeraden aus Lektion 3."
          ],
          [
            "x",
            "Kostenminimal ist der Tangentialpunkt von Isoquante und <b>am tiefsten liegender</b> erreichbarer Isokostengerade."
          ],
          [
            "svg",
            "isoquante"
          ],
          [
            "d",
            "Expansionspfad",
            "Er verbindet die kostenminimalen Punkte für verschiedene Outputmengen."
          ],
          [
            "svg",
            "expansion"
          ]
        ],
        "kurz": "Kostenminimum: Isoquante berührt die niedrigste erreichbare Isokostengerade."
      },
      {
        "t": "Durchschnittskosten und Grenzkosten",
        "b": [
          [
            "d",
            "Durchschnittskosten",
            "Was kostet ein Stück im Schnitt?"
          ],
          [
            "f",
            "Beispiel aus dem Skript",
            [
              [
                "6.000.000 €",
                "900.000 Paar"
              ],
              "≈ 6,67 € pro Paar"
            ]
          ],
          [
            "svg",
            "gesamtkosten"
          ],
          [
            "d",
            "Grenzkosten",
            "Was kostet das nächste Stück zusätzlich?"
          ],
          [
            "x",
            "Beide Kurven verlaufen in der Regel <b>u-förmig</b>. Die Grenzkostenkurve schneidet die Durchschnittskostenkurve in deren <b>Minimum</b>."
          ],
          [
            "svg",
            "kosten"
          ],
          [
            "d",
            "Effiziente Produktionsmenge",
            "Sie liegt im tiefsten Punkt der Durchschnittskostenkurve."
          ]
        ],
        "kurz": "Grenzkosten schneiden die Durchschnittskosten in deren Minimum = effiziente Produktionsmenge."
      },
      {
        "t": "Gewinnmaximierung bei vollständiger Konkurrenz",
        "b": [
          [
            "d",
            "Preisnehmer",
            ""
          ],
          [
            "d",
            "Grenzerlös",
            "Weil der Preisnehmer jede weitere Einheit zum Marktpreis verkauft, gilt hier: Grenzerlös = Marktpreis."
          ],
          [
            "d",
            "Marginalprinzip",
            "Entscheidend ist immer, was die nächste Einheit zusätzlich bringt und kostet."
          ],
          [
            "x",
            "Regel für das Gewinnmaximum: <b>Grenzkosten = Grenzerlös (= Marktpreis)</b>. Beispiel aus dem Skript: Ein Brot bringt 4 €, das nächste kostet 3 € → backen, das bringt 1 € zusätzlichen Gewinn."
          ],
          [
            "svg",
            "gewinnmax"
          ],
          [
            "x",
            "<b>Gesamtgewinn</b> = (Marktpreis − Durchschnittskosten) × gewinnmaximierende Menge."
          ],
          [
            "svg",
            "gewinn"
          ],
          [
            "x",
            "Ändert sich der Marktpreis, passt das Unternehmen seine Menge entlang der Grenzkostenkurve an. Deshalb gilt: Die <b>individuelle Angebotskurve</b> entspricht der Grenzkostenkurve, sofern sie oberhalb der Durchschnittskostenkurve verläuft. Liegt der Preis darunter, entsteht ein Verlust und das Unternehmen scheidet langfristig aus."
          ],
          [
            "svg",
            "angebot_gk"
          ],
          [
            "svg",
            "verlust"
          ],
          [
            "x",
            "<b>Langfristig</b>: Gewinne locken neue Anbieter an (Preis sinkt), Verluste führen zu Marktaustritten (Preis steigt). Am Ende liegt der Schnittpunkt von Marktpreis und Grenzkostenkurve im Minimum der Durchschnittskostenkurve, der Gewinn ist null, und alle Kosten sind gedeckt."
          ],
          [
            "svg",
            "nullgewinn"
          ]
        ],
        "kurz": "Gewinnmaximum: Grenzkosten = Marktpreis. Langfristig: Gewinn null bei minimalen Durchschnittskosten."
      },
      {
        "t": "Anwendungen: Containerschiffe und Löhne",
        "b": [
          [
            "d",
            "Square-Cube-Law",
            "Die Baukosten eines Schiffs hängen an der Oberfläche (quadratisch), die Frachtkapazität am Volumen (kubisch)."
          ],
          [
            "d",
            "Größenvorteile",
            "Deshalb lohnen sich größere Schiffe: 1950er 21.000 m³, 2013 schon 366.000 m³."
          ],
          [
            "d",
            "Größennachteile",
            "Bei Containerschiffen z. B. beim Be- und Entladen, wenn Häfen zu klein werden."
          ],
          [
            "x",
            "<b>Löhne</b>: Steigen sie von 10.000 auf 30.000 €, dreht sich die Isokostengerade bei 6 Mio. € Budget nach innen. Erreichbar ist nur noch die Isoquante für 550.000 statt 900.000 Paar. Fazit des Skripts: Der Hersteller hat die Produktion wohl auch deshalb nach Ostasien verlagert."
          ],
          [
            "svg",
            "lohn"
          ]
        ],
        "kurz": "Größenvorteile: Kosten steigen unterproportional. Größennachteile: überproportional."
      }
    ],
    "check": [
      {
        "f": "Nur die Zahl der Arbeiter steigt, und jeder neue bringt weniger. Wie heißt das?",
        "a": "Abnehmende Grenzerträge."
      },
      {
        "f": "Gesamtkosten 600 €, Produktionsniveau 100. Wie hoch sind die Durchschnittskosten?",
        "a": "6 €, denn Gesamtkosten geteilt durch Produktionsniveau."
      },
      {
        "f": "Preis 5 €, Grenzkosten des nächsten Stücks 6 €. Produzieren?",
        "a": "Nein, die Grenzkosten liegen über dem Grenzerlös (= Preis)."
      }
    ]
  },
  "karten": [
    {
      "id": "K4-produktionsfunktion",
      "begriff": "Produktionsfunktion",
      "definition": "Funktion, welche die maximale Produktionsmenge wiedergibt, die ein Unternehmen mit jeder angegebenen Kombination von Produktionsfaktoren herstellen kann.",
      "merksatz": "**Maximale Produktionsmenge** für jede **Faktorkombination**.",
      "fett": [
        "maximale Produktionsmenge",
        "Kombination von Produktionsfaktoren"
      ]
    },
    {
      "id": "K4-isoquante",
      "begriff": "Isoquante",
      "definition": "Grafische Darstellung aller möglichen Kombinationen der Produktionsfaktoren, mit denen die gleiche Menge an Output produziert werden kann.",
      "merksatz": "Alle **Faktorkombinationen** mit **gleichem Output**."
    },
    {
      "id": "K4-grenzrate-der-technischen-substitution-grts",
      "begriff": "Grenzrate der technischen Substitution (GRTS)",
      "definition": "Betrag, um den bei gleichem Output die Menge des einen Produktionsfaktors verringert werden kann, wenn eine zusätzliche Einheit des anderen Produktionsfaktors eingesetzt wird.",
      "merksatz": "Wie viel von **Faktor 1** man **einsparen** kann, wenn man **eine Einheit mehr von Faktor 2** einsetzt (gleicher Output).",
      "fett": [
        "bei gleichem Output",
        "verringert",
        "zusätzliche Einheit des anderen Produktionsfaktors"
      ]
    },
    {
      "id": "K4-grenzertrag",
      "begriff": "Grenzertrag",
      "definition": "Zusätzlich erzielter Output bei der Erhöhung eines Produktionsfaktors um eine zusätzliche Einheit („Grenzprodukt“ oder „Grenzertrag“).",
      "merksatz": "**Zusätzlicher Output** durch **eine Einheit mehr** von **einem** Faktor."
    },
    {
      "id": "K4-skalenertrag",
      "begriff": "Skalenertrag",
      "definition": "Rate, mit der sich der Output erhöht, wenn alle Produktionsfaktoren proportional erhöht werden.",
      "merksatz": "Outputzuwachs, wenn **alle Faktoren proportional** erhöht werden."
    },
    {
      "id": "K4-abschreibung",
      "begriff": "Abschreibung",
      "definition": "Buchhalterisches Vorgehen, bei dem einmalige Anschaffungskosten einer Maschine als jährliche, über die Gesamtnutzungsdauer verteilte Kosten betrachtet werden.",
      "merksatz": "**Anschaffungskosten** einer Maschine, **verteilt auf die Nutzungsdauer**.",
      "fett": [
        "einmalige Anschaffungskosten",
        "jährliche",
        "Gesamtnutzungsdauer"
      ]
    },
    {
      "id": "K4-isokostengerade",
      "begriff": "Isokostengerade",
      "definition": "Stellt alle möglichen Kombinationen der Produktionsfaktoren dar, die zu bestimmten Gesamtkosten gekauft werden können.",
      "merksatz": "Alle **Faktorkombinationen** mit **gleichen Gesamtkosten**."
    },
    {
      "id": "K4-expansionspfad",
      "begriff": "Expansionspfad",
      "definition": "Kurve, die durch die Tangentialpunkte der Isoquanten und Isokostengeraden eines Unternehmens verläuft.",
      "merksatz": "Verbindet die **Tangentialpunkte** von **Isoquanten und Isokostengeraden**."
    },
    {
      "id": "K4-durchschnittskosten",
      "begriff": "Durchschnittskosten",
      "definition": "Gesamtkosten des Unternehmens geteilt durch dessen Produktionsniveau.",
      "formel": [
        "Gesamtkosten",
        "Produktionsniveau"
      ],
      "fett": [
        "Gesamtkosten",
        "geteilt durch",
        "Produktionsniveau"
      ]
    },
    {
      "id": "K4-grenzkosten",
      "begriff": "Grenzkosten",
      "definition": "Aus der Produktion einer zusätzlichen Einheit des Outputs resultierender Anstieg der Kosten.",
      "merksatz": "**Kostenanstieg** durch **eine zusätzliche Einheit** Output."
    },
    {
      "id": "K4-groessenvorteile",
      "begriff": "Größenvorteile",
      "definition": "Phänomen, dass die Kosten bei einer Erhöhung des Outputs um einen gewissen Faktor nur unterproportional ansteigen.",
      "merksatz": "Output steigt, Kosten steigen nur **unterproportional**."
    },
    {
      "id": "K4-groessennachteile",
      "begriff": "Größennachteile",
      "definition": "Phänomen, dass die Kosten bei einer Erhöhung des Outputs um einen gewissen Faktor überproportional ansteigen.",
      "merksatz": "Output steigt, Kosten steigen **überproportional**.",
      "fett": [
        "Erhöhung des Outputs",
        "überproportional ansteigen"
      ]
    },
    {
      "id": "K4-preisnehmer",
      "begriff": "Preisnehmer",
      "definition": "Kann ein Anbieter auf einem Wettbewerbsmarkt den Marktpreis nicht beeinflussen, sondern nimmt ihn als gegeben hin und passt lediglich seine eigene Angebotsmenge daran an, so gilt er als Preisnehmer.",
      "merksatz": "Nimmt den **Marktpreis als gegeben** hin und passt **nur die Menge** an."
    },
    {
      "id": "K4-grenzerloes",
      "begriff": "Grenzerlös",
      "definition": "Veränderung des Gesamterlöses durch den Verkauf einer zusätzlichen Produkteinheit.",
      "merksatz": "**Erlösänderung** durch **eine zusätzlich verkaufte Einheit**."
    },
    {
      "id": "K4-marginalprinzip",
      "begriff": "Marginalprinzip",
      "definition": "Grundlegendes methodisches Prinzip des ökonomischen Verhaltens von Wirtschaftssubjekten, nach dem die zusätzlichen marginalen Erträge und Kosten infolge einer Verhaltensänderung entscheidungsrelevant sind.",
      "merksatz": "Entscheidend sind die **zusätzlichen (marginalen) Erträge und Kosten**.",
      "fett": [
        "zusätzlichen marginalen Erträge und Kosten",
        "entscheidungsrelevant"
      ]
    },
    {
      "id": "K4-effiziente-produktionsmenge",
      "begriff": "Effiziente Produktionsmenge",
      "definition": "Produktionsmenge, die zur Minimierung der Durchschnittskosten führt.",
      "merksatz": "Menge mit den **niedrigsten Durchschnittskosten**."
    },
    {
      "id": "K4-square-cube-law",
      "begriff": "Square-Cube-Law",
      "definition": "Physikalische Gesetzmäßigkeit, derzufolge bei Vergrößerung eines Körpers dessen Oberfläche im Quadrat, sein Volumen aber kubisch wächst.",
      "merksatz": "Wird ein Körper größer, wächst die **Oberfläche quadratisch**, das **Volumen kubisch**.",
      "fett": [
        "Oberfläche im Quadrat",
        "Volumen aber kubisch"
      ]
    }
  ],
  "pakete": [
    {
      "name": "Produktion",
      "karten": [
        "produktionsfunktion",
        "isoquante",
        "grenzrate-der-technischen-substitution-grts",
        "grenzertrag",
        "skalenertrag"
      ]
    },
    {
      "name": "Kosten",
      "karten": [
        "abschreibung",
        "isokostengerade",
        "expansionspfad",
        "durchschnittskosten",
        "grenzkosten"
      ]
    },
    {
      "name": "Größenvor- und -nachteile",
      "karten": [
        "groessenvorteile",
        "groessennachteile",
        "square-cube-law"
      ]
    },
    {
      "name": "Gewinnmaximierung",
      "karten": [
        "preisnehmer",
        "grenzerloes",
        "marginalprinzip",
        "effiziente-produktionsmenge"
      ]
    }
  ],
  "fragen": [
    {
      "id": "L4-01",
      "lektion": 4,
      "thema": "Produktionsfunktion & Isoquanten",
      "typ": "mc",
      "frage": "Was beschreibt die Produktionsfunktion?",
      "optionen": [
        "Die höchste Menge, die mit jeder Kombination von Produktionsfaktoren herstellbar ist",
        "Die Kosten, die bei jeder Kombination von Produktionsfaktoren für den Output anfallen",
        "Den Gewinn, den ein Unternehmen bei gegebenem Marktpreis und Faktoreinsatz erzielt",
        "Den Zusammenhang zwischen dem Marktpreis und der angebotenen Menge eines Gutes"
      ],
      "richtig": 0,
      "erklaerung": "Vereinfacht mit Kapital K und Arbeit L: q = F(K, L).",
      "afb": 1
    },
    {
      "id": "L4-03",
      "lektion": 4,
      "thema": "Produktionsfunktion & Isoquanten",
      "typ": "mc",
      "frage": "Was ist eine Isoquante?",
      "optionen": [
        "Alle Faktorkombinationen, mit denen die gleiche Outputmenge hergestellt werden kann",
        "Alle Güterkombinationen, die einem Konsumenten den gleichen Nutzen stiften",
        "Alle Faktorkombinationen, die zu den gleichen Gesamtkosten gekauft werden können",
        "Den Verlauf der Durchschnittskosten bei unterschiedlichen Outputmengen"
      ],
      "richtig": 0,
      "erklaerung": "Isoquante = gleiche Menge. Indifferenzkurve = gleicher Nutzen. Isokostengerade = gleiche Kosten.",
      "afb": 1
    },
    {
      "id": "L4-04",
      "lektion": 4,
      "thema": "Produktionsfunktion & Isoquanten",
      "typ": "mc",
      "frage": "Was ist die Grenzrate der technischen Substitution (GRTS)?",
      "optionen": [
        "Das Austauschverhältnis zweier Faktoren bei gleichem Output (Steigung der Isoquante)",
        "Das Verhältnis der Faktorpreise von Arbeit und Kapital (Steigung der Isokostengerade)",
        "Der zusätzliche Output, der durch eine weitere Einheit eines Faktors entsteht",
        "Das Verhältnis von Gesamtkosten zu Output bei einer bestimmten Faktorkombination"
      ],
      "richtig": 0,
      "erklaerung": "Die GRTS gibt an, um wie viel ein Faktor verringert werden kann, wenn eine zusätzliche Einheit des anderen Faktors eingesetzt wird.",
      "afb": 1
    },
    {
      "id": "L4-05",
      "lektion": 4,
      "thema": "Produktionsfunktion & Isoquanten",
      "typ": "mc",
      "frage": "Beim Output von 750.000 Paar kann bei einer Erhöhung der Arbeit von 200 auf 300 Personen das Kapital von 30 auf 20 Maschinen gesenkt werden. Wie hoch ist die GRTS?",
      "optionen": [
        "0,1",
        "10",
        "0,2",
        "1"
      ],
      "richtig": 0,
      "erklaerung": "GRTS = 10 Maschinen / 100 Arbeitskräfte = 0,1. Beim Wechsel von 100 auf 200 Arbeiter (50 auf 30 Maschinen) beträgt sie 20/100 = 0,2: Die GRTS nimmt ab.",
      "afb": 2
    },
    {
      "id": "L4-06",
      "lektion": 4,
      "thema": "Produktionsfunktion & Isoquanten",
      "typ": "mc",
      "frage": "Warum haben Isoquanten einen konvexen Verlauf?",
      "optionen": [
        "Weil die GRTS abnimmt, je mehr von einem Faktor eingesetzt wird",
        "Weil die Skalenerträge mit steigendem Output immer weiter zunehmen",
        "Weil die Faktorpreise sinken, je mehr von einem Faktor gekauft wird",
        "Weil Kapital und Arbeit vollkommene Komplemente in der Produktion sind"
      ],
      "richtig": 0,
      "erklaerung": "Wird mehr und mehr Arbeit statt Kapital eingesetzt, sinkt die Produktivität der Arbeit (abnehmende Grenzerträge).",
      "afb": 2
    },
    {
      "id": "L4-07",
      "lektion": 4,
      "thema": "Grenzerträge & Skalenerträge",
      "typ": "mc",
      "frage": "Was versteht man unter abnehmenden Grenzerträgen?",
      "optionen": [
        "Der Outputzuwachs je zusätzlicher Faktoreinheit sinkt, wenn der andere Faktor konstant bleibt",
        "Der Output sinkt absolut, sobald alle Produktionsfaktoren gleichzeitig erhöht werden",
        "Die Gesamtkosten steigen mit jeder zusätzlich produzierten Einheit überproportional an",
        "Der Output wächst weniger stark als alle Faktoren, wenn diese proportional erhöht werden"
      ],
      "richtig": 0,
      "erklaerung": "Abnehmende Grenzerträge betreffen die Erhöhung eines einzelnen Faktors. Skalenerträge betreffen die Erhöhung aller Faktoren.",
      "afb": 1
    },
    {
      "id": "L4-08",
      "lektion": 4,
      "thema": "Grenzerträge & Skalenerträge",
      "typ": "mc",
      "frage": "Bei 30 Maschinen steigt der Output von 550.000 (100 Arbeiter) auf 750.000 (200 Arbeiter) und auf 900.000 (300 Arbeiter). Was zeigt das?",
      "optionen": [
        "Abnehmende Grenzerträge der Arbeit",
        "Zunehmende Skalenerträge der Produktion",
        "Konstante Grenzerträge der Arbeit",
        "Zunehmende Grenzerträge des Kapitals"
      ],
      "richtig": 0,
      "erklaerung": "Jede zusätzliche Arbeitskraft bringt bei konstantem Kapital weniger zusätzlichen Output.",
      "afb": 2
    },
    {
      "id": "L4-09",
      "lektion": 4,
      "thema": "Grenzerträge & Skalenerträge",
      "typ": "mc",
      "frage": "Was sind Skalenerträge?",
      "optionen": [
        "Wie stark der Output steigt, wenn alle Faktoren proportional erhöht werden",
        "Wie stark der Output steigt, wenn ein einzelner Faktor erhöht wird",
        "Der Gewinn, den ein Unternehmen je produzierter Outputeinheit erzielt",
        "Die Kosten, die je eingesetzter Faktoreinheit im Durchschnitt anfallen"
      ],
      "richtig": 0,
      "erklaerung": "Man unterscheidet konstante, zunehmende und abnehmende Skalenerträge („returns to scale“).",
      "afb": 1
    },
    {
      "id": "L4-10",
      "lektion": 4,
      "thema": "Grenzerträge & Skalenerträge",
      "typ": "mc",
      "frage": "10 Maschinen und 100 Arbeiter erzeugen 300.000 Paar. Mit 20 Maschinen und 200 Arbeitern sind es 600.000, mit 30 Maschinen und 300 Arbeitern 900.000. Welche Skalenerträge liegen vor?",
      "optionen": [
        "Konstante Skalenerträge",
        "Zunehmende Skalenerträge",
        "Abnehmende Skalenerträge",
        "Abnehmende Grenzerträge"
      ],
      "richtig": 0,
      "erklaerung": "Verdoppelung der Faktoren verdoppelt den Output, Verdreifachung verdreifacht ihn.",
      "afb": 2
    },
    {
      "id": "L4-11",
      "lektion": 4,
      "thema": "Grenzerträge & Skalenerträge",
      "typ": "mc",
      "frage": "Eine Verdopplung aller Faktoren führt zu einer Outputerhöhung um mehr als das Doppelte. Welche Skalenerträge sind das, und was ist eine mögliche Ursache?",
      "optionen": [
        "Zunehmende Skalenerträge, z. B. durch Spezialisierung im Produktionsprozess",
        "Abnehmende Skalenerträge, z. B. durch Koordinationsprobleme im Großbetrieb",
        "Konstante Skalenerträge, z. B. durch gleichbleibende Produktionstechnik",
        "Zunehmende Grenzerträge, z. B. durch die Marktmacht des großen Anbieters"
      ],
      "richtig": 0,
      "erklaerung": "Zunehmende Erträge treten oft bei wachsenden Unternehmen auf (Spezialisierung), abnehmende bei großen Unternehmen (Koordinations- und Kommunikationsprobleme).",
      "afb": 2
    },
    {
      "id": "L4-12",
      "lektion": 4,
      "thema": "Kostenminimierung",
      "typ": "mc",
      "frage": "Warum stellt die Wahl des Faktoreinsatzes ein Minimierungsproblem dar?",
      "optionen": [
        "Weil der gewünschte Output zu möglichst geringen Kosten hergestellt werden soll",
        "Weil das Unternehmen den Output bei gegebenen Kosten möglichst gering halten will",
        "Weil das Unternehmen die Preise seiner Produktionsfaktoren selbst minimieren kann",
        "Weil das Unternehmen den Gewinn pro Stück möglichst gering halten will"
      ],
      "richtig": 0,
      "erklaerung": "Gegeben ist der Output (Isoquante), gesucht ist die kostengünstigste Faktorkombination.",
      "afb": 1
    },
    {
      "id": "L4-13",
      "lektion": 4,
      "thema": "Kostenminimierung",
      "typ": "mc",
      "frage": "Was ist eine Isokostengerade?",
      "optionen": [
        "Alle Faktorkombinationen, die zu bestimmten Gesamtkosten gekauft werden können",
        "Alle Faktorkombinationen, mit denen der gleiche Output hergestellt werden kann",
        "Alle Outputmengen, bei denen ein Unternehmen seinen Gewinn maximiert",
        "Den Verlauf der Grenzkosten bei unterschiedlich hohen Outputmengen"
      ],
      "richtig": 0,
      "erklaerung": "Ihre Steigung spiegelt das Verhältnis der Faktorpreise (Lohn zu Kapitalkosten) wider.",
      "afb": 1
    },
    {
      "id": "L4-14",
      "lektion": 4,
      "thema": "Kostenminimierung",
      "typ": "mc",
      "frage": "Wann ist die Faktorkombination kostenminimal?",
      "optionen": [
        "Im Tangentialpunkt von Isoquante und niedrigster erreichbarer Isokostengerade",
        "Im Schnittpunkt von Isoquante und höchster erreichbarer Isokostengerade",
        "Beim höchstmöglichen Kapitaleinsatz, da Maschinen produktiver sind",
        "Beim größtmöglichen Arbeitseinsatz, da Arbeit billiger als Kapital ist"
      ],
      "richtig": 0,
      "erklaerung": "Im Tangentialpunkt können keine weiteren Kosten durch Substitution eines Faktors gespart werden.",
      "afb": 2
    },
    {
      "id": "L4-15",
      "lektion": 4,
      "thema": "Kostenminimierung",
      "typ": "mc",
      "frage": "Jährliche Lohnkosten 10.000 € je Arbeiter, 100.000 € je Maschine. Wie hoch sind die jährlichen Gesamtkosten bei 500 Arbeitern und 20 Maschinen?",
      "optionen": [
        "7 Mio. €",
        "6 Mio. €",
        "5 Mio. €",
        "9 Mio. €"
      ],
      "richtig": 0,
      "erklaerung": "500 · 10.000 € + 20 · 100.000 € = 5 Mio. + 2 Mio. = 7 Mio. €. Für denselben Output von 900.000 Paar genügen bei 300 Arbeitern und 30 Maschinen nur 6 Mio. €.",
      "afb": 2
    },
    {
      "id": "L4-16",
      "lektion": 4,
      "thema": "Kostenminimierung",
      "typ": "mc",
      "frage": "Was ist der Expansionspfad?",
      "optionen": [
        "Die Kurve durch die Tangentialpunkte von Isoquanten und Isokostengeraden eines Unternehmens",
        "Die Kurve der Durchschnittskosten, die ein Unternehmen bei wachsendem Output durchläuft",
        "Die Linie, die alle gewinnmaximierenden Outputmengen bei verschiedenen Preisen verbindet",
        "Die Isoquante mit dem höchsten Output, den ein Unternehmen technisch erreichen kann"
      ],
      "richtig": 0,
      "erklaerung": "Er verbindet die Kostenminima für verschiedene Produktionsmengen.",
      "afb": 2
    },
    {
      "id": "L4-17",
      "lektion": 4,
      "thema": "Kostenminimierung",
      "typ": "mc",
      "frage": "Was ist eine Abschreibung?",
      "optionen": [
        "Die Verteilung der Anschaffungskosten einer Maschine über ihre Nutzungsdauer",
        "Der Verkauf einer gebrauchten Maschine unter ihrem ursprünglichen Wert",
        "Die Senkung der Lohnkosten durch den Ersatz von Arbeit durch Kapital",
        "Die schrittweise Rückzahlung eines Bankdarlehens für eine Investition"
      ],
      "richtig": 0,
      "erklaerung": "Die Kapitalkosten umfassen Finanzierungskosten (z. B. Zinsen) und die jährliche Abschreibung wegen Verschleiß.",
      "afb": 1
    },
    {
      "id": "L4-18",
      "lektion": 4,
      "thema": "Durchschnitts- & Grenzkosten",
      "typ": "mc",
      "frage": "Die Gesamtkosten betragen 6 Mio. € bei 900.000 Paar Schuhen. Wie hoch sind die Durchschnittskosten (gerundet)?",
      "optionen": [
        "6,67 €",
        "0,15 €",
        "15 €",
        "5,4 €"
      ],
      "richtig": 0,
      "erklaerung": "Durchschnittskosten = Gesamtkosten / Output = 6.000.000 / 900.000 ≈ 6,67 €.",
      "afb": 2
    },
    {
      "id": "L4-19",
      "lektion": 4,
      "thema": "Durchschnitts- & Grenzkosten",
      "typ": "mc",
      "frage": "Was sind Grenzkosten?",
      "optionen": [
        "Die zusätzlichen Kosten der Produktion einer weiteren Einheit Output",
        "Die Gesamtkosten geteilt durch die insgesamt produzierte Menge",
        "Die Kosten, die für die erste produzierte Einheit Output anfallen",
        "Die Fixkosten, die unabhängig von der Produktionsmenge anfallen"
      ],
      "richtig": 0,
      "erklaerung": "Bei linearer Gesamtkostenkurve sind Grenz- und Durchschnittskosten gleich. Das ist ein Spezialfall.",
      "afb": 1
    },
    {
      "id": "L4-20",
      "lektion": 4,
      "thema": "Durchschnitts- & Grenzkosten",
      "typ": "mc",
      "frage": "Gesamtkosten für 3 Paar Sportschuhe: 15 €. Die Grenzkosten für das vierte Paar betragen 3 €. Wie hoch sind die Durchschnittskosten bei 4 Paar?",
      "optionen": [
        "4,50 €",
        "5,00 €",
        "3,00 €",
        "18,00 €"
      ],
      "richtig": 0,
      "erklaerung": "Gesamtkosten 18 € / 4 Paar = 4,50 €. Die Grenzkosten liegen unter den Durchschnittskosten (5 €), deshalb sinken diese.",
      "afb": 2
    },
    {
      "id": "L4-21",
      "lektion": 4,
      "thema": "Durchschnitts- & Grenzkosten",
      "typ": "mc",
      "frage": "Was versteht man unter Größenvorteilen („economies of scale“)?",
      "optionen": [
        "Mit zunehmender Ausbringungsmenge steigen die Kosten unterproportional",
        "Mit zunehmender Ausbringungsmenge steigen die Kosten überproportional",
        "Mit zunehmender Ausbringungsmenge bleiben die Stückkosten konstant",
        "Mit zunehmender Unternehmensgröße steigt der erzielbare Marktpreis"
      ],
      "richtig": 0,
      "erklaerung": "Größennachteile (diseconomies of scale) treten bei überproportional steigenden Kosten auf, z. B. durch Koordinationsprobleme.",
      "afb": 1
    },
    {
      "id": "L4-22",
      "lektion": 4,
      "thema": "Durchschnitts- & Grenzkosten",
      "typ": "mc",
      "frage": "Was besagt das Square-Cube-Law im Zusammenhang mit Containerschiffen?",
      "optionen": [
        "Die Oberfläche wächst quadratisch, das Volumen kubisch, die Kapazität also schneller als die Kosten",
        "Die Kosten wachsen kubisch, die Frachtkapazität nur quadratisch, größere Schiffe sind also teurer",
        "Größere Schiffe haben wegen des höheren Treibstoffverbrauchs stets höhere Grenzkosten je Container",
        "Die Baukosten wachsen proportional zur Schiffsgröße, sodass die Stückkosten konstant bleiben"
      ],
      "richtig": 0,
      "erklaerung": "Baukosten (Stahl) sind proportional zur Oberfläche, die Kapazität zum Volumen. Ab einer gewissen Größe treten aber Größennachteile auf (Häfen, Fahrrinnen).",
      "afb": 2
    },
    {
      "id": "L4-23",
      "lektion": 4,
      "thema": "Durchschnitts- & Grenzkosten",
      "typ": "mc",
      "frage": "Wo schneidet die Grenzkostenkurve die Durchschnittskostenkurve bei U-förmigem Verlauf?",
      "optionen": [
        "Im Minimum der Durchschnittskostenkurve",
        "Im Maximum der Durchschnittskostenkurve",
        "Bei der Menge null",
        "Gar nicht, die beiden Kurven verlaufen parallel"
      ],
      "richtig": 0,
      "erklaerung": "Solange die Durchschnittskosten fallen, liegt die Grenzkostenkurve darunter, wenn sie steigen darüber.",
      "afb": 2
    },
    {
      "id": "L4-24",
      "lektion": 4,
      "thema": "Gewinnmaximierung",
      "typ": "mc",
      "frage": "Warum ist auf einem Wettbewerbsmarkt der Marktpreis gleich dem Grenzerlös?",
      "optionen": [
        "Weil es als Preisnehmer jede weitere Einheit zum selben Marktpreis verkauft",
        "Weil der Grenzerlös auf Wettbewerbsmärkten im Gleichgewicht immer null ist",
        "Weil der Staat den Marktpreis für alle Anbieter einheitlich festlegt",
        "Weil der Preis auf Wettbewerbsmärkten stets den Durchschnittskosten entspricht"
      ],
      "richtig": 0,
      "erklaerung": "Der Grenzerlös ist der zusätzliche Umsatz durch eine weitere Einheit. Er entspricht hier dem konstanten Marktpreis (waagerechte Linie).",
      "afb": 2
    },
    {
      "id": "L4-25",
      "lektion": 4,
      "thema": "Gewinnmaximierung",
      "typ": "mc",
      "frage": "Welche Regel bestimmt die gewinnmaximierende Menge bei vollständiger Konkurrenz?",
      "optionen": [
        "Grenzkosten = Grenzerlös",
        "Durchschnittskosten = Marktpreis",
        "Gesamtkosten = Gesamterlös",
        "Grenzkosten = Durchschnittskosten"
      ],
      "richtig": 0,
      "erklaerung": "Marginalprinzip: Entscheidungsrelevant sind die Grenzerträge und -kosten, nicht die durchschnittlichen.",
      "afb": 1
    },
    {
      "id": "L4-26",
      "lektion": 4,
      "thema": "Gewinnmaximierung",
      "typ": "mc",
      "frage": "Der Marktpreis beträgt 4 €. Der Bäcker hat für ein weiteres Brot Grenzkosten von 3 €. Wie soll er entscheiden?",
      "optionen": [
        "Er soll das Brot backen, da er 1 € zusätzlichen Gewinn erzielt",
        "Er soll es nicht backen, da 1 € Gewinn zu gering ist",
        "Er soll es backen, obwohl er 1 € Verlust macht",
        "Er soll es nicht backen, da 3 € die Fixkosten übersteigen"
      ],
      "richtig": 0,
      "erklaerung": "Er produziert, bis die Grenzkosten 4 € erreichen. Bei Grenzkosten von 5 € entstünde ein Verlust von 1 €.",
      "afb": 2
    },
    {
      "id": "L4-27",
      "lektion": 4,
      "thema": "Gewinnmaximierung",
      "typ": "mc",
      "frage": "Wie berechnet sich der Gesamtgewinn bei vollständiger Konkurrenz?",
      "optionen": [
        "(Marktpreis − Durchschnittskosten) × gewinnmaximierende Menge",
        "Marktpreis × gewinnmaximierende Menge",
        "(Marktpreis − Grenzkosten) × gewinnmaximierende Menge",
        "(Durchschnittskosten − Marktpreis) × gewinnmaximierende Menge"
      ],
      "richtig": 0,
      "erklaerung": "Der durchschnittliche Gewinn pro Einheit (P − DK) multipliziert mit der Stückzahl ergibt das Gewinnrechteck.",
      "afb": 2
    },
    {
      "id": "L4-28",
      "lektion": 4,
      "thema": "Angebotskurve & langfristiges Gleichgewicht",
      "typ": "mc",
      "frage": "Wann entspricht die individuelle Angebotskurve eines Unternehmens bei vollständiger Konkurrenz der Grenzkostenkurve?",
      "optionen": [
        "Soweit sie oberhalb der Durchschnittskostenkurve verläuft",
        "Immer, auch bei Preisen unterhalb der Durchschnittskosten",
        "Nur im Minimum der Grenzkostenkurve, sonst nicht",
        "Nur in dem Bereich, in dem das Unternehmen Verluste macht"
      ],
      "richtig": 0,
      "erklaerung": "Das Unternehmen passt seine Menge dem Preis an (GK = P). Langfristig wird nur angeboten, wenn der Preis die Durchschnittskosten deckt.",
      "afb": 2
    },
    {
      "id": "L4-29",
      "lektion": 4,
      "thema": "Angebotskurve & langfristiges Gleichgewicht",
      "typ": "mc",
      "frage": "Der Marktpreis liegt dauerhaft unter den Durchschnittskosten. Was ist die Folge?",
      "optionen": [
        "Das Unternehmen macht Verluste und scheidet langfristig aus dem Markt aus",
        "Das Unternehmen erzielt Gewinne, und weitere Anbieter treten in den Markt ein",
        "Das Unternehmen erhöht seinen Preis, bis er die Durchschnittskosten deckt",
        "Das Unternehmen produziert dauerhaft weiter, da Grenzerlös gleich Grenzkosten ist"
      ],
      "richtig": 0,
      "erklaerung": "Der Verlust beträgt (DK − P) mal die Menge. Marktaustritt senkt das Angebot und führt zu steigenden Preisen.",
      "afb": 2
    },
    {
      "id": "L4-30",
      "lektion": 4,
      "thema": "Angebotskurve & langfristiges Gleichgewicht",
      "typ": "mc",
      "frage": "Wie sieht das langfristige Gleichgewicht bei vollständiger Konkurrenz aus?",
      "optionen": [
        "Preis = Grenzkosten im Minimum der Durchschnittskosten, der Gewinn ist null",
        "Preis = Grenzkosten über den Durchschnittskosten, die Gewinne bleiben hoch",
        "Preis über den Durchschnittskosten, neue Anbieter werden ferngehalten",
        "Nur ein Unternehmen bleibt übrig und setzt den Preis über den Grenzkosten"
      ],
      "richtig": 0,
      "erklaerung": "Marktein- und -austritte treiben den Gewinn auf null. Die Unternehmen produzieren die effiziente Produktionsmenge.",
      "afb": 2
    },
    {
      "id": "L4-31",
      "lektion": 4,
      "thema": "Angebotskurve & langfristiges Gleichgewicht",
      "typ": "mc",
      "frage": "Was versteht man unter der effizienten Produktionsmenge?",
      "optionen": [
        "Die Ausbringungsmenge, die zu den geringsten Durchschnittskosten führt",
        "Die Ausbringungsmenge, die zum größten Gewinn des Unternehmens führt",
        "Die Ausbringungsmenge, bei der die Grenzkosten am niedrigsten sind",
        "Die größtmögliche Ausbringungsmenge mit den vorhandenen Faktoren"
      ],
      "richtig": 0,
      "erklaerung": "Im langfristigen Gleichgewicht bei vollständiger Konkurrenz liegt sie im Minimum der Durchschnittskostenkurve.",
      "afb": 1
    },
    {
      "id": "L4-32",
      "lektion": 4,
      "thema": "Anwendungen",
      "typ": "mc",
      "frage": "Der Sportschuhhersteller aus dem Skript hat ein Budget von 6 Mio. €. Bei 10.000 € je Arbeiter und 100.000 € je Maschine produziert er kostenminimal 900.000 Paar Schuhe (300 Arbeiter, 30 Maschinen, Punkt C). Nun steigen die Löhne auf 30.000 € je Arbeiter, das Budget bleibt gleich. Was folgt daraus?",
      "optionen": [
        "Die Isokostengerade dreht sich nach innen; erreichbar ist nur noch die Isoquante für 550.000 Paar",
        "Die Isokostengerade verschiebt sich parallel nach innen; erreichbar sind weiterhin 900.000 Paar",
        "Die Isokostengerade dreht sich nach außen; erreichbar ist jetzt die Isoquante für 1 Mio. Paar",
        "Die Isokostengerade bleibt gleich, weil sich das Budget von 6 Mio. € nicht verändert hat"
      ],
      "richtig": 0,
      "erklaerung": "Steigt nur der Lohn, dreht sich die Isokostengerade um den Achsenpunkt beim Kapital nach innen: Mit 6 Mio. € lassen sich weiterhin höchstens 60 Maschinen, aber nur noch 200 statt 600 Arbeiter bezahlen. Die Isoquante für 900.000 Paar ist nicht mehr erreichbar; die höchste erreichbare ist die für 550.000 Paar (Punkt A: 100 Arbeiter und 30 Maschinen = 3 Mio. € + 3 Mio. €). Laut Skript erklärt das die Verlagerung der Produktion nach Ostasien.",
      "afb": 3
    },
    {
      "id": "L4-33",
      "lektion": 4,
      "thema": "Kostenminimierung",
      "typ": "offen",
      "frage": "Erläutern Sie, wie ein Unternehmen bei vollständiger Konkurrenz die kostenminimale Faktorkombination bestimmt.",
      "stichworte": [
        "Output vorgegeben (Isoquante)",
        "Isokostengerade",
        "tiefste Isokostengerade, die Isoquante berührt",
        "Tangentialpunkt: GRTS = Faktorpreisverhältnis",
        "Expansionspfad für andere Mengen"
      ],
      "musterantwort": "Das Unternehmen möchte einen vorgegebenen Output (Isoquante) zu minimalen Kosten herstellen. Es wählt die am tiefsten liegende Isokostengerade, die die Isoquante gerade noch berührt. Im Tangentialpunkt entspricht die GRTS der Steigung der Isokostengerade (Faktorpreisverhältnis). Für andere Outputmengen ergeben sich weitere Tangentialpunkte, die den Expansionspfad bilden.",
      "afb": 3,
      "punkte": 6,
      "fett": [
        "vorgegebenen Output (Isoquante)",
        "minimalen Kosten",
        "am tiefsten liegende Isokostengerade",
        "Tangentialpunkt",
        "GRTS der Steigung der Isokostengerade",
        "Expansionspfad"
      ]
    },
    {
      "id": "L4-34",
      "lektion": 4,
      "thema": "Gewinnmaximierung",
      "typ": "offen",
      "frage": "Erklären Sie die Gewinnmaximierung bei vollständiger Konkurrenz und die Herleitung der individuellen Angebotskurve.",
      "stichworte": [
        "Preisnehmer: Preis = Grenzerlös",
        "Grenzkosten = Grenzerlös (Marginalprinzip)",
        "Menge links: GK < P, rechts: GK > P",
        "Preisänderung: Menge passt sich an",
        "Angebotskurve = GK-Kurve oberhalb der DK"
      ],
      "musterantwort": "Der Preis ist gleich dem Grenzerlös. Das Unternehmen produziert, solange die Grenzkosten unter dem Preis liegen, und höchstens bis GK = Preis. Ändert sich der Preis, wählt es eine neue Menge entlang der Grenzkostenkurve. Die Grenzkostenkurve oberhalb der Durchschnittskostenkurve ist daher die individuelle Angebotskurve. Liegt der Preis dauerhaft darunter, scheidet das Unternehmen aus.",
      "afb": 3,
      "punkte": 6,
      "fett": [
        "Preis ist gleich dem Grenzerlös",
        "GK = Preis",
        "entlang der Grenzkostenkurve",
        "Grenzkostenkurve oberhalb der Durchschnittskostenkurve",
        "individuelle Angebotskurve",
        "scheidet das Unternehmen aus"
      ]
    },
    {
      "id": "L4-35",
      "lektion": 4,
      "thema": "Grenzerträge & Skalenerträge",
      "typ": "offen",
      "frage": "Unterscheiden Sie abnehmende Grenzerträge von Skalenerträgen und nennen Sie je ein Beispiel.",
      "stichworte": [
        "Grenzertrag: ein Faktor variiert, anderer konstant",
        "Skalenertrag: alle Faktoren proportional",
        "konstant, zunehmend, abnehmend",
        "Beispiel / Ursache (Spezialisierung, Koordinationsprobleme)"
      ],
      "musterantwort": "Grenzerträge betrachten die Erhöhung nur eines Faktors bei Konstanz des anderen: Jede zusätzliche Einheit bringt weniger Output (z. B. immer mehr Arbeiter an 30 Maschinen). Skalenerträge betrachten die proportionale Erhöhung aller Faktoren: Der Output steigt gleich stark (konstant), stärker (zunehmend, z. B. durch Spezialisierung) oder schwächer (abnehmend, z. B. durch Koordinationsprobleme).",
      "afb": 3,
      "punkte": 6,
      "fett": [
        "Grenzerträge",
        "nur eines Faktors",
        "weniger Output",
        "Skalenerträge",
        "proportionale Erhöhung aller Faktoren",
        "konstant",
        "zunehmend",
        "abnehmend"
      ]
    },
    {
      "id": "L4-O1",
      "lektion": 4,
      "thema": "Produktionsfunktion & Isoquanten",
      "frage": "Definieren Sie Produktionsfunktion und Isoquante und erläutern Sie die Grenzrate der technischen Substitution.",
      "stichworte": [
        "Produktionsfunktion: maximale Menge je Faktorkombination",
        "Isoquante: alle Kombinationen mit gleichem Output",
        "GRTS: Faktor 1 kann verringert werden bei einer Einheit mehr von Faktor 2",
        "Betrag der Steigung der Isoquante",
        "nimmt ab, daher konvex"
      ],
      "musterantwort": "Die Produktionsfunktion gibt die maximale Produktionsmenge wieder, die mit jeder Kombination von Produktionsfaktoren hergestellt werden kann. Eine Isoquante stellt alle Faktorkombinationen dar, mit denen die gleiche Outputmenge produziert werden kann. Die GRTS ist der Betrag, um den ein Faktor verringert werden kann, wenn eine Einheit des anderen zusätzlich eingesetzt wird, bei gleichem Output; sie entspricht dem Betrag der Steigung der Isoquante und nimmt ab, weshalb Isoquanten konvex verlaufen.",
      "afb": 2,
      "typ": "offen",
      "punkte": 4,
      "fett": [
        "Produktionsfunktion",
        "maximale Produktionsmenge",
        "Isoquante",
        "gleiche Outputmenge",
        "GRTS",
        "Betrag der Steigung der Isoquante",
        "konvex"
      ]
    },
    {
      "id": "L4-O2",
      "lektion": 4,
      "thema": "Durchschnitts- & Grenzkosten",
      "frage": "Unterscheiden Sie Durchschnitts- und Grenzkosten und beschreiben Sie den typischen Verlauf beider Kurven.",
      "stichworte": [
        "Durchschnittskosten: Gesamtkosten / Produktionsmenge",
        "Grenzkosten: Kostenanstieg durch eine zusätzliche Einheit",
        "beide u-förmig",
        "GK-Kurve schneidet DK-Kurve im Minimum der DK",
        "Minimum der DK = effiziente Produktionsmenge"
      ],
      "musterantwort": "Durchschnittskosten sind die Gesamtkosten geteilt durch die Produktionsmenge. Grenzkosten sind der Kostenanstieg, der aus der Produktion einer zusätzlichen Einheit resultiert. Beide Kurven verlaufen in der Regel u-förmig, wobei die Grenzkostenkurve die Durchschnittskostenkurve in deren Minimum schneidet. Die Menge mit minimalen Durchschnittskosten ist die effiziente Produktionsmenge.",
      "afb": 2,
      "typ": "offen",
      "punkte": 4,
      "fett": [
        "Durchschnittskosten",
        "Gesamtkosten geteilt durch die Produktionsmenge",
        "Grenzkosten",
        "zusätzlichen Einheit",
        "u-förmig",
        "in deren Minimum schneidet",
        "effiziente Produktionsmenge"
      ]
    },
    {
      "id": "L4-O3",
      "lektion": 4,
      "thema": "Angebotskurve & langfristiges Gleichgewicht",
      "frage": "Erläutern Sie das langfristige Gleichgewicht auf einem Wettbewerbsmarkt mit freiem Marktein- und -austritt.",
      "stichworte": [
        "Gewinne locken neue Anbieter an, Angebot steigt, Preis sinkt",
        "Verluste führen zu Marktaustritten, Preis steigt",
        "Preis = Grenzkosten = minimale Durchschnittskosten",
        "Gewinn null",
        "effiziente Produktionsmenge"
      ],
      "musterantwort": "Erzielen Unternehmen Gewinne, treten neue Anbieter ein, das Angebot steigt und der Preis sinkt. Bei Verlusten treten Anbieter aus und der Preis steigt. Langfristig stellt sich ein Preis ein, der den Grenzkosten im Minimum der Durchschnittskosten entspricht. Der Gewinn ist null, und alle Unternehmen produzieren die effiziente Produktionsmenge.",
      "afb": 3,
      "typ": "offen",
      "punkte": 6,
      "fett": [
        "Gewinne",
        "treten neue Anbieter ein",
        "Preis sinkt",
        "Verlusten treten Anbieter aus",
        "Grenzkosten im Minimum der Durchschnittskosten",
        "Gewinn ist null",
        "effiziente Produktionsmenge"
      ]
    },
    {
      "id": "L4-O4",
      "lektion": 4,
      "thema": "Anwendungen",
      "frage": "Erläutern Sie Größenvorteile und Größennachteile am Beispiel der Containerschifffahrt.",
      "stichworte": [
        "Größenvorteile: Kosten steigen unterproportional zum Output",
        "Square-Cube-Law: Oberfläche quadratisch, Volumen kubisch",
        "Baukosten ~ Oberfläche, Frachtkapazität ~ Volumen",
        "Größennachteile: Kosten steigen überproportional",
        "Be- und Entladung, Häfen zu klein"
      ],
      "musterantwort": "Größenvorteile bedeuten, dass die Kosten bei einer Outputerhöhung nur unterproportional steigen. Nach dem Square-Cube-Law wächst bei Vergrößerung eines Schiffs die Oberfläche (und damit die Baukosten) quadratisch, das Volumen (Frachtkapazität) aber kubisch. Größennachteile, also überproportional steigende Kosten, können bei der Be- und Entladung entstehen, wenn Häfen zu klein werden oder Fahrrinnen ausgebaut werden müssen.",
      "afb": 2,
      "typ": "offen",
      "punkte": 4,
      "fett": [
        "Größenvorteile",
        "unterproportional",
        "Square-Cube-Law",
        "quadratisch",
        "kubisch",
        "Größennachteile",
        "überproportional",
        "Be- und Entladung"
      ]
    },
    {
      "id": "L4-O5",
      "lektion": 4,
      "thema": "Kostenminimierung",
      "frage": "Steigen die Löhne bei gleichem Budget deutlich an, verändert sich die Produktionsentscheidung. Erläutern Sie dies mithilfe von Isokostengerade und Isoquanten.",
      "stichworte": [
        "Isokostengerade: Faktorkombinationen mit gleichen Gesamtkosten",
        "höherer Lohn: Isokostengerade dreht sich nach innen",
        "nur noch niedrigere Isoquante erreichbar (weniger Output)",
        "neuer Tangentialpunkt, relativ mehr Kapital",
        "Beispiel: 550.000 statt 900.000 Paar"
      ],
      "musterantwort": "Die Isokostengerade zeigt alle Faktorkombinationen, die zu bestimmten Gesamtkosten gekauft werden können. Steigt der Lohn, dreht sie sich bei gleichem Budget nach innen, weil weniger Arbeit bezahlbar ist. Erreichbar ist nur noch eine niedrigere Isoquante, im Beispiel 550.000 statt 900.000 Paar Schuhe. Im neuen Tangentialpunkt wird relativ mehr Kapital und weniger Arbeit eingesetzt.",
      "afb": 3,
      "typ": "offen",
      "punkte": 6,
      "fett": [
        "zu bestimmten Gesamtkosten",
        "dreht sie sich bei gleichem Budget nach innen",
        "niedrigere Isoquante",
        "550.000 statt 900.000",
        "mehr Kapital und weniger Arbeit"
      ]
    },
    {
      "id": "E4-01",
      "lektion": 4,
      "thema": "Folienfragen „Einfach erklären“",
      "typ": "ee",
      "frage": "Beschreiben Sie Isoquanten.",
      "stichworte": [
        "grafische Darstellung aller möglichen Kombinationen der Produktionsfaktoren",
        "gleiche Menge an Output",
        "Steigung = GRTS"
      ],
      "musterantwort": "Isoquante: Grafische Darstellung aller möglichen Kombinationen der Produktionsfaktoren, mit denen die gleiche Menge an Output produziert werden kann.\nBeispiel aus dem Skript: Sportartikelhersteller (Arbeit und Kapital). Die Steigung ist die Grenzrate der technischen Substitution (GRTS).",
      "afb": 1,
      "punkte": 4,
      "fett": [
        "aller möglichen Kombinationen der Produktionsfaktoren",
        "gleiche Menge an Output",
        "Grenzrate der technischen Substitution (GRTS)"
      ]
    },
    {
      "id": "E4-02",
      "lektion": 4,
      "thema": "Folienfragen „Einfach erklären“",
      "typ": "ee",
      "frage": "Was ist ein Grenzertrag bzw. Grenzprodukt?",
      "stichworte": [
        "zusätzlich erzielter Output",
        "Erhöhung eines Produktionsfaktors um eine Einheit",
        "abnehmende Grenzerträge (anderer Faktor konstant)",
        "Beispiel: +200.000, dann +150.000 Paar"
      ],
      "musterantwort": "Grenzertrag/Grenzprodukt: Ein zusätzlich erzielter Output bei der Erhöhung eines Produktionsfaktors um eine zusätzliche Einheit.\nDie Produktionsfaktoren weisen abnehmende Grenzerträge auf: Der Outputzuwachs bei Erhöhung eines einzelnen Faktors um eine Einheit (bei konstantem anderen Faktor) wird mit zunehmender Menge dieses Faktors immer geringer.\nBeispiel aus dem Skript (30 Maschinen): 100 → 200 Arbeiter: +200.000 Paar; 200 → 300 Arbeiter: nur noch +150.000 Paar.",
      "afb": 2,
      "punkte": 4,
      "fett": [
        "zusätzlich erzielter Output",
        "Erhöhung eines Produktionsfaktors um eine zusätzliche Einheit",
        "abnehmende Grenzerträge",
        "bei konstantem anderen Faktor"
      ]
    },
    {
      "id": "E4-03",
      "lektion": 4,
      "thema": "Folienfragen „Einfach erklären“",
      "typ": "ee",
      "frage": "Erklären Sie den Begriff „Skalenertrag“.",
      "stichworte": [
        "Rate, mit der sich der Output erhöht",
        "alle Produktionsfaktoren proportional erhöht",
        "konstant / zunehmend / abnehmend",
        "Ursachen: Spezialisierung bzw. Koordinationsprobleme"
      ],
      "musterantwort": "Skalenertrag: Die Rate, mit der sich der Output erhöht, wenn alle Produktionsfaktoren proportional erhöht werden.\nKonstant: Output steigt um denselben Faktor (Skript: 10 Maschinen und 100 Arbeiter → 20 und 200: Output 300.000 → 600.000 Paar). Zunehmend: Output steigt um mehr als den Faktor (Ursache z. B. Spezialisierung). Abnehmend: Output steigt um weniger als den Faktor (Ursache z. B. interne Koordinations- und Kommunikationsprobleme bei großen Unternehmen).",
      "afb": 2,
      "punkte": 4,
      "fett": [
        "Rate, mit der sich der Output erhöht",
        "alle Produktionsfaktoren proportional erhöht",
        "Konstant:",
        "Zunehmend:",
        "Spezialisierung",
        "Abnehmend:",
        "Koordinations- und Kommunikationsprobleme"
      ]
    },
    {
      "id": "E4-04",
      "lektion": 4,
      "thema": "Folienfragen „Einfach erklären“",
      "typ": "ee",
      "frage": "Was bedeutet Abschreibung?",
      "stichworte": [
        "buchhalterisches Vorgehen",
        "einmalige Anschaffungskosten einer Maschine",
        "als jährliche, über die Gesamtnutzungsdauer verteilte Kosten"
      ],
      "musterantwort": "Abschreibung: Buchhalterisches Vorgehen, bei dem einmalige Anschaffungskosten einer Maschine als jährliche, über die Gesamtnutzungsdauer verteilte Kosten betrachtet werden.\nIm Skript decken die Kapitalkosten sowohl die Finanzierungskosten (z. B. Zinsaufwand für ein Bankdarlehen) als auch die jährliche Abschreibung infolge des Verschleißes der Maschine ab.",
      "afb": 1,
      "punkte": 4,
      "fett": [
        "Buchhalterisches Vorgehen",
        "einmalige Anschaffungskosten",
        "jährliche, über die Gesamtnutzungsdauer verteilte Kosten"
      ]
    },
    {
      "id": "E4-05",
      "lektion": 4,
      "thema": "Folienfragen „Einfach erklären“",
      "typ": "ee",
      "frage": "Definieren Sie Expansionspfad.",
      "stichworte": [
        "Kurve durch die Tangentialpunkte",
        "der Isoquanten und Isokostengeraden",
        "verbindet Kostenminima für verschiedene Mengen"
      ],
      "musterantwort": "Expansionspfad: Die Kurve, die durch die Tangentialpunkte der Isoquanten und Isokostengeraden eines Unternehmens verläuft (sie verbindet die Kostenminima für verschiedene Produktionsmengen).\nBeispiel aus dem Skript: Gerade, aber nur bei konstanten Skalenerträgen und konstanten Kosten pro Einheit Kapital und Arbeit.",
      "afb": 1,
      "punkte": 4,
      "fett": [
        "Tangentialpunkte der Isoquanten und Isokostengeraden",
        "Kostenminima für verschiedene Produktionsmengen"
      ]
    },
    {
      "id": "E4-06",
      "lektion": 4,
      "thema": "Folienfragen „Einfach erklären“",
      "typ": "ee",
      "frage": "Beschreiben Sie die Isokostengerade.",
      "stichworte": [
        "alle Kombinationen der Produktionsfaktoren",
        "zu bestimmten Gesamtkosten",
        "Steigung = Kostenverhältnis Arbeit zu Kapital",
        "Kostenminimum: Tangentialpunkt mit Isoquante (GRTS = Steigung)"
      ],
      "musterantwort": "Isokostengerade: Stellt alle möglichen Kombinationen der Produktionsfaktoren dar, die zu bestimmten Gesamtkosten gekauft werden können.\nIhre Steigung spiegelt das Verhältnis der Kosten von Arbeit zu Kapital wider (Skript: 10.000 € je Arbeiter, 100.000 € je Maschine). Das Kostenminimum liegt im Tangentialpunkt von Isoquante und tiefstmöglicher Isokostengerade, dort entspricht die GRTS der Steigung der Isokostengeraden.",
      "afb": 2,
      "punkte": 4,
      "fett": [
        "alle möglichen Kombinationen der Produktionsfaktoren",
        "bestimmten Gesamtkosten",
        "Verhältnis der Kosten von Arbeit zu Kapital",
        "Tangentialpunkt"
      ]
    },
    {
      "id": "E4-07",
      "lektion": 4,
      "thema": "Folienfragen „Einfach erklären“",
      "typ": "ee",
      "frage": "Was sind Grenzkosten?",
      "stichworte": [
        "Anstieg der Kosten",
        "aus der Produktion einer zusätzlichen Einheit Output",
        "Abgrenzung: Durchschnittskosten = Gesamtkosten / Produktionsniveau"
      ],
      "musterantwort": "Grenzkosten: Der aus der Produktion einer zusätzlichen Einheit des Outputs resultierende Anstieg der Kosten.\nAbgrenzung: Durchschnittskosten = Gesamtkosten geteilt durch das Produktionsniveau. Nur im Spezialfall konstanter Kosten sind Grenz- gleich Durchschnittskosten; bei Größenvor- und -nachteilen verlaufen beide typischerweise u-förmig.",
      "afb": 1,
      "punkte": 4,
      "fett": [
        "Produktion einer zusätzlichen Einheit des Outputs",
        "Anstieg der Kosten",
        "Gesamtkosten geteilt durch das Produktionsniveau"
      ]
    },
    {
      "id": "E4-08",
      "lektion": 4,
      "thema": "Folienfragen „Einfach erklären“",
      "typ": "ee",
      "frage": "Unterscheiden Sie zwischen „Größenvorteilen“ und „Größennachteilen“.",
      "stichworte": [
        "Größenvorteile: Kosten steigen nur unterproportional",
        "Größennachteile: Kosten steigen überproportional",
        "bei Erhöhung des Outputs um einen gewissen Faktor",
        "Ursachen (z. B. bessere Einkaufspreise / Koordinationsprobleme)"
      ],
      "musterantwort": "Größenvorteile (economies of scale): Phänomen, dass die Kosten bei einer Erhöhung des Outputs um einen gewissen Faktor nur unterproportional ansteigen. Beispiel: Ein wachsendes Unternehmen kauft größere Mengen ab und handelt bessere Preise aus.\nGrößennachteile (diseconomies of scale): Phänomen, dass die Kosten bei einer Erhöhung des Outputs um einen gewissen Faktor überproportional ansteigen. Ursache: interne Koordinations- und Kommunikationsprobleme, Ineffizienzen im Produktionsprozess.\nZusatz aus dem Skript: Größenvorteile (Skaleneffekte) beinhalten zunehmende Skalenerträge als Spezialfall, sind aber allgemeiner.",
      "afb": 2,
      "punkte": 4,
      "fett": [
        "Größenvorteile (economies of scale)",
        "nur unterproportional",
        "Größennachteile (diseconomies of scale)",
        "überproportional",
        "Koordinations- und Kommunikationsprobleme"
      ]
    },
    {
      "id": "E4-09",
      "lektion": 4,
      "thema": "Folienfragen „Einfach erklären“",
      "typ": "ee",
      "frage": "Was bedeutet „Preisnehmer“?",
      "stichworte": [
        "kann den Marktpreis nicht beeinflussen",
        "nimmt ihn als gegeben hin",
        "passt lediglich seine Angebotsmenge an",
        "Marktpreis = Grenzerlös (waagerechte Linie)"
      ],
      "musterantwort": "Preisnehmer: Kann ein Anbieter auf einem Wettbewerbsmarkt den Marktpreis nicht beeinflussen, sondern nimmt ihn als gegeben hin und passt lediglich seine eigene Angebotsmenge daran an, so gilt er als Preisnehmer.\nBei vollständiger Konkurrenz ist der Marktpreis daher eine waagerechte Linie und zugleich der Grenzerlös des Unternehmens.",
      "afb": 2,
      "punkte": 4,
      "fett": [
        "Marktpreis nicht beeinflussen",
        "als gegeben hin",
        "passt lediglich seine eigene Angebotsmenge",
        "waagerechte Linie",
        "Grenzerlös"
      ]
    },
    {
      "id": "L4-S01",
      "lektion": 4,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Ein Café stellt bei gleicher Zahl an Kaffeemaschinen immer mehr Baristas ein. Jeder weitere schafft weniger zusätzliche Kaffees. Was zeigt sich?",
      "optionen": [
        "Abnehmender Grenzertrag",
        "Abnehmende Skalenerträge",
        "Zunehmende Skalenerträge",
        "Steigende Durchschnittserlöse"
      ],
      "richtig": 0,
      "erklaerung": "Steigt nur ein Faktor (Arbeit), bringt jede weitere Einheit weniger zusätzlichen Output. Das ist der abnehmende Grenzertrag. Skalenerträge betreffen dagegen die Erhöhung aller Faktoren.",
      "afb": 2
    },
    {
      "id": "L4-S02",
      "lektion": 4,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Ein Unternehmen erhöht alle Produktionsfaktoren um 50 %. Der Output steigt von 200 auf 350 Stück. Welche Skalenerträge liegen vor?",
      "optionen": [
        "Zunehmende: Der Output steigt um 75 %, also stärker als die Faktoren",
        "Konstante: Der Output steigt genauso stark",
        "Abnehmende: Der Output steigt um 150 Stück, also weniger als 50 %",
        "Abnehmende Grenzerträge"
      ],
      "richtig": 0,
      "erklaerung": "Output-Änderung in Prozent: 150 ÷ 200 = 75 %. Das ist mehr als die 50 % mehr Input. Also zunehmende Skalenerträge.",
      "afb": 3
    },
    {
      "id": "L4-S03",
      "lektion": 4,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Ein Unternehmen verdoppelt alle Produktionsfaktoren. Der Output steigt um 60 %. Welche Skalenerträge liegen vor?",
      "optionen": [
        "Abnehmende Skalenerträge",
        "Zunehmende Skalenerträge",
        "Konstante Skalenerträge",
        "Das lässt sich ohne Preise nicht sagen"
      ],
      "richtig": 0,
      "erklaerung": "Verdopplung heißt +100 % Input. Der Output steigt nur um 60 %, also weniger als proportional: abnehmende Skalenerträge.",
      "afb": 2
    },
    {
      "id": "L4-S04",
      "lektion": 4,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Alle Faktoren steigen um 20 %, der Output steigt ebenfalls um 20 %. Welche Skalenerträge liegen vor?",
      "optionen": [
        "Konstante Skalenerträge",
        "Zunehmende Skalenerträge",
        "Abnehmende Skalenerträge",
        "Abnehmende Grenzerträge"
      ],
      "richtig": 0,
      "erklaerung": "Wächst der Output im gleichen Verhältnis wie alle Faktoren, sind die Skalenerträge konstant.",
      "afb": 1
    },
    {
      "id": "L4-S05",
      "lektion": 4,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Ein doppelt so großer Lkw transportiert doppelt so viel Ladung, kostet aber nur 50 % mehr. Was zeigt das?",
      "optionen": [
        "Größenvorteile: Die Kosten pro Einheit sinken mit der Größe",
        "Größennachteile",
        "Abnehmende Grenzerträge",
        "Ein natürliches Monopol"
      ],
      "richtig": 0,
      "erklaerung": "Wächst die Kapazität stärker als die Kosten, sinken die Durchschnittskosten. Das sind Größenvorteile, ähnlich wie bei den Containerschiffen im Skript.",
      "afb": 2
    },
    {
      "id": "L4-S06",
      "lektion": 4,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Eine Weizenbäuerin verkauft auf einem Wettbewerbsmarkt zu 250 € je Tonne. Die nächste Tonne kostet sie 230 € zusätzlich. Was sollte sie tun?",
      "optionen": [
        "Die Tonne produzieren, weil der Preis über den Grenzkosten liegt",
        "Nicht produzieren, weil sie sonst den Marktpreis senkt",
        "Den Preis auf 230 € senken",
        "Die Produktion einstellen, weil die Kosten steigen"
      ],
      "richtig": 0,
      "erklaerung": "Im Wettbewerb ist jede weitere Tonne genau den Marktpreis wert (Grenzerlös = Preis). Solange der Preis über den Grenzkosten liegt, steigt der Gewinn. Sie produziert, bis Grenzkosten = Preis.",
      "afb": 2
    },
    {
      "id": "L4-S07",
      "lektion": 4,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Eine Erdbeerbäuerin auf einem großen Markt kann den Preis nicht beeinflussen, egal wie viel sie verkauft. Wie nennt man sie?",
      "optionen": [
        "Preisnehmerin: Ihr Grenzerlös ist gleich dem Marktpreis",
        "Monopolistin",
        "Preissetzerin mit fallender Nachfragekurve",
        "Oligopolistin"
      ],
      "richtig": 0,
      "erklaerung": "Bei vollständiger Konkurrenz ist jeder Anbieter Preisnehmer. Jede weitere Einheit bringt genau den Marktpreis, also ist der Grenzerlös gleich dem Preis.",
      "afb": 1
    },
    {
      "id": "L4-S08",
      "lektion": 4,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "In einer Branche mit vollständiger Konkurrenz machen alle Unternehmen hohe Gewinne. Was passiert langfristig?",
      "optionen": [
        "Neue Anbieter treten ein, der Preis sinkt, bis der Gewinn null ist",
        "Die Gewinne bleiben, weil die Unternehmen Preisnehmer sind",
        "Die Unternehmen erhöhen gemeinsam den Preis",
        "Die Nachfrage verschiebt sich nach links"
      ],
      "richtig": 0,
      "erklaerung": "Freier Marktzutritt: Gewinne locken neue Anbieter an, das Angebot steigt und der Preis sinkt. Am Ende gilt Preis = Grenzkosten = minimale Durchschnittskosten, Gewinn null.",
      "afb": 2
    },
    {
      "id": "L4-S09",
      "lektion": 4,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Der Marktpreis liegt dauerhaft unter den Durchschnittskosten eines Unternehmens. Was passiert?",
      "optionen": [
        "Es macht Verluste und scheidet langfristig aus dem Markt aus",
        "Es macht weiter Gewinn, solange Preis über null liegt",
        "Es erhöht einfach seinen Preis",
        "Es produziert mehr, um die Verluste auszugleichen"
      ],
      "richtig": 0,
      "erklaerung": "Gewinn = (Preis − Durchschnittskosten) × Menge. Liegt der Preis darunter, ist der Gewinn negativ. Auf Dauer verlässt das Unternehmen den Markt.",
      "afb": 2
    },
    {
      "id": "L4-S10",
      "lektion": 4,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Ein Unternehmen hat Gesamtkosten von 50.000 € und produziert 10.000 Stück. Wie hoch sind die Durchschnittskosten?",
      "optionen": [
        "5 € pro Stück",
        "0,20 € pro Stück",
        "50.000 €",
        "Das lässt sich nur mit den Grenzkosten berechnen"
      ],
      "richtig": 0,
      "erklaerung": "Durchschnittskosten = Gesamtkosten ÷ Menge = 50.000 € ÷ 10.000 = 5 €.",
      "afb": 1
    },
    {
      "id": "L4-S11",
      "lektion": 4,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Die Löhne steigen stark, das Kostenbudget des Unternehmens bleibt gleich. Was passiert mit der Isokostengeraden?",
      "optionen": [
        "Sie dreht sich nach innen, es ist nur noch eine niedrigere Isoquante erreichbar",
        "Sie verschiebt sich parallel nach außen",
        "Sie bleibt gleich, nur die Isoquanten verschieben sich",
        "Sie wird zur Angebotskurve"
      ],
      "richtig": 0,
      "erklaerung": "Ein höherer Preis für Arbeit dreht die Isokostengerade auf der Arbeits-Achse nach innen. Mit gleichem Budget ist weniger Output erreichbar (im Skript: 550.000 statt 900.000 Paar Schuhe).",
      "afb": 3
    }
  ],
  "kernbegriffe": [
    {
      "id": "KB4-1",
      "lektion": 4,
      "thema": "Kernbegriffe",
      "typ": "kern",
      "afb": 1,
      "punkte": 2,
      "begriff": "Isoquante",
      "frage": "Definieren Sie „Isoquante“.",
      "musterantwort": "Grafische Darstellung aller möglichen Kombinationen der Produktionsfaktoren, mit denen die gleiche Menge an Output produziert werden kann.",
      "stichworte": [
        "Kombinationen der Produktionsfaktoren",
        "gleiche Menge an Output"
      ],
      "fett": [
        "Kombinationen der Produktionsfaktoren",
        "gleiche Menge an Output"
      ],
      "erkl": "„Iso“ heißt gleich, „Quante“ heißt Menge. Sie ist das Gegenstück zur Indifferenzkurve aus Lektion 3. Ihre Steigung ist die Grenzrate der technischen Substitution (GRTS). Weil die GRTS abnimmt, verläuft sie konvex.",
      "bsp": "Abb. 22: 750.000 Paar Schuhe lassen sich mit 200 Arbeitern und 30 Maschinen (B) oder mit 300 Arbeitern und 20 Maschinen (E) herstellen; GRTS = 10/100 = 0,1.",
      "eigen": "",
      "g": "isoquanten",
      "cid": "K4-isoquante"
    },
    {
      "id": "KB4-2",
      "lektion": 4,
      "thema": "Kernbegriffe",
      "typ": "kern",
      "afb": 1,
      "punkte": 2,
      "begriff": "Grenzertrag",
      "frage": "Definieren Sie „Grenzertrag“.",
      "musterantwort": "Zusätzlich erzielter Output bei der Erhöhung eines Produktionsfaktors um eine zusätzliche Einheit („Grenzprodukt“ oder „Grenzertrag“).",
      "stichworte": [
        "Zusätzlich erzielter Output",
        "Produktionsfaktors um eine zusätzliche Einheit"
      ],
      "fett": [
        "Zusätzlich erzielter Output",
        "Produktionsfaktors um eine zusätzliche Einheit"
      ],
      "erkl": "Was bringt eine Einheit mehr von einem Faktor, wenn der andere gleich bleibt? Die Produktionsfaktoren haben abnehmende Grenzerträge. Nicht verwechseln mit dem Skalenertrag, bei dem alle Faktoren steigen.",
      "bsp": "Bei 30 Maschinen: 100 → 200 Arbeiter bringen +200.000 Paar, 200 → 300 Arbeiter nur noch +150.000 Paar.",
      "eigen": "Eine Küche, ein Herd: Der zweite Koch hilft viel, der fünfte steht im Weg.",
      "g": "",
      "cid": "K4-grenzertrag"
    },
    {
      "id": "KB4-3",
      "lektion": 4,
      "thema": "Kernbegriffe",
      "typ": "kern",
      "afb": 1,
      "punkte": 2,
      "begriff": "Skalenertrag",
      "frage": "Definieren Sie „Skalenertrag“.",
      "musterantwort": "Rate, mit der sich der Output erhöht, wenn alle Produktionsfaktoren proportional erhöht werden.",
      "stichworte": [
        "Rate, mit der sich der Output erhöht",
        "alle Produktionsfaktoren proportional erhöht"
      ],
      "fett": [
        "Rate, mit der sich der Output erhöht",
        "alle Produktionsfaktoren proportional erhöht"
      ],
      "erkl": "Hier werden alle Faktoren im gleichen Verhältnis erhöht. Drei Fälle: konstant (Output steigt um denselben Faktor), zunehmend (mehr, z. B. durch Spezialisierung), abnehmend (weniger, z. B. durch Koordinationsprobleme).",
      "bsp": "10 Maschinen + 100 Arbeiter → 300.000 Paar; 20 + 200 → 600.000 Paar: konstante Skalenerträge.",
      "eigen": "",
      "g": "",
      "cid": "K4-skalenertrag"
    },
    {
      "id": "KB4-4",
      "lektion": 4,
      "thema": "Kernbegriffe",
      "typ": "kern",
      "afb": 1,
      "punkte": 2,
      "begriff": "Isokostengerade",
      "frage": "Definieren Sie „Isokostengerade“.",
      "musterantwort": "Stellt alle möglichen Kombinationen der Produktionsfaktoren dar, die zu bestimmten Gesamtkosten gekauft werden können.",
      "stichworte": [
        "Kombinationen der Produktionsfaktoren",
        "bestimmten Gesamtkosten"
      ],
      "fett": [
        "Kombinationen der Produktionsfaktoren",
        "bestimmten Gesamtkosten"
      ],
      "erkl": "Sie ist das Gegenstück zur Budgetgeraden aus Lektion 3. Ihre Steigung zeigt das Kostenverhältnis von Arbeit zu Kapital. Kostenminimal ist der Tangentialpunkt mit der Isoquante.",
      "bsp": "10.000 € je Arbeiter, 100.000 € je Maschine: 6 Mio. € reichen z. B. für 300 Arbeiter und 30 Maschinen (Punkt C, Abb. 23).",
      "eigen": "",
      "g": "isoquante",
      "cid": "K4-isokostengerade"
    },
    {
      "id": "KB4-5",
      "lektion": 4,
      "thema": "Kernbegriffe",
      "typ": "kern",
      "afb": 1,
      "punkte": 2,
      "begriff": "Expansionspfad",
      "frage": "Definieren Sie „Expansionspfad“.",
      "musterantwort": "Kurve, die durch die Tangentialpunkte der Isoquanten und Isokostengeraden eines Unternehmens verläuft.",
      "stichworte": [
        "Tangentialpunkte der Isoquanten und Isokostengeraden"
      ],
      "fett": [
        "Tangentialpunkte der Isoquanten und Isokostengeraden"
      ],
      "erkl": "Er verbindet die kostenminimalen Faktorkombinationen für verschiedene Outputmengen. So sieht man, wie ein Unternehmen wachsen sollte.",
      "bsp": "Abb. 24: eine Gerade, weil konstante Skalenerträge und konstante Kosten pro Einheit Kapital und Arbeit angenommen werden.",
      "eigen": "",
      "g": "expansion",
      "cid": "K4-expansionspfad"
    },
    {
      "id": "KB4-6",
      "lektion": 4,
      "thema": "Kernbegriffe",
      "typ": "kern",
      "afb": 1,
      "punkte": 2,
      "begriff": "Grenzkosten",
      "frage": "Definieren Sie „Grenzkosten“.",
      "musterantwort": "Aus der Produktion einer zusätzlichen Einheit des Outputs resultierender Anstieg der Kosten.",
      "stichworte": [
        "Produktion einer zusätzlichen Einheit",
        "Anstieg der Kosten"
      ],
      "fett": [
        "Produktion einer zusätzlichen Einheit",
        "Anstieg der Kosten"
      ],
      "erkl": "Was kostet das nächste Stück zusätzlich? Nicht verwechseln mit den Durchschnittskosten (Gesamtkosten geteilt durch Menge). Die Grenzkostenkurve schneidet die Durchschnittskostenkurve in deren Minimum. Gewinnmaximum bei vollständiger Konkurrenz: Grenzkosten = Marktpreis.",
      "bsp": "Ein Brot bringt 4 €, das nächste kostet 3 € zusätzlich → backen, das bringt 1 € mehr Gewinn.",
      "eigen": "",
      "g": "kosten",
      "cid": "K4-grenzkosten"
    },
    {
      "id": "KB4-7",
      "lektion": 4,
      "thema": "Kernbegriffe",
      "typ": "kern",
      "afb": 1,
      "punkte": 2,
      "begriff": "Größenvorteile",
      "frage": "Definieren Sie „Größenvorteile“.",
      "musterantwort": "Phänomen, dass die Kosten bei einer Erhöhung des Outputs um einen gewissen Faktor nur unterproportional ansteigen.",
      "stichworte": [
        "Erhöhung des Outputs um einen gewissen Faktor",
        "nur unterproportional"
      ],
      "fett": [
        "Erhöhung des Outputs um einen gewissen Faktor",
        "nur unterproportional"
      ],
      "erkl": "Wird mehr produziert, steigen die Kosten langsamer als die Menge, das Stück wird billiger. Das Gegenteil sind Größennachteile (überproportional steigende Kosten).",
      "bsp": "Square-Cube-Law bei Containerschiffen: Die Baukosten hängen an der Oberfläche (quadratisch), die Frachtkapazität am Volumen (kubisch). Kapazität 1950er rund 21.000 m³, 2013 schon 366.000 m³.",
      "eigen": "",
      "g": "",
      "cid": "K4-groessenvorteile"
    },
    {
      "id": "KB4-8",
      "lektion": 4,
      "thema": "Kernbegriffe",
      "typ": "kern",
      "afb": 1,
      "punkte": 2,
      "begriff": "Preisnehmer",
      "frage": "Definieren Sie „Preisnehmer“.",
      "musterantwort": "Kann ein Anbieter auf einem Wettbewerbsmarkt den Marktpreis nicht beeinflussen, sondern nimmt ihn als gegeben hin und passt lediglich seine eigene Angebotsmenge daran an, so gilt er als Preisnehmer.",
      "stichworte": [
        "Marktpreis nicht beeinflussen",
        "als gegeben hin",
        "Angebotsmenge"
      ],
      "fett": [
        "Marktpreis nicht beeinflussen",
        "als gegeben hin",
        "Angebotsmenge"
      ],
      "erkl": "Bei vollständiger Konkurrenz ist jedes Unternehmen zu klein, um den Preis zu beeinflussen. Grafisch ist der Marktpreis eine waagerechte Linie und zugleich der Grenzerlös. Das Gegenstück ist der Monopolist, der den Preis setzt.",
      "bsp": "",
      "eigen": "Ein einzelner Milchbauer kann den Milchpreis nicht verändern; er entscheidet nur, wie viel er liefert.",
      "g": "gewinnmax",
      "cid": "K4-preisnehmer"
    },
    {
      "id": "KB4-9",
      "lektion": 4,
      "thema": "Kernbegriffe",
      "typ": "kern",
      "afb": 1,
      "punkte": 2,
      "begriff": "Grenzerlös",
      "frage": "Definieren Sie „Grenzerlös“.",
      "musterantwort": "Veränderung des Gesamterlöses durch den Verkauf einer zusätzlichen Produkteinheit.",
      "stichworte": [
        "Veränderung des Gesamterlöses",
        "zusätzlichen Produkteinheit"
      ],
      "fett": [
        "Veränderung des Gesamterlöses",
        "zusätzlichen Produkteinheit"
      ],
      "erkl": "Was bringt das nächste verkaufte Stück zusätzlich ein? Bei vollständiger Konkurrenz ist der Grenzerlös gleich dem Marktpreis (waagerechte Linie). Gewinnmaximum: Grenzerlös = Grenzkosten. Im Monopol liegt der Grenzerlös unter dem Preis (Lektion 5).",
      "bsp": "Der Bäcker verkauft jedes weitere Brot zum Marktpreis von 4 €, sein Grenzerlös ist also 4 €.",
      "eigen": "",
      "g": "gewinnmax",
      "cid": "K4-grenzerloes"
    },
    {
      "id": "KB4-10",
      "lektion": 4,
      "thema": "Kernbegriffe",
      "typ": "kern",
      "afb": 1,
      "punkte": 2,
      "begriff": "Effiziente Produktionsmenge",
      "frage": "Definieren Sie „Effiziente Produktionsmenge“.",
      "musterantwort": "Produktionsmenge, die zur Minimierung der Durchschnittskosten führt.",
      "stichworte": [
        "Minimierung der Durchschnittskosten"
      ],
      "fett": [
        "Minimierung der Durchschnittskosten"
      ],
      "erkl": "Die Menge, bei der ein Stück im Schnitt am wenigsten kostet. Grafisch der tiefste Punkt der u-förmigen Durchschnittskostenkurve, genau dort, wo die Grenzkostenkurve sie schneidet. Langfristig produzieren bei vollständiger Konkurrenz alle diese Menge.",
      "bsp": "Abb. 26: Punkt M bei der Menge q₁.",
      "eigen": "",
      "g": "kosten",
      "cid": "K4-effiziente-produktionsmenge"
    }
  ]
});

/* Lektion 6: Unternehmen III: Spieltheorie
   Alle Inhalte dieser Lektion an einem Ort:
   - titel, worum, kapitel, merke: Überblick zur Lektion
   - einfach: der Bereich „Einfach erklärt“ (Abschnitte, Kurz-Check)
   - karten: Karteikarten (Begriff + Definition laut Skript; "merksatz" = gekürzte Fassung mit **fett** markierten Fachwörtern; "fett" = Schlüsselwörter)
   - pakete: Reihenfolge der Kartenpakete (Karten-ids ohne das Präfix "K6-")
   - fragen: Prüfungsfragen (typ "mc" = Multiple Choice, "offen", "ee" = Folienfrage)
   - kernbegriffe: die 10 wichtigsten Begriffe mit Erklärung und Beispiel */
VWL.lektion({
  "nummer": 6,
  "titel": "Unternehmen III: Spieltheorie",
  "worum": "Wenn das eigene Ergebnis davon abhängt, was andere tun, braucht man Strategie. Die Spieltheorie modelliert solche Situationen, etwa zwei Unternehmen, die über Werbung, Produkte oder Markteintritte entscheiden. Du lernst, Spiele in Matrizen und Entscheidungsbäumen zu lösen, warum stabile Ergebnisse nicht optimal sein müssen (Gefangenendilemma) und wie man Drohungen glaubwürdig macht.",
  "kapitel": [
    {
      "t": "6.1 Methodik",
      "p": [
        "Ein <b>Spiel</b> besteht aus Spielern, ihren Strategien und den <b>Auszahlungen</b> für jedes Ergebnis. In <b>kooperativen</b> Spielen sind bindende Verträge möglich, in <b>nichtkooperativen</b> nicht. Man nimmt rationale Spieler und <b>gemeinsames Wissen</b> an: Jeder weiß etwas, weiß, dass die anderen es wissen, usw.",
        "<b>Simultan</b>: Keiner kennt die Entscheidung des anderen vorab, Darstellung als Auszahlungsmatrix. <b>Sequenziell</b>: Man handelt nacheinander und kennt frühere Züge, Darstellung als Entscheidungsbaum (Extensivform)."
      ]
    },
    {
      "t": "6.2 Simultane Spiele",
      "p": [
        "Eine <b>dominante Strategie</b> ist immer die beste, egal was der andere tut. Im Werbespiel werben beide (Gleichgewicht in dominanten Strategien). Steigt A's Auszahlung bei (keine, keine) auf 20, hat A keine dominante Strategie mehr, B aber weiterhin. A wählt dann die beste Antwort auf B's Werbung.",
        "Das <b>Nash-Gleichgewicht</b> ist allgemeiner: Jeder wählt die beste Antwort auf das Verhalten der anderen, und keiner will einseitig abweichen. Das Gleichgewicht in dominanten Strategien ist ein Sonderfall. Es kann mehrere Nash-Gleichgewichte geben (Produktwahlspiel: (knusprig, süß) und (süß, knusprig)) oder keines.",
        "<b>Gefangenendilemma:</b> Gestehen ist für jeden dominant, also gestehen beide (je 5 Jahre), obwohl gemeinsames Leugnen besser wäre (je 2 Jahre). Individuelle und kollektive Rationalität fallen auseinander, weil keine verbindliche Absprache möglich ist. Beispiele: das Wettrüsten im Kalten Krieg (Gleichgewicht des Schreckens) und das Duopol, in dem beide 40 statt 30 Mio. Liter fördern."
      ]
    },
    {
      "t": "6.3 Sequenzielle Spiele",
      "p": [
        "Gelöst wird von hinten nach vorn (<b>Rückwärtsinduktion</b>). Im sequenziellen Produktwahlspiel wählt Müslifitt zuerst „süß“, Naturgenuss antwortet mit „knusprig“ (20 zu 10): <b>Vorteil des ersten Zugs</b>, weil der Erste Tatsachen schafft.",
        "<b>Leere Drohung:</b> Das Fintech kündigt den Markteintritt in Frankreich an. Tritt die Universalbank aber zuerst ein, lohnt sich der Eintritt für das Fintech nicht mehr (−2 statt 0). Die Drohung ist unglaubwürdig, und die Bank tritt ein.",
        "<b>Glaubwürdige Verpflichtung:</b> Das Fintech bindet sich, etwa mit Verträgen und hohen Strafzahlungen bei Nichteintritt. Jetzt lohnt sich der Eintritt immer, und die Bank wird abgeschreckt. Paradox: Weniger eigene Optionen können ein Vorteil sein."
      ]
    }
  ],
  "merke": [
    "Jedes Gleichgewicht in dominanten Strategien ist ein Nash-Gleichgewicht, aber nicht umgekehrt.",
    "Gefangenendilemma: stabil, aber nicht optimal.",
    "Sequenziell: Rückwärtsinduktion; Drohungen nur glaubwürdig, wenn sie sich im Ernstfall lohnen."
  ],
  "einfach": {
    "satz": "Wenn das eigene Ergebnis davon abhängt, was andere tun, braucht es strategisches Denken. Genau das modelliert die Spieltheorie.",
    "teile": [
      {
        "t": "Was ist ein Spiel?",
        "b": [
          [
            "d",
            "Spiel",
            "Gemeint ist kein Brettspiel, sondern z. B. zwei Unternehmen, die überlegen, ob sie Werbung machen."
          ],
          [
            "d",
            "Auszahlung",
            "Was am Ende für jeden herauskommt, z. B. Gewinn oder Verlust."
          ],
          [
            "x",
            "Annahmen im Skript: zwei Spieler, die rational sind, die Folgen ihres Handelns kennen und vollständige Informationen über Handlungsmöglichkeiten und Auszahlungen haben."
          ],
          [
            "d",
            "Gemeinsames Wissen",
            "Jeder weiß etwas, weiß, dass alle anderen es wissen, und weiß, dass alle wissen, dass jeder es weiß, und so weiter."
          ],
          [
            "d",
            "Kooperatives Spiel",
            ""
          ],
          [
            "d",
            "Nichtkooperatives Spiel",
            ""
          ],
          [
            "d",
            "Simultanes Spiel",
            "Wie bei Schere, Stein, Papier."
          ],
          [
            "d",
            "Sequenzielles Spiel",
            "Wie beim Schach."
          ]
        ],
        "kurz": "Simultan: gleichzeitig, ohne die Entscheidung des anderen zu kennen. Sequenziell: nacheinander."
      },
      {
        "t": "Auszahlungsmatrix und dominante Strategie",
        "b": [
          [
            "d",
            "Auszahlungsmatrix",
            "In jedem Feld stehen zwei Zahlen: die erste für den Spieler links (A), die zweite für den Spieler oben (B)."
          ],
          [
            "tab",
            {
              "kopf": [
                "",
                "B: Werbung",
                "B: keine Werbung"
              ],
              "zeilen": [
                [
                  "A: Werbung",
                  "10 , 5",
                  "15 , 0"
                ],
                [
                  "A: keine Werbung",
                  "6 , 8",
                  "10 , 2"
                ]
              ]
            }
          ],
          [
            "x",
            "So liest du das Werbespiel aus dem Skript: Frag dich als A, was besser ist, <b>egal</b> was B macht. Wirbt B, bekommt A mit Werbung 10 statt 6. Wirbt B nicht, bekommt A 15 statt 10. Werbung ist also immer besser. Für B ebenso (5 statt 0, 8 statt 2)."
          ],
          [
            "d",
            "Dominante Strategie",
            ""
          ],
          [
            "d",
            "Gleichgewicht in dominanten Strategien",
            "Im Werbespiel: Beide werben (10, 5)."
          ],
          [
            "x",
            "Im modifizierten Werbespiel steigt A's Auszahlung bei (keine, keine) auf 20. Dann hat A <b>keine</b> dominante Strategie mehr, B aber weiterhin. A versetzt sich in B hinein, erwartet, dass B wirbt, und wirbt deshalb auch."
          ],
          [
            "tab",
            {
              "kopf": [
                "",
                "B: Werbung",
                "B: keine Werbung"
              ],
              "zeilen": [
                [
                  "A: Werbung",
                  "10 , 5",
                  "15 , 0"
                ],
                [
                  "A: keine Werbung",
                  "6 , 8",
                  "20 , 2"
                ]
              ],
              "cap": "Modifiziertes Werbespiel aus dem Skript (erste Zahl: A, zweite: B)"
            }
          ]
        ],
        "kurz": "Dominante Strategie = stets optimal, egal was die anderen tun."
      },
      {
        "t": "Das Nash-Gleichgewicht",
        "b": [
          [
            "d",
            "Nash-Gleichgewicht",
            "Ausführlich im Skript: ein stabiles Gleichgewicht, bei dem jedes Unternehmen die bestmögliche Entscheidung trifft, gegeben die Entscheidungen der anderen, und für keines ein Anreiz besteht, einseitig seine Strategie zu ändern."
          ],
          [
            "x",
            "Beispiel aus dem Skript: Müslifitt und Naturgenuss wählen knusprig oder süß. Wählen beide dasselbe, erhalten beide −5. Es gibt <b>zwei</b> Nash-Gleichgewichte: (knusprig, süß) und (süß, knusprig)."
          ],
          [
            "tab",
            {
              "kopf": [
                "",
                "Naturgenuss: knusprig",
                "Naturgenuss: süß"
              ],
              "zeilen": [
                [
                  "Müslifitt: knusprig",
                  "−5 , −5",
                  "10 , 20"
                ],
                [
                  "Müslifitt: süß",
                  "20 , 10",
                  "−5 , −5"
                ]
              ],
              "cap": "Produktwahlspiel aus dem Skript"
            }
          ],
          [
            "x",
            "Für die Klausur:<br>• Ein Spiel kann <b>mehrere oder kein</b> Nash-Gleichgewicht haben.<br>• Das Gleichgewicht in dominanten Strategien ist ein <b>Sonderfall</b> des Nash-Gleichgewichts. Das Nash-Gleichgewicht ist weiter gefasst."
          ],
          [
            "alltag",
            "Zwei Leute laufen sich im Flur entgegen. Weichen beide nach rechts aus, passt es. Weichen beide nach links aus, auch. Das sind zwei Gleichgewichte."
          ]
        ],
        "kurz": "Nash-Gleichgewicht: Keiner hat einen Anreiz, einseitig abzuweichen. Es kann mehrere oder keines geben."
      },
      {
        "t": "Das Gefangenendilemma",
        "b": [
          [
            "d",
            "Gefangenendilemma",
            ""
          ],
          [
            "tab",
            {
              "kopf": [
                "",
                "B gesteht",
                "B leugnet"
              ],
              "zeilen": [
                [
                  "A gesteht",
                  "5 J. , 5 J.",
                  "0 J. , 10 J."
                ],
                [
                  "A leugnet",
                  "10 J. , 0 J.",
                  "2 J. , 2 J."
                ]
              ]
            }
          ],
          [
            "x",
            "Für jeden ist <b>Gestehen</b> die dominante Strategie (0 statt 2 Jahre bzw. 5 statt 10 Jahre). Also gestehen beide und bekommen je 5 Jahre, obwohl gemeinsames Leugnen (je 2 Jahre) für beide besser wäre."
          ],
          [
            "x",
            "Warum? Sie können nicht kommunizieren und keine verbindliche Absprache treffen. Individuelle und kollektive Rationalität fallen auseinander."
          ],
          [
            "d",
            "Gleichgewicht des Schreckens",
            "Für USA und Sowjetunion war Aufrüstung dominant. Es kam zum Rüstungswettlauf mit dauerhafter Gefährdung beider, obwohl gemeinsame Abrüstung für beide besser gewesen wäre."
          ],
          [
            "tab",
            {
              "kopf": [
                "",
                "Sowjetunion: Aufrüstung",
                "Sowjetunion: Abrüstung"
              ],
              "zeilen": [
                [
                  "USA: Aufrüstung",
                  "gefährdet , gefährdet",
                  "sicher und mächtig , gefährdet und schwach"
                ],
                [
                  "USA: Abrüstung",
                  "gefährdet und schwach , sicher und mächtig",
                  "sicher , sicher"
                ]
              ],
              "cap": "Gleichgewicht des Schreckens aus dem Skript (erste Angabe: USA, zweite: Sowjetunion)"
            }
          ],
          [
            "x",
            "Auch im Duopol aus Lektion 5: Beide fördern 40 statt 30 Mio. Liter und verdienen 1.600 statt 1.800 Tsd. €."
          ],
          [
            "tab",
            {
              "kopf": [
                "",
                "Regiobrunnen: 40 Mio. Liter",
                "Regiobrunnen: 30 Mio. Liter"
              ],
              "zeilen": [
                [
                  "Bergsprudel: 40 Mio. Liter",
                  "1.600 , 1.600",
                  "2.000 , 1.500"
                ],
                [
                  "Bergsprudel: 30 Mio. Liter",
                  "1.500 , 2.000",
                  "1.800 , 1.800"
                ]
              ],
              "cap": "Gefangenendilemma in der unternehmerischen Praxis aus dem Skript (Gewinn in Tsd. €; erste Zahl: Bergsprudel). Das Skript schreibt hier „Tsd. Liter“, gemeint sind wie in Lektion 5 Mio. Liter."
            }
          ]
        ],
        "kurz": "Gefangenendilemma: Das stabile Ergebnis ist für alle schlechter als Kooperation."
      },
      {
        "t": "Sequenzielle Spiele: Der Vorteil des ersten Zugs",
        "b": [
          [
            "d",
            "Extensivform",
            ""
          ],
          [
            "d",
            "Rückwärtsinduktion",
            "Man löst von hinten nach vorne: Was tut der Zweite? Und was sollte deshalb der Erste tun?"
          ],
          [
            "x",
            "Beispiel aus dem Skript: Müslifitt zieht zuerst. Es weiß, dass Naturgenuss auf „süß“ mit „knusprig“ antwortet, wählt also süß und bekommt 20, Naturgenuss 10."
          ],
          [
            "svg",
            "baum_muesli"
          ],
          [
            "d",
            "Vorteil des ersten Zugs",
            "Der Erste schafft eine feststehende Tatsache."
          ]
        ],
        "kurz": "Sequenzielle Spiele löst man per Rückwärtsinduktion. Wer zuerst zieht, ist oft im Vorteil."
      },
      {
        "t": "Leere Drohung und glaubwürdige Verpflichtung",
        "b": [
          [
            "x",
            "Das Eingangsbeispiel aus dem Skript: Ein Fintech kündigt per Pressemitteilung den Markteintritt in Frankreich an. Die Universalbank tritt trotzdem ein, denn danach würde sich der Eintritt für das Fintech nicht mehr lohnen (−2 statt 0)."
          ],
          [
            "svg",
            "baum_eintritt"
          ],
          [
            "d",
            "Leere Drohung",
            ""
          ],
          [
            "x",
            "Die Lösung: Das Fintech bindet sich vorab, z. B. durch Verträge mit hohen Strafzahlungen, falls es nicht eintritt. Dann ist der Eintritt für das Fintech immer die beste Wahl, und die Bank wird abgeschreckt."
          ],
          [
            "tab",
            {
              "kopf": [
                "",
                "Universalbank: Markteintritt",
                "Universalbank: kein Markteintritt"
              ],
              "zeilen": [
                [
                  "Fintech: Markteintritt",
                  "−2 , −2",
                  "10 , 0"
                ],
                [
                  "Fintech: kein Markteintritt",
                  "−3 , 10",
                  "−3 , 0"
                ]
              ],
              "cap": "Glaubwürdige Verpflichtung im Markteintrittsspiel aus dem Skript: Kein Eintritt kostet das Fintech jetzt −3 (erste Zahl: Fintech)"
            }
          ],
          [
            "d",
            "Glaubwürdige Verpflichtung",
            "Paradox: Eine scheinbar nachteilige Selbstbeschränkung wird zum Vorteil."
          ],
          [
            "alltag",
            "Wer nur ankündigt „Ich höre mit dem Rauchen auf“, wird belächelt. Wer seinen Freunden 100 € verspricht, falls er doch raucht, wird ernst genommen."
          ]
        ],
        "kurz": "Eine Drohung ist nur glaubwürdig, wenn sie sich im Ernstfall lohnt, z. B. durch eine Vorab-Bindung."
      }
    ],
    "check": [
      {
        "f": "Was ist eine dominante Strategie?",
        "a": "Strategie, die unabhängig von den Handlungen der anderen Akteure stets optimal ist."
      },
      {
        "f": "Warum gestehen im Gefangenendilemma beide?",
        "a": "Gestehen ist für jeden dominant, und sie können keine verbindliche Absprache treffen."
      },
      {
        "f": "Wie ermittelt man das Nash-Gleichgewicht in sequenziellen Spielen?",
        "a": "Mit der Rückwärtsinduktion."
      }
    ]
  },
  "karten": [
    {
      "id": "K6-spiel",
      "begriff": "Spiel",
      "definition": "Situation, in der Akteure strategische Entscheidungen treffen, die die Handlungen und Reaktionen anderer Akteure mit einbeziehen.",
      "merksatz": "**Strategische Entscheidungen**, die die **Reaktionen anderer** einbeziehen.",
      "fett": [
        "strategische Entscheidungen",
        "Reaktionen anderer Akteure"
      ]
    },
    {
      "id": "K6-auszahlung",
      "begriff": "Auszahlung",
      "definition": "Der Wert, der einem möglichen Ergebnis beigemessen wird.",
      "fett": [
        "Wert",
        "möglichen Ergebnis"
      ]
    },
    {
      "id": "K6-kooperatives-spiel",
      "begriff": "Kooperatives Spiel",
      "definition": "Die Handelnden können bindende Verträge abschließen, um gemeinsam Strategien zu entwickeln.",
      "fett": [
        "bindende Verträge abschließen"
      ]
    },
    {
      "id": "K6-nichtkooperatives-spiel",
      "begriff": "Nichtkooperatives Spiel",
      "definition": "Das Aushandeln und die Durchsetzung bindender Verträge sind nicht möglich.",
      "fett": [
        "bindender Verträge sind nicht möglich"
      ]
    },
    {
      "id": "K6-gemeinsames-wissen",
      "begriff": "Gemeinsames Wissen",
      "definition": "Spieltheoretisches Konzept, wonach das Wissen der Spieler nicht allein in der reinen Kenntnis eines Sachverhalts oder Ereignisses, sondern auch aus Kenntnissen der einzelnen Spieler über ihr Wissen untereinander besteht.",
      "merksatz": "Spieler kennen einen Sachverhalt **und wissen, dass die anderen ihn auch kennen**."
    },
    {
      "id": "K6-simultanes-spiel",
      "begriff": "Simultanes Spiel",
      "definition": "Entscheidungssituation, bei welcher keiner der Akteure die konkrete Entscheidung des anderen vorab kennt.",
      "merksatz": "**Keiner kennt** die Entscheidung des anderen **vorab**.",
      "fett": [
        "keiner der Akteure",
        "vorab kennt"
      ]
    },
    {
      "id": "K6-sequenzielles-spiel",
      "begriff": "Sequenzielles Spiel",
      "definition": "Entscheidungssituation, bei der die Akteure nacheinander handeln, also die Entscheidungen mancher Spieler schon bekannt sind.",
      "merksatz": "Man handelt **nacheinander**: Frühere Entscheidungen sind **bekannt**."
    },
    {
      "id": "K6-auszahlungsmatrix",
      "begriff": "Auszahlungsmatrix",
      "definition": "Tabelle, die die Auszahlung eines jeden einzelnen Akteurs für verschiedene Entscheidungsmöglichkeiten der Akteure anzeigt.",
      "merksatz": "**Tabelle** mit den **Auszahlungen** für jede **Entscheidungskombination**.",
      "fett": [
        "Tabelle",
        "Auszahlung eines jeden einzelnen Akteurs"
      ]
    },
    {
      "id": "K6-dominante-strategie",
      "begriff": "Dominante Strategie",
      "definition": "Strategie, die unabhängig von den Handlungen der anderen Akteure stets optimal ist."
    },
    {
      "id": "K6-gleichgewicht-in-dominanten-strategien",
      "begriff": "Gleichgewicht in dominanten Strategien",
      "definition": "Ergebnis eines Spiels, bei dem alle Akteure für sich die bestmögliche Strategie wählen, unabhängig von der Strategie der Konkurrenten.",
      "merksatz": "**Alle** wählen ihre beste Strategie, **egal was die anderen tun**."
    },
    {
      "id": "K6-nash-gleichgewicht",
      "begriff": "Nash-Gleichgewicht",
      "definition": "Gleichgewicht, bei dem alle Akteure optimal handeln unter Berücksichtigung des Handelns der Konkurrenten.",
      "merksatz": "Jeder handelt **optimal, gegeben das Handeln der anderen**."
    },
    {
      "id": "K6-gefangenendilemma",
      "begriff": "Gefangenendilemma",
      "definition": "Anschauliches Beispiel eines Spiels, das verdeutlicht, weshalb Kooperation zwischen den Akteuren selbst dann schwerfällt, wenn sie für alle Seiten Vorteile brächte.",
      "merksatz": "Zeigt, warum **Kooperation scheitert**, obwohl sie **allen nützen** würde."
    },
    {
      "id": "K6-extensivform",
      "begriff": "Extensivform",
      "definition": "Darstellung möglicher Handlungen in einem Spiel in Form eines Entscheidungsbaums.",
      "merksatz": "Spiel als **Entscheidungsbaum**.",
      "fett": [
        "Entscheidungsbaums"
      ]
    },
    {
      "id": "K6-rueckwaertsinduktion",
      "begriff": "Rückwärtsinduktion",
      "definition": "Methode zur Ermittlung des Nash-Gleichgewichts in sequenziellen Spielen.",
      "merksatz": "Methode, um das **Nash-Gleichgewicht in sequenziellen Spielen** zu finden."
    },
    {
      "id": "K6-vorteil-des-ersten-zugs",
      "begriff": "Vorteil des ersten Zugs",
      "definition": "Häufig anzutreffender Vorteil des Akteurs, der in einem sequenziellen Spiel zuerst handeln darf.",
      "merksatz": "**Wer zuerst zieht**, ist im sequenziellen Spiel oft **im Vorteil**."
    },
    {
      "id": "K6-leere-drohung",
      "begriff": "Leere Drohung",
      "definition": "Ankündigung ohne bindende Folgen, nicht glaubwürdig.",
      "fliesstext": true
    },
    {
      "id": "K6-glaubwuerdige-verpflichtung",
      "begriff": "Glaubwürdige Verpflichtung",
      "definition": "Vorab-Bindung (z. B. hohe Strafzahlungen), sodass die angekündigte Handlung zur besten wird.",
      "fliesstext": true
    },
    {
      "id": "K6-gleichgewicht-des-schreckens",
      "begriff": "Gleichgewicht des Schreckens",
      "definition": "Im Kalten Krieg geprägter Begriff für den Zustand des atomaren Rüstungswettlaufs zwischen den USA und der Sowjetunion.",
      "merksatz": "**Atomares Wettrüsten** zwischen **USA und Sowjetunion** im Kalten Krieg.",
      "fett": [
        "Kalten Krieg",
        "atomaren Rüstungswettlaufs"
      ]
    }
  ],
  "pakete": [
    {
      "name": "Was ist ein Spiel?",
      "karten": [
        "spiel",
        "auszahlung",
        "kooperatives-spiel",
        "nichtkooperatives-spiel",
        "gemeinsames-wissen"
      ]
    },
    {
      "name": "Simultane Spiele",
      "karten": [
        "simultanes-spiel",
        "auszahlungsmatrix",
        "dominante-strategie",
        "gleichgewicht-in-dominanten-strategien",
        "nash-gleichgewicht",
        "gefangenendilemma"
      ]
    },
    {
      "name": "Sequenzielle Spiele",
      "karten": [
        "sequenzielles-spiel",
        "extensivform",
        "rueckwaertsinduktion",
        "vorteil-des-ersten-zugs"
      ]
    },
    {
      "name": "Drohung & Verpflichtung",
      "karten": [
        "leere-drohung",
        "glaubwuerdige-verpflichtung",
        "gleichgewicht-des-schreckens"
      ]
    }
  ],
  "fragen": [
    {
      "id": "L6-01",
      "lektion": 6,
      "thema": "Grundbegriffe der Spieltheorie",
      "typ": "mc",
      "frage": "Was ist ein „Spiel“ im Sinne der Spieltheorie?",
      "optionen": [
        "Ein Modell einer Entscheidungssituation, in der sich mehrere Beteiligte gegenseitig beeinflussen",
        "Ein Gesellschaftsspiel mit festen Regeln, bei dem es stets Gewinner und Verlierer gibt",
        "Ein Zufallsexperiment, dessen Ausgang nicht von den Entscheidungen der Beteiligten abhängt",
        "Ein Modell der Entscheidung eines einzelnen Akteurs, der von niemandem beeinflusst wird"
      ],
      "richtig": 0,
      "erklaerung": "Die Konsequenzen einer Entscheidung hängen auch vom Handeln anderer ab (strategische Interaktion). Die Spieltheorie wird auch als interaktive Entscheidungstheorie bezeichnet.",
      "afb": 1
    },
    {
      "id": "L6-02",
      "lektion": 6,
      "thema": "Grundbegriffe der Spieltheorie",
      "typ": "mc",
      "frage": "Was ist eine Auszahlung?",
      "optionen": [
        "Der Wert, der einem möglichen Ergebnis des Spiels beigemessen wird",
        "Der vollständige Handlungsplan, den ein Spieler im Spiel verfolgt",
        "Die Anzahl der Spieler und Züge, die ein Spiel insgesamt umfasst",
        "Der Betrag, den ein Spieler zu Beginn als Einsatz leisten muss"
      ],
      "richtig": 0,
      "erklaerung": "Bei Unternehmen ist die Auszahlung meist Gewinn oder Verlust.",
      "afb": 1
    },
    {
      "id": "L6-03",
      "lektion": 6,
      "thema": "Grundbegriffe der Spieltheorie",
      "typ": "mc",
      "frage": "Was unterscheidet kooperative von nichtkooperativen Spielen?",
      "optionen": [
        "In kooperativen Spielen sind bindende Verträge möglich, in nichtkooperativen nicht",
        "Kooperative Spiele haben mehr als zwei Spieler, nichtkooperative genau zwei",
        "Nichtkooperative Spiele sind immer sequenziell, kooperative immer simultan",
        "In kooperativen Spielen gibt es keine Auszahlungen, in nichtkooperativen schon"
      ],
      "richtig": 0,
      "erklaerung": "Oligopolisten können keine durchsetzbaren Preis- oder Mengenabsprachen treffen (rechtlich untersagt): nichtkooperatives Spiel.",
      "afb": 2
    },
    {
      "id": "L6-04",
      "lektion": 6,
      "thema": "Grundbegriffe der Spieltheorie",
      "typ": "mc",
      "frage": "Was bedeutet „gemeinsames Wissen“ (common knowledge)?",
      "optionen": [
        "Alle kennen die Information, wissen, dass alle sie kennen, wissen auch das usw.",
        "Jeder Spieler kennt vor seinem Zug die gewählten Strategien aller anderen",
        "Nur ein Spieler kennt die Information, die anderen müssen sie erschließen",
        "Die Spieler tauschen vor dem Spiel ihre Informationen verbindlich aus"
      ],
      "richtig": 0,
      "erklaerung": "Gemeinsames Wissen umfasst auch das Wissen über das Wissen der anderen.",
      "afb": 2
    },
    {
      "id": "L6-05",
      "lektion": 6,
      "thema": "Grundbegriffe der Spieltheorie",
      "typ": "mc",
      "frage": "Worin unterscheiden sich simultane und sequenzielle Spiele?",
      "optionen": [
        "Simultan: keiner kennt die Entscheidung der anderen; sequenziell: man kennt frühere Züge",
        "Simultan: die Spieler kooperieren; sequenziell: die Spieler handeln nichtkooperativ",
        "Simultan: es gibt nur einen Spieler; sequenziell: mehrere Spieler ziehen nacheinander",
        "Simultan: man kennt frühere Züge; sequenziell: keiner kennt die Entscheidung der anderen"
      ],
      "richtig": 0,
      "erklaerung": "Beispiele: Schere-Stein-Papier (simultan), Schach (sequenziell mit perfekter Information), Poker (sequenziell mit imperfekter Information).",
      "afb": 1
    },
    {
      "id": "L6-06",
      "lektion": 6,
      "thema": "Grundbegriffe der Spieltheorie",
      "typ": "mc",
      "frage": "Wie nennt man die Darstellung der Auszahlungen für jede Entscheidungskombination in einer Tabelle?",
      "optionen": [
        "Auszahlungsmatrix",
        "Entscheidungsbaum",
        "Extensivform",
        "Isoquantentabelle"
      ],
      "richtig": 0,
      "erklaerung": "In der Auszahlungsmatrix steht die erste Zahl für den Spieler links (Zeilen), die zweite für den Spieler oben (Spalten). Entscheidungsbaum = Extensivform für sequenzielle Spiele.",
      "afb": 1
    },
    {
      "id": "L6-07",
      "lektion": 6,
      "thema": "Dominante Strategien",
      "typ": "mc",
      "frage": "Was ist eine dominante Strategie?",
      "optionen": [
        "Eine Strategie, die unabhängig vom Verhalten des anderen immer optimal ist",
        "Eine Strategie, die nur dann optimal ist, wenn beide Spieler kooperieren",
        "Eine Strategie, die beiden Spielern zusammen den höchsten Gesamtgewinn bringt",
        "Eine Strategie, die der andere Spieler nicht kennt und nicht vorhersehen kann"
      ],
      "richtig": 0,
      "erklaerung": "Haben alle Spieler eine dominante Strategie, ergibt sich ein Gleichgewicht in dominanten Strategien.",
      "afb": 1
    },
    {
      "id": "L6-08",
      "lektion": 6,
      "thema": "Dominante Strategien",
      "typ": "mc",
      "frage": "Werbespiel: A und B wählen „Werbung“ oder „keine Werbung“. Auszahlungen (A, B): (W, W) = 10, 5; (W, k) = 15, 0; (k, W) = 6, 8; (k, k) = 10, 2. Welchen Gewinn erzielt B, wenn nur A wirbt?",
      "optionen": [
        "0",
        "5",
        "8",
        "15"
      ],
      "richtig": 0,
      "erklaerung": "Im Feld „A wirbt, B wirbt nicht“ lautet die Auszahlung 15, 0. B erzielt keinen Gewinn.",
      "afb": 2
    },
    {
      "id": "L6-09",
      "lektion": 6,
      "thema": "Dominante Strategien",
      "typ": "mc",
      "frage": "Im Werbespiel (W, W) = 10, 5; (W, k) = 15, 0; (k, W) = 6, 8; (k, k) = 10, 2: Welches Ergebnis stellt sich ein?",
      "optionen": [
        "Beide werben (Gleichgewicht in dominanten Strategien)",
        "Beide verzichten auf Werbung (kooperatives Ergebnis)",
        "A wirbt, B verzichtet (höchste Auszahlung für A)",
        "B wirbt, A verzichtet (höchste Auszahlung für B)"
      ],
      "richtig": 0,
      "erklaerung": "Für A ist Werbung besser (10 > 6 bzw. 15 > 10), für B ebenfalls (5 > 0 bzw. 8 > 2). Beide Unternehmen haben eine dominante Strategie.",
      "afb": 2
    },
    {
      "id": "L6-10",
      "lektion": 6,
      "thema": "Dominante Strategien",
      "typ": "mc",
      "frage": "Im modifizierten Werbespiel steigt A's Auszahlung bei (k, k) auf 20 (Matrix: (W, W) = 10, 5; (W, k) = 15, 0; (k, W) = 6, 8; (k, k) = 20, 2). Welche Aussage stimmt?",
      "optionen": [
        "A hat keine dominante Strategie mehr, B wirbt weiterhin dominant",
        "A wirbt weiterhin dominant, B hat keine dominante Strategie mehr",
        "Weder A noch B haben nach der Änderung eine dominante Strategie",
        "A und B haben beide weiterhin „Werbung“ als dominante Strategie"
      ],
      "richtig": 0,
      "erklaerung": "A's beste Antwort hängt von B ab: Wirbt B, ist Werbung besser (10 > 6); wirbt B nicht, ist keine Werbung besser (20 > 15). Wegen B's dominanter Strategie wählt A „Werbung“.",
      "afb": 3
    },
    {
      "id": "L6-11",
      "lektion": 6,
      "thema": "Nash-Gleichgewicht",
      "typ": "mc",
      "frage": "Wie ist ein Nash-Gleichgewicht definiert?",
      "optionen": [
        "Jeder wählt bei gegebenen Entscheidungen der anderen das Beste, keiner will abweichen",
        "Alle Spieler erzielen gleichzeitig die höchstmögliche Auszahlung, die das Spiel zulässt",
        "Alle Spieler kooperieren und schließen bindende Verträge über ihre Strategien ab",
        "Jeder wählt unabhängig von den anderen die Strategie mit dem geringsten Risiko"
      ],
      "richtig": 0,
      "erklaerung": "Das Nash-Gleichgewicht schließt ein koordiniertes gemeinsames Abweichen mit besserem Ergebnis nicht aus.",
      "afb": 1
    },
    {
      "id": "L6-12",
      "lektion": 6,
      "thema": "Nash-Gleichgewicht",
      "typ": "mc",
      "frage": "In welchem Verhältnis steht das Gleichgewicht in dominanten Strategien zum Nash-Gleichgewicht?",
      "optionen": [
        "Es ist ein Sonderfall des Nash-Gleichgewichts, das weiter gefasst ist",
        "Es ist weiter gefasst; das Nash-Gleichgewicht ist ein Sonderfall davon",
        "Es ist ein völlig anderes Konzept ohne Bezug zum Nash-Gleichgewicht",
        "Beide Konzepte sind identisch und beschreiben stets dasselbe Ergebnis"
      ],
      "richtig": 0,
      "erklaerung": "Ein Nash-Gleichgewicht gibt es auch, wenn nicht jeder Spieler eine dominante Strategie hat.",
      "afb": 2
    },
    {
      "id": "L6-13",
      "lektion": 6,
      "thema": "Nash-Gleichgewicht",
      "typ": "mc",
      "frage": "Produktwahlspiel (Müslifitt / Naturgenuss): (knusprig, knusprig) = −5, −5; (knusprig, süß) = 10, 20; (süß, knusprig) = 20, 10; (süß, süß) = −5, −5. Wie viele Nash-Gleichgewichte gibt es?",
      "optionen": [
        "Zwei: (knusprig, süß) und (süß, knusprig)",
        "Eines: (süß, knusprig), da Müslifitt dort 20 erhält",
        "Keines, da beide Unternehmen gleiche Präferenzen haben",
        "Vier, da jede Kombination ein Gleichgewicht sein kann"
      ],
      "richtig": 0,
      "erklaerung": "In beiden Feldern mit unterschiedlicher Wahl hat keiner einen Anreiz abzuweichen (Verlust von −5). Welches eintritt, lässt sich ohne zusätzliche Informationen nicht vorhersagen.",
      "afb": 3
    },
    {
      "id": "L6-14",
      "lektion": 6,
      "thema": "Nash-Gleichgewicht",
      "typ": "mc",
      "frage": "Kann ein Spiel mehrere oder gar kein Nash-Gleichgewicht haben?",
      "optionen": [
        "Ja, es kann mehrere oder auch gar kein Nash-Gleichgewicht geben",
        "Nein, jedes Spiel hat immer genau ein Nash-Gleichgewicht",
        "Nein, es gibt immer mindestens zwei Nash-Gleichgewichte",
        "Ja, aber nur sequenzielle Spiele haben Nash-Gleichgewichte"
      ],
      "richtig": 0,
      "erklaerung": "Beim Produktwahlspiel gibt es zwei, andere Spiele haben keines.",
      "afb": 2
    },
    {
      "id": "L6-15",
      "lektion": 6,
      "thema": "Gefangenendilemma",
      "typ": "mc",
      "frage": "Gefangenendilemma: Beide gestehen = je 5 Jahre; beide leugnen = je 2 Jahre; nur einer gesteht = 0 Jahre für ihn, 10 für den anderen. Was ist das Nash-Gleichgewicht?",
      "optionen": [
        "Beide gestehen (je 5 Jahre)",
        "Beide leugnen (je 2 Jahre)",
        "Nur A gesteht (0 und 10 Jahre)",
        "Es gibt kein Nash-Gleichgewicht"
      ],
      "richtig": 0,
      "erklaerung": "„Gestehen“ ist für beide dominante Strategie. Beide stellen sich schlechter, als wenn beide leugnen würden.",
      "afb": 2
    },
    {
      "id": "L6-16",
      "lektion": 6,
      "thema": "Gefangenendilemma",
      "typ": "mc",
      "frage": "Warum gestehen beide Gefangenen, obwohl beide besser fahren würden, wenn sie leugneten?",
      "optionen": [
        "Weil sie sich nicht verbindlich absprechen können und Gestehen dominant ist",
        "Weil sie die angedrohten Strafen nicht kennen und das Risiko scheuen",
        "Weil das Leugnen vor Gericht verboten ist und zusätzlich bestraft wird",
        "Weil sie nicht rational handeln und ihre Auszahlungen falsch einschätzen"
      ],
      "richtig": 0,
      "erklaerung": "Das Gefangenendilemma zeigt den Widerspruch zwischen individueller und kollektiver Rationalität: Kooperation scheitert, obwohl alle davon profitieren würden.",
      "afb": 2
    },
    {
      "id": "L6-17",
      "lektion": 6,
      "thema": "Gefangenendilemma",
      "typ": "mc",
      "frage": "Was beschreibt das „Gleichgewicht des Schreckens“?",
      "optionen": [
        "Das Wettrüsten im Kalten Krieg als Gefangenendilemma (Aufrüsten dominant)",
        "Einen stabilen Frieden, weil beide Staaten ihre Waffen vollständig abgebaut haben",
        "Eine verbindliche Abrüstungsvereinbarung, an die sich beide Staaten dauerhaft halten",
        "Die Vorherrschaft eines einzelnen Staates, der dadurch alle anderen abschreckt"
      ],
      "richtig": 0,
      "erklaerung": "Kollektiv rational wäre eine verbindliche Abrüstungsvereinbarung, individuell rational ist aber Aufrüstung.",
      "afb": 2
    },
    {
      "id": "L6-18",
      "lektion": 6,
      "thema": "Gefangenendilemma",
      "typ": "mc",
      "frage": "Duopol-Gefangenendilemma (Gewinn in Tsd. €): (40, 40) = 1.600, 1.600; (40 für A, 30 für B) = 2.000, 1.500; (30, 40) = 1.500, 2.000; (30, 30) = 1.800, 1.800. Wofür entscheiden sich beide?",
      "optionen": [
        "Beide fördern 40 Mio. Liter, jeder erzielt 1.600 Tsd. €",
        "Beide fördern 30 Mio. Liter, jeder erzielt 1.800 Tsd. €",
        "A fördert 40, B 30 Mio. Liter (2.000 und 1.500 Tsd. €)",
        "A fördert 30, B 40 Mio. Liter (1.500 und 2.000 Tsd. €)"
      ],
      "richtig": 0,
      "erklaerung": "40 ist dominante Strategie. Das kooperative Ergebnis (30, 30) mit je 1.800 wäre besser, ist aber nicht stabil, da jeder durch einseitiges Abweichen auf 2.000 käme.",
      "afb": 3
    },
    {
      "id": "L6-19",
      "lektion": 6,
      "thema": "Sequenzielle Spiele",
      "typ": "mc",
      "frage": "Was versteht man unter dem „Vorteil des ersten Zugs“?",
      "optionen": [
        "Wer im sequenziellen Spiel zuerst zieht, schafft Tatsachen und ist meist besser gestellt",
        "Wer im sequenziellen Spiel zuerst zieht, gibt Informationen preis und verliert meist",
        "Wer zuerst zieht, kennt bereits die Entscheidung des anderen und kann darauf reagieren",
        "Beide Spieler ziehen gleichzeitig, doch der erste erhält einen festen Zusatzgewinn"
      ],
      "richtig": 0,
      "erklaerung": "Beispiel: Müslifitt führt zuerst süßes Müsli ein (Gewinn 20), Naturgenuss kann dann nur noch knuspriges einführen (Gewinn 10).",
      "afb": 2
    },
    {
      "id": "L6-20",
      "lektion": 6,
      "thema": "Sequenzielle Spiele",
      "typ": "mc",
      "frage": "Wie wird ein sequenzielles Spiel in Extensivform dargestellt?",
      "optionen": [
        "Als Entscheidungsbaum mit Knoten, Ästen und Auszahlungen",
        "Als Auszahlungsmatrix mit Zeilen und Spalten je Spieler",
        "Als Nachfragekurve mit den Strategien beider Spieler",
        "Als Indifferenzkurve mit gleichwertigen Auszahlungen"
      ],
      "richtig": 0,
      "erklaerung": "Der oberste Knoten heißt Wurzel oder Stamm. Die erste Zahl am Ende der Äste ist die Auszahlung des Spielers, der zuerst zieht.",
      "afb": 1
    },
    {
      "id": "L6-21",
      "lektion": 6,
      "thema": "Sequenzielle Spiele",
      "typ": "mc",
      "frage": "Welche Methode dient zur Ermittlung des Nash-Gleichgewichts in sequenziellen Spielen?",
      "optionen": [
        "Rückwärtsinduktion",
        "Vorwärtsinduktion",
        "Falsifikation",
        "Optimierung der Budgetgeraden"
      ],
      "richtig": 0,
      "erklaerung": "Man geht vom Ende des Entscheidungsbaums rückwärts und prüft, wie der zuletzt Ziehende auf jede Entscheidung reagieren würde.",
      "afb": 2
    },
    {
      "id": "L6-22",
      "lektion": 6,
      "thema": "Sequenzielle Spiele",
      "typ": "mc",
      "frage": "Produktwahlspiel sequenziell, Müslifitt zieht zuerst: (knusprig, knusprig) = −5, −5; (knusprig, süß) = 10, 20; (süß, knusprig) = 20, 10; (süß, süß) = −5, −5. Wie lautet das Ergebnis?",
      "optionen": [
        "Müslifitt wählt süß, Naturgenuss knusprig (Auszahlungen 20 und 10)",
        "Müslifitt wählt knusprig, Naturgenuss süß (Auszahlungen 10 und 20)",
        "Beide wählen süß (Auszahlungen −5 und −5)",
        "Beide wählen knusprig (Auszahlungen −5 und −5)"
      ],
      "richtig": 0,
      "erklaerung": "Rückwärtsinduktion: Naturgenuss wählt jeweils das andere. Müslifitt erzielt bei süß 20, bei knusprig nur 10, wählt also süß.",
      "afb": 3
    },
    {
      "id": "L6-23",
      "lektion": 6,
      "thema": "Drohungen & Glaubwürdigkeit",
      "typ": "mc",
      "frage": "Im Eingangsbeispiel kündigt Jan-Philipp per Pressemitteilung einen Markteintritt an, doch die Universalbank tritt dennoch ein. Warum war die Ankündigung nicht glaubwürdig?",
      "optionen": [
        "Sie war eine leere Drohung: Nach dem Eintritt der Bank lohnt der Eintritt nicht mehr",
        "Die Pressemitteilung kam zu spät, die Bank hatte ihre Planung schon abgeschlossen",
        "Das Fintech wollte keine Gewinne erzielen und hatte daher kein glaubhaftes Motiv",
        "Der Markteintritt war für Fintechs gesetzlich verboten, das wusste auch die Bank"
      ],
      "richtig": 0,
      "erklaerung": "Eine Ankündigung ist nur glaubwürdig, wenn ihre Ausführung auch im eigenen Interesse ist. Das Fintech steht nach dem Eintritt der Bank bei Eintritt schlechter da.",
      "afb": 3
    },
    {
      "id": "L6-24",
      "lektion": 6,
      "thema": "Drohungen & Glaubwürdigkeit",
      "typ": "mc",
      "frage": "Wie kann das Fintech seiner Ankündigung Glaubwürdigkeit verleihen?",
      "optionen": [
        "Durch eine bindende Verpflichtung, etwa Verträge mit hohen Strafen bei Nichteintritt",
        "Durch mehr Werbung, die den geplanten Markteintritt in der Öffentlichkeit bekannt macht",
        "Durch einen vorläufigen Verzicht auf den Markteintritt, um die Bank zu beruhigen",
        "Durch Preissenkungen bei bestehenden Produkten, um Stärke zu demonstrieren"
      ],
      "richtig": 0,
      "erklaerung": "Mit Strafzahlungen (−3) wird „Markteintritt“ zur dominanten Strategie. Die Konkurrenz weiß dann, dass das Fintech auf jeden Fall eintritt.",
      "afb": 3
    },
    {
      "id": "L6-25",
      "lektion": 6,
      "thema": "Drohungen & Glaubwürdigkeit",
      "typ": "mc",
      "frage": "Worin besteht das Paradoxon der glaubwürdigen Verpflichtung?",
      "optionen": [
        "Eine scheinbar nachteilige Selbstbindung kann zum Vorteil werden, weil sie Konkurrenten abschreckt",
        "Mehr Handlungsoptionen sind für einen Spieler immer besser als weniger, auch bei Konkurrenz",
        "Verpflichtungen schaden immer, weil sie die eigenen Handlungsmöglichkeiten einschränken",
        "Eine Selbstbindung verändert die Auszahlungen nicht und ist daher strategisch wirkungslos"
      ],
      "richtig": 0,
      "erklaerung": "Das Fintech riskiert hohe Strafzahlungen und erreicht dadurch, dass kein Konkurrent mehr bereit ist einzutreten.",
      "afb": 3
    },
    {
      "id": "L6-26",
      "lektion": 6,
      "thema": "Drohungen & Glaubwürdigkeit",
      "typ": "mc",
      "frage": "Im Markteintrittsspiel (Fintech / Universalbank) gilt: Eintritt beider = −2, −2; nur einer tritt ein = 10 für ihn, 0 für den anderen; kein Eintritt = 0, 0. Wer profitiert vom Vorteil des ersten Zugs?",
      "optionen": [
        "Die Universalbank, weil sie als Erste in den Markt eintritt",
        "Das Fintech, weil es seinen Eintritt zuerst ankündigt",
        "Beide gleichermaßen, weil die Auszahlungen symmetrisch sind",
        "Keiner, weil beide Unternehmen gleichzeitig entscheiden"
      ],
      "richtig": 0,
      "erklaerung": "Durch den tatsächlichen Markteintritt schafft die Bank eine feststehende Tatsache. Eine bloße Ankündigung ohne Verpflichtung ist kein Zug.",
      "afb": 3
    },
    {
      "id": "L6-27",
      "lektion": 6,
      "thema": "Gefangenendilemma",
      "typ": "offen",
      "frage": "Erklären Sie das Gefangenendilemma und übertragen Sie es auf ein Duopol (z. B. Trinkwasser).",
      "stichworte": [
        "dominante Strategie: gestehen / höhere Menge",
        "Nash-Gleichgewicht ist für beide schlechter als Kooperation",
        "keine verbindliche Absprache möglich",
        "individuelle vs. kollektive Rationalität",
        "Duopol: Anreiz, mehr als Monopolmenge zu fördern"
      ],
      "musterantwort": "Beide Gefangene können sich nicht absprechen und haben mit „gestehen“ eine dominante Strategie. Das Nash-Gleichgewicht (beide gestehen) ist schlechter als „beide leugnen“: Widerspruch zwischen individueller und kollektiver Rationalität. Im Duopol wäre die Aufteilung der Monopolmenge besser, doch jedes Unternehmen hat einen Anreiz, mehr zu fördern. Beide fördern mehr und erzielen weniger Gewinn.",
      "afb": 3,
      "punkte": 6,
      "fett": [
        "nicht absprechen",
        "dominante Strategie",
        "Nash-Gleichgewicht (beide gestehen)",
        "schlechter als „beide leugnen“",
        "individueller und kollektiver Rationalität",
        "Anreiz, mehr zu fördern",
        "weniger Gewinn"
      ]
    },
    {
      "id": "L6-28",
      "lektion": 6,
      "thema": "Nash-Gleichgewicht",
      "typ": "offen",
      "frage": "Grenzen Sie dominante Strategie, Gleichgewicht in dominanten Strategien und Nash-Gleichgewicht voneinander ab.",
      "stichworte": [
        "dominante Strategie: unabhängig vom Verhalten der anderen optimal",
        "Gleichgewicht in dominanten Strategien: alle Spieler haben eine",
        "Nash: beste Antwort auf Verhalten der anderen, kein Anreiz abzuweichen",
        "Sonderfall / weiter gefasst",
        "mehrere oder kein Nash-Gleichgewicht möglich"
      ],
      "musterantwort": "Eine dominante Strategie ist unabhängig von der Aktion der anderen immer optimal. Haben alle Spieler eine, ergibt sich ein Gleichgewicht in dominanten Strategien. Das Nash-Gleichgewicht ist weiter gefasst: Jeder wählt die beste Antwort auf das Verhalten der anderen, keiner hat Anreiz abzuweichen; das Gleichgewicht in dominanten Strategien ist ein Sonderfall. Es kann mehrere oder keine Nash-Gleichgewichte geben.",
      "afb": 3,
      "punkte": 6,
      "fett": [
        "dominante Strategie",
        "immer optimal",
        "Gleichgewicht in dominanten Strategien",
        "Nash-Gleichgewicht ist weiter gefasst",
        "beste Antwort",
        "keiner hat Anreiz abzuweichen",
        "Sonderfall",
        "mehrere oder keine"
      ]
    },
    {
      "id": "L6-29",
      "lektion": 6,
      "thema": "Drohungen & Glaubwürdigkeit",
      "typ": "offen",
      "frage": "Erläutern Sie die Begriffe leere Drohung und glaubwürdige Verpflichtung an einem Markteintrittsspiel.",
      "stichworte": [
        "leere Drohung: Ankündigung, deren Ausführung nicht im eigenen Interesse liegt",
        "Vorteil des ersten Zugs",
        "glaubwürdige Verpflichtung: Selbstbindung / Strafzahlungen",
        "Auszahlungen werden verändert",
        "Konkurrenz wird abgeschreckt"
      ],
      "musterantwort": "Eine leere Drohung (z. B. Ankündigung des Markteintritts) ist unglaubwürdig, wenn die Ausführung nach dem Eintritt des Konkurrenten nicht im eigenen Interesse liegt. Der erste Zug verschafft einen Vorteil. Eine glaubwürdige Verpflichtung, etwa Strafzahlungen bei ausbleibendem Markteintritt, verändert die Auszahlungen so, dass Eintritt dominante Strategie wird. Die Konkurrenz tritt dann nicht ein.",
      "afb": 3,
      "punkte": 6,
      "fett": [
        "leere Drohung",
        "unglaubwürdig",
        "nicht im eigenen Interesse",
        "erste Zug verschafft einen Vorteil",
        "glaubwürdige Verpflichtung",
        "Strafzahlungen",
        "Eintritt dominante Strategie"
      ]
    },
    {
      "id": "L6-O1",
      "lektion": 6,
      "thema": "Grundbegriffe der Spieltheorie",
      "frage": "Grenzen Sie kooperative von nichtkooperativen sowie simultane von sequenziellen Spielen ab.",
      "stichworte": [
        "kooperativ: bindende Verträge möglich",
        "nichtkooperativ: keine bindenden Verträge",
        "simultan: keiner kennt die Entscheidung des anderen vorab",
        "sequenziell: nacheinander, frühere Entscheidungen bekannt",
        "Darstellung: Auszahlungsmatrix vs. Extensivform"
      ],
      "musterantwort": "In kooperativen Spielen können die Handelnden bindende Verträge abschließen, in nichtkooperativen ist das Aushandeln und Durchsetzen bindender Verträge nicht möglich. In simultanen Spielen kennt keiner die Entscheidung des anderen vorab; sie werden mit einer Auszahlungsmatrix dargestellt. In sequenziellen Spielen handeln die Akteure nacheinander und kennen frühere Entscheidungen; Darstellung als Entscheidungsbaum (Extensivform).",
      "afb": 1,
      "typ": "offen",
      "punkte": 2,
      "fett": [
        "kooperativen Spielen",
        "bindende Verträge",
        "nichtkooperativen",
        "simultanen Spielen",
        "Auszahlungsmatrix",
        "sequenziellen Spielen",
        "nacheinander",
        "Entscheidungsbaum (Extensivform)"
      ]
    },
    {
      "id": "L6-O2",
      "lektion": 6,
      "thema": "Dominante Strategien",
      "frage": "Werbespiel: (W,W)=10,5; (W,k)=15,0; (k,W)=6,8; (k,k)=10,2 (erste Zahl A). Ermitteln Sie die dominanten Strategien und das Ergebnis des Spiels.",
      "stichworte": [
        "A: Werbung immer besser (10>6, 15>10)",
        "B: Werbung immer besser (5>0, 8>2)",
        "beide haben dominante Strategie Werbung",
        "Ergebnis (Werbung, Werbung) mit 10, 5",
        "Gleichgewicht in dominanten Strategien"
      ],
      "musterantwort": "Für A ist Werbung immer besser: Wirbt B, erhält A 10 statt 6; wirbt B nicht, 15 statt 10. Für B ist Werbung ebenfalls immer besser: 5 statt 0 bzw. 8 statt 2. Beide haben damit die dominante Strategie Werbung. Das Ergebnis (Werbung, Werbung) mit den Auszahlungen 10 und 5 ist ein Gleichgewicht in dominanten Strategien.",
      "afb": 2,
      "typ": "offen",
      "punkte": 4,
      "fett": [
        "Für A ist Werbung immer besser",
        "Für B ist Werbung ebenfalls immer besser",
        "dominante Strategie Werbung",
        "(Werbung, Werbung)",
        "Gleichgewicht in dominanten Strategien"
      ]
    },
    {
      "id": "L6-O3",
      "lektion": 6,
      "thema": "Nash-Gleichgewicht",
      "frage": "Erläutern Sie am Produktwahlspiel (knusprig/süß), warum ein Spiel mehrere Nash-Gleichgewichte haben kann.",
      "stichworte": [
        "Nash: beste Antwort auf das Verhalten des anderen, kein Anreiz abzuweichen",
        "(knusprig, süß) und (süß, knusprig) sind Gleichgewichte",
        "gleiche Wahl führt zu −5 für beide",
        "keine dominante Strategie",
        "welches eintritt, ist offen"
      ],
      "musterantwort": "Im Nash-Gleichgewicht wählt jeder die beste Antwort auf das Verhalten des anderen, sodass keiner einseitig abweichen will. Wählen beide dieselbe Sorte, erhalten beide −5. Bietet ein Hersteller knusprig an, ist süß die beste Antwort des anderen und umgekehrt. Daher sind (knusprig, süß) und (süß, knusprig) beide Nash-Gleichgewichte. Es gibt keine dominante Strategie, und welches Gleichgewicht eintritt, ist offen.",
      "afb": 3,
      "typ": "offen",
      "punkte": 6,
      "fett": [
        "beste Antwort",
        "keiner einseitig abweichen will",
        "−5",
        "(knusprig, süß) und (süß, knusprig)",
        "keine dominante Strategie"
      ]
    },
    {
      "id": "L6-O4",
      "lektion": 6,
      "thema": "Sequenzielle Spiele",
      "frage": "Erläutern Sie den Vorteil des ersten Zugs am sequenziellen Produktwahlspiel und nennen Sie die Lösungsmethode.",
      "stichworte": [
        "sequenziell: Müslifitt zieht zuerst",
        "Rückwärtsinduktion / Lösung von hinten",
        "Müslifitt wählt süß, Naturgenuss antwortet knusprig",
        "Auszahlung 20 zu 10",
        "Erster schafft feststehende Tatsache"
      ],
      "musterantwort": "Im sequenziellen Spiel entscheidet Müslifitt zuerst. Gelöst wird per Rückwärtsinduktion: Müslifitt weiß, dass Naturgenuss auf süß mit knusprig antwortet (und umgekehrt), und wählt daher süß. Naturgenuss reagiert mit knusprig, die Auszahlungen sind 20 zu 10. Der erste Spieler schafft eine feststehende Tatsache und ist besser gestellt: Vorteil des ersten Zugs.",
      "afb": 2,
      "typ": "offen",
      "punkte": 4,
      "fett": [
        "sequenziellen Spiel",
        "Rückwärtsinduktion",
        "wählt daher süß",
        "20 zu 10",
        "feststehende Tatsache",
        "Vorteil des ersten Zugs"
      ]
    },
    {
      "id": "L6-O5",
      "lektion": 6,
      "thema": "Gefangenendilemma",
      "frage": "Erläutern Sie das Gleichgewicht des Schreckens als Gefangenendilemma.",
      "stichworte": [
        "Kalter Krieg: USA und Sowjetunion",
        "Aufrüstung ist für jeden dominante Strategie",
        "beide rüsten auf und sind gefährdet",
        "beidseitige Abrüstung wäre besser (sicher)",
        "keine verbindliche Absprache, Kooperation scheitert"
      ],
      "musterantwort": "Im Kalten Krieg standen USA und Sowjetunion vor der Wahl zwischen Aufrüstung und Abrüstung. Für jeden war Aufrüstung die dominante Strategie, denn bei Abrüstung des anderen wird man mächtig, bei dessen Aufrüstung wäre man sonst schwach. Beide rüsten auf und sind dauerhaft gefährdet, obwohl beidseitige Abrüstung für beide sicherer wäre. Wie im Gefangenendilemma scheitert die Kooperation an fehlender verbindlicher Absprache.",
      "afb": 3,
      "typ": "offen",
      "punkte": 6,
      "fett": [
        "Aufrüstung und Abrüstung",
        "Aufrüstung die dominante Strategie",
        "dauerhaft gefährdet",
        "beidseitige Abrüstung",
        "Gefangenendilemma",
        "fehlender verbindlicher Absprache"
      ]
    },
    {
      "id": "E6-01",
      "lektion": 6,
      "thema": "Folienfragen „Einfach erklären“",
      "typ": "ee",
      "frage": "Definieren Sie den Begriff „gemeinsames Wissen“.",
      "stichworte": [
        "Wissen nicht nur Kenntnis eines Sachverhalts",
        "sondern auch Kenntnisse über das Wissen der anderen",
        "jeder weiß, dass alle es wissen, usw."
      ],
      "musterantwort": "Gemeinsames Wissen (engl. „common knowledge“): Spieltheoretisches Konzept, wonach das Wissen der Spieler nicht allein in der reinen Kenntnis eines Sachverhalts oder Ereignisses, sondern auch aus Kenntnissen der einzelnen Spieler über ihr Wissen untereinander besteht.\nGenauer (Skript): Es sind Informationen und Ereignisse, die nicht nur jeder einzelne Spieler kennt, sondern von denen jeder auch weiß, dass sie allen anderen Spielern bekannt sind, und zudem, dass auch alle wiederum wissen, dass jeder weiß, dass sie allen bekannt sind usw.\nEinordnung: Das Skript geht von rationalen Teilnehmern mit vollständigen Informationen über ihre Handlungsmöglichkeiten und die daran geknüpften Auszahlungen aus.",
      "afb": 1,
      "punkte": 4,
      "fett": [
        "nicht allein in der reinen Kenntnis eines Sachverhalts",
        "Kenntnissen der einzelnen Spieler über ihr Wissen untereinander",
        "allen anderen Spielern bekannt"
      ]
    },
    {
      "id": "E6-02",
      "lektion": 6,
      "thema": "Folienfragen „Einfach erklären“",
      "typ": "ee",
      "frage": "Wie wird das Nash-Gleichgewicht definiert?",
      "stichworte": [
        "alle Akteure handeln optimal",
        "unter Berücksichtigung des Handelns der Konkurrenten",
        "kein Anreiz, einseitig die Strategie zu ändern",
        "Gleichgewicht in dominanten Strategien als Sonderfall",
        "kein, ein oder mehrere Nash-Gleichgewichte möglich"
      ],
      "musterantwort": "Nash-Gleichgewicht: Gleichgewicht, bei dem alle Akteure optimal handeln unter Berücksichtigung des Handelns der Konkurrenten.\nAusführlich (Skript): Ein stabiles Gleichgewicht, bei dem jedes Unternehmen die bestmögliche Entscheidung trifft, gegeben die Entscheidungen der anderen, und bei dem für kein Unternehmen ein Anreiz besteht, einseitig seine Strategie zu ändern.\nAbgrenzung: Das Gleichgewicht in dominanten Strategien ist ein Sonderfall des Nash-Gleichgewichts. Das Nash-Gleichgewicht ist weiter gefasst, denn es gilt auch, wenn nicht jeder Spieler eine dominante Strategie hat.\nEin Spiel muss kein eindeutiges Nash-Gleichgewicht haben: Manche Spiele haben keines, andere mehrere (Skript-Beispiel Müslifitt/Naturgenuss: zwei Nash-Gleichgewichte). Beispiel Werbespiel: Beide werben (10, 5), keiner kann sich durch einseitigen Wechsel verbessern.",
      "afb": 2,
      "punkte": 6,
      "fett": [
        "alle Akteure optimal handeln",
        "Berücksichtigung des Handelns der Konkurrenten",
        "kein Unternehmen ein Anreiz besteht, einseitig seine Strategie zu ändern",
        "Sonderfall",
        "weiter gefasst",
        "keines, andere mehrere"
      ]
    },
    {
      "id": "E6-03",
      "lektion": 6,
      "thema": "Folienfragen „Einfach erklären“",
      "typ": "ee",
      "frage": "Wann spricht man vom Vorteil des ersten Zugs?",
      "stichworte": [
        "Vorteil des Akteurs, der zuerst handeln darf",
        "in einem sequenziellen Spiel",
        "schafft feststehende Tatsache (Müslifitt: süß, 20 statt 10)"
      ],
      "musterantwort": "Vorteil des ersten Zugs: Häufig anzutreffender Vorteil des Akteurs, der in einem sequenziellen Spiel zuerst handeln darf.\nBeispiel aus dem Skript: Müslifitt führt als Erster die süße Geschmacksrichtung ein (Gewinn 20 statt 10 im umgekehrten Fall). Es schafft eine feststehende Tatsache, die Naturgenuss im Grunde nur die knusprige Richtung lässt.\nZweites Beispiel aus dem Skript: Wer als Erster in einen ausländischen Markt eintritt (Mobile-Payment-App), baut ohne Konkurrenz einen treuen Kundenstamm auf, den spätere Anbieter nur schwer einholen.",
      "afb": 1,
      "punkte": 4,
      "fett": [
        "Vorteil des Akteurs",
        "sequenziellen Spiel zuerst handeln",
        "feststehende Tatsache"
      ]
    },
    {
      "id": "L6-S01",
      "lektion": 6,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Zwei Tankstellen an einer Kreuzung legen jeden Morgen gleichzeitig ihre Preise fest, ohne die Entscheidung der anderen zu kennen. Was für ein Spiel ist das?",
      "optionen": [
        "Ein simultanes Spiel, darstellbar als Auszahlungsmatrix",
        "Ein sequenzielles Spiel, darstellbar als Entscheidungsbaum",
        "Ein kooperatives Spiel",
        "Gar kein Spiel, weil es um Preise geht"
      ],
      "richtig": 0,
      "erklaerung": "Simultan heißt: Keiner kennt den Zug des anderen vorher. Man stellt das in einer Auszahlungsmatrix dar.",
      "afb": 1
    },
    {
      "id": "L6-S02",
      "lektion": 6,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Ein Discounter eröffnet zuerst eine Filiale. Ein Konkurrent sieht das und entscheidet danach, ob er nebenan eröffnet. Was für ein Spiel ist das?",
      "optionen": [
        "Ein sequenzielles Spiel, gelöst durch Rückwärtsinduktion",
        "Ein simultanes Spiel",
        "Ein Gefangenendilemma",
        "Ein kooperatives Spiel mit bindendem Vertrag"
      ],
      "richtig": 0,
      "erklaerung": "Sequenziell heißt: nacheinander, der Zweite kennt den Zug des Ersten. Dargestellt als Entscheidungsbaum, gelöst von hinten nach vorn.",
      "afb": 1
    },
    {
      "id": "L6-S03",
      "lektion": 6,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Wo liegt in dieser Auszahlungsmatrix das Nash-Gleichgewicht?",
      "matrix": "s_dilemma",
      "optionen": [
        "A unten, B rechts",
        "A oben, B links",
        "A oben, B rechts",
        "Es gibt keines"
      ],
      "richtig": 0,
      "erklaerung": "Prüfe jedes Feld: Bei (unten, rechts) verliert A durch Wechsel nach oben (0 statt 1), B durch Wechsel nach links (0 statt 1). Keiner will abweichen. Bei (oben, links) würde jeder abweichen, um 5 zu bekommen.",
      "afb": 3
    },
    {
      "id": "L6-S04",
      "lektion": 6,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "In diesem Spiel landen beide bei (1 , 1). Wie nennt man diese Lage?",
      "matrix": "s_dilemma",
      "optionen": [
        "Gefangenendilemma: stabil, aber für beide schlechter als (3, 3)",
        "Pareto-Optimum",
        "Vorteil des ersten Zugs",
        "Leere Drohung"
      ],
      "richtig": 0,
      "erklaerung": "Für jeden ist „unten“ bzw. „rechts“ dominant, also landen beide bei (1, 1), obwohl (3, 3) für beide besser wäre. Individuelle und kollektive Rationalität fallen auseinander.",
      "afb": 3
    },
    {
      "id": "L6-S05",
      "lektion": 6,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Wo liegt in dieser Auszahlungsmatrix das Nash-Gleichgewicht?",
      "matrix": "s_hochniedrig",
      "optionen": [
        "A niedrig, B niedrig",
        "A hoch, B hoch",
        "A hoch, B niedrig",
        "A niedrig, B hoch"
      ],
      "richtig": 0,
      "erklaerung": "Bei (niedrig, niedrig) bekäme A mit „hoch“ nur 2 statt 3, B mit „hoch“ nur 2 statt 3. Keiner weicht ab. In jedem anderen Feld hat einer einen Grund zu wechseln, z. B. bei (hoch, hoch) B nach „niedrig“ (5 statt 4).",
      "afb": 3
    },
    {
      "id": "L6-S06",
      "lektion": 6,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Wie viele Nash-Gleichgewichte hat dieses Spiel?",
      "matrix": "s_koord",
      "optionen": [
        "Zwei: (oben, links) und (unten, rechts)",
        "Eines: (oben, links)",
        "Keines",
        "Vier"
      ],
      "richtig": 0,
      "erklaerung": "In beiden Feldern auf der Diagonale würde jeder durch Abweichen 0 bekommen. Ein Spiel kann mehrere Nash-Gleichgewichte haben, wie das Produktwahlspiel im Skript.",
      "afb": 3
    },
    {
      "id": "L6-S07",
      "lektion": 6,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Für Firma A ist Werbung immer besser als keine Werbung, egal ob Firma B wirbt oder nicht. Was hat A?",
      "optionen": [
        "Eine dominante Strategie",
        "Ein Gefangenendilemma",
        "Einen Vorteil des ersten Zugs",
        "Eine leere Drohung"
      ],
      "richtig": 0,
      "erklaerung": "Eine Strategie, die unabhängig vom Verhalten des anderen immer die beste ist, heißt dominante Strategie.",
      "afb": 1
    },
    {
      "id": "L6-S08",
      "lektion": 6,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Zwei Länder rüsten auf, obwohl beide besser dastünden, wenn keines aufrüsten würde. Welches Spiel steckt dahinter?",
      "optionen": [
        "Ein Gefangenendilemma",
        "Ein kooperatives Spiel",
        "Ein Spiel ohne Nash-Gleichgewicht",
        "Ein sequenzielles Spiel mit Vorteil des ersten Zugs"
      ],
      "richtig": 0,
      "erklaerung": "Aufrüsten ist für jedes Land dominant, gemeinsam landen sie schlechter. Das Skript nennt das Wettrüsten im Kalten Krieg (Gleichgewicht des Schreckens) als Beispiel.",
      "afb": 2
    },
    {
      "id": "L6-S09",
      "lektion": 6,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Ein etablierter Anbieter droht einen Preiskrieg an, falls ein Neuer in den Markt eintritt. Ein Preiskrieg würde ihm selbst aber mehr schaden als das Hinnehmen. Was ist die Drohung?",
      "optionen": [
        "Eine leere Drohung, weil sie sich im Ernstfall nicht lohnt",
        "Eine glaubwürdige Verpflichtung",
        "Eine dominante Strategie",
        "Ein Nash-Gleichgewicht"
      ],
      "richtig": 0,
      "erklaerung": "Glaubwürdig ist eine Drohung nur, wenn es sich lohnt, sie im Ernstfall umzusetzen. Wer rückwärts rechnet, erkennt das und tritt trotzdem ein.",
      "afb": 2
    },
    {
      "id": "L6-S10",
      "lektion": 6,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Ein Unternehmen unterschreibt vorab Verträge mit hohen Strafzahlungen, falls es nicht in einen Markt eintritt. Was erreicht es damit?",
      "optionen": [
        "Eine glaubwürdige Verpflichtung: Der Eintritt lohnt sich jetzt immer",
        "Eine leere Drohung",
        "Ein Kartell",
        "Nichts, weil es seine Optionen nur einschränkt"
      ],
      "richtig": 0,
      "erklaerung": "Durch die Selbstbindung lohnt sich der Eintritt in jedem Fall. Das schreckt den Konkurrenten ab. Paradox: Weniger eigene Optionen können ein Vorteil sein.",
      "afb": 3
    },
    {
      "id": "L6-S11",
      "lektion": 6,
      "thema": "Situationen erkennen",
      "typ": "mc",
      "frage": "Wer zuerst ein neues Produkt mit einer bestimmten Ausrichtung auf den Markt bringt, zwingt den Konkurrenten, die weniger lukrative Ausrichtung zu wählen. Wie heißt das?",
      "optionen": [
        "Vorteil des ersten Zugs",
        "Gefangenendilemma",
        "Gemeinsames Wissen",
        "Kollusion"
      ],
      "richtig": 0,
      "erklaerung": "In sequenziellen Spielen schafft der Erste Tatsachen, auf die der Zweite nur reagieren kann, wie beim sequenziellen Produktwahlspiel im Skript.",
      "afb": 2
    }
  ],
  "kernbegriffe": [
    {
      "id": "KB6-1",
      "lektion": 6,
      "thema": "Kernbegriffe",
      "typ": "kern",
      "afb": 1,
      "punkte": 2,
      "begriff": "Gemeinsames Wissen",
      "frage": "Definieren Sie „Gemeinsames Wissen“.",
      "musterantwort": "Spieltheoretisches Konzept, wonach das Wissen der Spieler nicht allein in der reinen Kenntnis eines Sachverhalts oder Ereignisses, sondern auch aus Kenntnissen der einzelnen Spieler über ihr Wissen untereinander besteht.",
      "stichworte": [
        "nicht allein in der reinen Kenntnis",
        "Kenntnissen der einzelnen Spieler über ihr Wissen untereinander"
      ],
      "fett": [
        "nicht allein in der reinen Kenntnis",
        "Kenntnissen der einzelnen Spieler über ihr Wissen untereinander"
      ],
      "erkl": "Jeder weiß etwas, weiß, dass alle anderen es wissen, und weiß, dass alle wissen, dass jeder es weiß, und so weiter. Das ist eine Grundannahme der Spieltheorie im Skript, zusammen mit rationalen Spielern und vollständigen Informationen.",
      "bsp": "",
      "eigen": "Im Werbespiel kennen beide Unternehmen die Auszahlungsmatrix und wissen, dass der andere sie auch kennt.",
      "g": "",
      "cid": "K6-gemeinsames-wissen"
    },
    {
      "id": "KB6-2",
      "lektion": 6,
      "thema": "Kernbegriffe",
      "typ": "kern",
      "afb": 1,
      "punkte": 2,
      "begriff": "Dominante Strategie",
      "frage": "Definieren Sie „Dominante Strategie“.",
      "musterantwort": "Strategie, die unabhängig von den Handlungen der anderen Akteure stets optimal ist.",
      "stichworte": [
        "unabhängig von den Handlungen der anderen",
        "stets optimal"
      ],
      "fett": [
        "unabhängig von den Handlungen der anderen",
        "stets optimal"
      ],
      "erkl": "Egal, was der andere macht, diese Strategie ist immer die beste. Haben alle Spieler eine, ergibt sich ein Gleichgewicht in dominanten Strategien.",
      "bsp": "Werbespiel: Wirbt B, bekommt A mit Werbung 10 statt 6; wirbt B nicht, 15 statt 10. Werbung ist für A dominant, für B ebenso.",
      "eigen": "",
      "g": "m:werbe",
      "cid": "K6-dominante-strategie"
    },
    {
      "id": "KB6-3",
      "lektion": 6,
      "thema": "Kernbegriffe",
      "typ": "kern",
      "afb": 1,
      "punkte": 2,
      "begriff": "Nash-Gleichgewicht",
      "frage": "Definieren Sie „Nash-Gleichgewicht“.",
      "musterantwort": "Gleichgewicht, bei dem alle Akteure optimal handeln unter Berücksichtigung des Handelns der Konkurrenten.",
      "stichworte": [
        "alle Akteure optimal handeln",
        "Berücksichtigung des Handelns der Konkurrenten"
      ],
      "fett": [
        "alle Akteure optimal handeln",
        "Berücksichtigung des Handelns der Konkurrenten"
      ],
      "erkl": "Jeder wählt die beste Antwort auf das, was die anderen tun, und keiner hat einen Anreiz, einseitig abzuweichen. Es ist weiter gefasst als das Gleichgewicht in dominanten Strategien (das ist ein Sonderfall). Ein Spiel kann mehrere oder gar kein Nash-Gleichgewicht haben.",
      "bsp": "Produktwahlspiel: zwei Nash-Gleichgewichte, (knusprig, süß) und (süß, knusprig).",
      "eigen": "",
      "g": "m:muesli",
      "cid": "K6-nash-gleichgewicht"
    },
    {
      "id": "KB6-4",
      "lektion": 6,
      "thema": "Kernbegriffe",
      "typ": "kern",
      "afb": 1,
      "punkte": 2,
      "begriff": "Gefangenendilemma",
      "frage": "Definieren Sie „Gefangenendilemma“.",
      "musterantwort": "Anschauliches Beispiel eines Spiels, das verdeutlicht, weshalb Kooperation zwischen den Akteuren selbst dann schwerfällt, wenn sie für alle Seiten Vorteile brächte.",
      "stichworte": [
        "Kooperation zwischen den Akteuren",
        "schwerfällt",
        "Vorteile brächte"
      ],
      "fett": [
        "Kooperation zwischen den Akteuren",
        "schwerfällt",
        "Vorteile brächte"
      ],
      "erkl": "Für jeden ist Gestehen dominant, also gestehen beide und bekommen je 5 Jahre, obwohl gemeinsames Leugnen (je 2 Jahre) besser wäre. Sie können sich nicht verbindlich absprechen. Individuelle und kollektive Rationalität fallen auseinander.",
      "bsp": "Weitere Skript-Beispiele: Gleichgewicht des Schreckens (Wettrüsten USA/Sowjetunion) und das Trinkwasser-Duopol (beide fördern 40 statt 30 Mio. Liter).",
      "eigen": "",
      "g": "m:gefangen",
      "cid": "K6-gefangenendilemma"
    },
    {
      "id": "KB6-5",
      "lektion": 6,
      "thema": "Kernbegriffe",
      "typ": "kern",
      "afb": 1,
      "punkte": 2,
      "begriff": "Rückwärtsinduktion",
      "frage": "Definieren Sie „Rückwärtsinduktion“.",
      "musterantwort": "Methode zur Ermittlung des Nash-Gleichgewichts in sequenziellen Spielen.",
      "stichworte": [
        "Ermittlung des Nash-Gleichgewichts",
        "sequenziellen Spielen"
      ],
      "fett": [
        "Ermittlung des Nash-Gleichgewichts",
        "sequenziellen Spielen"
      ],
      "erkl": "Man löst ein Spiel von hinten nach vorne: Was würde der Zweite in jeder Lage tun? Und was sollte deshalb der Erste tun? Sequenzielle Spiele stellt man als Entscheidungsbaum (Extensivform) dar.",
      "bsp": "Müslifitt zieht zuerst, weiß, dass Naturgenuss auf „süß“ mit „knusprig“ antwortet, wählt also süß und bekommt 20, Naturgenuss 10.",
      "eigen": "",
      "g": "baum_muesli",
      "cid": "K6-rueckwaertsinduktion"
    },
    {
      "id": "KB6-6",
      "lektion": 6,
      "thema": "Kernbegriffe",
      "typ": "kern",
      "afb": 1,
      "punkte": 2,
      "begriff": "Vorteil des ersten Zugs",
      "frage": "Definieren Sie „Vorteil des ersten Zugs“.",
      "musterantwort": "Häufig anzutreffender Vorteil des Akteurs, der in einem sequenziellen Spiel zuerst handeln darf.",
      "stichworte": [
        "sequenziellen Spiel",
        "zuerst handeln"
      ],
      "fett": [
        "sequenziellen Spiel",
        "zuerst handeln"
      ],
      "erkl": "Wer zuerst zieht, schafft eine feststehende Tatsache, auf die der andere nur noch reagieren kann.",
      "bsp": "Müslifitt führt als Erster die süße Sorte ein und bekommt 20 statt 10. Die Universalbank tritt vor dem Fintech in den Markt ein.",
      "eigen": "",
      "g": "baum_muesli",
      "cid": "K6-vorteil-des-ersten-zugs"
    },
    {
      "id": "KB6-7",
      "lektion": 6,
      "thema": "Kernbegriffe",
      "typ": "kern",
      "afb": 1,
      "punkte": 2,
      "begriff": "Leere Drohung",
      "frage": "Definieren Sie „Leere Drohung“.",
      "musterantwort": "Ankündigung ohne bindende Folgen, nicht glaubwürdig.",
      "stichworte": [
        "Ankündigung ohne bindende Folgen",
        "nicht glaubwürdig"
      ],
      "fett": [
        "Ankündigung ohne bindende Folgen",
        "nicht glaubwürdig"
      ],
      "erkl": "Eine Drohung ist leer, wenn es sich im Ernstfall gar nicht lohnen würde, sie wahr zu machen. Dann nimmt sie der Gegner nicht ernst.",
      "bsp": "Das Fintech kündigt per Pressemitteilung seinen Markteintritt an. Die Universalbank tritt trotzdem ein, denn danach würde das Fintech mit Eintritt −2 statt 0 bekommen und bleibt draußen.",
      "eigen": "",
      "g": "baum_eintritt",
      "cid": "K6-leere-drohung"
    },
    {
      "id": "KB6-8",
      "lektion": 6,
      "thema": "Kernbegriffe",
      "typ": "kern",
      "afb": 1,
      "punkte": 2,
      "begriff": "Glaubwürdige Verpflichtung",
      "frage": "Definieren Sie „Glaubwürdige Verpflichtung“.",
      "musterantwort": "Vorab-Bindung (z. B. hohe Strafzahlungen), sodass die angekündigte Handlung zur besten wird.",
      "stichworte": [
        "Vorab-Bindung",
        "angekündigte Handlung zur besten wird"
      ],
      "fett": [
        "Vorab-Bindung",
        "angekündigte Handlung zur besten wird"
      ],
      "erkl": "Man bindet sich selbst so, dass man die Ankündigung im Ernstfall wirklich umsetzen will. Paradox: Eine scheinbar nachteilige Selbstbeschränkung wird zum Vorteil, weil sie den Gegner abschreckt.",
      "bsp": "Das Fintech schließt Verträge mit Strafzahlungen, falls es nicht eintritt (Auszahlung −3). Dann ist Eintritt für das Fintech immer besser, und die Bank wird abgeschreckt.",
      "eigen": "",
      "g": "m:eintritt2",
      "cid": "K6-glaubwuerdige-verpflichtung"
    },
    {
      "id": "KB6-9",
      "lektion": 6,
      "thema": "Kernbegriffe",
      "typ": "kern",
      "afb": 1,
      "punkte": 2,
      "begriff": "Gleichgewicht in dominanten Strategien",
      "frage": "Definieren Sie „Gleichgewicht in dominanten Strategien“.",
      "musterantwort": "Ergebnis eines Spiels, bei dem alle Akteure für sich die bestmögliche Strategie wählen, unabhängig von der Strategie der Konkurrenten.",
      "stichworte": [
        "alle Akteure",
        "bestmögliche Strategie",
        "unabhängig von der Strategie der Konkurrenten"
      ],
      "fett": [
        "alle Akteure",
        "bestmögliche Strategie",
        "unabhängig von der Strategie der Konkurrenten"
      ],
      "erkl": "Es entsteht, wenn jeder Spieler eine dominante Strategie hat und sie wählt. Es ist ein Sonderfall des Nash-Gleichgewichts.",
      "bsp": "Werbespiel: Für A und für B ist Werbung dominant. Ergebnis: Beide werben (10, 5). Im modifizierten Werbespiel hat A keine dominante Strategie mehr, dann gibt es kein Gleichgewicht in dominanten Strategien, aber weiterhin ein Nash-Gleichgewicht.",
      "eigen": "",
      "g": "m:werbe",
      "cid": "K6-gleichgewicht-in-dominanten-strategien"
    },
    {
      "id": "KB6-10",
      "lektion": 6,
      "thema": "Kernbegriffe",
      "typ": "kern",
      "afb": 1,
      "punkte": 2,
      "begriff": "Sequenzielles Spiel",
      "frage": "Definieren Sie „Sequenzielles Spiel“.",
      "musterantwort": "Entscheidungssituation, bei der die Akteure nacheinander handeln, also die Entscheidungen mancher Spieler schon bekannt sind.",
      "stichworte": [
        "nacheinander",
        "Entscheidungen mancher Spieler schon bekannt"
      ],
      "fett": [
        "nacheinander",
        "Entscheidungen mancher Spieler schon bekannt"
      ],
      "erkl": "Die Spieler ziehen nacheinander, der Spätere kennt die Entscheidung des Früheren. Dargestellt wird es als Entscheidungsbaum (Extensivform), gelöst per Rückwärtsinduktion. Gegenstück: simultanes Spiel, bei dem alle gleichzeitig entscheiden (Auszahlungsmatrix).",
      "bsp": "Produktwahlspiel, bei dem Müslifitt zuerst zieht; Markteintrittsspiel zwischen Universalbank und Fintech.",
      "eigen": "Wie beim Schach.",
      "g": "baum_muesli",
      "cid": "K6-sequenzielles-spiel"
    }
  ]
});

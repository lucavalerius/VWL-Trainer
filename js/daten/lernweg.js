/* Lernweg je Lektion: Überblick auf einer Seite.
   - FADEN: der rote Faden durch das ganze Skript (eine Zeile je Lektion)
   - LERNWEG[n]: ausführlicher Überblick für Lektion n
       kurz:   die Lektion in wenigen Sätzen
       top:    die 10 Definitionen, die sitzen müssen (Karten-ids ohne "Kn-")
       fallen: typische Klausurfallen (f = Falle, a = so ist es richtig)
       rechnen: true, wenn die Elastizitäts-Rechenübung dazugehört
   Lektionen ohne Eintrag zeigen einen einfachen Überblick aus den vorhandenen Daten. */
const FADEN = [
  { l: 1, k: "Knappheit: Ressourcen reichen nicht für alle Wünsche. Wie entscheidet eine Wirtschaft, was wer bekommt?" },
  { l: 2, k: "Der Markt löst das über Preise: Angebot und Nachfrage treffen sich im Gleichgewicht." },
  { l: 3, k: "Woher kommt die Nachfragekurve? Konsumenten wählen mit ihrem Budget das beste Güterbündel." },
  { l: 4, k: "Woher kommt die Angebotskurve? Unternehmen produzieren dort, wo Grenzkosten gleich Preis sind." },
  { l: 5, k: "Was passiert, wenn es keinen vollständigen Wettbewerb gibt? Marktmacht: Monopol, Oligopol, monopolistische Konkurrenz." },
  { l: 6, k: "Wenige Anbieter beobachten sich gegenseitig: Spieltheorie beschreibt dieses strategische Verhalten." },
  { l: 7, k: "Wo das Grundmodell an Grenzen stößt: ungleich verteilte Information und Menschen, die nicht immer rational handeln." }
];

const LERNWEG = {
  1: {
    kurz: [
      "Ausgangspunkt ist Knappheit: Die Produktionsfaktoren Boden, Arbeit und Kapital (Maschinen und Anlagen, nicht Geld) reichen nicht für alle Wünsche.",
      "Deshalb muss jede Gesellschaft drei Grundfragen beantworten: Was wird produziert, wie viel und für wen? In der Marktwirtschaft entscheiden viele Haushalte und Unternehmen dezentral, in der Zentralverwaltungswirtschaft eine staatliche Planungsinstanz.",
      "Opportunitätskosten sind das, worauf du verzichtest, wenn du dich für etwas entscheidest.",
      "Die Mikroökonomie schaut auf einzelne Haushalte und Unternehmen und ihr Zusammenspiel auf Märkten, die Makroökonomie auf Gesamtgrößen wie BIP, Inflation und Arbeitslosigkeit. Das Sparparadoxon zeigt, dass man Einzelnes nicht einfach aufaddieren kann.",
      "Volkswirte arbeiten induktiv (vom Einzelnen zur Regel) oder deduktiv (von der Theorie zur prüfbaren Hypothese), mit Modellen und Experimenten. Positive Aussagen beschreiben, normative bewerten („sollte“)."
    ],
    top: [
      "opportunitaetskosten", "produktionsfaktoren", "die-drei-grundfragen-jeder-gesellschaft", "markt", "mikrooekonomie",
      "makrooekonomie", "sparparadoxon", "induktives-verfahren", "deduktives-verfahren", "normative-analysen"
    ],
    fallen: [
      { f: "Kapital als Produktionsfaktor mit Geld gleichsetzen.", a: "Gemeint ist Realkapital: Maschinen und Anlagen." },
      { f: "Den späteren höheren Lohn zu den Opportunitätskosten eines Studiums zählen.", a: "Opportunitätskosten sind der Verzicht: entgangener Lohn und Freizeit. Der spätere Lohn ist Nutzen." },
      { f: "Einen Markt als Ort verstehen.", a: "Ein Markt ist das Zusammenspiel von Käufern und Verkäufern, das den Preis bestimmt." },
      { f: "Inflation oder Arbeitslosigkeit der Mikroökonomie zuordnen.", a: "Gesamtgrößen gehören zur Makroökonomie." },
      { f: "Induktiv und deduktiv vertauschen.", a: "Induktiv: viele Beobachtungen → allgemeine Regel. Deduktiv: Theorie → Hypothese → prüfen." },
      { f: "Eine Aussage mit „sollte“ als positiv einordnen.", a: "„Sollte“ steht für ein Werturteil: normativ. Positiv heißt beschreibend und überprüfbar." }
    ]
  },
  2: {
    kurz: [
      "Die Nachfragekurve fällt: Je billiger ein Gut, desto mehr wird gekauft. Die Angebotskurve steigt: Je teurer, desto mehr wird angeboten.",
      "Ändert sich der Preis des Gutes selbst, bewegt man sich auf der Kurve. Alles andere (Einkommen, Präferenzen, Preise verwandter Güter, Kosten, Technik, Erwartungen) verschiebt die Kurve.",
      "Wo sich beide Kurven schneiden, liegt das Marktgleichgewicht. Ist der Preis zu hoch, entsteht ein Angebotsüberschuss, ist er zu niedrig, ein Nachfrageüberschuss. Der Preis wandert, bis der Markt geräumt ist.",
      "Ein Wettbewerbsmarkt (viele Anbieter und Nachfrager, homogene Güter, vollständige Information, freier Marktzutritt) verteilt Ressourcen effizient. Das Ergebnis ist pareto-optimal: Die unsichtbare Hand.",
      "Elastizitäten messen, wie stark eine Menge reagiert: Preiselastizität, Einkommenselastizität, Kreuzpreiselastizität und Preiselastizität des Angebots."
    ],
    top: [
      "gesetz-der-nachfrage", "ceteris-paribus-annahme", "gesetz-des-angebots", "substitutionsgueter", "komplementaergueter",
      "marktgleichgewicht", "angebotsueberschuss", "pareto-optimum", "elastizitaet", "inferiores-gut"
    ],
    fallen: [
      { f: "Der Preis des Gutes selbst ändert sich, und man verschiebt die Kurve.", a: "Eigener Preis = Bewegung auf der Kurve. Verschoben wird nur durch andere Gründe." },
      { f: "Bei Komplementen oder Substituten wird das Angebot verschoben.", a: "Der Preis eines verwandten Gutes verschiebt die Nachfrage. Das Angebot bleibt, wo es ist." },
      { f: "Verschieben sich beide Kurven gleichzeitig, sagt man zu Preis und Menge etwas Sicheres.", a: "Meist ist nur eine der beiden Größen sicher. Verschieben sich beide gleich stark in dieselbe Richtung, bleibt der Preis gleich." },
      { f: "Offene Frage allgemein beantworten („das Angebot sinkt“).", a: "Immer am Beispiel antworten: Welche Kurve, welche Richtung, welcher konkrete Grund (z. B. Missernte, höhere Lohnkosten), was passiert mit Preis und Menge." },
      { f: "Für die nötige Preisänderung die Elastizität mit der Mengenänderung multiplizieren.", a: "Umstellen und teilen: %-Änderung Preis = %-Änderung Menge ÷ Elastizität. Probe rückwärts rechnen." },
      { f: "Substitute und Komplemente bei der Kreuzpreiselastizität vertauschen.", a: "Substitute: positiv (Butter, Margarine). Komplemente: negativ (Auto, Reifen)." }
    ],
    rechnen: true
  },
  3: {
    kurz: [
      "Nutzen misst die Befriedigung aus Konsum, aber nur als Reihenfolge: Man kann sagen, was jemand lieber hat, nicht wie viel lieber.",
      "Rationales Verhalten beruht auf drei Annahmen: Vollständigkeit, Transitivität und Nichtsättigung (mehr ist besser).",
      "Indifferenzkurven verbinden Güterbündel mit gleichem Nutzen. Sie fallen, sind konvex und schneiden sich nie. Ihre Steigung (Betrag) ist die Grenzrate der Substitution.",
      "Die Budgetgerade zeigt, was man sich leisten kann. Mehr Einkommen verschiebt sie parallel nach außen, eine Preisänderung dreht sie.",
      "Im Haushaltsoptimum berührt die Budgetgerade die höchste erreichbare Indifferenzkurve: GRS = Preisverhältnis. Eine Preisänderung wirkt über den Substitutions- und den Einkommenseffekt. Daraus entsteht die Nachfragekurve aus Lektion 2."
    ],
    top: [
      "nutzen", "vollstaendigkeit", "transitivitaet", "nichtsaettigung", "indifferenzkurve",
      "grenzrate-der-substitution-grs", "budgetgerade", "haushaltsoptimum", "substitutionseffekt", "einkommenseffekt"
    ],
    fallen: [
      { f: "Nutzenwerte vergleichen („8 ist doppelt so gut wie 4“).", a: "Nutzen ist nur eine Reihenfolge: höher heißt lieber, mehr nicht." },
      { f: "Ein Beispiel „mehr davon ist besser“ nicht als Nichtsättigung erkennen.", a: "Mehr ist besser = Nichtsättigung. Sich schneidende Indifferenzkurven widersprechen dagegen der Transitivität." },
      { f: "Bei mehr Einkommen die Budgetgerade drehen.", a: "Einkommen ändert sich → Parallelverschiebung. Preis ändert sich → Drehung." },
      { f: "Das Optimum dort sehen, wo die Budgetgerade eine Indifferenzkurve schneidet.", a: "Optimum = Tangentialpunkt (berühren). Beim Schneiden geht durch Umschichten noch mehr." },
      { f: "Substitutions- und Einkommenseffekt verwechseln.", a: "Substitutionseffekt: Die relativen Preise ändern sich. Einkommenseffekt: Die Kaufkraft ändert sich." }
    ]
  },
  4: {
    kurz: [
      "Die Produktionsfunktion sagt, wie viel Output mit einer Faktorkombination höchstens möglich ist. Isoquanten verbinden Kombinationen mit gleichem Output.",
      "Erhöht man nur einen Faktor, sinken die Grenzerträge. Erhöht man alle Faktoren, geht es um Skalenerträge: zunehmend, konstant oder abnehmend.",
      "Das Kostenminimum liegt dort, wo eine Isoquante die niedrigste erreichbare Isokostengerade berührt. Die Verbindung dieser Punkte ist der Expansionspfad.",
      "Durchschnitts- und Grenzkosten sind u-förmig. Die Grenzkosten schneiden die Durchschnittskosten in deren Minimum, der effizienten Produktionsmenge.",
      "Im vollständigen Wettbewerb ist das Unternehmen Preisnehmer: Es produziert, bis Grenzkosten = Preis. Langfristig ist der Gewinn null, der Preis liegt im Minimum der Durchschnittskosten. Daraus entsteht die Angebotskurve aus Lektion 2."
    ],
    top: [
      "isoquante", "grenzertrag", "skalenertrag", "isokostengerade", "expansionspfad",
      "grenzkosten", "groessenvorteile", "preisnehmer", "grenzerloes", "effiziente-produktionsmenge"
    ],
    fallen: [
      { f: "Grenzertrag und Skalenertrag verwechseln.", a: "Grenzertrag: Nur ein Faktor steigt. Skalenertrag: Alle Faktoren steigen im gleichen Verhältnis." },
      { f: "Skalenerträge nur bei Verdopplung prüfen können.", a: "Vergleiche die Prozente: Inputs +50 %, Output +75 % → Output wächst stärker → zunehmende Skalenerträge." },
      { f: "Gewinnmaximum bei minimalen Durchschnittskosten suchen.", a: "Gewinnmaximum: Grenzkosten = Grenzerlös = Preis (Marginalprinzip)." },
      { f: "Die ganze Grenzkostenkurve als Angebotskurve nehmen.", a: "Angebotskurve ist die Grenzkostenkurve nur, soweit sie über den Durchschnittskosten liegt." },
      { f: "Langfristig Gewinne im Wettbewerb erwarten.", a: "Gewinne locken neue Anbieter an. Am Ende gilt: Preis = Grenzkosten = minimale Durchschnittskosten, Gewinn null." }
    ]
  },
  5: {
    kurz: [
      "Im Monopol gibt es nur einen Anbieter. Grund sind Markteintrittsbarrieren: Patente, staatliche Lizenzen, natürliche Monopole.",
      "Der Monopolist hat die fallende Marktnachfrage vor sich. Will er mehr verkaufen, muss er den Preis für alle Einheiten senken, deshalb liegt der Grenzerlös unter dem Preis.",
      "Er wählt die Menge mit Grenzerlös = Grenzkosten. Ergebnis: höherer Preis und kleinere Menge als im Wettbewerb, dazu eine Monopolrente. Bundeskartellamt und Bundesnetzagentur greifen ein.",
      "Monopolistische Konkurrenz: viele Anbieter mit ähnlichen, aber unterschiedlichen Produkten und freiem Marktzutritt. Langfristig ist der Gewinn null, aber der Preis liegt über den Grenzkosten.",
      "Oligopol: wenige große Anbieter, die sich gegenseitig beeinflussen. Absprachen (Kollusion, Kartell) halten oft nicht, weil jeder einen Anreiz hat abzuweichen. Das führt zur Spieltheorie in Lektion 6."
    ],
    top: [
      "unvollstaendiger-wettbewerb", "monopol", "markteintrittsbarriere", "natuerliches-monopol", "monopolrente",
      "monopolistische-konkurrenz", "oligopol", "duopol", "kollusion", "kartell"
    ],
    fallen: [
      { f: "Marktform am Beispiel nicht erkennen.", a: "Viele Anbieter mit ähnlichen Markenprodukten (z. B. Restaurants, Friseure, Modemarken) = monopolistische Konkurrenz. Wenige große = Oligopol. Einer = Monopol." },
      { f: "Im Monopol Preis = Grenzkosten setzen.", a: "Monopolist: Grenzerlös = Grenzkosten, der Preis liegt darüber (abgelesen an der Nachfragekurve)." },
      { f: "Glauben, der Grenzerlös könne nicht negativ werden.", a: "Wenn der Preiseffekt den Mengeneffekt übersteigt, ist der Grenzerlös negativ." },
      { f: "Monopolistische Konkurrenz mit vollständigem Wettbewerb gleichsetzen.", a: "Gewinn langfristig null wie im Wettbewerb, aber Preis > Grenzkosten wie im Monopol. Die effiziente Menge wird nicht erreicht." },
      { f: "Kartelle für stabil halten.", a: "Jeder hat einen Anreiz, heimlich mehr anzubieten. Außerdem sind Kartelle meist verboten." }
    ]
  },
  6: {
    kurz: [
      "Ein Spiel besteht aus Spielern, Strategien und Auszahlungen. Angenommen werden rationale Spieler und gemeinsames Wissen.",
      "Simultane Spiele: Keiner kennt den Zug des anderen vorher, dargestellt in einer Auszahlungsmatrix. Sequenzielle Spiele: Man zieht nacheinander, dargestellt als Entscheidungsbaum.",
      "Eine dominante Strategie ist immer die beste, egal was der andere tut. Im Nash-Gleichgewicht wählt jeder die beste Antwort auf den anderen, keiner will einseitig abweichen.",
      "Gefangenendilemma: Jeder handelt für sich rational, gemeinsam landen beide schlechter, weil keine verbindliche Absprache möglich ist.",
      "Sequenzielle Spiele löst man von hinten (Rückwärtsinduktion). Wer zuerst zieht, kann Tatsachen schaffen. Drohungen wirken nur, wenn sie glaubwürdig sind."
    ],
    top: [
      "simultanes-spiel", "sequenzielles-spiel", "dominante-strategie", "gleichgewicht-in-dominanten-strategien", "nash-gleichgewicht",
      "gefangenendilemma", "rueckwaertsinduktion", "vorteil-des-ersten-zugs", "leere-drohung", "glaubwuerdige-verpflichtung"
    ],
    fallen: [
      { f: "Nash-Gleichgewicht nur dort suchen, wo beide dominante Strategien haben.", a: "Prüfe jedes Feld: Will einer von beiden allein abweichen? Wenn nein, ist es ein Nash-Gleichgewicht. Es kann mehrere oder keines geben." },
      { f: "Beim Ablesen der Matrix die Auszahlungen der Spieler vertauschen.", a: "Vorher klären, welche Zahl zu welchem Spieler gehört (meist erst Zeile, dann Spalte)." },
      { f: "Das Gefangenendilemma für ein optimales Ergebnis halten.", a: "Es ist stabil (Nash), aber nicht optimal: Gemeinsames Kooperieren wäre für beide besser." },
      { f: "Simultan und sequenziell nur definieren, ohne Beispiel.", a: "Definition plus Beispiel: simultan = Werbespiel (beide entscheiden gleichzeitig). Sequenziell = Markteintritt der Universalbank und des Fintechs (nacheinander)." },
      { f: "Jede angekündigte Drohung ernst nehmen.", a: "Glaubwürdig ist sie nur, wenn sie sich im Ernstfall lohnt. Sonst ist sie eine leere Drohung." }
    ]
  },
  7: {
    kurz: [
      "Problematisch sind asymmetrische Informationen: Eine Seite weiß mehr als die andere. Grundmodell ist das Prinzipal-Agenten-Verhältnis.",
      "Verborgene Eigenschaften vor Vertragsabschluss führen zu adverser Selektion: Die guten Risiken oder Qualitäten verschwinden vom Markt (Krankenversicherung, Gebrauchtwagen).",
      "Verborgene Handlungen nach Vertragsabschluss führen zu Moral Hazard: ex ante weniger Vorsorge, ex post mehr Leistung in Anspruch nehmen.",
      "Gegenmittel: Signalling geht von der informierten Seite aus, Screening von der uninformierten.",
      "Die Verhaltensökonomie zeigt, dass Menschen begrenzt rational sind: Referenzpunkte, Besitztumseffekt, Verlustaversion, Framing und Fairness beeinflussen Entscheidungen."
    ],
    top: [
      "asymmetrische-informationen", "verborgene-eigenschaft", "adverse-selektion", "verborgene-handlung", "moral-hazard",
      "ex-ante-ex-post-moral-hazard", "signalling", "screening", "begrenzte-rationalitaet", "besitztumseffekt"
    ],
    fallen: [
      { f: "Adverse Selektion und Moral Hazard verwechseln.", a: "Vor Vertragsabschluss, verborgene Eigenschaft → adverse Selektion. Danach, verborgene Handlung → Moral Hazard." },
      { f: "Ex ante und ex post Moral Hazard vertauschen.", a: "Ex ante: Man beugt weniger vor, bevor ein Schaden eintritt (z. B. seltener Zähne putzen, weil die Versicherung zahlt). Ex post: Man nutzt nach dem Schaden mehr Leistungen." },
      { f: "Signalling und Screening vertauschen.", a: "Signalling: Die informierte Seite sendet ein Signal (Abschluss, Garantie). Screening: Die uninformierte Seite prüft (Selbstbeteiligung)." },
      { f: "Besitztumseffekt nicht im Beispiel erkennen.", a: "Jemand verlangt für etwas, das er besitzt, mehr, als er dafür zahlen würde: Besitztumseffekt, erklärt durch Verlustaversion." },
      { f: "Informations- und Verhaltensökonomie gleichsetzen.", a: "Die Informationsökonomie lockert die Annahme vollständiger Information, die Verhaltensökonomie die Annahme vollständiger Rationalität." }
    ]
  }
};

/* Welche Grafik, welche Begriffe und welcher Abschnitt aus „Einfach erklärt“
   zu einer Prüfungsfrage als „Mehr Kontext“ angezeigt werden. */

// Frage-id → Grafik (Schlüssel aus SVGS) oder Matrix ("m:" + Schlüssel aus MTX)
const GMAP={
  "L3-07": "ikarte",
  "L3-08": "ikarte",
  "L3-10": "ikarte",
  "L3-11": "ikarte",
  "L3-12": "ikarte",
  "L3-36": "ikarte",
  "L3-39": "ikarte",
  "L3-O2": "ikarte",
  "E3-04": "ikarte",
  "E3-06": "ikarte",
  "L3-09": "schneiden",
  "E3-05": "schneiden",
  "L3-14": "subkomp",
  "L3-15": "budget",
  "L3-16": "budget",
  "L3-17": "budget",
  "L3-18": "budget_einkommen",
  "L3-19": "budget_preis",
  "L3-20": "budget",
  "L3-O3": "budget_einkommen",
  "L3-21": "optimum",
  "L3-22": "optimum",
  "L3-23": "optimum",
  "L3-24": "optimum",
  "L3-34": "optimum",
  "L3-25": "einkommen",
  "L3-26": "einkommen",
  "L3-28": "ableitung",
  "L3-29": "ableitung",
  "L3-30": "ableitung",
  "L3-35": "ableitung",
  "L3-O4": "ableitung",
  "L3-31": "co2",
  "L3-32": "pendler",
  "L3-O5": "pendler",
  "L3-33": "pendler_hoch",
  "L2-01": "nachfrage",
  "L2-02": "nachfrage",
  "L2-03": "nachfrage",
  "L2-04": "nachfrage",
  "L2-05": "verschiebung",
  "L2-07": "verschiebung",
  "L2-08": "verschiebung",
  "L2-10": "verschiebung",
  "L2-36": "verschiebung",
  "L2-09": "verschiebung_links",
  "L2-11": "verschiebung_links",
  "L2-12": "angebotskurve",
  "L2-13": "angebot",
  "L2-15": "angebot",
  "L2-14": "angebot_links",
  "L2-16": "gleichgewicht",
  "L2-17": "gleichgewicht",
  "L2-18": "gleichgewicht",
  "L2-19": "gleichgewicht",
  "L2-35": "gleichgewicht",
  "E2-01": "gleichgewicht",
  "L2-29": "elastisch",
  "L2-33": "winter_neben",
  "L2-34": "winter_neben",
  "L2-O1": "angebot_beide",
  "L2-O2": "nachfrage_beide",
  "L2-O5": "winter",
  "L4-03": "isoquanten",
  "L4-04": "isoquanten",
  "L4-05": "isoquanten",
  "L4-06": "isoquanten",
  "L4-07": "isoquanten",
  "L4-08": "isoquanten",
  "L4-O1": "isoquanten",
  "E4-01": "isoquanten",
  "L4-12": "isoquante",
  "L4-13": "isoquante",
  "L4-14": "isoquante",
  "L4-33": "isoquante",
  "E4-06": "isoquante",
  "L4-16": "expansion",
  "E4-05": "expansion",
  "L4-18": "gesamtkosten",
  "L4-19": "kosten",
  "L4-23": "kosten",
  "L4-31": "kosten",
  "L4-O2": "kosten",
  "E4-07": "kosten",
  "L4-24": "gewinnmax",
  "L4-25": "gewinnmax",
  "L4-26": "gewinnmax",
  "E4-09": "gewinnmax",
  "L4-27": "gewinn",
  "L4-28": "angebot_gk",
  "L4-34": "angebot_gk",
  "L4-29": "verlust",
  "L4-30": "nullgewinn",
  "L4-O3": "nullgewinn",
  "L4-32": "lohn",
  "L4-O5": "lohn",
  "L5-09": "polymono",
  "L5-10": "grenzerloes",
  "L5-11": "grenzerloes",
  "L5-12": "grenzerloes",
  "L5-O2": "grenzerloes",
  "L5-13": "monopol",
  "L5-14": "monopol",
  "L5-15": "monopol",
  "L5-28": "monopol",
  "L5-O3": "monopol",
  "L5-18": "monokonk",
  "L5-19": "monokonk_lang",
  "L5-20": "monokonk_lang",
  "L5-29": "monokonk_lang",
  "L6-06": "m:werbe",
  "L6-07": "m:werbe",
  "L6-08": "m:werbe",
  "L6-09": "m:werbe",
  "L6-O2": "m:werbe",
  "L6-10": "m:werbe2",
  "L6-13": "m:muesli",
  "L6-14": "m:muesli",
  "L6-O3": "m:muesli",
  "L6-15": "m:gefangen",
  "L6-16": "m:gefangen",
  "L6-27": "m:gefangen",
  "L6-17": "m:schrecken",
  "L6-O5": "m:schrecken",
  "L6-18": "m:duopol",
  "L6-19": "baum_muesli",
  "L6-20": "baum_muesli",
  "L6-21": "baum_muesli",
  "L6-22": "baum_muesli",
  "L6-O4": "baum_muesli",
  "E6-03": "baum_muesli",
  "L6-23": "baum_eintritt",
  "L6-29": "m:eintritt2",
  "L6-24": "m:eintritt2",
  "L6-25": "m:eintritt2",
  "L6-26": "baum_eintritt",
  "L4-15": "isoquante"
};

// Begriffe, die immer gemeinsam gezeigt werden
const GROUPS=[
  [
    "Produktionsfaktoren",
    "Boden",
    "Arbeit",
    "Kapital"
  ],
  [
    "Vollständigkeit",
    "Transitivität",
    "Nichtsättigung"
  ],
  [
    "Angebotsüberschuss",
    "Nachfrageüberschuss"
  ],
  [
    "Substitutionsgüter",
    "Komplementärgüter"
  ],
  [
    "Mikroökonomie",
    "Makroökonomie"
  ],
  [
    "Induktives Verfahren",
    "Deduktives Verfahren"
  ],
  [
    "Positive Analysen",
    "Normative Analysen"
  ],
  [
    "Größenvorteile",
    "Größennachteile"
  ],
  [
    "Kooperatives Spiel",
    "Nichtkooperatives Spiel"
  ],
  [
    "Simultanes Spiel",
    "Sequenzielles Spiel"
  ],
  [
    "Signalling",
    "Screening"
  ],
  [
    "Verborgene Eigenschaft",
    "Verborgene Handlung"
  ],
  [
    "Normales Gut",
    "Inferiores Gut"
  ],
  [
    "Prohibitivpreis",
    "Sättigungsmenge"
  ],
  [
    "Vollkommene Substitute",
    "Vollkommene Komplemente"
  ],
  [
    "Einkommenseffekt",
    "Substitutionseffekt"
  ],
  [
    "Leere Drohung",
    "Glaubwürdige Verpflichtung"
  ]
];

// Thema → passende Abschnitte (Anfang der Überschrift) in „Einfach erklärt“
const SECMAP={
  "Knappheit & Opportunitätskosten": [
    "Opportunitätskosten",
    "Produktionsfaktoren",
    "Warum gibt es VWL"
  ],
  "Märkte & Wirtschaftssysteme": [
    "Märkte und wer"
  ],
  "Mikro- & Makroökonomie": [
    "Mikro und Makro"
  ],
  "Methoden der VWL": [
    "Volkswirte als Wissenschaftler"
  ],
  "Positive & normative Analyse": [
    "Volkswirte als Politikberater"
  ],
  "Volkswirte in der Praxis": [
    "Volkswirte als Politikberater"
  ],
  "Nachfrage": [
    "Die Nachfrage",
    "Bewegen oder verschieben"
  ],
  "Angebot": [
    "Das Angebot"
  ],
  "Marktgleichgewicht": [
    "Das Marktgleichgewicht"
  ],
  "Wettbewerbsmarkt & Effizienz": [
    "Die unsichtbare Hand"
  ],
  "Elastizitäten": [
    "Elastizitäten"
  ],
  "Anwendung: Winterurlaub": [
    "Das Beispiel Skiurlaub"
  ],
  "Nutzen & Präferenzen": [
    "Nutzen und Güterbündel"
  ],
  "Indifferenzkurven": [
    "Indifferenzkurven"
  ],
  "Budgetgerade": [
    "Die Budgetgerade"
  ],
  "Haushaltsoptimum": [
    "Das Haushaltsoptimum"
  ],
  "Einkommens- & Substitutionseffekt": [
    "Einkommens- und"
  ],
  "Individuelle Nachfragekurve": [
    "Von dort"
  ],
  "Anwendung: CO₂-Bepreisung": [
    "Das Beispiel CO"
  ],
  "Produktionsfunktion & Isoquanten": [
    "Produktion"
  ],
  "Grenzerträge & Skalenerträge": [
    "Grenzertrag und Skalenertrag"
  ],
  "Kostenminimierung": [
    "Kosten minimieren"
  ],
  "Durchschnitts- & Grenzkosten": [
    "Durchschnittskosten",
    "Anwendungen"
  ],
  "Gewinnmaximierung": [
    "Gewinnmaximierung"
  ],
  "Angebotskurve & langfristiges Gleichgewicht": [
    "Gewinnmaximierung"
  ],
  "Anwendungen": [
    "Anwendungen"
  ],
  "Monopol: Ursachen": [
    "Monopol und seine Ursachen"
  ],
  "Monopol: Preis- & Mengenentscheidung": [
    "Wie ein Monopolist"
  ],
  "Monopol: Wirtschaftspolitik": [
    "Was der Staat tut"
  ],
  "Monopolistische Konkurrenz": [
    "Monopolistische Konkurrenz"
  ],
  "Oligopol & Kartell": [
    "Oligopol"
  ],
  "Grundbegriffe der Spieltheorie": [
    "Was ist ein Spiel",
    "Auszahlungsmatrix"
  ],
  "Dominante Strategien": [
    "Auszahlungsmatrix"
  ],
  "Nash-Gleichgewicht": [
    "Das Nash"
  ],
  "Gefangenendilemma": [
    "Das Gefangenendilemma"
  ],
  "Sequenzielle Spiele": [
    "Sequenzielle"
  ],
  "Drohungen & Glaubwürdigkeit": [
    "Leere Drohung"
  ],
  "Asymmetrische Informationen": [
    "Asymmetrische Informationen",
    "Worum es geht"
  ],
  "Adverse Selektion": [
    "Adverse Selektion"
  ],
  "Moral Hazard": [
    "Moral Hazard"
  ],
  "Signalling & Screening": [
    "Signalling und Screening"
  ],
  "Begrenzte Rationalität": [
    "Begrenzte Rationalität"
  ],
  "Referenzpunkt, Besitztumseffekt & Framing": [
    "Referenzpunkt"
  ],
  "Fairness & Ultimatumspiel": [
    "Fairness"
  ]
};

// Einzelne Fragen mit fest zugeordnetem Abschnitt
const SECID={
  "L2-05": "Bewegen oder verschieben",
  "L2-07": "Bewegen oder verschieben",
  "L2-08": "Bewegen oder verschieben",
  "L2-09": "Bewegen oder verschieben",
  "L2-10": "Bewegen oder verschieben",
  "L2-11": "Bewegen oder verschieben",
  "L2-36": "Bewegen oder verschieben",
  "L2-O2": "Bewegen oder verschieben"
};

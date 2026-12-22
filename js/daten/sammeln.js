/* Baut aus den Lektionsdateien die Listen, mit denen die App arbeitet.
   Läuft nach allen lektion-N.js-Dateien. */
VWL.lektionen.sort((a, b) => a.nummer - b.nummer);

// Prüfungsfragen aller Lektionen, danach die Kernbegriffe (die ebenfalls abgefragt werden)
const KERN = VWL.lektionen.flatMap(x => x.kernbegriffe);
const FRAGEN = VWL.lektionen.flatMap(x => x.fragen).concat(KERN);

// Karteikarten in der Kurzform, die der Rest des Codes verwendet:
// l = Lektion, t = Begriff, d = Definition, m = Merksatz (gekürzt), x = nur im Fließtext, f = Formel
const CARDS = VWL.lektionen.flatMap(x => x.karten.map(k => ({
  id: k.id, l: x.nummer, t: k.begriff, d: k.definition, m: k.merksatz, x: !!k.fliesstext, f: k.formel
})));

// Fett markierte Schlüsselwörter je Karte
const FETT2 = {};
VWL.lektionen.forEach(x => x.karten.forEach(k => { if (k.fett) FETT2[k.id] = k.fett; }));

// Kartenpakete je Lektion: [Name, Karten-ids mit Leerzeichen getrennt]
const PK_RAW = {};
VWL.lektionen.forEach(x => { PK_RAW[x.nummer] = x.pakete.map(p => [p.name, p.karten.join(" ")]); });

const EINFACH = VWL.lektionen.map(x => Object.assign({ l: x.nummer }, x.einfach));
const LEKTIONEN = VWL.lektionen.map(x => ({ l: x.nummer, titel: x.titel, worum: x.worum, kapitel: x.kapitel, merke: x.merke }));
const LK = { 0: "Eigene Fragen" };
LEKTIONEN.forEach(x => { LK[x.l] = x.titel; });
const ALLE_LEKTIONEN = LEKTIONEN.map(x => x.l);

// Eigene Kapitel: Fragen mit "kapitel" gehören nicht mehr zum Umfang ihrer Lektion,
// sondern lassen sich im Prüfungstraining einzeln auswählen.
const KAPITEL = [{ l: 2.3, lektion: 2, kurz: "L2 Rechnen", titel: "Elastizitäten rechnen (Lektion 2)" }];
const ALLER_UMFANG = ALLE_LEKTIONEN.concat(KAPITEL.map(k => k.l));
// Umfang einer Frage: ihr eigenes Kapitel oder ihre Lektion
const umfangVon = q => q.kapitel || q.lektion;
// Lesbarer Name eines gewählten Umfangs, z. B. „Lektion 2, Elastizitäten rechnen“
function umfangText(ls) {
  if (ALLER_UMFANG.every(l => ls.includes(l))) return "alle Lektionen";
  const lek = ls.filter(l => ALLE_LEKTIONEN.includes(l)).sort((a, b) => a - b);
  const kap = KAPITEL.filter(k => ls.includes(k.l)).map(k => k.titel.replace(/ \(.*\)$/, ""));
  return [lek.length ? "Lektion " + lek.join(", ") : ""].concat(kap).filter(Boolean).join(", ");
}

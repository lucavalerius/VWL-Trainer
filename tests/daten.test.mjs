// Prüft die Lerninhalte: Hat jede Frage eine gültige Lösung? Gibt es jede Karte, auf die verwiesen wird?
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const skripte = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
const datenSkripte = skripte.filter(s => s.startsWith("js/daten/"));

const ctx = {};
vm.createContext(ctx);
vm.runInContext(datenSkripte.map(f => fs.readFileSync(path.join(ROOT, f), "utf8")).join("\n") +
  "\n;this.D={VWL,FRAGEN,KERN,CARDS,PK_RAW,EINFACH,LEKTIONEN,SVGS,MTX,GMAP,GROUPS,SECID}", ctx);
const D = ctx.D;
const kartenIds = new Set(D.CARDS.map(c => c.id));

test("es gibt 7 Lektionen mit Inhalten", () => {
  assert.equal(D.LEKTIONEN.length, 7);
  for (const x of D.VWL.lektionen) {
    assert.ok(x.titel, `Lektion ${x.nummer} hat keinen Titel`);
    assert.ok(x.karten.length > 0, `Lektion ${x.nummer} hat keine Karten`);
    assert.ok(x.fragen.length > 0, `Lektion ${x.nummer} hat keine Fragen`);
    assert.ok(x.einfach.teile.length > 0, `Lektion ${x.nummer} hat keine Erklärung`);
  }
});

test("alle Fragen- und Karten-ids sind eindeutig", () => {
  const f = D.FRAGEN.map(q => q.id), k = D.CARDS.map(c => c.id);
  const doppelt = a => a.filter((id, i) => a.indexOf(id) !== i);
  assert.equal(doppelt(f).length, 0, `doppelte Fragen-ids: ${doppelt(f).join(", ")}`);
  assert.equal(doppelt(k).length, 0, `doppelte Karten-ids: ${doppelt(k).join(", ")}`);
});

test("jede Multiple-Choice-Frage hat genau eine gültige richtige Antwort", () => {
  for (const q of D.FRAGEN.filter(q => q.typ === "mc")) {
    assert.ok(Array.isArray(q.optionen) && q.optionen.length >= 2, `${q.id}: zu wenige Optionen`);
    assert.ok(Number.isInteger(q.richtig) && q.richtig >= 0 && q.richtig < q.optionen.length, `${q.id}: "richtig" zeigt auf keine Option`);
    assert.equal(new Set(q.optionen).size, q.optionen.length, `${q.id}: doppelte Antwortoption`);
    assert.ok(q.erklaerung, `${q.id}: Erklärung fehlt`);
  }
});

test("jede offene Frage hat Schlagwörter und eine Musterantwort", () => {
  for (const q of D.FRAGEN.filter(q => q.typ !== "mc")) {
    assert.ok(Array.isArray(q.stichworte) && q.stichworte.length > 0, `${q.id}: Schlagwörter fehlen`);
    assert.ok(typeof q.musterantwort === "string" && q.musterantwort.length > 0, `${q.id}: Musterantwort fehlt`);
  }
});

test("Kartenpakete und Kernbegriffe verweisen nur auf vorhandene Karten", () => {
  for (const [l, pakete] of Object.entries(D.PK_RAW))
    for (const [name, ids] of pakete)
      for (const id of ids.split(" "))
        assert.ok(kartenIds.has(`K${l}-${id}`), `Paket „${name}“ (Lektion ${l}): Karte K${l}-${id} gibt es nicht`);
  for (const k of D.KERN.filter(k => k.cid)) assert.ok(kartenIds.has(k.cid), `${k.id}: Karte ${k.cid} gibt es nicht`);
});

test("Grafik-Zuordnungen zeigen auf vorhandene Fragen und Grafiken", () => {
  const fragen = new Set(D.FRAGEN.map(q => q.id));
  for (const [id, g] of Object.entries(D.GMAP)) {
    assert.ok(fragen.has(id), `GMAP: Frage ${id} gibt es nicht`);
    if (g.startsWith("m:")) assert.ok(D.MTX[g.slice(2)], `GMAP ${id}: Matrix ${g} fehlt`);
    else assert.ok(D.SVGS[g], `GMAP ${id}: Grafik ${g} fehlt`);
  }
  for (const x of D.VWL.lektionen)
    for (const t of x.einfach.teile)
      for (const b of t.b.filter(b => b[0] === "svg")) assert.ok(D.SVGS[b[1]], `Lektion ${x.nummer}: Grafik ${b[1]} fehlt`);
});

test("der Service Worker kennt alle Dateien der App (sonst fehlen sie offline)", () => {
  const sw = fs.readFileSync(path.join(ROOT, "sw.js"), "utf8");
  const liste = [...sw.matchAll(/^\s*"([^"]+)",?$/gm)].map(m => m[1]);
  for (const s of skripte) assert.ok(liste.includes(s), `${s} fehlt in sw.js`);
  for (const f of liste) if (f !== "./") assert.ok(fs.existsSync(path.join(ROOT, f)), `${f} steht in sw.js, existiert aber nicht`);
});

test("Merksätze sind kurz und sauber fett markiert", () => {
  for (const c of D.CARDS.filter(c => c.m !== undefined)) {
    assert.equal(typeof c.m, "string", `${c.id}: Merksatz ist kein Text`);
    assert.ok(c.m.trim().length > 0, `${c.id}: Merksatz ist leer`);
    assert.equal((c.m.match(/\*\*/g) || []).length % 2, 0, `${c.id}: ** nicht paarweise`);
    assert.ok(c.m.includes("**"), `${c.id}: kein Fachwort fett markiert`);
    const ohne = c.m.replace(/\*\*/g, "");
    assert.ok(ohne.length <= c.d.length + 10, `${c.id}: Merksatz ist länger als die Skript-Definition`);
  }
});

test("Fragen mit Matrix verweisen auf eine vorhandene Matrix", () => {
  for (const q of D.FRAGEN.filter(q => q.matrix)) assert.ok(D.MTX[q.matrix], `${q.id}: Matrix ${q.matrix} fehlt`);
});

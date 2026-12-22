// Klickt die wichtigsten Wege durch die App in einem echten Browser und prüft, dass nichts abstürzt.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { starteServer } from "../werkzeuge/server.mjs";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

let server, browser, url;
before(async () => {
  server = await starteServer(0);
  url = `http://localhost:${server.address().port}/`;
  browser = await chromium.launch();
});
after(async () => { await browser?.close(); server?.close(); });

async function neueSeite() {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const fehler = [];
  page.on("pageerror", e => fehler.push(e.message));
  page.on("console", m => { if (m.type() === "error") fehler.push(m.text()); });
  await page.goto(url);
  await page.waitForSelector(".heute");
  return { page, fehler };
}

test("Startseite zeigt den nächsten Schritt und das Lernstand-Diagramm", async () => {
  const { page, fehler } = await neueSeite();
  assert.match(await page.textContent(".heute"), /Als Nächstes/);
  assert.equal(await page.locator(".kurve").count(), 1);
  assert.equal(await page.locator(".lekt").count(), 7);
  assert.deepEqual(fehler, []);
  await page.close();
});

test("Kartenpaket: ansehen, erkennen, frei erinnern", async () => {
  const { page, fehler } = await neueSeite();
  await page.click('.tab[data-tab="cards"]');
  await page.click('[data-a="pk"]');
  assert.match(await page.textContent(".stepw"), /Stufe 1 von 3/);
  assert.ok(await page.evaluate(() => document.body.classList.contains("fokus")), "Leiste unten sollte im Fokus-Modus verschwinden");
  // durch alle Stufen klicken
  for (let i = 0; i < 400; i++) {
    if (await page.locator('[data-a="pnext"]').count()) await page.click('[data-a="pnext"]');
    else if (await page.locator('[data-a="ppick"]:not([disabled])').count()) await page.click('[data-a="ppick"]');
    else if (await page.locator('[data-a="pknow"]').count()) await page.click('[data-a="pknow"][data-k="1"]');
    else if (await page.locator('.flash').count()) await page.click(".flash");
    else break;
  }
  assert.match(await page.textContent("#app"), /Paket beendet/);
  // Lernstand wurde gespeichert
  const gespeichert = await page.evaluate(() => JSON.parse(localStorage.getItem("mikro-trainer-v1")));
  assert.ok(Object.keys(gespeichert.fs).length > 0);
  assert.deepEqual(fehler, []);
  await page.close();
});

test("Multiple Choice: Antwort wählen zeigt Feedback und Erklärung", async () => {
  const { page, fehler } = await neueSeite();
  await page.click('.tab[data-tab="exam"]');
  await page.click('[data-a="train"][data-m="mc"]');
  await page.click('[data-a="opt"]');
  assert.equal(await page.locator(".fb").count(), 1);
  await page.click('[data-a="next"]');
  assert.equal(await page.locator('[data-a="opt"]:not([disabled])').count(), 4);
  assert.deepEqual(fehler, []);
  await page.close();
});

test("offene Frage wird per Schlagwort-Abgleich bewertet", async () => {
  const { page, fehler } = await neueSeite();
  await page.evaluate(() => { S.scope = [1]; leave("examhome"); });
  await page.click('[data-a="train"][data-m="offen"]');
  await page.fill("#own", "Verzicht auf die beste Alternative, weil Ressourcen knapp sind. Beispiel Studium: entgangener Lohn.");
  await page.click('[data-a="check"]');
  await page.waitForSelector(".score");
  assert.match(await page.textContent(".score"), /%/);
  assert.deepEqual(fehler, []);
  await page.close();
});

test("Elastizitäts-Rechenfragen sind ein eigenes Kapitel im Umfang", async () => {
  const { page, fehler } = await neueSeite();
  await page.evaluate(() => { S.scope = [2]; leave("examhome"); });
  const nurL2 = await page.evaluate(() => allQ().filter(q => S.scope.includes(umfangVon(q))).map(q => q.id));
  assert.ok(nurL2.length > 0);
  assert.ok(!nurL2.includes("L2-S13"), "Rechenfrage darf nicht mehr im Umfang von Lektion 2 sein");
  await page.click('[data-a="scope"][data-l="2.3"]');
  await page.click('[data-a="scope"][data-l="2"]');
  assert.deepEqual(await page.evaluate(() => S.scope), [2.3]);
  await page.click('[data-a="train"][data-m="mc"]');
  const thema = await page.evaluate(() => T.pool.every(q => q.kapitel === 2.3 && q.thema === "Elastizitäten rechnen"));
  assert.ok(thema);
  assert.deepEqual(fehler, []);
  await page.close();
});

test("Probeklausur lässt sich abgeben und auswerten", async () => {
  const { page, fehler } = await neueSeite();
  await page.evaluate(() => { leave("examhome"); startExam(); });
  await page.click('[data-a="eopt"]');
  await page.click('[data-a="goto"][data-i="23"]');
  await page.click('[data-a="esubmit"]');
  await page.click('[data-a="efinish"]');
  assert.match(await page.textContent("#app"), /Auswertung Probeklausur/);
  assert.deepEqual(fehler, []);
  await page.close();
});

test("Einfach erklärt und Daten & Sicherung öffnen sich", async () => {
  const { page, fehler } = await neueSeite();
  await page.click('.tab[data-tab="simple"]');
  await page.click('[data-a="simple"][data-l="3"]');
  assert.equal(await page.locator(".simp").count() > 0, true);
  await page.click('.tab[data-tab="home"]');
  await page.click('[data-a="settings"]');
  const text = await page.inputValue("#exp");
  assert.doesNotThrow(() => JSON.parse(text));
  assert.deepEqual(fehler, []);
  await page.close();
});

test("Sicherung aus dem alten Artefakt lässt sich laden", async () => {
  const { page, fehler } = await neueSeite();
  await page.click('[data-a="settings"]');
  const alt = { v: 1, st: { "L1-01": { s: 3, w: 0, b: 3, d: 0, l: 1 } }, answered: 3, fc: {}, rd: { 1: true } };
  await page.fill("#imp", JSON.stringify(alt));
  await page.click('[data-a="import"]');
  assert.equal(await page.evaluate(() => S.st["L1-01"].b), 3);
  assert.deepEqual(fehler, []);
  await page.close();
});

test("Lernweg einer Lektion: Überblick, Definitionen, Anwenden", async () => {
  const { page, fehler } = await neueSeite();
  await page.click('.lekt[data-l="2"]');
  assert.equal(await page.locator(".stufe").count(), 4);
  assert.equal(await page.locator(".top10 .def").count(), 10);
  assert.ok(await page.locator(".fallen li").count() > 0);
  // die 10 wichtigsten Karten abfragen und zurück
  await page.click('[data-a="wtop"]');
  assert.match(await page.textContent(".top"), /Karte 1 von 10/);
  await page.click('.top [data-a="go"]');
  // Situationen erkennen starten und beenden
  await page.click('[data-a="wtrain"][data-w="sit"]');
  await page.click('[data-a="end"]');
  assert.equal(await page.locator(".stufe").count(), 4, "Beenden sollte zum Lernweg zurückführen");
  // jede Lektion hat einen Lernweg
  for (let l = 1; l <= 7; l++) {
    await page.evaluate(n => { curL = n; leave("weg"); }, l);
    assert.equal(await page.locator(".stufe").count(), 4, `Lektion ${l}`);
    assert.equal(await page.locator('.mode.empfohlen[data-w="sit"]').count(), 1, `Lektion ${l}: Situationen erkennen fehlt`);
  }
  assert.deepEqual(fehler, []);
  await page.close();
});

test("Rechenübung: richtige Lösung wird erkannt, Rechenweg erscheint", async () => {
  const { page, fehler } = await neueSeite();
  await page.evaluate(() => startRechnen("home"));
  for (let i = 0; i < 20; i++) {
    const soll = await page.evaluate(() => R.a.soll);
    await page.fill("#rein", String(soll).replace(".", ","));
    await page.click('.rform button[type="submit"]');
    assert.match(await page.textContent(".rerg"), /Richtig/, `Aufgabe ${i + 1}: ${await page.evaluate(() => R.a.text)}`);
    assert.ok(await page.locator(".rweg li").count() >= 3);
    await page.click('[data-a="rnext"]');
  }
  assert.deepEqual(fehler, []);
  await page.close();
});

test("Geführtes Lernen: von der Startseite durch alle Schritte von Lektion 1 bis zu Lektion 2", async () => {
  const { page, fehler } = await neueSeite();
  assert.match(await page.textContent(".heute"), /Lektion 1, Überblick lesen/);
  await page.click('.heute [data-a="weiter"]');
  // 1 Überblick
  await page.click('[data-a="ugelesen"]');
  // 2 Einfach erklärt
  assert.equal(await page.locator(".simp").count() > 0, true, "Einfach erklärt sollte offen sein");
  await page.click('[data-a="vgelesen"]');
  // 3 die 10 wichtigsten Karten, alle gewusst
  for (let i = 0; i < 30 && await page.locator(".flash").count(); i++) {
    await page.click(".flash");
    await page.click('[data-a="know"][data-k="1"]');
  }
  await page.click('[data-a="weiter"]');
  // 4 Situationen erkennen: immer richtig antworten, bis das Ziel erreicht ist
  for (let i = 0; i < 40 && !(await page.locator(".geschafft").count()); i++) {
    const richtig = await page.evaluate(() => T.opts.findIndex(o => o.c));
    await page.click(`[data-a="opt"][data-i="${richtig}"]`);
    await page.click('[data-a="next"]');
  }
  assert.match(await page.textContent(".geschafft"), /Ziel erreicht/);
  await page.click('.geschafft [data-a="weiter"]');
  assert.match(await page.textContent("h1"), /Die unsichtbare Hand des Marktes/);
  await page.click('[data-a="home"], .tab[data-tab="home"]');
  assert.match(await page.textContent(".heute"), /Lektion 2, Überblick lesen/);
  assert.match(await page.textContent(".heute"), /4 von 28 Schritten/);
  assert.deepEqual(fehler, []);
  await page.close();
});

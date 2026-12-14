# VWL-Trainer

Lerntrainer für **Managerial Economics (VWL)** an der IU: Karteikarten, Prüfungstraining und einfache Erklärungen zu allen 7 Lektionen. Die App läuft im Browser, lässt sich aufs Handy installieren und funktioniert danach auch offline.

## Aufs Handy holen

1. Die veröffentlichte Adresse auf dem Handy öffnen (siehe „Veröffentlichen“ unten).
2. **iPhone (Safari):** unten auf „Teilen“ tippen, dann auf „Zum Home-Bildschirm“.
   **Android (Chrome):** im Menü auf „App installieren“ tippen.
3. Die App startet danach mit eigenem Icon im Vollbild und funktioniert auch ohne Internet.

Der Lernstand wird **auf dem Gerät** gespeichert. Unter *Start → Einstellungen (Regler-Symbol) → Daten & Sicherung* lässt er sich als Text sichern und auf einem anderen Gerät wiederherstellen. Dort kann auch eine Sicherung aus dem alten Claude-Artefakt geladen werden.

## Was die App kann

| Bereich | Inhalt |
|---|---|
| **Start** | Was heute dran ist, und der Lernstand je Lektion als Diagramm |
| **Karten** | Definitionen in kleinen Paketen lernen (ansehen → erkennen → frei erinnern), Wiederholung nach 1, 3, 7, 14 und 30 Tagen |
| **Prüfen** | Multiple Choice, offene Fragen mit Bewertung, Folienfragen, Kernbegriffe, Probeklausur |
| **Erklärt** | Jede Lektion Schritt für Schritt in einfachen Worten, mit Grafiken |

Offene Antworten werden per **Schlagwort-Abgleich** bewertet: Die App prüft, welche Schlagwörter der Idealantwort vorkommen. Im alten Claude-Artefakt hat Claude selbst bewertet. Das geht in einer eigenen App nur mit einem eigenen API-Zugang.

## Projektaufbau

```
index.html              Gerüst der App, lädt alle Dateien
css/app.css             Gestaltung (Farben, Schriften, alle Bausteine)
js/daten/lektion-N.js   Alle Inhalte einer Lektion: Karten, Fragen, Erklärungen
js/daten/grafiken.js    Diagramme (SVG) und Auszahlungsmatrizen
js/daten/zuordnungen.js Welche Grafik/Erklärung zu welcher Frage passt
js/kern/                Lernstand, Statistik, Bewertung, gemeinsame Bausteine
js/ansichten/           Die einzelnen Bildschirme (Start, Karten, Prüfen, Erklärt, Daten)
js/app.js               Steuerung: Darstellung, Klicks, Tastatur
sw.js                   Offline-Speicher (Service Worker)
manifest.webmanifest    App-Name und Icons für die Installation
tests/                  Automatische Tests
```

Die App braucht keinen Build-Schritt: Alle Dateien werden so ausgeliefert, wie sie hier liegen.

## Lokal ausprobieren und testen

Voraussetzung: [Node.js](https://nodejs.org) 22 oder neuer.

```bash
npm install          # einmalig: Testwerkzeug (Playwright) installieren
npx playwright install chromium
npm start            # App auf http://localhost:8000 starten
npm test             # alle Tests ausführen
```

Die Tests prüfen zum Beispiel, ob jede Multiple-Choice-Frage eine gültige Lösung hat, ob jede Karte in den Paketen existiert und ob sich die wichtigsten Wege durch die App ohne Fehler durchklicken lassen.

## Eine neue Lektion oder neue Fragen hinzufügen

- **Neue Fragen:** in der passenden Datei `js/daten/lektion-N.js` unter `fragen` ergänzen. Jede Frage braucht eine eindeutige `id`.
- **Neue Lektion:** `js/daten/lektion-8.js` nach dem Muster der anderen anlegen, dann in `index.html` und in der Liste in `sw.js` eintragen und `npm test` laufen lassen.

## Veröffentlichen

Bei jeder Änderung auf `main` laufen die Tests. Sind sie grün, wird die App automatisch auf **GitHub Pages** veröffentlicht (`.github/workflows/pages.yml`).

Einmalig einrichten: Auf GitHub unter **Settings → Pages → Build and deployment → Source** die Option **GitHub Actions** wählen. Die Adresse ist dann `https://<dein-github-name>.github.io/vwl-trainer/`.

Installierte Apps holen sich Updates beim nächsten Öffnen automatisch.

## Schriften

*Bricolage Grotesque* und *Atkinson Hyperlegible Next* stehen unter der SIL Open Font License und liegen in `fonts/`, damit die App offline funktioniert und keine Daten an Google Fonts sendet.

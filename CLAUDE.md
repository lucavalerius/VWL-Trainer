# VWL-Trainer – Hinweise für Claude

Installierbare Web-App (PWA) ohne Build-Schritt. Sprache der App, der Kommentare und der Commits: Deutsch.

## Aufbau
- Klassische `<script>`-Dateien (keine ES-Module), die sich den globalen Gültigkeitsbereich teilen. Die Reihenfolge in `index.html` zählt: daten → kern → ansichten → app.js.
- Inhalte liegen je Lektion in `js/daten/lektion-N.js` (`VWL.lektion({...})`); `js/daten/sammeln.js` baut daraus `FRAGEN`, `KERN`, `CARDS`, `EINFACH`, `LEKTIONEN`, `FETT2`, `PK_RAW`.
- Lernstand: globales `S`, gespeichert unter dem localStorage-Schlüssel `mikro-trainer-v1`. Das Format muss kompatibel zur Sicherung aus dem alten Claude-Artefakt bleiben (siehe `normalize()` in `js/kern/zustand.js`). Ids von Fragen und Karten nie umbenennen, sonst geht Lernstand verloren.
- Ansichten sind Funktionen, die HTML-Strings liefern; `render()` in `js/app.js` wählt nach `view`. Klicks laufen über `data-a`-Attribute und den einen Listener in `app.js`.
- Gestaltung nur in `css/app.css` (Farbvariablen oben, heller und dunkler Modus). Diagramm-Klassen (`c1`, `c2`, `ax` …) in `.fig` gehören zu den SVGs in `grafiken.js`.

## Regeln
- Jede neue Datei, die die App lädt, muss auch in die Liste `DATEIEN` in `sw.js` (sonst fehlt sie offline; ein Test prüft das).
- Nach Änderungen `npm test` ausführen (Datentests + Playwright-Durchklicktests).
- Texte in der App: einfache Sprache, Du-Form, keine Großbuchstaben-Etiketten.

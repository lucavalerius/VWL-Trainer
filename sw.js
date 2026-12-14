/* Service Worker: speichert alle Dateien auf dem Gerät, damit der Trainer offline läuft.
   VERSION wird beim Veröffentlichen automatisch durch die Commit-Kennung ersetzt
   (siehe .github/workflows/pages.yml). Neue Version = neuer Zwischenspeicher. */
const VERSION = "__VERSION__";
const CACHE = "vwl-trainer-" + VERSION;
const DATEIEN = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "css/app.css",
  "fonts/atkinson-hyperlegible-next.woff2",
  "fonts/atkinson-hyperlegible-next-italic.woff2",
  "fonts/bricolage-grotesque.woff2",
  "icons/icon.svg",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  "icons/apple-touch-icon.png",
  "js/daten/vwl.js",
  "js/daten/lektion-1.js",
  "js/daten/lektion-2.js",
  "js/daten/lektion-3.js",
  "js/daten/lektion-4.js",
  "js/daten/lektion-5.js",
  "js/daten/lektion-6.js",
  "js/daten/lektion-7.js",
  "js/daten/sammeln.js",
  "js/daten/grafiken.js",
  "js/daten/zuordnungen.js",
  "js/daten/lernweg.js",
  "js/kern/zustand.js",
  "js/kern/statistik.js",
  "js/kern/bewertung.js",
  "js/kern/inhalte.js",
  "js/ansichten/start.js",
  "js/ansichten/karten.js",
  "js/ansichten/pruefen.js",
  "js/ansichten/erklaert.js",
  "js/ansichten/daten.js",
  "js/ansichten/lernweg.js",
  "js/ansichten/rechnen.js",
  "js/app.js"
];

self.addEventListener("install", ev => {
  ev.waitUntil(caches.open(CACHE).then(c => c.addAll(DATEIEN)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", ev => {
  ev.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith("vwl-trainer-") && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Erst aus dem Gerätespeicher, sonst aus dem Netz
self.addEventListener("fetch", ev => {
  if (ev.request.method !== "GET" || new URL(ev.request.url).origin !== location.origin) return;
  ev.respondWith(
    caches.match(ev.request, { ignoreSearch: true }).then(hit => hit || fetch(ev.request))
  );
});

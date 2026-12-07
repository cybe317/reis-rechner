// Service Worker des Reisrechners: macht die App offlinefähig.
//
// WICHTIG: Jede Änderung an einer App-Datei in public/ erhöht CACHE_VERSION
// (reisrechner-v1 → reisrechner-v2 …). Neue App-Dateien gehören in APP_DATEIEN.
// Nur relative Pfade – die App läuft später unter <nutzer>.github.io/reis-rechner/.

const CACHE_VERSION = "reisrechner-v1";

const APP_DATEIEN = [
  "./",
  "./index.html",
  "./style.css",
  "./rezeptdaten.js",
  "./rechner.js",
  "./app.js",
  "./manifest.webmanifest",
  "./icons/icon.svg",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
];

// Installieren: ALLE App-Dateien in einen neuen, versionierten Cache legen.
// cache: "reload" umgeht den HTTP-Cache, damit keine alten Dateien in die neue
// Version geraten. Schlägt eine Datei fehl, schlägt die ganze Installation fehl
// (kein halber Cache).
self.addEventListener("install", (ereignis) => {
  ereignis.waitUntil(
    caches
      .open(CACHE_VERSION)
      .then((cache) =>
        cache.addAll(APP_DATEIEN.map((pfad) => new Request(pfad, { cache: "reload" })))
      )
      .then(() => self.skipWaiting())
  );
});

// Aktivieren: alle Caches anderer Versionen löschen, sofort übernehmen.
self.addEventListener("activate", (ereignis) => {
  ereignis.waitUntil(
    caches
      .keys()
      .then((namen) =>
        Promise.all(
          namen
            .filter((name) => name.startsWith("reisrechner-") && name !== CACHE_VERSION)
            .map((name) => caches.delete(name))
        )
      )
      .then(() => self.clients.claim())
  );
});

// Ausliefern: Cache-first aus der aktuellen Version, sonst Netz.
// Seitenaufrufe ohne Treffer bekommen index.html (z. B. "./?quelle=homescreen").
self.addEventListener("fetch", (ereignis) => {
  const anfrage = ereignis.request;
  if (anfrage.method !== "GET" || new URL(anfrage.url).origin !== self.location.origin) return;

  ereignis.respondWith(
    caches.open(CACHE_VERSION).then(async (cache) => {
      const treffer = await cache.match(anfrage, { ignoreSearch: true });
      if (treffer) return treffer;
      if (anfrage.mode === "navigate") {
        const startseite = await cache.match("./index.html");
        if (startseite) return startseite;
      }
      return fetch(anfrage);
    })
  );
});

// Service worker : met la page et les sons en cache pour un usage hors ligne.
// Ne fonctionne qu'en https (ou localhost). Changer VERSION après toute modification pour forcer la mise à jour.
const VERSION = "arsenal-v1";
const FICHIERS = [
  "./", "./index.html", "./manifest.webmanifest",
  "./icone/icon.svg", "./icone/icon-192.png", "./icone/icon-512.png", "./icone/icon-maskable-512.png", "./icone/apple-touch-icon.png",
  "./sons/revolver.mp3", "./sons/fusil-a-pompe.mp3", "./sons/fusil-d-assaut.mp3", "./sons/mitrailleuse.mp3",
  "./sons/grenade.mp3", "./sons/lance-roquettes.mp3", "./sons/canon.mp3", "./sons/lance-flamme.mp3",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((noms) => Promise.all(noms.filter((n) => n !== VERSION).map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request)));
});

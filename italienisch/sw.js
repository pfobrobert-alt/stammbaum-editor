// Speichert die ganze App auf dem Gerät. Bei jeder neuen Version die Nummer erhöhen.
const NAME = "italienisch-1";
const FILES = ["./", "audio.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
addEventListener("install", e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => skipWaiting())));
addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("italienisch-") && k !== NAME).map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(registration.scope)) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});

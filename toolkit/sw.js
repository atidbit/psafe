/* PSafe Toolkit service worker: cache the app shell for fast repeat visits and offline use. */
const CACHE = "psafe-toolkit-v3";
const SHELL = [
  "/toolkit/",
  "/toolkit/index.html",
  "/toolkit/css/app.css",
  "/toolkit/js/data.js",
  "/toolkit/js/app.js",
  "/toolkit/manifest.webmanifest",
  "/toolkit/icons/icon-192.png",
  "/toolkit/icons/icon-512.png",
  "/toolkit/icons/apple-touch-icon.png",
  "/toolkit/icons/favicon-32.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith("/toolkit")) return;

  event.respondWith(
    caches.match(request).then((cached) => {
      const fetched = fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached || caches.match("/toolkit/") || caches.match("/toolkit/index.html"));
      return cached || fetched;
    })
  );
});

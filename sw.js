/* Offline support. The whole app is cached on first load, so it opens with no signal.
   Pages, styles and scripts try the network first (so edits show up right away) and
   fall back to the cached copy after 2.5 seconds or when offline. Fonts and icons are
   served from the cache. Bump VERSION when you add or rename a file in SHELL. */
const VERSION = "florida-trip-v1";
const SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./content.js",
  "./app.js",
  "./manifest.webmanifest",
  "./fonts/bodoni-moda.woff2",
  "./fonts/bodoni-moda-italic.woff2",
  "./fonts/source-sans-3-400.woff2",
  "./fonts/source-sans-3-400-italic.woff2",
  "./fonts/source-sans-3-600.woff2",
  "./fonts/barlow-semi-condensed-500.woff2",
  "./fonts/barlow-semi-condensed-600.woff2",
  "./fonts/barlow-semi-condensed-700.woff2",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(VERSION).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function fromCache(request) {
  return caches.match(request, { ignoreSearch: true });
}

function networkFirst(request, cacheKey) {
  const key = cacheKey || request;
  return new Promise((resolve) => {
    let settled = false;
    const finish = (response) => { if (!settled && response) { settled = true; resolve(response); } };
    const timer = setTimeout(() => { fromCache(key).then(finish); }, 2500);
    fetch(request).then((response) => {
      clearTimeout(timer);
      if (response && response.ok) {
        const copy = response.clone();
        caches.open(VERSION).then((cache) => cache.put(key, copy));
        finish(response);
      } else {
        fromCache(key).then((cached) => finish(cached || response));
      }
    }).catch(() => {
      clearTimeout(timer);
      fromCache(key).then((cached) => finish(cached || Response.error()));
    });
  });
}

function cacheFirst(request) {
  return fromCache(request).then((cached) => cached || fetch(request).then((response) => {
    if (response && response.ok) {
      const copy = response.clone();
      caches.open(VERSION).then((cache) => cache.put(request, copy));
    }
    return response;
  }));
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.mode === "navigate") {
    event.respondWith(networkFirst(request, "./index.html"));
  } else if (/\.(woff2|png|svg)$/.test(url.pathname)) {
    event.respondWith(cacheFirst(request));
  } else {
    event.respondWith(networkFirst(request));
  }
});

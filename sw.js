// Hourly Rain Odds service worker: network-first page, cache-first icons.
// Live weather always comes from the network; this only makes the app
// installable and lets the shell open offline with the baked forecast.
const CACHE = "hro-v109";
const SHELL = ["./", "index.html", "manifest.webmanifest", "favicon.svg",
  "apple-touch-icon.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png"];
const STATIC = new Set(SHELL.map((p) => new URL(p, self.registration.scope).pathname));
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(
    ks.filter((k) => k.startsWith("hourly-rain-odds-shell-") && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  if (e.request.mode === "navigate") {
    e.respondWith(fetch(e.request).then((r) => {
      if (r.ok) {
        const copy = r.clone();
        e.waitUntil(caches.open(CACHE).then((c) => c.put("index.html", copy)).catch(() => {}));
      }
      return r;
    }).catch(() => caches.match("index.html")));
    return;
  }
  if (!STATIC.has(url.pathname)) return; // dynamic same-origin: network only
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then((r) => {
    if (r.ok) {
      const copy = r.clone();
      e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {}));
    }
    return r;
  })));
});

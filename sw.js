// Curb Your Forecast service worker: network-first page, cache-first icons.
// Live weather always comes from the network; this only makes the app
// installable and lets the page open from its saved copy when the network
// is offline or slow.
const PREFIX = "hourly-rain-odds-shell-";
const CACHE = PREFIX + "v167";
const PAGE_WAIT_MS = 3000; // after this, open the saved page if there is one
const SHELL = ["./", "index.html", "manifest.webmanifest", "favicon.svg",
  "apple-touch-icon.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png"];
const STATIC = new Set(SHELL.map((p) => new URL(p, self.registration.scope).pathname));
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(
    ks.filter((k) => k !== CACHE && (k.startsWith(PREFIX) || /^hro-v\d+$/.test(k))).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Resolves once the whole page has arrived and been saved, so a stalled
// download counts as slow too. A page that cannot be saved is still returned.
async function pageFromNetwork(request) {
  const r = await fetch(request);
  if (r.ok) {
    try { await (await caches.open(CACHE)).put("index.html", r.clone()); } catch (err) {}
  }
  return r;
}
async function openPage(network) {
  const timeUp = new Promise((done) => setTimeout(done, PAGE_WAIT_MS));
  const r = await Promise.race([network.catch(() => null), timeUp]);
  if (r) return r;
  const saved = await caches.open(CACHE).then((c) => c.match("index.html")).catch(() => null);
  return saved || network;
}
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  if (e.request.mode === "navigate") {
    const network = pageFromNetwork(e.request);
    e.waitUntil(network.catch(() => {})); // a late answer still updates the saved copy
    e.respondWith(openPage(network));
    return;
  }
  if (!STATIC.has(url.pathname)) return; // dynamic same-origin: network only
  e.respondWith(caches.open(CACHE).then((c) => c.match(e.request)).then((hit) => hit || fetch(e.request).then((r) => {
    if (r.ok) {
      const copy = r.clone();
      e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {}));
    }
    return r;
  })));
});

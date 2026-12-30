// Keeps a copy of the page so the app opens without a connection. Weather always comes live.
const HOME = new URL("./", location).pathname;
// With the folder in its name, because all sites at this address share one list of caches.
const CACHE = `rain-odds-next-6 ${HOME}`;
const SHELL = ["./", "manifest.webmanifest", "favicon.svg", "apple-touch-icon.png", "icon-192.png", "icon-512.png"];
const FILES = new Set(SHELL.slice(1).map((file) => HOME + file));
/** A weak signal should not hold up the app, so after this the saved page opens. */
const WAIT = 4000;

self.addEventListener("install", (e) => {
	e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
	// Every older cache with a page of this folder, also from the app that was here before. Other folders keep theirs.
	const clean = async () => {
		for (const key of await caches.keys())
			if (key !== CACHE && (await (await caches.open(key)).match("./"))) await caches.delete(key);
	};
	e.waitUntil(clean());
});
self.addEventListener("fetch", (e) => {
	const url = new URL(e.request.url);
	if (e.request.method !== "GET" || url.origin !== location.origin) return;
	// Only the page itself may stand in for the page. An icon opened in a tab must not take its place.
	const page = e.request.mode === "navigate" && (url.pathname === HOME || url.pathname === `${HOME}index.html`);
	// The app checks its pictures, version.json and new versions itself, with time limits of its own.
	if (!page && !FILES.has(url.pathname)) return;
	const saved = () => caches.open(CACHE).then((c) => c.match(page ? "./" : e.request)).catch(() => undefined);
	const live = fetch(e.request).then(async (r) => {
		if (!page || !r.ok) return r;
		const copy = r.clone();
		// All of it has to be here, or a download that stops half way would open as an empty screen.
		await r.clone().arrayBuffer();
		if ((r.headers.get("content-type") ?? "").includes("text/html"))
			await caches.open(CACHE).then((c) => c.put("./", copy)).catch(() => {});
		return r;
	});
	// A page that comes too late for now is still kept for the next opening.
	e.waitUntil(live.catch(() => {}));
	const answer = async () => {
		const r = await Promise.race([live.catch(() => null), new Promise((ok) => setTimeout(ok, WAIT))]);
		return r?.ok ? r : ((await saved()) ?? live);
	};
	e.respondWith(answer());
});

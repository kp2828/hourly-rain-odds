// Service worker page tests with a fake cache, network and clock. No browser.
// Run: node tools/sw-test.js
const fs = require("fs"), path = require("path"), vm = require("vm");
const code = fs.readFileSync(path.join(__dirname, "..", "sw.js"), "utf8");
const tick = () => new Promise((r) => setImmediate(r));
let fail = 0;
function ok(name, cond) { console.log((cond ? "  PASS " : "  FAIL ") + name); if (!cond) fail++; }

function world(saved) {
  const w = { page: saved, timers: [], waits: [], handlers: {} };
  const cache = { match: async () => w.page, put: async (k, r) => { w.page = r; } };
  const self = { registration: { scope: "https://x.github.io/app/" }, addEventListener: (t, f) => { w.handlers[t] = f; } };
  w.network = new Promise((res, rej) => { w.answer = res; w.drop = rej; });
  vm.runInNewContext(code, { self, URL, Set, Promise, location: { origin: "https://x.github.io", href: "https://x.github.io/app/sw.js", toString() { return this.href; } },
    caches: { open: async () => cache }, fetch: () => w.network, setTimeout: (f) => w.timers.push(f) });
  w.open = () => {
    w.result = "waiting";
    w.handlers.fetch({ request: { url: "https://x.github.io/app/", method: "GET", mode: "navigate" },
      waitUntil: (p) => w.waits.push(p),
      respondWith: (p) => p.then((r) => { w.result = r; }, () => { w.result = "network error"; }) });
  };
  w.timeUp = () => w.timers.forEach((f) => f());
  return w;
}
const resp = (name, good = true) => { const r = { name, ok: good, clone: () => r, arrayBuffer: async () => {}, headers: { get: () => "text/html" } }; return r; };
const settle = async () => { for (let i = 0; i < 5; i++) await tick(); };

(async () => {
  const old = resp("old"), fresh = resp("fresh");
  let w = world(old); w.open(); w.answer(fresh); await settle();
  ok("fast network opens the new page", w.result === fresh);
  ok("fast network saves the new page", w.page === fresh);

  w = world(old); w.open(); await settle();
  ok("waits for the network at first", w.result === "waiting");
  w.timeUp(); await settle();
  ok("slow network opens the saved page", w.result === old);
  w.answer(fresh); await Promise.all(w.waits);
  ok("late answer still updates the saved page", w.page === fresh);

  w = world(undefined); w.open(); w.timeUp(); await settle();
  ok("slow network with nothing saved keeps waiting", w.result === "waiting");
  w.answer(fresh); await settle();
  ok("then opens the network page", w.result === fresh);

  w = world(old); w.open(); w.drop(new Error("offline")); await settle();
  ok("offline opens the saved page", w.result === old);

  const bad = resp("500", false);
  w = world(old); w.open(); w.answer(bad); await settle();
  ok("an error page is never saved", w.page === old);
  console.log(fail ? "SW TESTS FAILED (" + fail + ")" : "SW TESTS PASS");
  process.exit(fail ? 1 : 0);
})();

#!/usr/bin/env node
/* Re-bake the #hro-baked fallback block (audit H2).
   Fetches a fresh 48h forecast + ensemble for Hoboken, builds packed rows
   with the live file's own core (so the M1/M2 fixes are reflected), and
   replaces the #hro-baked JSON block in the live file.
   Run AFTER the code fixes, BEFORE the version bump/push.
   Requires network access to api.open-meteo.com and ensemble-api.
*/
const fs = require("fs"), vm = require("vm");
const PATH = "/home/hatch/workspace/your_files/hourly-rain-odds/hourly-rain-odds.html";

async function main() {
  const html = fs.readFileSync(PATH, "utf8");
  const coreJs = [...html.matchAll(/<script id="hro-core">([\s\S]*?)<\/script>/g)][0][1];
  const sandbox = { console, setTimeout, clearTimeout, Promise, JSON, Math, Date, RegExp, Error, Array, Object, URL, URLSearchParams };
  sandbox.window = sandbox; sandbox.globalThis = sandbox;
  const curScript = { __hro: null };
  sandbox.document = { getElementById: () => curScript, currentScript: curScript, documentElement: {}, createElement: () => ({}), addEventListener() {}, body: {}, title: "" };
  sandbox.navigator = { onLine: true, userAgent: "node", language: "en-US" };
  sandbox.location = { href: "https://example/", hash: "", search: "", pathname: "/" };
  sandbox.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
  sandbox.fetch = () => Promise.reject(new Error("no network"));
  vm.createContext(sandbox);
  vm.runInContext(coreJs, sandbox);
  const H = curScript.__hro;
  if (!H) throw new Error("HRO not found");

  const loc = { name: "Hoboken, New Jersey", short: "Hoboken", lat: 40.7433, lon: -74.0324, tz: "America/New_York", cc: "US" };
  const fUrl = H.forecastUrl(loc);
  const eUrl = H.ensembleUrl(loc);
  console.log("fetching forecast...");
  let base = null, src = "om";
  const fj = await (await fetch(fUrl)).json().catch(() => null);
  if (fj && !fj.error) {
    base = H.rowsFromOpenMeteo(fj);
    if (!H.visibleRows(base.rows).length) base = null;
  }
  if (!base) {
    // Open-Meteo forecast is rate-limited from this VM's shared egress
    // IP often enough that the re-bake needs the same fallback the page
    // uses: NWS hourly for the base rows, ensemble for the odds.
    console.log("forecast unavailable, falling back to NWS...");
    const pj = await (await fetch(H.nwsPointsUrl(loc), { headers: { "User-Agent": "hourly-rain-odds rebake" } })).json();
    const hourlyUrl = pj && pj.properties && pj.properties.forecastHourly;
    if (!hourlyUrl) throw new Error("NWS points gave no forecastHourly URL");
    const nj = await (await fetch(hourlyUrl, { headers: { "User-Agent": "hourly-rain-odds rebake" } })).json();
    base = H.rowsFromNws(nj, pj.properties.timeZone || loc.tz);
    src = "nws";
    if (!H.visibleRows(base.rows).length) throw new Error("NWS fallback returned no usable hours");
  }
  console.log("fetching ensemble...");
  const ej = await (await fetch(eUrl)).json();
  if (ej.error) throw new Error("ensemble API error: " + JSON.stringify(ej));
  console.log("forecast rows:", base.rows.length, "tz:", base.tz);
  const nEns = H.applyEnsemble(base.rows, ej);
  console.log("ensemble applied, members used:", nEns);
  const rows = H.visibleRows(base.rows);
  console.log("visible rows (48h from now):", rows.length);
  if (rows.length < 40) throw new Error("too few visible rows: " + rows.length);
  const packed = H.pack(rows);
  console.log("packed fields per row:", packed[0].length, "first ts:", packed[0][0]);

  const baked = { loc: loc, tz: base.tz || loc.tz, at: Date.now(), src: src, rows: packed };
  const newHtml = html.replace(
    /<script id="hro-baked" type="application\/json">[\s\S]*?<\/script>/,
    '<script id="hro-baked" type="application/json">' + JSON.stringify(baked) + '</script>'
  );
  if (newHtml === html) throw new Error("baked block replacement failed");
  fs.writeFileSync(PATH, newHtml, "utf8");
  const d = new Date(baked.at);
  console.log("baked OK: at=" + d.toISOString() + " rows=" + packed.length + " first=" + new Date(packed[0][0] * 1000).toISOString() + " last=" + new Date(packed[packed.length - 1][0] * 1000).toISOString());
}
main().catch(e => { console.error("REBAKE FAILED:", e.message || e); process.exit(1); });

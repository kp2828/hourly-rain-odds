#!/usr/bin/env node
/* Core unit tests for Hourly Rain Odds.
   Extracts the #hro-core script block from the live file and exercises
   the exported HRO core in Node. No network, no DOM.
   Run: node core-test.js [path-to-hourly-rain-odds.html]
   Exit 0 = all pass. */
const fs = require("fs"), vm = require("vm"), path = require("path");
const SRC = process.argv[2] || path.join(__dirname, "..", "src", "hourly-rain-odds.html");
const html = fs.readFileSync(SRC, "utf8");
const coreJs = [...html.matchAll(/<script id="hro-core">([\s\S]*?)<\/script>/g)][0][1];
const sandbox = { console, setTimeout, clearTimeout, Promise, JSON, Math, Date, RegExp, Error, Array, Object, URL, URLSearchParams, module: { exports: {} } };
vm.createContext(sandbox);
vm.runInContext(coreJs, sandbox);
const H = sandbox.module.exports;

let pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) { pass++; console.log("  PASS " + name); }
  else { fail++; console.log("  FAIL " + name + (extra ? " :: " + extra : "")); }
}
function eq(name, got, want) { ok(name, JSON.stringify(got) === JSON.stringify(want), "got " + JSON.stringify(got) + " want " + JSON.stringify(want)); }

/* --- location normalization --- */
ok("normLoc accepts a normal location", !!H.normLoc({ name: "Hoboken, New Jersey", lat: 40.74, lon: -74.03, cc: "us" }));
eq("normLoc rejects null lat", H.normLoc({ name: "X", lat: null, lon: -74 }), null);
eq("normLoc rejects empty-string lon", H.normLoc({ name: "X", lat: 40, lon: "" }), null);
eq("normLoc rejects missing coords", H.normLoc({ name: "X" }), null);
eq("normLoc rejects out-of-range lat", H.normLoc({ name: "X", lat: 91, lon: 0 }), null);

/* --- ensemble band counts + rounding --- */
const nowH = Math.floor(Date.now() / 3600000) * 3600;
function ensJson(memberValsByHour) {
  // memberValsByHour: array per hour of member precipitation values (inches)
  const hourly = { time: memberValsByHour.map((_, i) => nowH + i * 3600) };
  const n = memberValsByHour[0].length;
  for (let m = 0; m < n; m++) hourly["precipitation_member" + m] = memberValsByHour.map(h => h[m]);
  return { timezone: "America/New_York", hourly };
}
{
  // 10 members: 5 dry, 3 light (0.05), 1 med (0.2), 1 heavy (0.5)
  const j = ensJson([[0, 0, 0, 0, 0, 0.05, 0.05, 0.05, 0.2, 0.5], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]]);
  const rows = [{ ts: nowH - 3600, l: null, m: null, h: null, n: 0, est: false }];
  const filled = H.applyEnsemble(rows, j);
  eq("applyEnsemble fills the matching hour", filled, 1);
  eq("band percentages", [rows[0].l, rows[0].m, rows[0].h], [30, 10, 10]);
  eq("member count recorded", rows[0].n, 10);
}
{
  // Partial coverage: second row has no ensemble hour.
  const j = ensJson([[0.05, 0.05], [0, 0]]);
  const rows = [
    { ts: nowH - 3600, l: null, m: null, h: null, n: 0, est: false },
    { ts: nowH + 5 * 3600, l: null, m: null, h: null, n: 0, est: false }
  ];
  eq("applyEnsemble reports partial fill", H.applyEnsemble(rows, j), 1);
  ok("unfilled row stays null", rows[1].l === null);
}
{
  // All member values missing: nothing filled (audit High #4).
  const j = ensJson([[null, null], [null, null]]);
  const rows = [{ ts: nowH - 3600, l: null, m: null, h: null, n: 0, est: false }];
  eq("applyEnsemble fills nothing when members are null", H.applyEnsemble(rows, j), 0);
}
eq("applyEnsemble with no ensemble shape", H.applyEnsemble([{ ts: nowH }], {}), 0);

/* --- provider parsing: empty responses (audit High #2) --- */
eq("rowsFromOpenMeteo empty hourly", H.rowsFromOpenMeteo({ hourly: { time: [] } }).rows.length, 0);
eq("rowsFromOpenMeteo missing hourly", H.rowsFromOpenMeteo({}).rows.length, 0);
eq("rowsFromNws empty periods", H.rowsFromNws({ properties: { periods: [] } }).rows.length, 0);
eq("rowsFromMet empty timeseries", H.rowsFromMet({ properties: { timeseries: [] } }, "America/New_York").rows.length, 0);

/* --- plain chance of rain, used when ensemble odds are missing --- */
{
  const om = H.rowsFromOpenMeteo({ timezone: "America/New_York", hourly: {
    time: [nowH, nowH + 3600, nowH + 7200], precipitation_probability: [90, 40, null] } });
  eq("chance comes from the value stamped one hour later", om.rows.map(H.plainChance), [40, null]);
  eq("never used when ensemble odds exist", H.plainChance({ l: 0, m: 0, h: 0, prob: 40 }), null);
  eq("a real 0% is kept", H.plainChance({ l: null, prob: 0 }), 0);
  eq("missing or impossible chance stays unknown", [undefined, null, -1, 101].map(prob => H.plainChance({ l: null, prob })), [null, null, null, null]);
}

/* --- current rain rate: unknown is not zero --- */
{
  const rate = precipitation => H.rowsFromOpenMeteo({ timezone: "America/New_York",
    hourly: { time: [nowH, nowH + 3600] }, current: { time: H.nowSec(), precipitation } }).rows[0].currentRate;
  eq("missing current rain stays unknown", [rate(null), rate(undefined)], [null, null]);
  eq("a real 0 stays 0", rate(0), 0);
  eq("quarter-hour amount becomes an hourly rate", rate(0.05), 0.2);
}

/* --- pack/unpack roundtrip --- */
{
  const rows = [{ ts: nowH, temp: 49.04, hum: 55, wind: 7.25, gust: 13.9, code: 0, day: 1, prob: 20, amt: 0.012, l: 10, m: 5, h: 0, n: 58, est: false, feels: 43.26 }];
  const back = H.unpack(H.pack(rows));
  ok("pack/unpack roundtrip", back.length === 1 && back[0].ts === nowH && back[0].l === 10 && back[0].n === 58 && Math.abs(back[0].feels - 43.3) < 0.01, JSON.stringify(back[0]));
  const old = H.unpack([[nowH, 49, 55, 7, 0, 1, 20, 0.01, 10, 5, 0, 58, 0, 13]]);
  ok("old packed rows without feels unpack as null", old[0].feels === null);
}

/* --- visibleRows --- */
{
  const rows = [];
  for (let i = -3; i < 60; i++) rows.push({ ts: nowH + i * 3600 });
  const vis = H.visibleRows(rows, nowH + 1800);
  eq("visibleRows drops past hours and caps at 48", vis.length, 48);
  eq("visibleRows keeps the current hour", vis[0].ts, nowH);
}

/* --- oddsState: completeness vs cache policy (Codex review) --- */
eq("oddsState none", H.oddsState(0, 48), { state: "none", cacheOk: false });
eq("oddsState half", H.oddsState(24, 48), { state: "partial", cacheOk: false });
eq("oddsState 44/48 is partial but cacheable", H.oddsState(44, 48), { state: "partial", cacheOk: true });
eq("oddsState complete", H.oddsState(48, 48), { state: "complete", cacheOk: true });
eq("oddsState empty window", H.oddsState(0, 0), { state: "none", cacheOk: false });

/* --- DST / timezone edges (Dec 14, 2026 audit batch) --- */
{
  const spring = Date.UTC(2026, 2, 8, 7, 0) / 1000;
  const fall = Date.UTC(2026, 10, 1, 6, 0) / 1000;
  eq("DST spring-forward hour label", H.hourLabel(spring, "America/New_York"), "3 AM");
  eq("DST fall-back hour label", H.hourLabel(fall, "America/New_York"), "1 AM");
  ok("date line day differs", H.dayKey(Date.UTC(2026,0,1,11,0)/1000, "Pacific/Auckland") !== H.dayKey(Date.UTC(2026,0,1,11,0)/1000, "America/New_York"));
}

/* --- band edges + member-count changes (Dec 15, 2026 post-production) --- */
eq("bandCounts edges 0.009/0.01/0.099/0.1/0.3/0.301", H.bandCounts([0.009,0.01,0.099,0.1,0.3,0.301]), {l:2,m:2,h:1,n:6});
eq("bandCounts skips null/NaN/Infinity", H.bandCounts([null,NaN,Infinity,0.05]), {l:1,m:0,h:0,n:1});
eq("bandCounts empty", H.bandCounts([]), {l:0,m:0,h:0,n:0});
eq("bandCounts 58 members pooled", H.bandCounts(Array(40).fill(0.05).concat(Array(18).fill(0.2))), {l:40,m:18,h:0,n:58});
{
  const t = Date.UTC(2026,0,1,0,0)/1000;
  eq("half-hour zone label", H.hourLabel(t, "Asia/Kolkata"), "5:30 AM");
  ok("UTC+14 day ahead", H.dayKey(t, "Pacific/Kiritimati") !== H.dayKey(t, "Pacific/Niue"));
}

/* --- the big words in the header --- */
{
  const now = (o) => H.nowLabel(Object.assign({ total: 0 }, o));
  const kinds = { Snow: ["Snow", "Heavy snow", "Snow grains"], Sleet: ["Freezing rain or sleet"], "Freezing drizzle": ["Freezing drizzle"],
    Drizzle: ["Drizzle"], Thunderstorm: ["Thunderstorm", "Heavy thunderstorm", "Thunderstorm with hail"] };
  for (const type in kinds) for (const label of kinds[type])
    ok(label + " keeps its name at any amount", [null, 0, 0.03, 0.2, 0.5].every((a) => now({ type, label, rate: a, amt: a, temp: 28, total: 100 }) === label));
  eq("wet, unknown kind, freezing: not called rain", now({ label: "Overcast", rate: 0.05, amt: 0.05, temp: 28 }), "Precipitation");
  eq("dry sky keeps its name", now({ label: "Overcast", rate: 0, amt: 0, temp: 28 }), "Overcast");
  // Rain, and wet hours warm enough for it, keep the words they had up to version 169.
  const before = ({ type, label, rate, amt, total }) => {
    let l = label;
    if (type === "Rain" || rate >= 0.01) { const b = rate >= 0.01 ? rate : amt; l = (b > 0.3 ? "Heavy" : b >= 0.1 ? "Medium" : "Light") + " rain"; }
    if (!type && ((amt != null && amt >= 0.01) || total >= 50)) l = amt > 0.3 ? "Heavy rain" : amt >= 0.1 ? "Rain" : "Light rain";
    return l;
  };
  const steps = [null, 0, 0.005, 0.01, 0.05, 0.1, 0.3, 0.31, 1], bad = [];
  for (const type of ["Rain", undefined]) for (const rate of steps) for (const amt of steps) for (const total of [0, 49, 50, 100]) for (const temp of [null, 36, 70]) {
    const o = { type, label: type ? "Rain" : "Overcast", rate, amt, total, temp };
    if (H.nowLabel(o) !== before(o)) bad.push(o);
  }
  eq("rain keeps its words exactly", bad, []);
}

console.log(fail ? "CORE TESTS FAILED (" + fail + " of " + (pass + fail) + ")" : "CORE TESTS PASS (" + pass + ")");
process.exit(fail ? 1 : 0);


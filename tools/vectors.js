// Reference values a Swift port must reproduce, computed by the app's own core.
//   node tools/vectors.js           rewrite docs/swift-parity-vectors.json
//   node tools/vectors.js --check   fail if the file no longer matches the app
const fs = require("fs"), path = require("path"), vm = require("vm");
const file = path.join(__dirname, "..", "docs", "swift-parity-vectors.json");
const html = fs.readFileSync(path.join(__dirname, "..", "src", "hourly-rain-odds.html"), "utf8");
const box = { Date, Intl, URLSearchParams, module: { exports: {} } };
vm.runInNewContext(html.match(/<script id="hro-core">([\s\S]*?)<\/script>/)[1], box);
const H = box.module.exports;
const cases = (inputs, f) => inputs.map((input) => ({ input, output: f(input) }));
const nyc = { name: "New York City, New York", short: "NYC", lat: 40.7128, lon: -74.006, tz: "America/New_York", cc: "US" };
const loc = H.normLoc(nyc);
const out = {
  note: "Reference values from the web core. A Swift port must reproduce them exactly. Rebuild with: node tools/vectors.js",
  cfg: H.CFG,
  bandCounts: cases([[0.009, 0.01, 0.099, 0.1, 0.3, 0.301], [0.05, 0.2, 0.5], [null, 0, -1, 0.05], []], H.bandCounts),
  plainChance: cases([{ l: null, prob: 40 }, { l: null, prob: 0 }, { l: null, prob: null }, { l: 10, m: 0, h: 0, prob: 40 }], H.plainChance),
  normLoc: cases([nyc, { lat: 40.72295, lon: -73.985057 }, { lat: 999, lon: 0 }], H.normLoc),
  urls: { forecast: H.forecastUrl(loc), ensemble: H.ensembleUrl(loc), nwsPoints: H.nwsPointsUrl(loc), met: H.metUrl(loc) },
  oddsState: cases([[0, 48], [24, 48], [44, 48], [48, 48]], (a) => H.oddsState(...a)),
  hourLabels: [["America/New_York", 1772953200], ["Asia/Kolkata", 1767225600], ["Pacific/Kiritimati", 1767225600]]
    .map(([tz, ts]) => ({ tz, ts, output: H.hourLabel(ts, tz) }))
};
const text = JSON.stringify(out, null, 2) + "\n";
if (!process.argv.includes("--check")) { fs.writeFileSync(file, text); console.log("wrote " + path.basename(file)); }
else if (fs.readFileSync(file, "utf8") === text) console.log("PASS Swift reference values match the app");
else { console.error("FAIL docs/swift-parity-vectors.json is out of date. Run node tools/vectors.js and review the change."); process.exit(1); }

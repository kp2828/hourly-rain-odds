// Release consistency: scripts parse, one version everywhere, and a shipped page
// that is whole and has only the themes it should. Run: node tools/static-check.js
// index.html is the new app, built elsewhere. src/ is the old app, version 170.
const fs = require("fs"), path = require("path"), vm = require("vm"), { createHash } = require("crypto");
const read = (f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
let fail = 0;
function ok(cond, text) { console.log((cond ? "PASS " : "FAIL ") + text); if (!cond) fail++; }

const page = read("index.html");
for (const [f, text] of [["src/hourly-rain-odds.html", read("src/hourly-rain-odds.html")], ["index.html", page]]) {
  const scripts = [...text.matchAll(/<script(?![^>]*type="application\/)[^>]*>([\s\S]*?)<\/script>/g)];
  let error = scripts.length ? "" : "no scripts found";
  for (const s of scripts) try { new vm.Script(s[1]); } catch (e) { error = e.message; }
  ok(!error, f + " scripts parse " + error);
}
try { new vm.Script(read("sw.js")); ok(true, "sw.js parses"); } catch (e) { ok(false, "sw.js: " + e.message); }

const info = JSON.parse(read("version.json"));
const found = { "version.json": info.build.split(".")[0], "CHANGELOG.md": (read("CHANGELOG.md").match(/^## \[(\d+)\]/m) || [])[1] };
ok(found["version.json"] === found["CHANGELOG.md"], "one version everywhere " + JSON.stringify(found));
ok(page.includes(info.build), "index.html is the build that version.json names");
ok(createHash("sha256").update(fs.readFileSync(path.join(__dirname, "..", "index.html"))).digest("hex") === info.sha256, "index.html has the fingerprint in version.json");
ok(page.includes("<title>Hourly Rain Odds</title>"), "the name is Hourly Rain Odds");
ok(!page.includes("hourly-rain-odds-test"), "updates come from this address only");
const hosts = [...((page.match(/connect-src (.*?)manifest-src/) || [])[1] || "").matchAll(/https:\/\/([^\s;]+)/g)].map((m) => m[1]).sort();
const known = ["api.bigdatacloud.net", "api.met.no", "api.open-meteo.com", "api.weather.gov", "ensemble-api.open-meteo.com", "geocoding-api.open-meteo.com", "ipwho.is", "kp2828.github.io", "nominatim.openstreetmap.org"];
ok(JSON.stringify(hosts) === JSON.stringify(known), "only the services in README.md can be reached");
process.exit(fail ? 1 : 0);

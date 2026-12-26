// Release consistency: script syntax, one version everywhere, and an index.html
// that is really built from the source. Run: node tools/static-check.js
const fs = require("fs"), path = require("path"), vm = require("vm");
const { build } = require("./build");
const read = (f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
let fail = 0;
function ok(cond, text) { console.log((cond ? "PASS " : "FAIL ") + text); if (!cond) fail++; }
const version = (text, re) => (text.match(re) || [])[1];

(async () => {
  for (const f of ["src/hourly-rain-odds.html", "index.html"]) {
    const scripts = [...read(f).matchAll(/<script(?![^>]*type="application\/)[^>]*>([\s\S]*?)<\/script>/g)];
    let error = scripts.length ? "" : "no scripts found";
    for (const s of scripts) try { new vm.Script(s[1]); } catch (e) { error = e.message; }
    ok(!error, f + " scripts parse " + error);
  }
  try { new vm.Script(read("sw.js")); ok(true, "sw.js parses"); } catch (e) { ok(false, "sw.js: " + e.message); }

  const line = /Version (\d+) &middot; Built/;
  const found = {
    source: version(read("src/hourly-rain-odds.html"), line), "index.html": version(read("index.html"), line),
    "CHANGELOG.md": version(read("CHANGELOG.md"), /^## \[(\d+)\]/m), "sw.js": version(read("sw.js"), /PREFIX \+ "v(\d+)"/)
  };
  const all = Object.values(found);
  ok(all[0] && all.every((v) => v === all[0]), "one version everywhere " + JSON.stringify(found));

  const same = (await build()) === read("index.html");
  if (!same && process.env.GITHUB_EVENT_NAME === "pull_request") {
    // A contributor may leave the build to the maintainer; main may not differ.
    console.log("::warning::index.html is not built from this source. Run node tools/build.js before release.");
  } else ok(same, "index.html is built from the source");
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });

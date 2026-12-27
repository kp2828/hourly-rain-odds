// Start a release: set the version in the source and sw.js, and add a
// CHANGELOG heading to fill in. Usage: node tools/bump.js 167
const fs = require("fs"), path = require("path");
const next = Number(process.argv[2]), at = (f) => path.join(__dirname, "..", f);
const files = { src: at("src/hourly-rain-odds.html"), sw: at("sw.js"), log: at("CHANGELOG.md") };
const text = Object.fromEntries(Object.entries(files).map(([k, f]) => [k, fs.readFileSync(f, "utf8")]));
const now = Number((text.src.match(/Version (\d+) &middot; Built/) || [])[1]);
if (!Number.isInteger(next) || next !== now + 1) { console.error("The version is " + now + ". Usage: node tools/bump.js " + (now + 1)); process.exit(1); }
const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", year: "numeric", month: "short",
  day: "numeric", hour: "numeric", minute: "2-digit" }).formatToParts(new Date()).map((x) => [x.type, x.value]));
text.src = text.src.replace(/Version \d+ &middot; Built [^<]*/, `Version ${next} &middot; Built ${p.month} ${p.day}, ${p.year}, ${p.hour}:${p.minute} ${p.dayPeriod} ET`);
text.sw = text.sw.replace(/PREFIX \+ "v\d+"/, `PREFIX + "v${next}"`);
text.log = text.log.replace(/^## \[/m, `## [${next}] - ${p.year} ${p.month} ${p.day}\n\n- What changed, and why\n\n## [`);
for (const k in files) fs.writeFileSync(files[k], text[k]);
console.log("Version " + now + " -> " + next + ". Now fill in CHANGELOG.md.");

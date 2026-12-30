// Check that the live site serves exactly the files in this folder.
//   node tools/verify-live.js [minutes to wait, default 0]
const fs = require("fs"), path = require("path"), { createHash } = require("crypto");
const SITE = "https://kp2828.github.io/hourly-rain-odds/";
const end = Date.now() + (Number(process.argv[2]) || 0) * 60000;
const hash = (b) => createHash("sha256").update(b).digest("hex");
async function differing() {
  const out = [];
  for (const f of ["index.html", "sw.js", "version.json"]) {
    const want = hash(fs.readFileSync(path.join(__dirname, "..", f)));
    const r = await fetch(SITE + f + "?check=" + Date.now(), { cache: "no-store" });
    const got = r.ok ? hash(Buffer.from(await r.arrayBuffer())) : "HTTP " + r.status;
    if (got !== want) out.push(f + " live " + got.slice(0, 12) + ", expected " + want.slice(0, 12));
  }
  return out;
}
(async () => {
  for (;;) {
    const bad = await differing().catch((e) => [e.message]);
    if (!bad.length) { console.log("LIVE MATCHES"); return; }
    if (Date.now() >= end) { console.error("LIVE DIFFERS: " + bad.join("; ")); process.exitCode = 1; return; }
    await new Promise((r) => setTimeout(r, 10000));
  }
})();

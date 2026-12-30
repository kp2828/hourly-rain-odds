// Every check GitHub runs, in one command.
//   node tools/check.js                check everything
//   node tools/check.js --build        build old-app.html first
//   node tools/check.js --no-browser   skip the Chrome phone-width check
const { spawn, spawnSync } = require("child_process");
const path = require("path");
const root = path.join(__dirname, ".."), has = (f) => process.argv.includes(f);
if (has("--build") && spawnSync(process.execPath, ["tools/build.js"], { cwd: root, stdio: "inherit" }).status) process.exit(1);
const steps = ["tools/static-check.js", "tools/audit.js", "tools/core-test.js", "tools/vectors.js --check", "tools/sw-test.js"];
if (!has("--no-browser")) steps.push("devkit/run.js");
const run = (file) => new Promise((done) => {
  let out = "";
  const p = spawn(process.execPath, file.split(" "), { cwd: root });
  p.stdout.on("data", (d) => { out += d; });
  p.stderr.on("data", (d) => { out += d; });
  p.on("close", (code) => { console.log("=== " + file + "\n" + out.trimEnd()); done(code ? file : null); });
});
Promise.all(steps.map(run)).then((r) => {
  const bad = r.filter(Boolean);
  console.log(bad.length ? "\nFAILED: " + bad.join(", ") : "\nALL CHECKS PASS" + (has("--no-browser") ? " (Chrome check skipped)" : ""));
  process.exit(bad.length ? 1 : 0);
});

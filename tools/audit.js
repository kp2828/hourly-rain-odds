// Static audit: size breakdown, dead CSS, security sinks, PWA files, repo hygiene.
const fs = require("fs"), path = require("path"), zlib = require("zlib");
const home = process.env.HOME;
const repoLocal = fs.existsSync("src/hourly-rain-odds.html");
const repo = repoLocal ? "." : path.join(home, "workspace/goals/hourly-rain-odds-live-build/repo");
const src = fs.readFileSync(repoLocal ? "src/hourly-rain-odds.html" : path.join(home, "workspace/your_files/hourly-rain-odds/hourly-rain-odds.html"), "utf8");
const shipped = fs.readFileSync(path.join(repo, "index.html"), "utf8");
const out = [];
const kb = n => (n / 1024).toFixed(1) + "KB";
out.push("SIZE readable " + kb(src.length) + " shipped " + kb(shipped.length) + " gzip " + kb(zlib.gzipSync(shipped).length));
const css = (src.match(/<style>([\s\S]*?)<\/style>/) || [])[1] || "";
const scripts = [...src.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m => m[1]);
out.push("PARTS css " + kb(css.length) + " js " + scripts.map(x => kb(x.length)).join("/") + " html-rest " + kb(src.length - css.length - scripts.join("").length));
// dead CSS classes: defined in css, never in html/js strings
const defined = new Set([...css.matchAll(/\.([a-zA-Z][\w-]*)/g)].map(m => m[1]));
const rest = src.replace(css, "");
const dead = [...defined].filter(c => !rest.includes(c));
out.push("DEAD-CSS " + dead.length + ": " + dead.join(", "));
// security sinks
const sinks = [...src.matchAll(/\.innerHTML\s*=/g)].length;
const escUses = (src.match(/esc\(/g) || []).length;
out.push("SINKS innerHTML assignments " + sinks + ", esc() uses " + escUses + ", eval " + (src.match(/\beval\(/g) || []).length + ", document.write " + (src.match(/document\.write/g) || []).length);
out.push("EXTERNAL refs: " + [...new Set([...src.matchAll(/https?:\/\/([a-z0-9.-]+)/g)].map(m => m[1]))].join(", "));
// PWA
const man = JSON.parse(fs.readFileSync(path.join(repo, "manifest.webmanifest"), "utf8"));
out.push("PWA manifest name=" + man.name + " display=" + man.display + " icons=" + man.icons.length + " start=" + man.start_url);
for (const f of ["sw.js", "favicon.svg", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png"])
  out.push("PWA file " + f + " " + (fs.existsSync(path.join(repo, f)) ? kb(fs.statSync(path.join(repo, f)).size) : "MISSING"));
const sw = fs.readFileSync(path.join(repo, "sw.js"), "utf8");
out.push("SW cache name " + (sw.match(/PREFIX \+ "v\d+"/) || [])[0] + " (bump on shell changes)");
// repo hygiene
for (const f of ["README.md", "CHANGELOG.md", "LICENSE", "SECURITY.md", "CONTRIBUTING.md", ".gitignore", ".github/workflows/validate.yml", ".github/workflows/layout-check.yml", ".github/dependabot.yml"])
  out.push("REPO " + f + " " + (fs.existsSync(path.join(repo, f)) ? "ok" : "MISSING"));
// a11y static
out.push("A11Y aria-labels " + (src.match(/aria-label/g) || []).length + " roles " + (src.match(/role=/g) || []).length + " alt " + (src.match(/alt=/g) || []).length + " viewport-zoom-lock " + /user-scalable=no/.test(src));
console.log(out.join("\n"));
if (out.some(l => l.includes("MISSING"))) { console.error("AUDIT FAIL: missing required files"); process.exitCode = 1; }

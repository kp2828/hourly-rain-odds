// run.js — Chrome width sweep. Usage:
//   node run.js [url]
// Default url is the local source file. Pass a file:// URL to check a
// different copy, e.g. the repo's index.html in CI:
//   node run.js file:///path/to/repo/index.html
// Loads the live source file in headless Chrome via CDP at phone widths
// 320, 360, 375, 390, 414, 430, reads the on-page diagnostics line
// (#diagLine) plus direct measurements, and reports PASS/FAIL per width.
// Run before shipping any layout change:
//   node run.js
// Exit code 0 = all widths pass. Non-zero = a width failed.
// Criteria per width:
//   - document scrollWidth equals viewport width (no horizontal overflow)
//   - body grid (.ggrid / first .grow row) right edge equals viewport width
//   - header grid (#headGrid) right edge equals viewport width
//   - Set button right edge is inside the viewport (at least 8px margin)
//   - diagnostics line reports innerW, wrapW, boxW all equal viewport width
//   - pct column spacing (pctGap) is at least 40px at 390px and above,
//     and the Heavy cell center (pctLast) is within 60px of the right edge
//     (the Muse-app symptom: compressed pct columns)
// This kit catches regressions on desktop Chrome/WebKit. It cannot
// reproduce the Muse app iOS webview; the on-page diagnostics line is
// the instrument for that (open the page in the Muse app, open
// "About & sources", screenshot the Diag line).
const { execFile } = require("child_process");
const PORT = 9351;
const URL = process.argv[2] || "file:///home/hatch/workspace/your_files/hourly-rain-odds/hourly-rain-odds.html";
const WIDTHS = [320, 360, 375, 390, 414, 430];
function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }
async function main() {
  const chrome = execFile("google-chrome", ["--headless=new", "--disable-gpu", "--no-sandbox",
    `--remote-debugging-port=${PORT}`, "--window-size=390,844", "--hide-scrollbars", "about:blank"], () => {});
  await sleep(2500);
  const targets = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
  const page = targets.find((t) => t.type === "page");
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  let id = 0; const pending = new Map();
  const send = (method, params = {}) => new Promise((resolve) => { const mid = ++id; pending.set(mid, { resolve }); ws.send(JSON.stringify({ id: mid, method, params })); });
  ws.onmessage = (ev) => { const msg = JSON.parse(ev.data); if (msg.id && pending.has(msg.id)) { pending.get(msg.id).resolve(msg.result); pending.delete(msg.id); } };
  await new Promise((r) => ws.onopen = r);
  await send("Page.enable"); await send("Runtime.enable");
  const evalJs = async (expr) => { const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0, 500)); return r.result.value; };

  await send("Page.navigate", { url: URL });
  await sleep(3000);
  let failures = 0;
  for (const w of WIDTHS) {
    await send("Emulation.setDeviceMetricsOverride", { width: w, height: 844, deviceScaleFactor: 2, mobile: true });
    await sleep(700);
    const m = await evalJs(`(() => {
      const vw = document.documentElement.clientWidth;
      const docSW = document.documentElement.scrollWidth;
      const firstRow = document.querySelector("#tableBox .grow");
      const gr = firstRow ? firstRow.getBoundingClientRect() : null;
      const headGrid = document.getElementById("headGrid");
      const hr = headGrid ? headGrid.getBoundingClientRect() : null;
      const setBtn = [...document.querySelectorAll('.locbtn,.favchip,.chip')].find(e => e.textContent.trim().startsWith('Set'));
      const sr = setBtn ? setBtn.getBoundingClientRect() : null;
      const diag = document.getElementById("diagLine");
      let pctGap = -1, pctLast = -1;
      if (firstRow) {
        const pcs = firstRow.querySelectorAll(".c-pct");
        if (pcs.length === 3) {
          const c0 = pcs[0].getBoundingClientRect(), c1 = pcs[1].getBoundingClientRect(), c2 = pcs[2].getBoundingClientRect();
          pctGap = Math.round((c1.left + c1.width / 2) - (c0.left + c0.width / 2));
          pctLast = Math.round(c2.left + c2.width / 2);
        }
      }
      return { vw, docSW, overflow: docSW - vw,
        bodyRight: gr ? Math.round(gr.right) : null,
        headRight: hr ? Math.round(hr.right) : null,
        setRight: sr ? Math.round(sr.right) : null,
        pctGap, pctLast,
        diag: diag ? diag.textContent : null };
    })()`);
    const problems = [];
    if (m.overflow !== 0) problems.push("overflow=" + m.overflow);
    if (m.bodyRight !== m.vw) problems.push("bodyRight=" + m.bodyRight + " != vw=" + m.vw);
    if (m.headRight !== m.vw) problems.push("headRight=" + m.headRight + " != vw=" + m.vw);
    if (m.setRight == null || m.setRight > m.vw - 8) problems.push("setRight=" + m.setRight);
    if (m.diag && !m.diag.includes("innerW=" + m.vw)) problems.push("diag innerW mismatch");
    if (m.diag && !m.diag.includes("wrapW=" + m.vw)) problems.push("diag wrapW mismatch");
    if (m.diag && !m.diag.includes("boxW=" + m.vw)) problems.push("diag boxW mismatch");
    if (m.vw >= 390 && m.pctGap < 40) problems.push("pctGap=" + m.pctGap + " too small (columns compressed)");
    if (m.vw >= 390 && m.pctLast > -1 && m.vw - m.pctLast > 60) problems.push("pctLast=" + m.pctLast + " too far from right edge vw=" + m.vw);
    const status = problems.length === 0 ? "PASS" : "FAIL";
    if (problems.length) failures++;
    console.log(status, w + "px:", JSON.stringify(m));
    if (problems.length) console.log("  problems:", problems.join("; "));
  }
  chrome.kill();
  console.log(failures === 0 ? "ALL PASS" : failures + " width(s) FAILED");
  process.exit(failures === 0 ? 0 : 1);
}
main().catch((e) => { console.error(e); process.exit(1); });

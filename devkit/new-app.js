// Browser check of the shipped page, index.html, with fixed sample weather
// (mock.js). devkit/run.js starts it too. Run alone: node devkit/new-app.js [page.html]
// This is desktop Chrome. It cannot reproduce the Muse app or a real iPhone.
const path = require("path"), { pathToFileURL } = require("url");
const { open } = require("./browser"), { page } = require("./mock");
const file = path.resolve(process.argv[2] || path.join(__dirname, "..", "index.html"));
const WIDTHS = [320, 360, 375, 390, 414, 430];
const HELPERS = `const q=s=>(document.querySelector(s)||{}).textContent||"",n=s=>document.querySelectorAll(s).length,rows=n(".grid .grow");`;
const EXPECT = {
  normal: { "48 rows with Light, Med and Heavy": `rows===48&&/Light\\s*Med\\s*Heavy/.test(q(".ghead"))&&/%/.test(q(".grid .grow .num"))`,
    "no notice": `q(".notice")===""` },
  "odds-fail": { "rows stay, notice says it is simpler": `rows===48&&q(".notice").includes("simpler chance of rain")` },
  snow: { "header says snow": `/Snow/.test(q(".nowline"))&&!/rain/i.test(q(".nowline"))`, "no snow hour is called rain": `rows===48&&!/rain/i.test(q(".grid"))` },
  "all-fail": { "no rows, no crash": `rows===0&&q("#app").length>20` }
};
const SETTLED = { "all-fail": `/unavailable|could not|try again|retry/i.test(q("#app"))`, "odds-fail": `rows===48&&q(".notice")!==""` };
const MEASURE = `(()=>{const vw=document.documentElement.clientWidth,out=[],over=document.documentElement.scrollWidth-vw;
  if(over>0) out.push("overflow "+over);
  const row=document.querySelector(".grid .grow");
  if(row) for(const e of row.querySelectorAll(".num")) if(e.getBoundingClientRect().right>vw+1) out.push("odds past the edge");
  const set=document.querySelector('[aria-label="Settings"]');
  if(!set||set.getBoundingClientRect().right>vw) out.push("no Settings button on screen");
  return out;})()`;
const THEMES = `(async()=>{
  document.querySelector('[aria-label="Settings"]').click();
  for(let i=0;i<40&&!document.querySelector("[role=dialog]");i++) await new Promise(r=>setTimeout(r,50));
  const text=document.querySelector("[role=dialog]").innerText;
  return {both:/None/.test(text)&&/Kids/.test(text),kids:/Kids theme/i.test(text),others:/curb|dumb|lebowski|coming soon/i.test(text)};})()`;

(async () => {
  const browser = await open(), lines = [], report = (ok, text) => lines.push({ ok, text: "index.html " + text });
  try {
    await Promise.all(Object.keys(EXPECT).map(async (s) => {
      try {
        const t = await browser.tab();
        await t.width(390);
        await t.load(pathToFileURL(file).href, page(s));
        await t.until(`(()=>{${HELPERS}return ${SETTLED[s] || "rows===48&&/%/.test(q('.grid .grow .num'))"};})()`, "the page to settle");
        for (const [name, test] of Object.entries(EXPECT[s])) {
          const got = await t.run(`(()=>{${HELPERS}return {ok:!!(${test}),seen:q("#app").slice(0,200)};})()`);
          report(got.ok, s + ": " + name + (got.ok ? "" : " " + JSON.stringify(got.seen)));
        }
        const problems = [];
        for (const w of WIDTHS) { await t.width(w); for (const p of await t.run(MEASURE)) problems.push(w + "px " + p); }
        report(!problems.length, s + ": layout at " + WIDTHS.join(", ") + (problems.length ? " :: " + problems.join("; ") : ""));
        if (s === "normal") {
          const themes = await t.run(THEMES);
          report(themes.both && themes.kids && !themes.others, "themes are None and Kids, starting on Kids " + JSON.stringify(themes));
        }
      } catch (e) { report(false, s + ": " + e.message); }
    }));
  } finally { await browser.close(); }
  report(!browser.errors.length, "no script errors " + browser.errors.join("; "));
  for (const l of lines) console.log((l.ok ? "PASS " : "FAIL ") + l.text);
  const bad = lines.filter((l) => !l.ok).length;
  console.log(bad ? bad + " check(s) FAILED" : "NEW APP: ALL PASS");
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });

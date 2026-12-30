// Browser check at phone widths, with fixed sample weather (mock.js), so the
// result never depends on a live service.
//   node devkit/run.js [page.html ...] [--shots folder]
// Default: the old app in src/, then new-app.js for the shipped index.html.
// Exit code 0 = all pass.
// Every scenario checks what the page says. Every width checks that:
//   - nothing overflows sideways, and header and grid fill the screen
//   - the Settings button is inside the screen
//   - each Light/Med/Heavy cell sits under its own header
//   - at 390px and up those columns are at least 40px apart, and Heavy is
//     within 60px of the right edge (the squeezed-columns bug)
// This is desktop Chrome. It cannot reproduce the Muse app or a real iPhone.
const path = require("path"), { pathToFileURL } = require("url");
const { open } = require("./browser"), { SCENARIOS, page } = require("./mock");
const args = process.argv.slice(2), shotsAt = args.indexOf("--shots");
const shots = shotsAt < 0 ? null : args.splice(shotsAt, 2)[1];
const root = path.join(__dirname, "..");
const files = (args.length ? args : [path.join(root, "src", "hourly-rain-odds.html")]).map((f) => path.resolve(f));
const WIDTHS = [320, 360, 375, 390, 414, 430];

// In the page: q = one element's text, n = how many elements match.
const HELPERS = `const q=s=>(document.querySelector(s)||{}).textContent||"",n=s=>document.querySelectorAll(s).length,
  rows=n("#tableBox .grow"),plain=n("#tableBox .c-plain"),light=n("#tableBox .cell-pct-l"),
  note=q("#notice"),box=q("#tableBox"),sub=q("#headSub"),done=q("#forecastStatus").includes("updated");`;
const WAIT = { "all-fail": `note.includes("Tap Refresh")`, loading: `box.includes("Loading")` };
const EXPECT = {
  normal: { "48 rows of split odds": `rows===48&&light===48&&plain===0`, "no notice": `note===""`,
    "current rain rate shown": `sub.includes("0.04 in per hour now")` },
  "odds-fail": { "plain chance in every known hour": `rows===48&&plain===47&&light===1`,
    // Hour 0 must use the value stamped one hour later (61), not its own (100).
    "chance belongs to the right hour": `q("#tableBox .c-plain")==="61%chance of rain"`,
    "snow hours do not say rain": `document.querySelectorAll("#tableBox .c-plain")[3].textContent==="44%chance of precip"`,
    "unknown hour keeps dashes": `document.querySelectorAll("#tableBox .grow")[47].querySelectorAll(".c-pct .zero").length===3`,
    "notice says it is simpler": `note.includes("simpler chance of rain, not split")&&note.includes("Dashes mean unknown")` },
  "odds-part": { "split odds kept, rest plain": `light===25&&plain===23`, "notice counts hours": `note.includes("24 of 48 hours")` },
  "null-rain": { "unknown rate is not zero": `sub.includes("0.02 in per hour now")` },
  snow: { "header says snow, with the amount": `q(".now-cond")==="Snow"&&sub.includes("0.08 in per hour now")`,
    "no snow hour is called rain": `rows===48&&!/rain/i.test(q("#headNow")+sub+box+[...document.querySelectorAll("#tableBox .wx-ic")].map(e=>e.title).join())`,
    "hourly view says snow": `(()=>{document.querySelector("#vtHourly").click();const s=q("#stripBox");document.querySelector("#vtGrid").click();return s.includes("Snow")&&!/rain/i.test(s);})()` },
  "all-fail": { "clear message, no rows": `rows===0&&box.includes("could not load")`, "notice offers a retry": `note.includes("Tap Refresh to retry")` },
  loading: { "loading message, no rows": `rows===0&&box.includes("Loading live weather")` }
};
const MEASURE = `(()=>{
  const r=s=>{const e=document.querySelector(s);return e&&e.getBoundingClientRect();},mid=b=>b.left+b.width/2;
  const vw=document.documentElement.clientWidth,row=r("#tableBox .grow"),set=r("#settingsBtn"),out=[];
  const over=document.documentElement.scrollWidth-vw;
  if(over) out.push("overflow "+over);
  if(row&&Math.round(row.right)!==vw) out.push("grid ends at "+row.right);
  if(Math.round(r("#headGrid").right)!==vw) out.push("header ends at "+r("#headGrid").right);
  if(set.right>vw-8) out.push("settings button at "+set.right);
  const head=["l","m","h"].map(c=>r("#headGrid .cell-pct-"+c)),body=["l","m","h"].map(c=>r("#tableBox .cell-pct-"+c));
  if(body[0]) body.forEach((b,i)=>{if(Math.abs(b.left-head[i].left)>1) out.push("odds column "+i+" is not under its header");});
  if(vw>=390&&mid(head[1])-mid(head[0])<40) out.push("odds columns squeezed");
  if(vw>=390&&vw-mid(head[2])>60) out.push("Heavy too far from the edge");
  const cut=[...document.querySelectorAll("#tableBox .c-plain")].find(c=>c.scrollWidth>c.clientWidth+1);
  if(cut) out.push("chance of rain text cut off");
  return out;})()`;

async function check(browser, file, s) {
  const lines = [], report = (ok, text) => lines.push({ ok, text: path.basename(file) + " " + s + ": " + text });
  try {
    const t = await browser.tab();
    await t.width(390);
    await t.load(pathToFileURL(file).href, page(s));
    await t.until(`innerWidth===390&&(()=>{${HELPERS}return ${WAIT[s] || "done"};})()`, "the page to settle");
    for (const [name, test] of Object.entries(EXPECT[s])) {
      const got = await t.run(`(()=>{${HELPERS}let ok=false;try{ok=!!(${test});}catch(e){}return {ok,seen:{rows,plain,light,note,sub}};})()`);
      report(got.ok, name + (got.ok ? "" : " " + JSON.stringify(got.seen)));
    }
    const problems = [];
    for (const w of WIDTHS) {
      await t.width(w);
      for (const p of await t.run(MEASURE)) problems.push(w + "px " + p);
      if (shots) await t.shot(path.join(shots, `${path.basename(file, ".html")}-${s}-${w}.png`));
    }
    report(!problems.length, "layout at " + WIDTHS.join(", ") + (problems.length ? " :: " + problems.join("; ") : ""));
  } catch (e) { report(false, e.message); }
  return lines;
}
(async () => {
  const browser = await open();
  const lines = [];
  try {
    // One tab per scenario, one page file at a time, to keep the load small.
    for (const file of files) lines.push(...(await Promise.all(SCENARIOS.map((s) => check(browser, file, s)))).flat());
  } finally { await browser.close(); }
  lines.push({ ok: !browser.errors.length, text: "no script errors " + browser.errors.join("; ") });
  for (const l of lines) console.log((l.ok ? "PASS " : "FAIL ") + l.text);
  const bad = lines.filter((l) => !l.ok).length;
  console.log(bad ? bad + " check(s) FAILED" : "ALL PASS");
  const shipped = args.length ? 0 : require("child_process").spawnSync(process.execPath, [path.join(__dirname, "new-app.js")], { stdio: "inherit" }).status;
  process.exit(bad || shipped ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });

// Starts one headless Chrome and drives any number of separate tabs over its
// debugging port. Tabs do not share saved data.
// Set CHROME to use a specific browser.
const { spawn, spawnSync } = require("child_process");
const fs = require("fs"), os = require("os"), path = require("path");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function findChrome() {
  const names = ["google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "chrome.exe"];
  const dirs = (process.env.PATH || "").split(path.delimiter).concat(
    [process.env.PROGRAMFILES, process.env["PROGRAMFILES(X86)"], process.env.LOCALAPPDATA].filter(Boolean)
      .map((d) => path.join(d, "Google", "Chrome", "Application")));
  const found = [process.env.CHROME, "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"]
    .concat(dirs.flatMap((d) => names.map((n) => path.join(d, n)))).find((f) => f && fs.existsSync(f));
  if (!found) throw new Error("Chrome not found. Install it or set CHROME to its path.");
  return found;
}

async function open() {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "hro-chrome-"));
  const chrome = spawn(findChrome(), ["--headless=new", "--disable-gpu", "--no-sandbox", "--disable-dev-shm-usage",
    "--no-first-run", "--disable-extensions", "--disable-background-networking", "--user-data-dir=" + profile,
    "--remote-debugging-port=0", "--hide-scrollbars", "about:blank"], { stdio: "ignore" });
  const exited = new Promise((r) => chrome.on("exit", r));
  let address;
  for (let i = 0; i < 600 && !address; i++) {
    try {
      const [port, route] = fs.readFileSync(path.join(profile, "DevToolsActivePort"), "utf8").split("\n");
      if (route) address = `ws://127.0.0.1:${port}${route}`;
    } catch (e) {}
    if (!address) await sleep(50);
  }
  if (!address) { chrome.kill(); throw new Error("Chrome did not start"); }
  const ws = new WebSocket(address);
  let id = 0;
  const pending = new Map(), errors = [];
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.method === "Runtime.exceptionThrown") {
      const d = msg.params.exceptionDetails;
      errors.push((d.exception && d.exception.description) || d.text);
    }
    if (pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
  };
  await new Promise((r) => { ws.onopen = r; });
  const call = (sessionId, method, params = {}) => new Promise((resolve, reject) => {
    pending.set(++id, (m) => (m.error ? reject(new Error(method + ": " + m.error.message)) : resolve(m.result)));
    ws.send(JSON.stringify({ id, method, params, sessionId }));
  });

  async function tab() {
    const { browserContextId } = await call(undefined, "Target.createBrowserContext");
    const { targetId } = await call(undefined, "Target.createTarget", { url: "about:blank", browserContextId });
    const { sessionId } = await call(undefined, "Target.attachToTarget", { targetId, flatten: true });
    const send = (method, params) => call(sessionId, method, params);
    const run = async (expression) => {
      const r = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
      if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0, 500));
      return r.result.value;
    };
    const until = async (expression, what, ms = 15000) => {
      for (const end = Date.now() + ms; Date.now() < end; await sleep(50)) {
        if (await run(expression).catch(() => false)) return;
      }
      throw new Error("timed out waiting for " + what);
    };
    await send("Page.enable");
    await send("Runtime.enable");
    let script = null;
    return {
      send, run, until,
      // Load url with a script that runs before the page's own scripts.
      async load(url, before) {
        if (script) await send("Page.removeScriptToEvaluateOnNewDocument", { identifier: script });
        script = before ? (await send("Page.addScriptToEvaluateOnNewDocument", { source: before })).identifier : null;
        await send("Page.navigate", { url: "about:blank" });
        await send("Page.navigate", { url });
      },
      async width(w) {
        await send("Emulation.setDeviceMetricsOverride", { width: w, height: 844, deviceScaleFactor: 2, mobile: true });
        await until("screen.width===" + w, w + "px screen", 5000);
      },
      async shot(file) { fs.writeFileSync(file, Buffer.from((await send("Page.captureScreenshot", { format: "png" })).data, "base64")); }
    };
  }
  return {
    tab, errors,
    async close() {
      // The profile is throwaway, so end Chrome at once rather than wait for it.
      ws.close();
      if (process.platform === "win32") spawnSync("taskkill", ["/pid", String(chrome.pid), "/T", "/F"], { stdio: "ignore" });
      else chrome.kill("SIGKILL");
      await Promise.race([exited, sleep(3000)]);
      try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 }); } catch (e) {}
    }
  };
}
module.exports = { open, sleep };

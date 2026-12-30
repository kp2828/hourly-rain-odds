// Build the old app (version 170) from its readable source, to old-app.html.
// The shipped index.html is the new app and does not come from here.
// Usage, from the repo root: npm ci --prefix tools   (first time only)
//                            node tools/build.js
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
async function build() {
  const { minify } = require("html-minifier-terser");
  const src = fs.readFileSync(path.join(root, "src", "hourly-rain-odds.html"), "utf8");
  return minify(src, { collapseWhitespace: true, removeComments: true, minifyCSS: true, minifyJS: true });
}
module.exports = { build };
if (require.main === module) build().then((out) => {
  fs.writeFileSync(path.join(root, "old-app.html"), out);
  console.log("built old-app.html", out.length, "bytes");
}).catch((e) => { console.error(e); process.exit(1); });

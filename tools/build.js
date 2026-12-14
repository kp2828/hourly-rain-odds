// Build the shipped index.html from the readable source.
// Usage: cd tools && npm install && node build.js
const fs = require("fs");
const path = require("path");
const { minify } = require("html-minifier-terser");
(async () => {
  const src = fs.readFileSync(path.join(__dirname, "..", "src", "hourly-rain-odds.html"), "utf8");
  const out = await minify(src, { collapseWhitespace: true, removeComments: true, minifyCSS: true, minifyJS: true });
  fs.writeFileSync(path.join(__dirname, "..", "index.html"), out);
  console.log("built index.html", out.length, "bytes");
})();

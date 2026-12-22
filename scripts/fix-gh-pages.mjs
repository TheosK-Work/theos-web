import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve("out");
const indexPath = path.join(outDir, "index.html");
let html = fs.readFileSync(indexPath, "utf8");

const cssDir = path.join(outDir, "_next", "static", "chunks");
let allCss = "";
if (fs.existsSync(cssDir)) {
  for (const f of fs.readdirSync(cssDir)) {
    if (f.endsWith(".css")) {
      allCss += fs.readFileSync(path.join(cssDir, f), "utf8") + "\n";
    }
  }
}

if (allCss) {
  html = html.replace("</head>", `<style>${allCss}</style></head>`);
  fs.writeFileSync(indexPath, html, "utf8");
}

fs.writeFileSync(path.join(outDir, ".nojekyll"), "", "utf8");
console.log(`Injected ${allCss.length} bytes of CSS and wrote .nojekyll`);

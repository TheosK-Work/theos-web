import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve("out");
const indexPath = path.join(outDir, "index.html");
let html = fs.readFileSync(indexPath, "utf8");

html = html.replace(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+\.css)"[^>]*>/g, (tag, href) => {
  const rel = href.replace(/^\/theos-web\//, "").replace(/^\//, "");
  const cssFile = path.join(outDir, rel);
  if (fs.existsSync(cssFile)) {
    const css = fs.readFileSync(cssFile, "utf8");
    return `<style>${css}</style>`;
  }
  return tag;
});

fs.writeFileSync(indexPath, html, "utf8");

const oldNext = path.join(outDir, "_next");
const newNext = path.join(outDir, "assets");
if (fs.existsSync(oldNext)) fs.renameSync(oldNext, newNext);

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(html|js|css)$/.test(entry.name)) {
      const content = fs.readFileSync(full, "utf8");
      if (content.includes("/_next/")) {
        fs.writeFileSync(full, content.replaceAll("/_next/", "/assets/"), "utf8");
      }
    }
  }
}
walk(outDir);
console.log("GitHub Pages bundle optimized.");

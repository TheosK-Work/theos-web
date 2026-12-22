import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve("out");
const indexPath = path.join(outDir, "index.html");
let html = fs.readFileSync(indexPath, "utf8");

let inlined = 0;
html = html.replace(/<link\b[^>]*>/gi, (tag) => {
  if (!/rel=["']stylesheet["']/i.test(tag)) return tag;
  const match = tag.match(/href=["']([^"']+\.css)["']/i);
  if (!match) return tag;
  const rel = match[1].replace(/^\/theos-web\//, "").replace(/^\//, "");
  const cssFile = path.join(outDir, rel);
  if (fs.existsSync(cssFile)) {
    inlined++;
    return `<style>${fs.readFileSync(cssFile, "utf8")}</style>`;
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
console.log(`Inlined ${inlined} stylesheet(s) and rewrote _next -> assets.`);

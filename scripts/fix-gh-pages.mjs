import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const outDir = path.resolve("out");
const indexPath = path.join(outDir, "index.html");
const tempCss = path.join(outDir, "tailwind-compiled.css");

execSync(`npx @tailwindcss/cli -i ./src/app/globals.css -o "${tempCss}" --minify`, { stdio: "inherit" });

const compiledCss = fs.readFileSync(tempCss, "utf8");
fs.unlinkSync(tempCss);

let html = fs.readFileSync(indexPath, "utf8");
html = html.replace("</head>", `<style>${compiledCss}</style></head>`);
fs.writeFileSync(indexPath, html, "utf8");
fs.writeFileSync(path.join(outDir, ".nojekyll"), "", "utf8");

console.log(`Compiled and injected ${compiledCss.length} bytes of Tailwind CSS. Contains .flex: ${compiledCss.includes(".flex")}`);

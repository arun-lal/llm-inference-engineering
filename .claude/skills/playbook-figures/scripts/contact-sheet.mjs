// Collects every figure from the built section pages into one page, out/_figs.html, for review.
// Usage: node contact-sheet.mjs <out dir>   (run after `next build`)
import { readFileSync, readdirSync, statSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const out = process.argv[2] ?? "out";
const pages = [];
const walk = (d) =>
  readdirSync(d).forEach((f) => {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (f === "index.html") pages.push(p);
  });
walk(out);

let head = "";
const blocks = [];
for (const p of pages.sort()) {
  const html = readFileSync(p, "utf8");
  if (!head) head = (html.match(/<head>[\s\S]*?<\/head>/) ?? [""])[0];
  const figs = html.match(/<figure class="fig">[\s\S]*?<\/figure>/g) ?? [];
  if (figs.length) blocks.push(`<h2 style="font:600 14px/1 monospace;margin:48px 0 16px">${p.replace(out, "").replaceAll("\\", "/")}</h2>${figs.join("\n")}`);
}
if (!existsSync(out)) throw new Error(`no ${out} folder: build first`);
writeFileSync(join(out, "_figs.html"), `<!doctype html><html>${head}<body><main class="doc__main" style="max-width:980px;margin:0 auto;padding:24px"><div class="prose">${blocks.join("\n")}</div></main></body></html>`);
console.log(`${blocks.length} pages, ${blocks.reduce((n, b) => n + (b.match(/<figure class="fig">/g) ?? []).length, 0)} figures → ${join(out, "_figs.html")}`);

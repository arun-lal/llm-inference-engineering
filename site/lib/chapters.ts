import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { Marked } from "marked";
import hljs from "highlight.js/lib/core";
import python from "highlight.js/lib/languages/python";
import bash from "highlight.js/lib/languages/bash";
import json from "highlight.js/lib/languages/json";
import yaml from "highlight.js/lib/languages/yaml";

hljs.registerLanguage("python", python);
hljs.registerLanguage("bash", bash);
hljs.registerLanguage("json", json);
hljs.registerLanguage("yaml", yaml);
const escHtml = (s: string) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

/**
 * highlight.js marks keywords, strings, numbers and comments only. VS Code's Python colouring (Pylance) also
 * tells apart imported modules, classes, function calls, attributes and plain variables, so mark those here,
 * in the text between highlight.js's spans only (never inside a string or comment).
 */
const STORAGE = new Set(["def", "class", "lambda", "and", "or", "not", "is", "in", "None", "True", "False", "self"]);
function richer(html: string, source: string) {
  const modules = new Set<string>();
  for (const m of source.matchAll(/^\s*(?:import|from)\s+([\w.]+)(?:\s+as\s+(\w+))?/gm)) modules.add(m[2] ?? m[1].split(".")[0]);
  for (const m of source.matchAll(/^\s*from\s+[\w.]+\s+import\s+([\w ,]+)/gm)) m[1].split(",").forEach((n) => n.trim() && modules.add(n.trim()));
  let depth = 0;
  return html
    .split(/(<[^>]+>)/)
    .map((part, i, all) => {
      if (part.startsWith("<")) {
        depth += part.startsWith("</") ? -1 : 1;
        // keywords VS Code colours blue (def, class, None, in…) rather than pink (import, for, return…)
        const kw = all[i + 1];
        if (part === '<span class="hljs-keyword">' && STORAGE.has(kw)) return '<span class="hljs-keyword hljs-storage">';
        return part;
      }
      if (depth > 0) return part;
      return part.replace(/(&[#\w]+;)|([A-Za-z_]\w*)/g, (m, ent, id, off: number, str: string) => {
        if (ent) return ent;
        const before = str[off - 1];
        const after = str.slice(off + m.length).match(/^\s*(.)/)?.[1];
        const cls =
          after === "(" ? (/^[A-Z]/.test(id) ? "hljs-type" : "hljs-call")
          : before === "." ? "hljs-property"
          : modules.has(id) ? "hljs-type"
          : /^[A-Z][A-Z0-9_]*$/.test(id) && id.length > 1 ? "hljs-const"
          : "hljs-variable";
        return `<span class="${cls}">${id}</span>`;
      });
    })
    .join("");
}

/** A code block: a bar with the language and a copy button (CodeCopy wires it), then the highlighted code. */
function codeBlock(text: string, lang?: string) {
  const l = (lang ?? "").trim().split(/\s/)[0].toLowerCase();
  let html = l && hljs.getLanguage(l) ? hljs.highlight(text, { language: l }).value : escHtml(text);
  if (l === "python") html = richer(html, text);
  return `<figure class="code"><div class="code__bar"><span class="code__lang">${escHtml(l || "text")}</span><button type="button" class="code__copy">Copy</button></div><pre><code class="hljs${l ? ` language-${escHtml(l)}` : ""}">${html}</code></pre></figure>\n`;
}
import katex from "katex";
import { DRAWS, FIGURES, PLACEMENTS, WIDGET_NAMES, chapterCounts } from "./figures";
import { locate } from "./site";

// Lesson text comes from two places, both read at build time:
//   content/<slug>.md          lessons written for this notebook (Module 1 on), with figures and widgets
//                              placed inline as <!--FIG:key--> and <!--WIDGET:name--> lines
//   visual-handbook/chapters.js the earlier eight sections (also the /classic/ page's source); their figures
//                              are placed by PLACEMENTS in lib/figures.ts
type RawChapter = { slug: string; title: string; body: string; widgets: string[] };

let cache: RawChapter[] | null = null;
function raw(): RawChapter[] {
  if (cache) return cache;
  const file = path.join(process.cwd(), "..", "visual-handbook", "chapters.js");
  const sandbox: { window: { CHAPTERS?: RawChapter[] } } = { window: {} };
  vm.runInNewContext(fs.readFileSync(file, "utf8"), sandbox);
  cache = sandbox.window.CHAPTERS ?? [];
  const dir = path.join(process.cwd(), "content");
  if (fs.existsSync(dir))
    for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".md")))
      cache.push({ slug: f.slice(0, -3), title: "", body: fs.readFileSync(path.join(dir, f), "utf8").replace(/\r\n/g, "\n"), widgets: [] });
  return cache;
}

// the earlier text calls its parts "chapter 1" to "chapter 8"; they are now lessons spread over modules 2 to 6
const OLD_ORDER = ["tokens", "transformer", "generation", "kv-cache", "architectures", "decoder-only", "optimizations", "labs"];

/** How many diagrams and interactive figures a lesson shows, wherever its text comes from. */
export function sectionCounts(slug: string) {
  const c = raw().find((x) => x.slug === slug);
  const base = chapterCounts(slug);
  if (!c) return base;
  const figs = [...c.body.matchAll(/<!--FIG:([\w-]+)-->/g)].map((m) => m[1]);
  const widgets = [...c.body.matchAll(/<!--WIDGET:([\w-]+)-->/g)].length;
  return { figures: base.figures + figs.reduce((n, k) => n + (DRAWS[k] ?? 1), 0), widgets: base.widgets + widgets };
}
export const moduleTotals = (slugs: string[]) =>
  slugs.map(sectionCounts).reduce((a, c) => ({ figures: a.figures + c.figures, widgets: a.widgets + c.widgets }), { figures: 0, widgets: 0 });

export type Heading = { id: string; text: string; level: 2 | 3 };
export type Rendered = { parts: { html?: string; widget?: string }[]; headings: Heading[]; minutes: number };

const slugify = (s: string) =>
  s.toLowerCase().replace(/<[^>]+>/g, "").replace(/&#?[a-z0-9]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function math(src: string) {
  // keep fenced code untouched, render $$…$$ and $…$ with KaTeX
  return src
    .split(/(```[\s\S]*?```)/g)
    .map((chunk) =>
      chunk.startsWith("```")
        ? chunk
        : chunk
            .replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => katex.renderToString(tex.trim(), { displayMode: true, throwOnError: false }))
            .replace(/(^|[^\\$])\$([^$\n]+?)\$/g, (_, pre, tex) => pre + katex.renderToString(tex, { throwOnError: false })),
    )
    .join("");
}

/** Index just past the first block (paragraph, list, table or code) that follows position i. */
function afterFirstBlock(body: string, i: number) {
  let p = body.indexOf("\n", i);
  if (p < 0) return body.length;
  while (body[p] === "\n") p++; // the blank lines after the heading
  if (body.startsWith("```", p)) {
    const close = body.indexOf("\n```", p + 3);
    const e = close < 0 ? -1 : body.indexOf("\n", close + 4);
    return e < 0 ? body.length : e;
  }
  const e = body.indexOf("\n\n", p);
  return e < 0 ? body.length : e;
}

export function chapterBySlug(slug: string): { title: string; rendered: Rendered } | null {
  const c = raw().find((x) => x.slug === slug);
  if (!c) return null;
  let body = c.body.replace(/\b([Cc])hapter (\d)\b/g, (_, c1: string, n: string) => `${c1 === "C" ? "L" : "l"}esson ${locate(OLD_ORDER[+n - 1]).no}`);
  const mark = (items: string[]) => "\n\n" + items.map((k) => `<!--${WIDGET_NAMES.has(k) ? "WIDGET" : "FIG"}:${k}-->`).join("\n\n") + "\n\n";
  // insert from the bottom of the text up, so earlier positions stay valid
  const spots: { pos: number; text: string }[] = [];
  for (const p of PLACEMENTS[slug] ?? []) {
    if (p.at === "PLACEHOLDER") { body = body.replace("VISUALPLACEHOLDER", mark(p.items)); continue; }
    if (p.at === "START") { spots.push({ pos: 0, text: mark(p.items) }); continue; }
    if (p.at.startsWith("BEFORE ")) {
      const i = body.indexOf(p.at.slice(7));
      if (i >= 0) spots.push({ pos: i, text: mark(p.items) });
      continue;
    }
    const i = body.indexOf(p.at);
    if (i >= 0) spots.push({ pos: afterFirstBlock(body, i), text: mark(p.items) });
  }
  // a placement is found against the text before any insertion, so resolve positions first, then insert bottom-up
  spots.sort((a, b) => b.pos - a.pos).forEach((sp) => (body = body.slice(0, sp.pos) + sp.text + body.slice(sp.pos)));
  body = body.replace("VISUALPLACEHOLDER", "");

  const headings: Heading[] = [];
  const marked = new Marked({
    gfm: true,
    renderer: {
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        if (depth === 1) depth = 2;
        const id = slugify(text);
        if (depth === 2 || depth === 3) headings.push({ id, text: text.replace(/<[^>]+>/g, "").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&"), level: depth as 2 | 3 });
        return `<h${depth} id="${id}">${text}</h${depth}>\n`;
      },
      code({ text, lang }) {
        return codeBlock(text, lang);
      },
    },
  });
  // tables: wrap the default renderer's output so wide tables scroll inside the column
  marked.use({
    renderer: {
      table(token) {
        const head = token.header.map((h) => `<th${h.align ? ` style="text-align:${h.align}"` : ""}>${this.parser.parseInline(h.tokens)}</th>`).join("");
        const rows = token.rows
          .map((r) => `<tr>${r.map((cell) => `<td${cell.align ? ` style="text-align:${cell.align}"` : ""}>${this.parser.parseInline(cell.tokens)}</td>`).join("")}</tr>`)
          .join("");
        return `<div class="ch-table"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
      },
    },
  });

  let html = marked.parse(math(body), { async: false }) as string;
  // "Answers:" paragraphs become a reveal, so the reader can try the questions first
  html = html.replace(/<p><strong>Answers?:<\/strong>([\s\S]*?)<\/p>/g, '<details class="answers"><summary>Show the answers</summary><p>$1</p></details>');

  // static figures go in as HTML; widgets split the page so React can mount them
  html = html.replace(/<!--FIG:([\w-]+)-->/g, (_, k) => FIGURES[k]?.() ?? "");
  const parts = html.split(/<!--WIDGET:([\w-]+)-->/).map((chunk, i) => (i % 2 ? { widget: chunk } : { html: chunk }));
  // reading time at about 200 words a minute, prose only
  const words = c.body.replace(/```[\s\S]*?```/g, " ").split(/\s+/).filter(Boolean).length;
  return { title: c.title, rendered: { parts, headings, minutes: Math.max(1, Math.round(words / 200)) } };
}

// Block diagrams and teaching figures, ported from visual-handbook/visuals.js.
// They render to static HTML/SVG at build time. Colour is a role, the same in every figure:
//   in = data: tokens, IDs, vectors, weights (highlighter yellow)   compute = a computation step (vermilion)
//   mem = cache: state stored and reused (bottle green)            out = the result the figure ends in (ink tile)
// Every caption carries a legend of the roles its figure uses.
type Kind = "in" | "compute" | "mem" | "out";
type Node = [label: string, detail?: string, kind?: Kind];

const esc = (s: string | number) =>
  String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

const ROLE_NAMES: Record<Kind, string> = { in: "data", compute: "operation", mem: "cache", out: "result" };
const ROLE_ORDER: Kind[] = ["in", "compute", "mem", "out"];
function legend(body: string) {
  const used = ROLE_ORDER.filter((k) => new RegExp(`(?:k|s|c|l|x)-${k}\\b`).test(body));
  if (used.length < 2) return "";
  return `<span class="fig__legend" aria-hidden="true">${used.map((k) => `<span class="k-${k}"><i></i>${ROLE_NAMES[k]}</span>`).join("")}</span>`;
}

// The figure first, then its caption: a bold title, any note on the values in a lighter tone, and the role legend.
function figure(title: string, body: string, tag?: string) {
  return `<figure class="fig"><div class="fig__body">${body}</div><figcaption><b>${esc(title)}.</b>${
    tag ? ` <span class="fig__tag">${esc(tag[0].toUpperCase() + tag.slice(1))}.</span>` : ""
  }${legend(body)}</figcaption></figure>`;
}

function stack(items: Node[]) {
  return `<ol class="fig-flow">${items
    .map(([label, detail, kind]) => `<li class="k-${kind ?? "in"}"><b>${esc(label)}</b>${detail ? `<span>${esc(detail)}</span>` : ""}</li>`)
    .join("")}</ol>`;
}



// ---------- SVG kit: shapes take a role class ----------
//   x-in / x-compute / x-mem / x-out   solid role fill        s-in / s-compute / s-mem   tinted role fill, role stroke
//   w   white card, hairline            g   empty or blocked cell                       cell  a value cell (fill set inline)
//   text: default ink; inv (white), muted, mono, b (bold), gm (green)
type XY = [number, number];
const svg = (body: string, w: number, h: number, label: string) =>
  `<svg class="fig-svg${w > 700 ? " wide" : ""}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">${body}</svg>`;
const R = (x: number, y: number, w: number, h: number, cls: string, rx = 5, style = "") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="${cls}"${style ? ` style="${style}"` : ""}/>`;
const T = (x: number, y: number, t: string | number, cls = "", size = 13, anchor = "middle") =>
  `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}"${cls ? ` class="${cls}"` : ""}>${esc(t)}</text>`;
// kept for the older figure builders
const text = (x: number, y: number, t: string | number, size = 13, cls = "") => T(x, y, t, cls, size);
const box = (x: number, y: number, w: number, h: number, k: Kind) => R(x, y, w, h, `s-${k}`, 4);
const line = (x: number, y: number, x2: number, y2: number, k: Kind | "rule" = "rule", w = 1.25) =>
  `<path d="M${x} ${y}L${x2} ${y2}" class="l-${k}" stroke-width="${w}" fill="none"/>`;
/** A path through points with an arrowhead at the end. cls "ln" (ink) or "ln-m" (cache, dashed green). */
function route(pts: XY[], cls = "ln") {
  const [x2, y2] = pts[pts.length - 1];
  const [x1, y1] = pts[pts.length - 2];
  const a = Math.atan2(y2 - y1, x2 - x1);
  const bx = x2 - 7 * Math.cos(a), by = y2 - 7 * Math.sin(a);
  const side = (t: number) => `${(bx + 3.6 * Math.cos(a + t)).toFixed(1)} ${(by + 3.6 * Math.sin(a + t)).toFixed(1)}`;
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${i === pts.length - 1 ? bx.toFixed(1) : x} ${i === pts.length - 1 ? by.toFixed(1) : y}`).join("");
  return `<path d="${d}" class="${cls}"/><path d="M${x2} ${y2}L${side(Math.PI / 2)}L${side(-Math.PI / 2)}Z" class="ah${cls === "ln-m" ? " ah-m" : ""}"/>`;
}
const arrow = (x1: number, y1: number, x2: number, y2: number, cls = "ln") => route([[x1, y1], [x2, y2]], cls);
/** A row of small square chips. */
const chips = (x: number, y: number, n: number, cls: string | ((i: number) => string), s = 14, gap = 4) =>
  Array.from({ length: n }, (_, i) => R(x + i * (s + gap), y, s, s, typeof cls === "string" ? cls : cls(i), 3)).join("");
/** An attention mask: allowed cells in the role colour, blocked cells empty. */
function mask(x: number, y: number, rows: number, cols: number, kind: "full" | "causal", s = 8, gap = 2, on = "x-in") {
  let out = "";
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) out += R(x + c * (s + gap), y + r * (s + gap), s, s, kind === "full" || c <= r ? on : "g", 1.5);
  return out;
}
const plus = (x: number, y: number) =>
  `<circle cx="${x}" cy="${y}" r="11" class="w"/><path d="M${x - 5} ${y}H${x + 5}M${x} ${y - 5}V${y + 5}" class="ln" stroke-width="1.6"/>`;
// a stable pseudo-random value in [0, 1) for drawn data
const rnd = (i: number) => {
  const v = Math.sin(i * 12.9898) * 43758.5453;
  return v - Math.floor(v);
};

const TOKS = ["Why", "is", "the", "sky", "blue", "?"];
const IDS = [1045, 318, 262, 6766, 4171, 30];
const VECS = [
  [0.21, -0.54, 0.82, 0.13, -0.32, 0.67],
  [0.12, 0.33, -0.28, 0.92, 0.16, -0.45],
  [-0.31, 0.72, 0.19, -0.43, 0.57, 0.11],
  [0.82, -0.12, 0.65, 0.31, -0.71, 0.42],
  [0.74, -0.32, 0.51, 0.48, -0.62, 0.39],
  [-0.42, 0.15, -0.62, 0.21, 0.87, -0.33],
];

// ---------- 1.1 ----------
/**
 * The whole path, each stage drawn at the shape of its tensor. The same drawing is the figure in 1.1 and,
 * with every stage a button and a light running along it, the chapter map (pipelineMap, read by ChapterMap).
 */
function pipelineDraw(map: boolean) {
  const C = [80, 235, 395, 560, 725, 870];
  const glyph: string[] = [
    R(20, 62, 120, 46, "w", 8) + T(80, 81, "Why is the", "", 13) + T(80, 99, "sky blue?", "", 13),
    chips(174, 78, 7, "x-in", 14, 4),
    Array.from({ length: 84 }, (_, i) => R(330 + (i % 12) * 11, 48 + Math.floor(i / 12) * 11, 9, 9, "cell", 1.5, `fill:color-mix(in srgb, var(--c-input) ${Math.round(18 + rnd(i) * 82)}%, #fff)`)).join(""),
    [4, 3, 2, 1].map((k) => R(517 + k * 6, 76 - k * 6, 86, 58, "s-compute", 6)).join("") + R(517, 76, 86, 58, "x-compute", 6) + T(560, 111, "× 32", "inv b", 16),
    [8, 14, 6, 22, 10, 58, 12, 30, 7, 18, 9, 40, 5, 11].map((h, i) => R(664 + i * 9, 130 - h, 6, h, i === 5 ? "x-out" : "x-in", 1.5)).join(""),
    R(830, 66, 80, 40, "x-out", 8) + T(870, 91, "“The”", "inv b", 15),
  ];
  const L = [["Text", "the prompt"], ["Tokens", "(1, 7) IDs"], ["Embeddings", "(1, 7, 4096)"], ["32 blocks", "attention + MLP"], ["Logits", "(1, 128256)"], ["Next token", "sampled"]];
  const SEC = [1, 1, 1, 2, 3, 3, 4];
  // each stage: its drawing and labels, and in the map a hit area that marks the chosen stage
  const stage = (i: number, inner: string, hit: [number, number, number, number], name: string) =>
    map
      ? `<g class="cm-st" data-i="${i}" tabindex="0" role="button" aria-label="${esc(name)}, section 1.${SEC[i]}">${R(...hit, "cm-hit", 10)}${inner}${T(hit[0] + hit[2] - 8, hit[1] + 14, `§ 1.${SEC[i]}`, "mono muted cm-sec", 10, "end")}</g>`
      : inner;
  let b = "";
  [[140, 174], [296, 330], [462, 515], [632, 662], [790, 828]].forEach(([p, q]) => (b += arrow(p + 4, 86, q - 4, 86)));
  b += route([[912, 86], [928, 86], [928, 222], [560, 222], [560, 196]], "ln-m");
  const W = [150, 140, 150, 150, 150, 110];
  glyph.forEach((g, i) => (b += stage(i, g + T(C[i], 166, L[i][0], "b", 14) + T(C[i], 184, L[i][1], "mono muted", 12), [C[i] - W[i] / 2, 26, W[i], 170], L[i][0])));
  b += stage(6, R(690, 210, 110, 24, "x-mem", 12) + T(745, 226, "KV cache", "inv b", 12), [680, 202, 130, 40], "KV cache");
  b += T(700, 258, "decode: the new token goes back in; earlier K, V come from the cache", "mono muted", 11);
  // the light runs only along the arrows and the loop: each M jumps it past a drawing (and past the KV cache pill)
  if (map) {
    const runs = [[144, 170], [300, 326], [466, 511], [636, 658], [794, 824]].map(([p, q]) => `M${p} 86L${q} 86`).join("");
    b += `<circle r="4" class="cm-pulse"><animateMotion dur="3.6s" repeatCount="indefinite" calcMode="paced" path="${runs}M912 86L928 86L928 222L806 222M684 222L560 222L560 198"/></circle>`;
  }
  return svg(b, 940, 268, "Text becomes 7 token IDs, then a 7 by 4096 table of vectors, runs through 32 Transformer blocks, becomes 128,256 logits and one next token, which loops back in with the KV cache");
}
const pipelineFig = () => figure("The complete generation pipeline", pipelineDraw(false), "each stage drawn at the shape of its tensor");
/** The chapter map's drawing: the pipeline with every stage a button (ChapterMap wires them up). */
export const pipelineMap = () => pipelineDraw(true);

function tokenFig() {
  return figure(
    "Tokenization: text becomes integer IDs",
    `<div class="fig-tokens">${TOKS.map((t, i) => `<div><b>${esc(t)}</b><i aria-hidden="true"></i><code>${IDS[i]}</code></div>`).join("")}</div>`,
    "toy IDs",
  );
}

function matrixFig() {
  const rows = TOKS.map(
    (t, i) =>
      T(36, 32 + i * 39, t) +
      R(64, 12 + i * 39, 66, 29, "x-in", 4) +
      T(97, 31 + i * 39, IDS[i], "mono", 12) +
      T(146, 31 + i * 39, "→", "muted", 13) +
      VECS[i].map((v, j) => R(162 + j * 78, 12 + i * 39, 72, 29, "cell", 4, `fill:color-mix(in srgb, var(--c-input) ${Math.round(8 + Math.abs(v) * 80)}%, #fff)`) + T(198 + j * 78, 31 + i * 39, v.toFixed(2), "mono", 12)).join(""),
  ).join("");
  return figure(
    "Embedding lookup: one learned vector per token",
    svg(rows, 640, 250, "Six token IDs each look up a row of six numbers in the embedding table"),
    "shape (1, 6) to (1, 6, 6); a 4096-wide model gives (1, 6, 4096). Stronger yellow, larger value",
  );
}

/** One static vector for "bank", pulled two ways by its context. */
function bankFig() {
  let b = R(20, 10, 600, 236, "w", 8);
  b += `<path d="M60 220H590M60 220V24" class="ln-f"/>`;
  const dot = (x: number, y: number, t: string, cls = "x-in") => `<circle cx="${x}" cy="${y}" r="5" class="${cls}"/>` + T(x + 10, y + 4, t, "muted", 12, "start");
  b += dot(118, 60, "deposit") + dot(160, 92, "loan") + dot(96, 110, "cash") + dot(190, 52, "money");
  b += dot(470, 160, "river") + dot(520, 130, "shore") + dot(430, 196, "water") + dot(540, 186, "stream");
  b += `<circle cx="320" cy="132" r="7" class="w"/>` + T(320, 156, "bank (lookup)", "mono", 12);
  b += arrow(312, 126, 186, 80, "ln") + arrow(330, 138, 455, 168, "ln");
  b += `<circle cx="178" cy="76" r="7" class="x-out"/>` + T(178, 40, "“money at the bank”", "b", 12);
  b += `<circle cx="462" cy="170" r="7" class="x-out"/>` + T(470, 226, "“sat by the river bank”", "b", 12);
  b += T(250, 122, "+ context", "mono muted", 11) + T(400, 128, "+ context", "mono muted", 11);
  return figure("Same token, different meaning in context", svg(b, 640, 256, "The same lookup vector for bank moves towards money words in one sentence and towards river words in another"), "a 2-D sketch of a 4096-D space");
}

function ropeFig() {
  const body = TOKS.map((t, i) => {
    const x = 55 + i * 106;
    const a = (-i * Math.PI) / 6;
    return (
      `<circle cx="${x}" cy="62" r="30" class="ln-f"/>` +
      (i ? `<path d="M${x + 16} 62 A16 16 0 0 0 ${(x + 16 * Math.cos(a)).toFixed(1)} ${(62 + 16 * Math.sin(a)).toFixed(1)}" class="l-compute" stroke-width="2.5" fill="none"/>` : "") +
      line(x, 62, x + 28 * Math.cos(a), 62 + 28 * Math.sin(a), "in", 2.5) +
      `<circle cx="${(x + 28 * Math.cos(a)).toFixed(1)}" cy="${(62 + 28 * Math.sin(a)).toFixed(1)}" r="5" class="x-in"/>` +
      T(x, 116, `position ${i}`, "mono muted", 11) +
      T(x, 138, t, "b", 13)
    );
  }).join("");
  return figure("Rotary position: each position turns the vector further", svg(body, 640, 150, "Six tokens, each rotated by a larger angle as its position grows"), "illustrative angles");
}

// ---------- 1.2 ----------
/** The residual stream as a highway; attention and the MLP branch off it and add back. */
function blockFig() {
  let b = R(20, 181, 912, 18, "x-in", 9) + `<path d="M932 178L950 190L932 202Z" class="x-in"/>`;
  b += T(24, 224, "residual stream: hidden states (1, 6, 4096)", "mono muted", 12, "start") + T(948, 224, "to the next block", "mono muted", 12, "end");
  // attention branch
  b += route([[110, 181], [110, 130], [148, 130]]) + R(150, 113, 92, 34, "w", 6) + T(196, 135, "RMSNorm", "", 12);
  b += arrow(244, 130, 278, 130) + R(280, 98, 176, 64, "x-compute", 8) + T(368, 126, "Self-attention", "inv b", 15) + T(368, 146, "QKV · RoPE · causal", "inv mono", 11);
  b += route([[456, 130], [500, 130], [500, 178]]) + plus(500, 190);
  b += R(298, 20, 140, 32, "x-mem", 8) + T(368, 41, "KV cache", "inv b", 13);
  b += `<path d="M368 54V96" class="ln-m"/>` + T(378, 80, "write new K, V · read all earlier", "mono gm", 11, "start");
  // MLP branch
  b += route([[560, 181], [560, 130], [588, 130]]) + R(590, 113, 92, 34, "w", 6) + T(636, 135, "RMSNorm", "", 12);
  b += arrow(684, 130, 718, 130) + R(720, 98, 150, 64, "x-compute", 8) + T(795, 126, "Feed-forward", "inv b", 15) + T(795, 146, "4096 → 14336 → 4096", "inv mono", 11);
  b += route([[870, 130], [895, 130], [895, 178]]) + plus(895, 190);
  b += R(810, 22, 120, 28, "w", 14) + T(870, 41, "repeated × 32", "b", 12);
  return figure("Inside a pre-norm Transformer block", svg(b, 960, 236, "Hidden states flow along a residual stream; attention and a feed-forward network each read a normalized copy and add their result back"), "each branch adds to the stream instead of replacing it");
}

function qkvFig() {
  let b = T(340, 18, "hidden state for “blue” (4096)", "mono muted", 12) + chips(340 - 70, 28, 8, "x-in", 14, 4);
  ["Q", "K", "V"].forEach((q, i) => {
    const x = 120 + i * 220;
    b += arrow(340, 46, x, 80) + R(x - 50, 82, 100, 32, "x-compute", 6) + T(x, 103, `× W${q}`, "inv mono b", 13);
    b += arrow(x, 114, x, 140) + chips(x - 49, 142, 6, "x-in", 14, 3);
    b += T(x, 180, ["Query", "Key", "Value"][i], "b", 14) + T(x, 198, ["what to look for", "what can be matched", "what is returned"][i], "muted", 12);
  });
  b += R(248, 130, 424, 80, "cache-box l-mem", 10) + T(460, 228, "K and V are kept in the KV cache (section 1.4)", "mono gm", 11);
  return figure("One hidden vector, three learned projections", svg(b, 680, 238, "The hidden state is multiplied by three weight matrices to give query, key and value; key and value are cached"));
}

function weightsFig() {
  const w = [2.4, 2.9, 3.6, 77, 14.1];
  return figure(
    "Attention: weights over earlier tokens, then a weighted sum",
    `<div class="fig-weights">${["Why", "is", "the", "sky", "blue"]
      .map((t, i) => `<div><span>${t}</span><i><b style="width:${w[i]}%"></b></i><code>${w[i]}%</code></div>`)
      .join("")}</div>${stack([["Weighted sum of V", "the contextual output for “blue”", "out"]])}`,
    "toy weights",
  );
}

/** Four heads, four different attention patterns over the same six tokens. */
function headsFig() {
  const pats: ((r: number, c: number) => number)[] = [
    (r, c) => (r === c ? 1 : r - c === 1 ? 0.45 : 0.12), // mostly itself
    (r, c) => (c === 0 ? 1 : 0.15), // the first token
    (r, c) => (r - c === 1 || (r === 0 && c === 0) ? 1 : 0.12), // the previous token
    (r) => 0.25 + 0.6 / (r + 1), // spread out
  ];
  const names = ["head 1: itself", "head 2: first token", "head 3: previous", "head 32: spread"];
  let b = R(240, 6, 200, 30, "x-in", 6) + T(340, 26, "hidden states (6 × 4096)", "mono", 12);
  [90, 250, 410, 590].forEach((x, i) => {
    b += arrow(340, 38, x, 62) + R(x - 62, 64, 124, 122, "w", 8);
    for (let r = 0; r < 6; r++)
      for (let c = 0; c < 6; c++)
        b += c > r ? R(x - 44 + c * 15, 74 + r * 15, 12, 12, "g", 2) : R(x - 44 + c * 15, 74 + r * 15, 12, 12, "cell", 2, `fill:color-mix(in srgb, var(--c-input) ${Math.round(pats[i](r, c) * 100)}%, #fff)`);
    b += T(x, 178, names[i], "mono muted", 10.5) + arrow(x, 188, 340, 214);
  });
  b += T(500, 128, "…", "muted", 20) + R(180, 216, 320, 32, "x-compute", 8) + T(340, 237, "concatenate → output projection", "inv b", 13);
  return figure("Multi-head attention: parallel views of the same tokens", svg(b, 680, 256, "Four attention heads each weight the earlier tokens differently, then their outputs are concatenated and projected"), "illustrative patterns; real heads are learned");
}

function ffnFig() {
  const n = [4, 9, 4];
  const X = [90, 340, 590];
  const Y = (i: number, j: number) => 44 + (j * 176) / (n[i] - 1);
  let out = "";
  for (let i = 0; i < 2; i++) for (let a = 0; a < n[i]; a++) for (let c = 0; c < n[i + 1]; c++) out += `<path d="M${X[i]} ${Y(i, a)}L${X[i + 1]} ${Y(i + 1, c)}" class="ln-f" stroke-width=".6"/>`;
  n.forEach((c, i) => {
    for (let j = 0; j < c; j++) out += `<circle cx="${X[i]}" cy="${Y(i, j)}" r="${i === 1 ? 8 : 7}" class="${i === 1 ? "x-compute" : "x-in"}"/>`;
    out += T(X[i], 22, [4096, 14336, 4096][i], "mono b", 12);
  });
  out += T(340, 244, "expand, gate (SiLU), project back", "mono muted", 11);
  return figure("Feed-forward network: the same MLP on every token", svg(out, 680, 252, "A 4096-wide vector expands to 14336, then projects back to 4096"), "Llama 3.1 8B widths; gated MLPs add a third projection");
}

// ---------- 1.3 ----------
function lmheadFig() {
  let b = "";
  for (let r = 0; r < 6; r++) for (let c = 0; c < 10; c++) b += R(20 + c * 12, 50 + r * 12, 10, 10, r === 5 ? "x-in" : "cell t-in", 1.5);
  b += T(79, 150, "Final hidden states", "b", 13) + T(79, 168, "(1, 6, 4096)", "mono muted", 12);
  b += T(170, 104, "last row", "mono muted", 11) + arrow(144, 115, 196, 115);
  b += R(200, 62, 180, 72, "x-compute", 6) + T(290, 94, "× W", "inv b", 17) + T(290, 116, "4096 × 128,256", "inv mono", 12);
  b += T(290, 150, "LM head", "b", 13) + T(290, 168, "one score per vocabulary entry", "muted", 12);
  b += arrow(384, 100, 422, 100);
  const hs = [12, 20, 9, 34, 15, 70, 18, 44, 10, 26, 8, 52, 7, 16, 22, 11, 30, 9, 14, 6, 19, 12, 8, 24];
  hs.forEach((h, i) => (b += R(430 + i * 10, 134 - h, 7, h, i === 5 ? "x-out" : "x-in", 1.5)));
  b += T(483.5, 58, "The", "mono b", 11) + T(543.5, 76, "Light", "mono", 11) + T(503.5, 84, "A", "mono", 11);
  b += T(548, 150, "Logits", "b", 13) + T(548, 168, "(1, 128256), one per token", "mono muted", 12);
  b += arrow(672, 100, 698, 100) + R(700, 80, 92, 40, "x-compute", 20) + T(746, 105, "sample", "inv b", 13);
  b += T(746, 150, "Softmax + sampling", "b", 13) + T(746, 168, "temperature, top-p", "mono muted", 12);
  b += arrow(794, 100, 818, 100) + R(820, 80, 70, 40, "x-out", 8) + T(855, 105, "“The”", "inv b", 14) + T(855, 150, "Next token", "b", 13);
  return figure("The language model head", svg(b, 900, 182, "The last hidden state is multiplied by the LM head matrix to give one logit per vocabulary entry; sampling picks the next token"));
}

// ---------- 1.4 ----------
/** Step by step: which positions are computed and which are read from the cache. */
function kvloopFig() {
  const toks = ["Why", "is", "the", "sky", "blue", "?", "The", "sky", "is"];
  const rows = [["prefill", 0, 6], ["decode 1", 6, 7], ["decode 2", 7, 8], ["decode 3", 8, 9]] as const;
  let b = toks.map((t, c) => T(150 + c * 68, 30, c, "mono muted", 11)).join("");
  rows.forEach(([name, from, to], r) => {
    const y = 42 + r * 46;
    b += T(20, y + 21, name, "b", 13, "start");
    toks.forEach((t, c) => {
      const x = 120 + c * 68;
      if (c >= to) b += R(x, y, 60, 30, "g", 5);
      else if (c >= from) b += R(x, y, 60, 30, "x-compute", 5) + T(x + 30, y + 20, t, "inv b", 12);
      else b += R(x, y, 60, 30, "s-mem", 5) + T(x + 30, y + 20, t, "gm", 12);
    });
    b += T(740, y + 20, from === 0 ? "6 computed" : "1 computed, " + from + " read", "mono muted", 11.5, "start");
  });
  b += T(120, 236, "Each decode step runs one new position; every earlier K and V comes from the cache.", "muted", 12, "start");
  return figure("Prefill, then the decode loop", svg(b, 880, 246, "In prefill all six prompt positions are computed; in each decode step only the newest position is computed and the earlier ones are read from the KV cache"));
}

// ---------- 1.5 ----------
function archsFig() {
  let b = "";
  const tower = (x: number, y: number, w: number, h: number, name: string, kind: "full" | "causal", sub: string) =>
    R(x, y, w, h, "x-compute", 8) + T(x + w / 2, y + 22, name, "inv b", 13) + mask(x + w / 2 - 29, y + 34, 6, 6, kind, 8, 2, "mk") + (sub ? T(x + w / 2, y + h - 12, sub, "inv", 11) : "");
  // encoder-only
  b += T(150, 18, "Encoder-only", "b", 15) + T(150, 36, "BERT, SBERT", "mono muted", 11);
  b += chips(150 - 52, 50, 6, "x-in") + arrow(150, 100, 150, 70) + tower(80, 100, 140, 130, "Encoder × N", "full", "sees every position");
  b += arrow(150, 258, 150, 234) + chips(98, 262, 6, "x-in") + T(150, 296, "input tokens", "mono muted", 11);
  // encoder-decoder
  b += T(450, 18, "Encoder-decoder", "b", 15) + T(450, 36, "T5, Whisper, TrOCR", "mono muted", 11);
  b += tower(330, 130, 104, 100, "Encoder", "full", "") + tower(466, 100, 104, 130, "Decoder", "causal", "");
  b += arrow(434, 190, 464, 190, "ln-m") + T(449, 182, "K V", "mono gm", 10);
  b += R(493, 48, 50, 22, "x-out", 4) + T(518, 63, "next", "inv b", 11) + arrow(518, 100, 518, 74);
  b += arrow(382, 258, 382, 234) + chips(382 - 34, 262, 4, "x-in") + T(382, 296, "source", "mono muted", 11);
  b += arrow(518, 258, 518, 234) + chips(518 - 25, 262, 3, "x-in") + T(518, 296, "target so far", "mono muted", 11);
  // decoder-only
  b += T(750, 18, "Decoder-only", "b", 15) + T(750, 36, "GPT, Llama, Mistral", "mono muted", 11);
  b += R(725, 48, 50, 22, "x-out", 4) + T(750, 63, "next", "inv b", 11) + arrow(750, 100, 750, 74);
  b += tower(680, 100, 140, 130, "Decoder × N", "causal", "sees earlier positions");
  b += arrow(750, 258, 750, 234) + chips(750 - 52, 262, 6, (i) => (i < 4 ? "x-in" : "x-out")) + T(750, 296, "prompt + generated", "mono muted", 11);
  return figure("Three Transformer architectures", svg(b, 900, 304, "Encoder-only reads the whole input; encoder-decoder adds a causal decoder that cross-attends to the encoder; decoder-only uses one causal stack"), "the grid in each stack is its attention mask");
}

function crossFig() {
  let b = "";
  const panel = (cx: number, rows: number, kind: "full" | "causal", on: string, title: string, sub: string, ql: string, kl: string) => {
    const x0 = cx - 73;
    return T(cx, 30, kl + " →", "mono muted", 11) + T(x0 - 8, 50 + (rows * 25) / 2, ql, "mono muted", 11, "end") + mask(x0, 42, rows, 6, kind, 22, 3, on) + T(cx, 214, title, "b", 14) + T(cx, 232, sub, "muted", 12);
  };
  b += panel(160, 6, "full", "x-in", "Encoder self-attention", "every source position sees all", "source", "source");
  b += panel(460, 6, "causal", "x-in", "Decoder self-attention", "earlier target positions only", "target", "target");
  b += panel(760, 4, "full", "x-mem", "Cross-attention", "target queries read the source", "target", "source K, V");
  const masks = figure("Three sources of attention", svg(b, 900, 244, "Encoder self-attention is a full grid, decoder self-attention a lower triangle, and cross-attention a target by source rectangle"), "rows are queries, columns are keys; cross-attention keys and values are computed once and reused");
  let t = R(20, 30, 96, 74, "w", 6) + [44, 56, 68].map((y, i) => R(32, y, [62, 72, 48][i], 5, "g", 2)).join("") + T(68, 92, "Invoice No. 12345", "mono", 8);
  t += arrow(120, 67, 160, 67);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) t += R(164 + c * 16, 43 + r * 16, 13, 13, "x-in", 2);
  t += T(194, 124, "image patches", "mono muted", 11) + arrow(234, 67, 272, 67);
  t += R(274, 38, 170, 58, "x-compute", 8) + T(359, 63, "Vision encoder", "inv b", 14) + T(359, 82, "patches → embeddings", "inv mono", 11);
  t += arrow(446, 67, 486, 67, "ln-m") + T(466, 58, "K V", "mono gm", 10);
  t += R(488, 38, 190, 58, "x-compute", 8) + T(583, 63, "Text decoder", "inv b", 14) + T(583, 82, "causal + cross-attention", "inv mono", 11);
  t += arrow(680, 67, 718, 67) + R(720, 46, 160, 42, "x-out", 8) + T(800, 72, "Invoice No. 12345", "inv b", 13);
  return masks + figure("TrOCR: image to text", svg(t, 900, 134, "A document image is split into patches, encoded by a vision encoder, and a text decoder cross-attends to it to write the text"));
}

// ---------- 1.6 ----------
function onestackFig() {
  let b = T(190, 20, "Encoder-decoder: two stacks", "b", 14) + T(600, 20, "Decoder-only: one stack", "b", 14);
  for (let i = 0; i < 6; i++) {
    b += R(60, 50 + i * 26, 110, 18, "x-compute", 3) + R(230, 50 + i * 26, 110, 18, "x-compute", 3);
    b += `<path d="M172 ${50 + 9}C200 ${59} 200 ${59 + i * 26} 228 ${59 + i * 26}" class="ln-mm"/>`;
  }
  b += T(115, 222, "encoder × N", "mono muted", 11) + T(285, 222, "decoder × N", "mono muted", 11);
  b += chips(115 - 34, 236, 4, "x-in") + chips(285 - 34, 236, 4, (i) => (i < 2 ? "x-out" : "g"));
  b += T(115, 270, "source", "mono muted", 11) + T(285, 270, "target", "mono muted", 11);
  for (let i = 0; i < 12; i++) b += R(540, 40 + i * 14.5, 120, 10, "x-compute", 2);
  b += T(600, 222, "causal decoder × N", "mono muted", 11) + chips(600 - 70, 236, 8, (i) => (i < 4 ? "x-in" : i < 6 ? "x-out" : "g"));
  b += T(600, 270, "source and target, one sequence", "mono muted", 11);
  return figure("One stack against two", svg(b, 720, 280, "An encoder-decoder uses an encoder stack and a decoder stack joined by cross-attention; a decoder-only model uses one causal stack over a single sequence"));
}

function trainingFig() {
  const next = ["sky", "is", "blue", "because", "sunlight"];
  let b = "";
  ["The", "sky", "is", "blue", "because"].forEach((t, i) => {
    const x = 70 + i * 132;
    b += R(x - 54, 8, 108, 32, "x-in", 6) + T(x, 29, t, "b") + arrow(x, 42, x, 68) + arrow(x, 120, x, 146);
    b += R(x - 54, 148, 108, 32, "x-out", 6) + T(x, 169, next[i], "inv b") + T(x, 200, `loss ${i + 1}`, "mono muted", 11);
  });
  b += R(10, 70, 640, 50, "x-compute", 8) + T(330, 100, "Transformer: every position in parallel", "inv b", 14);
  return figure("Teacher forcing: every position predicts its next token at once", svg(b, 660, 210, "Five input tokens go through the model in parallel and each predicts the token after it"));
}

function iclFig() {
  const seg: [string, number, string][] = [["Invoice", 80, "x-in"], ["→ Billing", 90, "x-in"], ["Password", 92, "x-in"], ["→ Account", 96, "x-in"], ["I was charged twice", 170, "x-in"], ["→ ?", 56, "g"]];
  let b = "";
  let x = 20;
  seg.forEach(([t, w, c], i) => {
    b += R(x, 44, w, 32, c, i === 5 ? 16 : 4) + T(x + w / 2, 65, t, i === 5 ? "mono b" : "", 13);
    if (i === 1 || i === 3) x += 14;
    x += w + 4;
  });
  b += `<path d="M20 34V28H372V34" class="ln-f"/>` + T(196, 20, "examples, written in the prompt", "mono muted", 11);
  b += `<path d="M396 34V28H626V34" class="ln-f"/>` + T(511, 20, "new input", "mono muted", 11);
  b += route([[598, 80], [598, 120], [560, 120]]);
  b += R(250, 100, 308, 44, "x-compute", 8) + T(404, 127, "the same frozen model · no weight update", "inv b", 13);
  b += route([[250, 122], [200, 122], [200, 160]]) + R(150, 162, 100, 34, "x-out", 8) + T(200, 184, "Billing", "inv b", 14);
  return figure("In-context learning", svg(b, 660, 206, "Two labelled examples and a new ticket form one prompt; the same frozen model continues it with the label Billing"));
}

/** Each request in a conversation: the old part comes from the cache, only the new part runs. */
function prefixFig() {
  const seg: [string, number][] = [["System", 120], ["User", 96], ["Tool call", 116], ["Tool result", 150], ["Answer", 120], ["Follow-up", 140]];
  let b = "";
  seg.forEach((_, r) => {
    const y = 18 + r * 36;
    b += T(20, y + 17, `request ${r + 1}`, "mono muted", 11, "start");
    let x = 110;
    seg.slice(0, r + 1).forEach(([t, w], i) => {
      b += i < r ? R(x, y, w, 26, "s-mem", 4) + T(x + w / 2, y + 17, t, "gm", 12) : R(x, y, w, 26, "x-compute", 4) + T(x + w / 2, y + 17, t, "inv b", 12);
      x += w + 4;
    });
  });
  b += T(110, 246, "Each request runs only its new part; the shared prefix is read from the cache.", "muted", 12, "start");
  return figure("An agent's context is one growing sequence", svg(b, 880, 254, "Six requests in one conversation; each adds one segment and reuses all earlier segments from the KV cache"), "every turn reuses the cached prefix");
}

/** Layer passes needed to generate eight tokens. */
function costFig() {
  let b = "";
  const cw = 22, ch = 8, g = 2;
  const grid = (x0: number, y0: number, cols: number, rows: number, cls: (c: number, r: number) => string) => {
    let o = "";
    for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) o += R(x0 + c * (cw + g), y0 + r * (ch + g), cw, ch, cls(c, r), 1.5);
    return o;
  };
  b += T(250, 20, "Encoder-decoder, 16 + 16 layers", "b", 14);
  b += T(130, 42, "enc", "mono muted", 10) + Array.from({ length: 8 }, (_, i) => T(154 + i * 24, 42, i + 1, "mono muted", 10)).join("");
  b += grid(119, 50, 9, 16, (c, r) => (r < 8 ? (c === 0 ? "x-compute" : "s-mem") : c === 0 ? "g" : "x-compute"));
  b += T(110, 92, "encoder", "mono muted", 11, "end") + T(110, 172, "decoder", "mono muted", 11, "end");
  b += T(250, 232, "16 + 16 × 8 = 144 layer passes", "b", 13);
  b += T(680, 20, "Decoder-only, 32 layers", "b", 14);
  b += Array.from({ length: 8 }, (_, i) => T(595 + i * 24, 42, i + 1, "mono muted", 10)).join("");
  b += grid(584, 50, 8, 16, () => "x-compute") + T(576, 132, "32 layers", "mono muted", 11, "end");
  b += T(680, 232, "32 × 8 = 256 layer passes", "b", 13);
  return figure("Two 32-layer models generating 8 tokens", svg(b, 880, 244, "The encoder-decoder runs its 16 encoder layers once and reuses them, then 16 decoder layers per token; the decoder-only model runs all 32 layers per token"), "illustrative; columns are generated tokens, each cell two layers");
}

// ---------- 1.7 ----------
function servingFig() {
  let b = T(60, 24, "requests", "mono muted", 11);
  [44, 70, 30, 58, 40, 66].forEach((w, i) => (b += R(20, 36 + i * 26, w, 18, "x-in", 9)));
  b += arrow(96, 110, 136, 110);
  b += R(138, 50, 150, 130, "w", 10) + T(213, 72, "Scheduler", "b", 14);
  [[3, 0], [4, 1], [2, 2], [4, 3]].forEach(([n, r]) => (b += chips(158, 86 + r * 18, n, (i) => (i === n - 1 ? "x-out" : "x-in"), 12, 3)));
  b += T(213, 168, "continuous batching", "mono muted", 10.5);
  b += arrow(290, 115, 326, 115);
  b += R(328, 30, 400, 180, "w", 12) + T(348, 52, "GPU", "b", 14, "start") + T(708, 52, "weights: quantized, parallel", "mono muted", 10.5, "end");
  b += R(348, 70, 170, 46, "x-compute", 8) + T(433, 91, "Prefill", "inv b", 14) + T(433, 107, "FlashAttention", "inv mono", 10.5);
  b += R(348, 130, 170, 46, "x-compute", 8) + T(433, 151, "Decode", "inv b", 14) + T(433, 167, "one token per step", "inv mono", 10.5);
  for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) b += R(556 + c * 22, 70 + r * 22, 18, 18, rnd(r * 7 + c) < 0.62 ? "x-mem" : "s-mem", 3);
  b += T(632, 196, "KV cache · paged blocks", "mono gm", 10.5);
  b += `<path d="M520 93H552M520 153H552" class="ln-m"/>`;
  b += arrow(730, 120, 766, 120) + T(850, 24, "streamed tokens", "mono muted", 11);
  [5, 3, 6, 4, 5, 2].forEach((n, r) => (b += chips(772, 36 + r * 26, n, "x-out", 16, 4)));
  return figure("Production inference serving", svg(b, 900, 220, "Requests are batched by a scheduler and run on a GPU in prefill and decode phases that share a paged KV cache; tokens stream back to each user"));
}

/** Figures by key. Chapters place them by heading in PLACEMENTS below. */
export const FIGURES: Record<string, () => string> = {
  pipeline: pipelineFig,
  tokens: tokenFig,
  embeddings: () => matrixFig() + bankFig(),
  rope: ropeFig,
  block: blockFig,
  qkv: qkvFig,
  weights: weightsFig,
  heads: headsFig,
  ffn: ffnFig,
  lmhead: lmheadFig,
  kvloop: kvloopFig,
  archs: archsFig,
  cross: crossFig,
  onestack: onestackFig,
  training: trainingFig,
  icl: iclFig,
  prefix: prefixFig,
  cost: costFig,
  serving: servingFig,
};

/** Interactive widgets are React components; the chapter page maps these names to them. */
export const WIDGET_NAMES = new Set(["cache", "memory", "attention-calc", "paged"]);

/**
 * Where each chapter's figures and widgets go. `at` is a heading (or line) in the chapter text:
 * the item lands after that heading's first paragraph. "PLACEHOLDER" is the old site's VISUALPLACEHOLDER,
 * "START" the top of the chapter. Items at one place keep their order.
 */
export const PLACEMENTS: Record<string, { at: string; items: string[] }[]> = {
  tokens: [
    { at: "PLACEHOLDER", items: ["pipeline"] },
    { at: "### 1. Why tokenize instead of using words?", items: ["tokens"] },
    { at: "### 2. Why embeddings are needed", items: ["embeddings"] },
    { at: "### 3. Where does order enter?", items: ["rope"] },
  ],
  transformer: [
    { at: "PLACEHOLDER", items: ["block"] },
    { at: "### 1. The three projections", items: ["qkv"] },
    { at: "### 2. Calculate compatibility, then normalize", items: ["weights", "attention-calc"] },
    { at: "### 4. Why multiple heads?", items: ["heads"] },
    { at: "### 5. What happens after attention?", items: ["ffn"] },
  ],
  generation: [{ at: "## From a hidden vector to the next word", items: ["lmhead"] }],
  "kv-cache": [
    { at: "PLACEHOLDER", items: ["kvloop", "cache"] },
    { at: "BEFORE ### Why decode can be slow", items: ["memory"] },
  ],
  architectures: [
    { at: "PLACEHOLDER", items: ["archs"] },
    { at: "### Encoder-decoder: a fixed source, a growing target", items: ["cross"] },
  ],
  "decoder-only": [
    { at: "## Why a single next-token objective can support so many tasks", items: ["onestack"] },
    { at: "### Training is not generation", items: ["training"] },
    { at: "### Learning from examples without changing weights", items: ["icl"] },
    { at: "### A conversation becomes an append-only prefix", items: ["prefix"] },
    { at: "### Compare computation instead of assuming superiority", items: ["cost"] },
  ],
  optimizations: [
    { at: "START", items: ["serving"] },
    { at: "### KV allocation: avoid waste across variable requests", items: ["paged"] },
  ],
};

const DRAWS: Record<string, number> = { embeddings: 2, cross: 2 }; // keys that draw two figures

/** How many diagrams and experiments each chapter shows (the landing contents and hero read it). */
export function chapterCounts(slug: string) {
  const items = (PLACEMENTS[slug] ?? []).flatMap((p) => p.items);
  return {
    figures: items.filter((i) => !WIDGET_NAMES.has(i)).reduce((n, i) => n + (DRAWS[i] ?? 1), 0),
    widgets: items.filter((i) => WIDGET_NAMES.has(i)).length,
  };
}

/** The figure each chapter shows, drawn small, in the front page's contents. */
const THUMBS: Record<string, string> = {
  tokens: "embeddings",
  transformer: "heads",
  generation: "lmhead",
  "kv-cache": "kvloop",
  architectures: "archs",
  "decoder-only": "training",
  optimizations: "serving",
};
export const thumbFor = (slug: string) => (THUMBS[slug] ? FIGURES[THUMBS[slug]]() : "");

/** A chapter's totals over its sections, and the figure drawn small for it on the front page. */
export function chapterTotals(sectionSlugs: string[]) {
  return sectionSlugs.map(chapterCounts).reduce((a, c) => ({ figures: a.figures + c.figures, widgets: a.widgets + c.widgets }), { figures: 0, widgets: 0 });
}
const CHAPTER_THUMBS: Record<string, string> = { "llm-inference": "pipeline" };
export const chapterThumbFor = (slug: string) => (CHAPTER_THUMBS[slug] ? FIGURES[CHAPTER_THUMBS[slug]]() : "");

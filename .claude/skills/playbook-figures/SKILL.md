---
name: playbook-figures
description: House style and workflow for the AI Engineering study playbook in this repo (site/, a Next.js static export). Use it whenever you add or change a module, a lesson, a block diagram, a figure, a code block or an interactive widget for the playbook, or when the user asks for a new topic, "draw this", "add a diagram", "make it match the other lessons", or says a figure looks dull, inconsistent or off-palette. It covers the four-colour role palette, the SVG figure kit in site/lib/figures.ts, how to pick a diagram form for an idea, captions and legends, code blocks, and how a new lesson or module is wired into lib/site.ts and site/content/.
---

# AI Engineering notebook: figures, lessons and modules

The playbook is a personal study notebook in the spirit of distill.pub: white page, a reading column,
figures that break out wider than the text, a sidebar of modules → lessons. It is **not** a SaaS
site or docs portal. Everything new should look like it was drawn by the same hand as Module 1.

Before drawing, open `site/lib/figures.ts` and read two or three existing figures close to what you
need (`pipelineFig`, `blockFig`, `kvloopFig`, `prefixFig`, `servingFig` are good models). Copying
their proportions is the fastest way to stay consistent.

## 1. Colour is a role, never decoration

Four roles, the same meaning in every figure, widget and badge. A reader learns them once in
Module 1 and can then read any figure at a glance, so never repaint a role for variety.

| Role (`Kind`) | Means | Solid | Tint | Legend word |
|---|---|---|---|---|
| `in` | data: text, token IDs, vectors, weights, logits | highlighter yellow `--c-input #ffc81e` (strokes/text `--c-input-ink #8a6100`) | `--t-input #fff3c4` | data |
| `compute` | an operation: a layer, a matmul, a scheduler step | vermilion `--c-compute #ff4b1f` | `--t-compute #ffe6dd` | operation |
| `mem` | state stored and reused: KV cache, prefix cache, paged blocks | bottle green `--c-memory #0b7d5a` | `--t-memory #dcf1e8` | cache |
| `out` | the thing the figure ends in: the next token, the answer | ink `--c-out #141414` tile, white text | – | result |

Everything else is ink on white: hairline `#e6e8ec` borders, muted grey labels, mono for shapes and
numbers. Rules that keep it from sliding back into generic "AI" styling:

- **No blue, no violet, no purple, no gradients, no glow, no dark panels.** The user rejected a blue
  accent and a dark terminal window as "AI slop"; widgets are light panels too.
- One `out` per figure, at the end of the story. If nothing is a result, leave `out` unused.
- Grey (`g` class, empty cells) means "not computed / blocked / not allowed".
- Use the tint (`s-*`) for "this exists but is not the point", solid (`x-*`) for "this is the point".
  In a cache-reuse figure: reused cells `x-mem`, newly computed cells `x-compute`.
- Quantity can be shown as role intensity: `fill:color-mix(in srgb, var(--c-input) N%, #fff)` (see
  the embedding grid in `pipelineDraw` / `matrixFig`).

## 2. Pick a form per idea, never a column of boxes

The user's words: "the block diagrams, all are same boring. be creative". A stack of labelled cards
is the last resort. Draw what the idea *is*:

| Idea | Form | Example in figures.ts |
|---|---|---|
| Data changes shape through a pipeline | each stage drawn at its tensor's shape: chips for IDs, a grid for (S, D), stacked slabs for ×L layers, bars for logits | `pipelineDraw` |
| Something added back to a running value | a horizontal highway with branches and ⊕ nodes (`plus`) | `blockFig` (residual stream) |
| Who may attend to whom | mask grids: `mask(..., "full" | "causal")` | `archsFig`, `crossFig`, `headsFig` |
| Work per step / reuse over time | a step × position grid, computed vs cached cells | `kvloopFig`, `costFig` |
| A growing context | rows that each add one segment, earlier segments green | `prefixFig` |
| A choice among many | a bar chart with the chosen bar in `x-out` | `lmheadFig` |
| Meaning as geometry | a small 2-D scatter with a vector pulled toward a cluster | `bankFig`, `ropeFig` |
| A system | queue → scheduler → device with lanes → stream out | `servingFig` |
| A tiny network | dots and edges, layer widths to scale | `ffnFig` |

Put real numbers from the text into the drawing (7 tokens, 4096, ×32, 128 KiB). A figure that shows
the actual shapes teaches; one that says "Embeddings → Model → Output" does not.

## 3. The SVG kit (`site/lib/figures.ts`)

Figures are build-time strings, no client JS. Helpers:

- `svg(body, w, h, label)`: the root. `label` is the accessible description: one plain sentence of
  what the figure shows. Width > 700 gets the `wide` class (max 940px, scrolls on phones).
  Common sizes: 900–960 wide × 180–270 tall for a full-width figure, ~640 for a small one.
- `R(x, y, w, h, cls, rx=5, style?)`: rect. `T(x, y, text, cls, size=13, anchor="middle")`: text.
- `route(points, "ln" | "ln-m")`: polyline with an arrowhead; `arrow(x1,y1,x2,y2,cls)` for one segment.
  `ln` is ink; `ln-m` is the dashed green cache/loop line.
- `chips(x, y, n, cls | (i)=>cls, size=14, gap=4)`: a row of token squares.
- `mask(x, y, rows, cols, "full"|"causal", s=8, gap=2, onClass="x-in")`: an attention mask.
- `plus(x, y)`: a ⊕ node. `rnd(i)`: stable pseudo-random value in [0,1) for drawn data (never
  `Math.random`, the build must be deterministic).
- `figure(title, body, tag?)`: wraps the drawing with its caption (see 4).
- `esc()` any text that comes from content.

Shape classes: `x-in x-compute x-mem x-out` (solid), `s-in s-compute s-mem` (tint + role stroke),
`w` (white card, hairline), `g` (empty/blocked cell), `cell` (value cell, fill inline),
`cache-box` (dashed green container; add `l-mem` so the legend picks it up), `mk` (marker).
Text classes: `inv` (white, on solid fills), `b` (bold), `muted`, `mono`, `gm` (green text).
Line classes: `ln`, `ln-m`, `ln-mm`, `ln-f`; older `l-<kind>` via `line()`.

Layout habits that keep figures feeling the same:
- Labels under glyphs: name in `b` 14px, shape/detail in `mono muted` 11–12px, ~18px below.
- 4–6px corner radius on boxes, 3px on chips, 1.5px on grid cells; 10–14px pill radius.
- Generous air: ~30px between stages, arrows that stop 4px short of what they point at.
- Text inside a box must fit: estimate ~7px per char at 12px mono, ~6.5px at 12px sans; shorten
  the label rather than shrink the font below 10.5.

## 4. Captions and legends

`figure("Bold title", svg(...), "optional note on the values")` renders
**Title.** *Note.* then a legend. The legend is automatic: it lists each role whose class
(`x-`, `s-`, `k-`, `c-`, `l-` + kind) appears in the drawing, if two or more do. So:

- If the legend shows a role you didn't mean (e.g. "result" because a decoration used `x-out`),
  change that shape's class (`w` with ink text for neutral pills), don't hide the legend.
- If a role is drawn only by a dashed container, give it `l-mem` so it is counted.
- The title says what to notice, as a sentence fragment ("Prefill, then decode, with and without a
  KV cache"). The note is short and factual ("illustrative; each cell is two layers").

## 5. Placing figures in a section

1. Add the builder function, register it in `FIGURES` under a short key.
2. Place it in `PLACEMENTS[sectionSlug]`: `{ at: "### Exact heading text", items: ["key"] }`.
   `at` can be `"PLACEHOLDER"` (the text's `VISUALPLACEHOLDER`), `"START"`, or
   `"BEFORE ### Heading"`. The figure lands after that heading's first paragraph.
3. If one key draws two figures, add it to `DRAWS` so counts stay right.
4. Optionally make it the section's front-page thumbnail in `THUMBS`, or a module's in
   `CHAPTER_THUMBS`. In a `content/*.md` lesson, skip `PLACEMENTS` and put `<!--FIG:key-->` in the text.

Interactive widgets are React components in `site/app/components/` (see `PrefillDecode`,
`AttentionCalc`, `KvCalculator`, `PagedBlocks`): light `app-win` panel, ink selection, role colours
for the data. Register the name in `WIDGET_NAMES` and in the `WIDGETS` map of
`site/app/[chapter]/[section]/page.tsx` (with its caption).

## 6. Code blocks

Fenced code in the section text becomes a `figure.code` at build time (`codeBlock` in
`site/lib/chapters.ts`, highlight.js): an editor-style block in **VS Code's default Dark+ theme**, the
user's choice after rejecting white, tinted and palette-coloured versions as ugly. A tab with the
language and a Copy button sit on top. `richer()` adds what VS Code's Python colouring shows and
highlight.js does not: imported modules and classes teal, calls yellow, variables and attributes light
blue, ALL_CAPS constants bright blue. Keep the colours exactly Dark+ (the code block is the one
place the role palette does not apply). Always tag the fence with its language (` ```python `).
Registered languages: python, bash, json, yaml; register another in `chapters.ts` before using it.
Inline `code` gets a yellow highlighter tint.

## 7. Adding a lesson or a module

The structure is notebook → six modules → lessons, numbered by order (Module 2, lessons 2.1, 2.2…).
Each module answers one engineering question (`question` in `site/lib/site.ts`): 1 generation and
decoding, 2 transformer internals, 3 inference execution, 4 inference optimization, 5 model serving,
6 production infrastructure. A module has a `status`: `complete`, `early notes` or `planned`
(no lessons yet; its `line` lists the topics, shown as "What this module will cover").

1. **Text**: write each new lesson as `site/content/<slug>.md` (the filename is the slug; Module 1 is
   the model). Markdown with `$math$`/`$$math$$`, tables, fenced code, and markers on their own line:
   `<!--FIG:key-->` for a figure and `<!--WIDGET:name-->` for an experiment. Study notes are a
   blockquote starting `**Pause.**` or `**Remember.**`, styled as a quiet note box. Follow the
   lesson rhythm: intuition, then notation (a symbol table), then a worked number example, then code.
   Older lessons still live in `visual-handbook/chapters.js` and are placed with `PLACEMENTS`;
   don't add new text there (the deploy workflow checks that file's length is 8).
2. **Structure**: add the lesson to its module in `site/lib/site.ts`:
   `{ slug, title, line, group }`, with `group` one of the module's 2–4 `groups`. Slugs are unique
   across the notebook. Promote the module's `status` when it is done.
3. **Links**: never hard-code a lesson number. `locate(slug)` returns `{ ch, s, no, href }`; the
   map (`ChapterMap.tsx`), the pipeline figure's "§" labels and module pages all use it, so moving a
   lesson renumbers everything. Old flat URLs are redirected in the deploy workflow's pairs list:
   add a pair if you move a lesson that already shipped.
4. **Figures**: follow 2–5; give a module a thumbnail in `CHAPTER_THUMBS`.
5. **Experiments** for decoding-style ideas reuse the parts in `app/components/Decoding.tsx`
   (`Bar`, `Slider`, the `dw-*` classes): yellow probability bars, ink for the top or chosen
   token, grey for excluded, vermilion for whatever changed a score.

## 8. Check what you drew

Build and look at every new figure before calling it done:

```bash
export PATH="/c/Users/j/tools/node:$PATH" NEXT_TELEMETRY_DISABLED=1   # this machine's Node; never the F: drive
cd site && npx next build && node ../.claude/skills/playbook-figures/scripts/contact-sheet.mjs out
```

The script writes `site/out/_figs.html`, every figure on one page. Serve `out/` and look at it at
1100px wide and at 375px: check text overflowing boxes, labels colliding, a legend role that
shouldn't be there, and that the figure still reads with the roles alone. Don't commit or push
without the user's OK.

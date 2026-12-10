"use client";

import { useEffect, useRef, useState } from "react";
import { href } from "@/lib/site";

// The map of chapter 1, drawn by lib/figures.ts (pipelineMap) in the same kit as every figure: one prompt
// through Llama 3.1 8B (32 layers, hidden 4096, vocab 128,256, 8 KV heads of width 128, BF16). Each stage
// is a button; picking one says what happens to the tensors there and links to its section.
// KV per token = 2 · 32 · 8 · 128 · 2 B = 128 KiB, so 7 prompt positions = 896 KiB.

type Role = "in" | "compute" | "mem" | "out";
const STAGES: { name: string; role: Role; sec: number; slug: string; detail: React.ReactNode }[] = [
  { name: "Text", role: "in", sec: 1, slug: "tokens", detail: <>The prompt arrives as text. The model never reads it directly.</> },
  { name: "Tokens", role: "in", sec: 1, slug: "tokens", detail: <>The tokenizer gives 7 IDs, counting <code>&lt;|begin_of_text|&gt;</code>: shape <code>(1, 7)</code>.</> },
  { name: "Embeddings", role: "compute", sec: 1, slug: "tokens", detail: <>Each ID looks up a learned row: <code>(1, 7)</code> becomes hidden states <code>(1, 7, 4096)</code>.</> },
  { name: "32 blocks", role: "compute", sec: 2, slug: "transformer", detail: <>Causal attention and a feed-forward network, 32 times. 32 query heads share 8 KV heads.</> },
  { name: "Logits", role: "in", sec: 3, slug: "generation", detail: <>The LM head turns the last position into <code>(1, 128256)</code> scores, one per vocabulary entry.</> },
  { name: "Next token", role: "out", sec: 3, slug: "generation", detail: <>Softmax and sampling pick one ID. It streams out and is fed back in for the next step.</> },
  { name: "KV cache", role: "mem", sec: 4, slug: "kv-cache", detail: <>7 positions × 128 KiB = <b>896 KiB</b> after prefill, then 128 KiB more for every new token.</> },
];

export default function ChapterMap({ svg }: { svg: string }) {
  const [on, setOn] = useState(6);
  const box = useRef<HTMLDivElement>(null);
  const s = STAGES[on];

  useEffect(() => {
    box.current?.querySelectorAll<SVGGElement>(".cm-st").forEach((g) => {
      const here = Number(g.dataset.i) === on;
      g.toggleAttribute("data-on", here);
      g.setAttribute("aria-pressed", String(here));
    });
  }, [on]);

  const pick = (e: React.SyntheticEvent) => {
    const g = (e.target as Element).closest<SVGGElement>(".cm-st");
    if (g) setOn(Number(g.dataset.i));
  };

  return (
    <div className="cm">
      <div className="cm__head">
        <span>Llama 3.1 8B</span>
        <span>32 layers · hidden 4096 · BF16</span>
      </div>
      <div
        ref={box}
        className="cm__draw"
        onClick={pick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            pick(e);
          }
        }}
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      <p className="cm__detail" aria-live="polite">
        <span className={`cm__dot k-${s.role}`} aria-hidden="true" />
        <span>
          <b>{s.name}.</b> {s.detail}{" "}
          <a href={href(`/llm-inference/${s.slug}/`)}>Read section 1.{s.sec} →</a>
        </span>
      </p>
    </div>
  );
}

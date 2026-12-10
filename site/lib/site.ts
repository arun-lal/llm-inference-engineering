export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a site-root path with the GitHub Pages base path. */
export const href = (path: string) => `${BASE}${path}`;

export const SITE = {
  name: "AI Engineering",
  repo: "https://github.com/arun-lal/llm-inference-engineering",
};

/**
 * The playbook is a list of chapters; each chapter is one topic, split into sections (one page each),
 * and its sections sit in a few groups. To add a topic: add a chapter here, with its sections, and put the
 * section text in visual-handbook/chapters.js (and any figures in lib/figures.ts). The front page, sidebar,
 * numbering, counts and previous/next links all read this list.
 */
export type Section = { slug: string; title: string; line: string; group: string };
export type Chapter = {
  slug: string;
  title: string;
  short: string; // the sidebar's name for it
  line: string;
  groups: { id: string; line: string }[];
  sections: Section[];
  labs?: boolean; // this chapter carries the lab roadmap
};

export const CHAPTERS: Chapter[] = [
  {
    slug: "llm-inference",
    title: "LLM inference basics",
    short: "LLM inference basics",
    line: "Follow one prompt from text to the next token, then out to the GPUs that serve it.",
    labs: true,
    groups: [
      { id: "Foundations", line: "How one prompt becomes the next token." },
      { id: "Architectures", line: "Why today's models are built the way they are." },
      { id: "Serving", line: "Running models fast, and measuring what it costs." },
    ],
    sections: [
      { slug: "tokens", group: "Foundations", title: "Text to tokens to hidden states", line: "Tokenizer, token IDs, embeddings and positions." },
      { slug: "transformer", group: "Foundations", title: "Inside a Transformer block", line: "Q, K and V, causal attention, RoPE and the MLP." },
      { slug: "generation", group: "Foundations", title: "LM head and output selection", line: "Logits, softmax, temperature and sampling." },
      { slug: "kv-cache", group: "Foundations", title: "Prefill, decode and KV caching", line: "Why decode reuses keys and values, and what it costs." },
      { slug: "architectures", group: "Architectures", title: "Three architecture families", line: "Encoder-only, encoder-decoder and decoder-only." },
      { slug: "decoder-only", group: "Architectures", title: "Why decoder-only became attractive", line: "One objective, in-context learning and its compute cost." },
      { slug: "optimizations", group: "Serving", title: "Production optimization map", line: "Continuous batching, KV allocation, quantization and speculation." },
      { slug: "labs", group: "Serving", title: "Revision and practical labs", line: "Experiments to run and questions to answer." },
    ],
  },
];

/** Chapter and section numbers come from their order: chapter 1, section 1.4. */
export const chapterNo = (ch: Chapter) => CHAPTERS.indexOf(ch) + 1;
export const sectionNo = (ch: Chapter, s: Section) => `${chapterNo(ch)}.${ch.sections.indexOf(s) + 1}`;
export const chapterHref = (ch: Chapter) => href(`/${ch.slug}/`);
export const sectionHref = (ch: Chapter, s: Section) => href(`/${ch.slug}/${s.slug}/`);
export const groupsOf = (ch: Chapter) =>
  ch.groups.map((g) => ({ ...g, sections: ch.sections.filter((s) => s.group === g.id) })).filter((g) => g.sections.length);
export function findSection(chSlug: string, secSlug: string) {
  const ch = CHAPTERS.find((c) => c.slug === chSlug);
  const s = ch?.sections.find((x) => x.slug === secSlug);
  return ch && s ? { ch, s } : null;
}

export const LABS = [
  { week: 1, title: "Inference fundamentals" },
  { week: 2, title: "vLLM and benchmarking" },
  { week: 3, title: "Docker and API serving", icon: "docker" },
  { week: 4, title: "Kubernetes and GPU scheduling", icon: "kubernetes" },
  { week: 5, title: "Observability", icon: "prometheus" },
  { week: 6, title: "Reliability and autoscaling" },
  { week: 7, title: "Quantization and memory" },
  { week: 8, title: "Caching and SGLang" },
  { week: 9, title: "KServe" },
  { week: 10, title: "llm-d and distributed inference" },
  { week: 11, title: "AKS, Terraform and CI/CD", icon: "terraform" },
  { week: 12, title: "Capstone" },
];

/** Public model configs used by the calculator (layers, KV heads, head dim), from each model's config.json. */
export const MODELS = [
  { id: "llama3-8b", name: "Llama 3.1 8B", layers: 32, kvHeads: 8, headDim: 128, params: 8.03e9 },
  { id: "llama3-70b", name: "Llama 3.1 70B", layers: 80, kvHeads: 8, headDim: 128, params: 70.6e9 },
  { id: "qwen25-7b", name: "Qwen2.5 7B", layers: 28, kvHeads: 4, headDim: 128, params: 7.62e9 },
  { id: "mistral-7b", name: "Mistral 7B v0.3", layers: 32, kvHeads: 8, headDim: 128, params: 7.25e9 },
];


export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a site-root path with the GitHub Pages base path. */
export const href = (path: string) => `${BASE}${path}`;

export const SITE = {
  name: "AI Engineering",
  repo: "https://github.com/arun-lal/llm-inference-engineering",
};

/**
 * The notebook is a list of modules (the code calls them chapters). Each module answers one engineering
 * question and is split into lessons (sections, one page each) that sit in a few groups. To add lessons: add
 * them here, put each lesson's text in content/<slug>.md (figures in lib/figures.ts, experiments as React
 * widgets). The front page, sidebar, numbering, counts and previous/next links all read this list.
 */
export type Section = { slug: string; title: string; line: string; group: string };
export type Status = "complete" | "early notes" | "planned";
export type Chapter = {
  slug: string;
  title: string;
  short: string; // the sidebar's name for it
  question: string; // the engineering question the module answers
  line: string; // what it covers
  status: Status;
  groups: { id: string; line: string }[];
  sections: Section[];
  labs?: boolean; // this module carries the lab roadmap
};

export const CHAPTERS: Chapter[] = [
  {
    slug: "generation-decoding",
    title: "Generation and decoding",
    short: "Generation and decoding",
    question: "How is the next token selected?",
    line: "How an LLM generates text one token at a time, and every parameter that decides which token comes next.",
    status: "complete",
    groups: [
      { id: "From scores to probabilities", line: "What the model hands to the decoder." },
      { id: "Selecting a token", line: "How one token is chosen from the distribution." },
      { id: "Controlling the output", line: "Repetition, stopping, and the whole loop." },
    ],
    sections: [
      { slug: "autoregressive", group: "From scores to probabilities", title: "Autoregressive generation", line: "Why an LLM writes one token at a time." },
      { slug: "logits-softmax", group: "From scores to probabilities", title: "Logits and softmax", line: "A raw score for every token, turned into probabilities." },
      { slug: "decoding", group: "Selecting a token", title: "Greedy decoding and random sampling", line: "Two ways to pick the next token from a distribution." },
      { slug: "temperature", group: "Selecting a token", title: "Temperature", line: "Sharpening or flattening the distribution." },
      { slug: "top-k", group: "Selecting a token", title: "Top-K sampling", line: "Keeping only the K most likely tokens." },
      { slug: "top-p", group: "Selecting a token", title: "Top-P sampling", line: "Keeping the smallest set that covers a share of the probability." },
      { slug: "penalties", group: "Controlling the output", title: "Repetition, frequency and presence penalties", line: "Lowering the scores of tokens already used." },
      { slug: "stopping", group: "Controlling the output", title: "Stopping criteria and EOS tokens", line: "How the engine knows the answer is finished." },
      { slug: "generation-loop", group: "Controlling the output", title: "The complete generation loop", line: "Every step together, in one inference loop." },
    ],
  },
  {
    slug: "transformer-internals",
    title: "Transformer internals",
    short: "Transformer internals",
    question: "How are logits calculated?",
    line: "Tokenization, embeddings, positional encoding, Q/K/V, attention, causal masking, the FFN and the LM head.",
    status: "early notes",
    groups: [
      { id: "Inside the model", line: "How text becomes the scores the decoder reads." },
      { id: "Architectures", line: "Why today's models are built the way they are." },
    ],
    sections: [
      { slug: "tokens", group: "Inside the model", title: "Text to tokens to hidden states", line: "Tokenizer, token IDs, embeddings and positions." },
      { slug: "transformer", group: "Inside the model", title: "Inside a Transformer block", line: "Q, K and V, causal attention, RoPE and the MLP." },
      { slug: "generation", group: "Inside the model", title: "LM head and output selection", line: "From the last hidden state to logits over the vocabulary." },
      { slug: "architectures", group: "Architectures", title: "Three architecture families", line: "Encoder-only, encoder-decoder and decoder-only." },
      { slug: "decoder-only", group: "Architectures", title: "Why decoder-only became attractive", line: "One objective, in-context learning and its compute cost." },
    ],
  },
  {
    slug: "inference-execution",
    title: "Inference execution",
    short: "Inference execution",
    question: "How is the model executed?",
    line: "The forward pass, prefill and decode, the KV cache, tensor shapes and memory requirements.",
    status: "early notes",
    groups: [{ id: "Prefill and decode", line: "What runs for each token, and what is kept." }],
    sections: [
      { slug: "kv-cache", group: "Prefill and decode", title: "Prefill, decode and KV caching", line: "Why decode reuses keys and values, and what it costs." },
    ],
  },
  {
    slug: "inference-optimization",
    title: "Inference optimization",
    short: "Inference optimization",
    question: "How can execution become faster and more efficient?",
    line: "Quantization, FlashAttention, PagedAttention, continuous batching and speculative decoding.",
    status: "early notes",
    groups: [{ id: "Optimization map", line: "Where each technique saves time or memory." }],
    sections: [
      { slug: "optimizations", group: "Optimization map", title: "Production optimization map", line: "Continuous batching, KV allocation, quantization and speculation." },
    ],
  },
  {
    slug: "model-serving",
    title: "Model serving",
    short: "Model serving",
    question: "How can we handle concurrent users?",
    line: "Inference engines, GPU scheduling, parallelism, request queues and streaming.",
    status: "planned",
    groups: [],
    sections: [],
  },
  {
    slug: "production-infrastructure",
    title: "Production infrastructure",
    short: "Production infrastructure",
    question: "How do we operate the system reliably in production?",
    line: "Docker, Kubernetes, GPU deployment, autoscaling, observability, benchmarking and cost optimization.",
    status: "early notes",
    labs: true,
    groups: [{ id: "Labs", line: "Experiments to run and questions to answer." }],
    sections: [
      { slug: "labs", group: "Labs", title: "Revision and practical labs", line: "Experiments to run and questions to answer." },
    ],
  },
];

/** Module and lesson numbers come from their order: module 1, lesson 1.4. */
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
/** Where a lesson lives, by its slug alone: its module, number and link. */
export function locate(slug: string) {
  for (const ch of CHAPTERS) {
    const s = ch.sections.find((x) => x.slug === slug);
    if (s) return { ch, s, no: sectionNo(ch, s), href: sectionHref(ch, s) };
  }
  throw new Error(`no lesson "${slug}"`);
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


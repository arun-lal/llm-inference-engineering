# Week 1 — Inference fundamentals

[Course home](../../README.md) · [Next week](../week-02/README.md)

## Goal

Build intuition for the cost of generating a token.

**Prerequisite:** Python and basic ML knowledge; no GPU required for this week.

## Follow this order — required track

Do not start optional readings until these sessions are complete. Split sessions across days as needed; estimates exclude unexpected setup/debugging.

### Session 1 (45 min)

- [ ] Read [Hugging Face cache strategies](https://huggingface.co/docs/transformers/en/kv_cache). Sketch input IDs → embedding → transformer → logits → next token. Explain prefill versus decode and why cache is useful.
- [ ] Save notes and evidence before moving on.

### Session 2 (60 min)

- [ ] Read [inference optimization overview](https://huggingface.co/docs/transformers/main/optimization_overview). Calculate approximate weight memory N × bytes/weight and KV cache 2 × layers × KV heads × head dimension × tokens × bytes; inspect model config for GQA.
- [ ] Save notes and evidence before moving on.

### Session 3 (120 min)

- [ ] Create a virtual environment and install PyTorch using its platform-specific instructions, then transformers. Load Qwen/Qwen2.5-0.5B-Instruct with AutoTokenizer and AutoModelForCausalLM; use eval(), inference_mode(), greedy generation and the chat template. Implement a manual loop with past_key_values or use generate with use_cache toggled. Check installed API signatures.
- [ ] Save notes and evidence before moving on.

### Session 4 (90 min)

- [ ] Measure 32/128/512 input tokens and 32 generated tokens, cache on/off, three repetitions after warmup. Record actual token counts, wall time and GPU peak allocated memory if available. Synchronize CUDA at timing boundaries. Separate first forward pass and subsequent steps; CPU results are not GPU benchmarks.
- [ ] Save notes and evidence before moving on.

## Deliverables

- [ ] `baseline.py`
- [ ] `results.csv`
- [ ] `notes.md`

## Acceptance checks

- [ ] All four sessions attempted in sequence; any blocked steps explicitly labeled.
- [ ] Commands/configuration, versions, device and results recorded; no invented metrics.
- [ ] Rerun the main exercise from a clean environment or document why it cannot be rerun.
- [ ] Answer the questions below in your own words.
- [ ] Commit deliverables and update the root progress checkbox only after completion.

## Self-test / interview practice

- Why is decode often bandwidth-bound?
- How does GQA change cache size?
- Why does long context increase memory?

## Troubleshooting and constraints

If the model does not fit, lower context length or use a smaller model; do not change precision mid-comparison. Use only public/synthetic data, keep credentials outside Git, and tear down paid resources after testing. Check command flags against the pinned installed version; documentation evolves.

## Hands-on reference repository / playbook

**Primary reference (use during the existing implementation session):** [LLMs from Scratch — KV cache lab](https://github.com/rasbt/LLMs-from-scratch/blob/main/ch04/03_kv-cache/README.md)

- [ ] Work through the cache implementation and compare it with the Week 1 Transformers baseline. Use the existing chapter code, then explain which computation is avoided.
- [ ] Record the upstream URL, commit/tag used, what you adapted, and what you learned. Keep your own implementation and measured evidence.

**Optional extension (only after completing the core lab):** [Learn LLM inference from scratch](https://github.com/xinbetween/learn-llm-inference-from-scratch) — community course; use selected attention/cache exercises only.

Review licenses and dependencies; pin upstream versions, inspect scripts before running, and do not provision paid infrastructure automatically. Examples are references, not verified executions in your environment.

## Curated technical reading and course track

Use these selections **within the existing study sessions**, not in addition to the weekly time budget. Estimates are for selected material, not full courses.

1. **Start here:** [Stanford CS336 (2026)](https://cs336.stanford.edu/) — Lecture 10: Inference (selected sections; 45–60 min).
2. **Technical deep dive:** [NVIDIA: Mastering LLM Techniques — Inference Optimization](https://developer.nvidia.com/blog/mastering-llm-techniques-inference-optimization/) — prefill/decode and weight/KV memory sections (25 min).
3. **Apply:** Draw the execution path and calculate memory before coding.

**Optional:** [GPU MODE lectures](https://github.com/gpu-mode/lectures) — compute/memory architecture; optional after the lab.

Sources checked for relevance on 10 December 2026. Course access/registration may vary; no paid course is required. Commands and exercises have not been tested on your hardware.

## Optional deeper study

[PyTorch installation](https://pytorch.org/get-started/locally/) · [Attention Is All You Need](https://arxiv.org/abs/1706.03762)

## Study log

| Date | What I tried | Evidence | What I learned / blocker |
|---|---|---|---|
| | | | |

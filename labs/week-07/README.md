# Week 7 — Quantization and memory

[Course home](../../README.md) · [Previous week](../week-06/README.md) · [Next week](../week-08/README.md)

## Goal

Evaluate quality and memory trade-offs instead of assuming lower precision is faster.

**Prerequisite:** Complete the previous week's core deliverables or explicitly document missing hardware.

## Follow this order — required track

Do not start optional readings until these sessions are complete. Split sessions across days as needed; estimates exclude unexpected setup/debugging.

### Session 1 (60 min)

- [ ] Read [Hugging Face optimization overview](https://huggingface.co/docs/transformers/main/optimization_overview) and [vLLM docs](https://docs.vllm.ai/), quantization section for installed version. Distinguish weight-only quantization, activation quantization and KV cache precision.
- [ ] Save notes and evidence before moving on.

### Session 2 (45 min)

- [ ] Choose compatible original and quantized checkpoints of the same model family/revision; check license, GPU compute capability and supported kernels. Calculate expected weight memory and keep a fixed evaluation prompt set.
- [ ] Save notes and evidence before moving on.

### Session 3 (120 min)

- [ ] Benchmark both configurations with identical actual input/output lengths, concurrency and hardware. Sweep context length and concurrency independently; log memory, startup, TTFT, TPOT, tokens/s and errors.
- [ ] Save notes and evidence before moving on.

### Session 4 (90 min)

- [ ] Run fixed quality tests (e.g. exact-match arithmetic, structured output validation, factual prompt set); report task-level results, not broad quality claims. Plot quality versus throughput and peak memory.
- [ ] Save notes and evidence before moving on.

## Deliverables

- [ ] `configs/`
- [ ] `quality_eval.py`
- [ ] `comparison.csv`
- [ ] `report.md`

## Acceptance checks

- [ ] All four sessions attempted in sequence; any blocked steps explicitly labeled.
- [ ] Commands/configuration, versions, device and results recorded; no invented metrics.
- [ ] Rerun the main exercise from a clean environment or document why it cannot be rerun.
- [ ] Answer the questions below in your own words.
- [ ] Commit deliverables and update the root progress checkbox only after completion.

## Self-test / interview practice

- Why can quantization reduce memory but not latency?
- What is calibration?
- Why is KV cache separate from weights?

## Troubleshooting and constraints

If checkpoint/kernel unsupported, choose a documented compatible pair; never silently compare different models. Use only public/synthetic data, keep credentials outside Git, and tear down paid resources after testing. Check command flags against the pinned installed version; documentation evolves.

## Hands-on reference repository / playbook

**Primary reference (use during the existing implementation session):** [LLM Compressor](https://github.com/vllm-project/llm-compressor)

- [ ] Select a compatible quantization example from the pinned release; inspect calibration and recipe configuration. If GPU capacity allows, reproduce it on a small model and compare quality and performance.
- [ ] Record the upstream URL, commit/tag used, what you adapted, and what you learned. Keep your own implementation and measured evidence.

**Optional extension (only after completing the core lab):** [vLLM guided course](https://www.deeplearning.ai/courses/fast-and-efficient-llm-inference-with-vllm) — quantization and benchmarking lessons.

Review licenses and dependencies; pin upstream versions, inspect scripts before running, and do not provision paid infrastructure automatically. Examples are references, not verified executions in your environment.

## Curated technical reading and course track

Use these selections **within the existing study sessions**, not in addition to the weekly time budget. Estimates are for selected material, not full courses.

1. **Start here:** [DeepLearning.AI / Red Hat / vLLM short course](https://www.deeplearning.ai/courses/fast-and-efficient-llm-inference-with-vllm) — selected optimization/quantization lessons (45 min).
2. **Technical deep dive:** [NVIDIA inference optimization](https://developer.nvidia.com/blog/mastering-llm-techniques-inference-optimization/) — quantization and memory discussion (25 min).
3. **Apply:** Compare measured memory, quality and latency; separate vendor claims from measurements.

**Optional:** [GPU MODE lectures](https://github.com/gpu-mode/lectures) — quantization/kernel topics.

Sources checked for relevance on 10 December 2026. Course access/registration may vary; no paid course is required. Commands and exercises have not been tested on your hardware.

## Optional deeper study

[LM Evaluation Harness](https://github.com/EleutherAI/lm-evaluation-harness)

## Study log

| Date | What I tried | Evidence | What I learned / blocker |
|---|---|---|---|
| | | | |

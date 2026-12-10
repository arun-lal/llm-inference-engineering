# Week 8 — Caching and SGLang

[Course home](../../README.md) · [Previous week](../week-07/README.md) · [Next week](../week-09/README.md)

## Goal

Measure workload-dependent optimization and runtime choices.

**Prerequisite:** Complete the previous week's core deliverables or explicitly document missing hardware.

## Follow this order — required track

Do not start optional readings until these sessions are complete. Split sessions across days as needed; estimates exclude unexpected setup/debugging.

### Session 1 (45 min)

- [ ] Read [vLLM benchmark guide](https://docs.vllm.ai/en/latest/benchmarking/cli/) prefix cache section and [SGLang benchmark documentation](https://github.com/sgl-project/sglang/blob/main/docs/docs/developer_guide/bench_serving.mdx).
- [ ] Save notes and evidence before moving on.

### Session 2 (60 min)

- [ ] Construct two workloads with equal token lengths: shared long system prefix and unique prefixes. Define cold-cache reset and warm-cache procedure, verify actual hits using metrics.
- [ ] Save notes and evidence before moving on.

### Session 3 (120 min)

- [ ] Run vLLM with prefix caching enabled/disabled using flags confirmed in vllm serve --help. Compare TTFT and goodput under both workloads. Sweep one scheduler parameter independently.
- [ ] Save notes and evidence before moving on.

### Session 4 (120 min)

- [ ] Install compatible SGLang separately and run the same model and workload on the same hardware. Use identical generation settings and measure client-side latency consistently. Record differences in runtime defaults.
- [ ] Save notes and evidence before moving on.

## Deliverables

- [ ] `workloads.jsonl`
- [ ] `experiment-configs/`
- [ ] `cache-report.md`

## Acceptance checks

- [ ] All four sessions attempted in sequence; any blocked steps explicitly labeled.
- [ ] Commands/configuration, versions, device and results recorded; no invented metrics.
- [ ] Rerun the main exercise from a clean environment or document why it cannot be rerun.
- [ ] Answer the questions below in your own words.
- [ ] Commit deliverables and update the root progress checkbox only after completion.

## Self-test / interview practice

- When does prefix caching help?
- Why might cache hits not improve decode?
- How do you make a fair runtime comparison?

## Troubleshooting and constraints

Avoid cache contamination across repeats; restart or use distinct prefixes. If second runtime unsupported, report that constraint. Use only public/synthetic data, keep credentials outside Git, and tear down paid resources after testing. Check command flags against the pinned installed version; documentation evolves.

## Hands-on reference repository / playbook

**Primary reference (use during the existing implementation session):** [vLLM production stack tutorials](https://github.com/vllm-project/production-stack/blob/main/tutorials/README.md)

- [ ] Study Offload KV Cache as an extension to your prefix-cache experiment; distinguish prefix reuse from cache offloading. Do not mix the two optimizations in a single controlled comparison.
- [ ] Record the upstream URL, commit/tag used, what you adapted, and what you learned. Keep your own implementation and measured evidence.

**Optional extension (only after completing the core lab):** [Nano-vLLM](https://github.com/GeeeekExplorer/nano-vllm) — inspect prefix-cache implementation; [SGLang](https://github.com/sgl-project/sglang) — official runtime source and examples.

Review licenses and dependencies; pin upstream versions, inspect scripts before running, and do not provision paid infrastructure automatically. Examples are references, not verified executions in your environment.

## Curated technical reading and course track

Use these selections **within the existing study sessions**, not in addition to the weekly time budget. Estimates are for selected material, not full courses.

1. **Start here:** [Google Cloud: Five techniques to reach the efficient frontier of LLM inference](https://cloud.google.com/blog/topics/developers-practitioners/five-techniques-to-reach-the-efficient-frontier-of-llm-inference) — prefix reuse and routing (30 min).
2. **Technical deep dive:** [NVIDIA: Chunked Prefill](https://developer.nvidia.com/blog/streamlining-ai-inference-performance-and-deployment-with-nvidia-tensorrt-llm-chunked-prefill/) — understand prefill interference (25 min).
3. **Apply:** Design shared-prefix vs unique-prefix tests; isolate chunking from caching.

**Optional:** [NVIDIA: Long-context attention co-design](https://developer.nvidia.com/blog/?p=120729) — roofline and GQA.

Sources checked for relevance on 10 December 2026. Course access/registration may vary; no paid course is required. Commands and exercises have not been tested on your hardware.

## Optional deeper study

[LMCache](https://github.com/LMCache/LMCache)

## Study log

| Date | What I tried | Evidence | What I learned / blocker |
|---|---|---|---|
| | | | |

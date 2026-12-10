# Week 2 — vLLM and benchmarking

[Course home](../../README.md) · [Previous week](../week-01/README.md) · [Next week](../week-03/README.md)

## Goal

Explain scheduling and establish a repeatable service baseline.

**Prerequisite:** Complete the previous week's core deliverables or explicitly document missing hardware.

## Follow this order — required track

Do not start optional readings until these sessions are complete. Split sessions across days as needed; estimates exclude unexpected setup/debugging.

### Session 1 (45 min)

- [ ] Read [PagedAttention paper](https://arxiv.org/abs/2309.06180), introduction and design sections; draw fixed versus paged allocation.
- [ ] Save notes and evidence before moving on.

### Session 2 (60 min)

- [ ] Read [Anatomy of vLLM](https://vllm.ai/blog/2025-09-05-anatomy-of-vllm) and [serve CLI](https://docs.vllm.ai/en/stable/cli/serve/). Trace scheduler, engine, worker, KV blocks and continuous batching.
- [ ] Save notes and evidence before moving on.

### Session 3 (90 min)

- [ ] On a compatible GPU host follow pinned vLLM installation instructions; run nvidia-smi, record versions, then vllm serve Qwen/Qwen2.5-0.5B-Instruct --host 127.0.0.1 --max-model-len 2048. Test /v1/models and chat completions with streaming. Use an SSH tunnel for remote access.
- [ ] Save notes and evidence before moving on.

### Session 4 (120 min)

- [ ] Read [benchmark CLI](https://docs.vllm.ai/en/latest/benchmarking/cli/). Run vllm bench serve --help; use random data, input 256/output 128, 100 requests, concurrency 1/4/8/16. Save raw JSON, run three repeats and control cache state. Plot TTFT, TPOT, throughput, p95 and errors; distinguish concurrency from arrival rate.
- [ ] Save notes and evidence before moving on.

## Deliverables

- [ ] `serve.sh`
- [ ] `benchmark.sh`
- [ ] `results/`
- [ ] `report.md`

## Acceptance checks

- [ ] All four sessions attempted in sequence; any blocked steps explicitly labeled.
- [ ] Commands/configuration, versions, device and results recorded; no invented metrics.
- [ ] Rerun the main exercise from a clean environment or document why it cannot be rerun.
- [ ] Answer the questions below in your own words.
- [ ] Commit deliverables and update the root progress checkbox only after completion.

## Self-test / interview practice

- How does continuous batching differ from static batching?
- Why does throughput improve while tail latency worsens?
- What is goodput?

## Troubleshooting and constraints

If CUDA or wheels fail, use a matching supported image. Without GPU, study scheduler and run mock API tests only. Use only public/synthetic data, keep credentials outside Git, and tear down paid resources after testing. Check command flags against the pinned installed version; documentation evolves.

## Hands-on reference repository / playbook

**Primary reference (use during the existing implementation session):** [Nano-vLLM](https://github.com/GeeeekExplorer/nano-vllm)

- [ ] Inspect the scheduler and block allocation implementation after running the official vLLM benchmark; draw a request lifecycle and identify continuous batching behavior.
- [ ] Record the upstream URL, commit/tag used, what you adapted, and what you learned. Keep your own implementation and measured evidence.

**Optional extension (only after completing the core lab):** [Fast & Efficient LLM Inference with vLLM](https://www.deeplearning.ai/courses/fast-and-efficient-llm-inference-with-vllm) — guided companion course; use the serving and metrics lessons.

Review licenses and dependencies; pin upstream versions, inspect scripts before running, and do not provision paid infrastructure automatically. Examples are references, not verified executions in your environment.

## Curated technical reading and course track

Use these selections **within the existing study sessions**, not in addition to the weekly time budget. Estimates are for selected material, not full courses.

1. **Start here:** [DeepLearning.AI / Red Hat / vLLM short course](https://www.deeplearning.ai/courses/fast-and-efficient-llm-inference-with-vllm) — inference basics, serving and benchmarking lessons (60–90 min, selected).
2. **Technical deep dive:** [Inside vLLM](https://vllm.ai/blog/2025-09-05-anatomy-of-vllm) — engine/scheduler/KV blocks (30 min).
3. **Apply:** Use the course notebook or your own GPU baseline; explain continuous batching and plot metrics.

**Optional:** [Red Hat Get started with vLLM](https://developers.redhat.com/index.php/learn/openshift-ai/get-started-vllm).

Sources checked for relevance on 10 December 2026. Course access/registration may vary; no paid course is required. Commands and exercises have not been tested on your hardware.

## Optional deeper study

[vLLM metrics](https://docs.vllm.ai/en/latest/design/metrics/)

## Study log

| Date | What I tried | Evidence | What I learned / blocker |
|---|---|---|---|
| | | | |

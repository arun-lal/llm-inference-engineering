# Week 10 — llm-d and distributed inference

[Course home](../../README.md) · [Previous week](../week-09/README.md) · [Next week](../week-11/README.md)

## Goal

Understand routing, sharding and communication overhead.

**Prerequisite:** Complete the previous week's core deliverables or explicitly document missing hardware.

## Follow this order — required track

Do not start optional readings until these sessions are complete. Split sessions across days as needed; estimates exclude unexpected setup/debugging.

### Session 1 (60 min)

- [ ] Read [llm-d project](https://github.com/llm-d/llm-d) architecture and [Gateway API Inference Extension](https://github.com/kubernetes-sigs/gateway-api-inference-extension). Draw inference pool, endpoint picker, replicas and cache-aware routing.
- [ ] Save notes and evidence before moving on.

### Session 2 (60 min)

- [ ] Study [NCCL](https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/) fundamentals. Explain data vs tensor vs pipeline parallelism, collective communication and prefill/decode disaggregation.
- [ ] Save notes and evidence before moving on.

### Session 3 (120 min)

- [ ] With two GPUs and compatible releases, follow llm-d published deployment recipe and compare default/load-aware versus prefix-aware routing on shared-prefix requests. Capture per-replica queue/cache metrics. With no multi-GPU budget, implement a clearly labeled toy simulation with two queues, prefix affinity and load penalties.
- [ ] Save notes and evidence before moving on.

### Session 4 (90 min)

- [ ] Compare TTFT, goodput and imbalance under unique versus shared prefixes. Explain when cache transfer/interconnect cost could erase gains from disaggregation. Do not equate simulation with real GPU performance.
- [ ] Save notes and evidence before moving on.

## Deliverables

- [ ] `routing-experiment/`
- [ ] `architecture.md`
- [ ] `report.md`

## Acceptance checks

- [ ] All four sessions attempted in sequence; any blocked steps explicitly labeled.
- [ ] Commands/configuration, versions, device and results recorded; no invented metrics.
- [ ] Rerun the main exercise from a clean environment or document why it cannot be rerun.
- [ ] Answer the questions below in your own words.
- [ ] Commit deliverables and update the root progress checkbox only after completion.

## Self-test / interview practice

- What is the difference between replicas and tensor parallelism?
- Why can prefix affinity cause imbalance?
- When is disaggregation worthwhile?

## Troubleshooting and constraints

Check hardware topology and network; stop before provisioning expensive nodes unless budget is explicit. Use only public/synthetic data, keep credentials outside Git, and tear down paid resources after testing. Check command flags against the pinned installed version; documentation evolves.

## Hands-on reference repository / playbook

**Primary reference (use during the existing implementation session):** [llm-d benchmarking workshop](https://github.com/llm-d/llm-d-benchmark/blob/main/docs/tutorials/kubecon/README.md)

- [ ] Read the standalone versus disaggregated deployment workflow and workload harness. Adapt the experiment design to your small hardware or simulation; do not launch the tutorial's large-model GPU topology blindly.
- [ ] Record the upstream URL, commit/tag used, what you adapted, and what you learned. Keep your own implementation and measured evidence.

**Optional extension (only after completing the core lab):** [llm-d benchmark harness](https://github.com/llm-d/llm-d-benchmark) — inspect setup, workload and output conventions.

Review licenses and dependencies; pin upstream versions, inspect scripts before running, and do not provision paid infrastructure automatically. Examples are references, not verified executions in your environment.

## Curated technical reading and course track

Use these selections **within the existing study sessions**, not in addition to the weekly time budget. Estimates are for selected material, not full courses.

1. **Start here:** [Red Hat: Advanced distributed inference deployment patterns](https://developers.redhat.com/articles/2026/06/24/optimizing-distributed-ai-inference-advanced-deployment-patterns) — disaggregation, cache, speculative decoding (40 min).
2. **Technical deep dive:** [llm-d P/D disaggregation guide](https://llm-d.ai/docs/well-lit-paths/foundations/pd-disaggregation) — topology and prerequisites (30 min).
3. **Apply:** Draw data paths, predict transfer overhead, and compare routing under shared and unique prefixes. Use simulation when GPU budget blocks real tests.

**Optional:** [Red Hat: KV-cache-aware routing](https://developers.redhat.com/articles/2025/10/07/master-kv-cache-aware-routing-llm-d-efficient-ai-inference) and [NVIDIA: disaggregated inference on Kubernetes](https://developer.nvidia.com/blog/deploying-disaggregated-llm-inference-workloads-on-kubernetes/).

Sources checked for relevance on 10 December 2026. Course access/registration may vary; no paid course is required. Commands and exercises have not been tested on your hardware.

## Optional deeper study

[DistServe paper](https://arxiv.org/abs/2401.09670)

## Study log

| Date | What I tried | Evidence | What I learned / blocker |
|---|---|---|---|
| | | | |

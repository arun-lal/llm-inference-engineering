# Week 12 — Capstone

[Course home](../../README.md) · [Previous week](../week-11/README.md)

## Goal

Produce an engineering case study with reproducible evidence.

**Prerequisite:** Complete the previous week's core deliverables or explicitly document missing hardware.

## Follow this order — required track

Do not start optional readings until these sessions are complete. Split sessions across days as needed; estimates exclude unexpected setup/debugging.

### Session 1 (45 min)

- [ ] Review Week 2 baseline and Week 5 SLOs; choose a concrete workload and two justified optimizations. Freeze hardware, model, input/output lengths and test protocol.
- [ ] Save notes and evidence before moving on.

### Session 2 (90 min)

- [ ] Integrate the smallest reliable gateway, runtime, Kubernetes chart and observability stack. Document configuration, startup, smoke test, rollback and teardown; no unnecessary components.
- [ ] Save notes and evidence before moving on.

### Session 3 (120 min)

- [ ] Run baseline and optimized variants three times, capture TTFT/TPOT/p95, throughput, goodput, errors, memory and hourly cost. Calculate cost per million output tokens from sustained throughput including idle costs where applicable.
- [ ] Save notes and evidence before moving on.

### Session 4 (90 min)

- [ ] Write case study: problem, architecture, experiment design, results, trade-offs, limitations, operational runbook and next steps. Add dashboard screenshot and short demo; review licenses and secrets before publishing.
- [ ] Save notes and evidence before moving on.

## Deliverables

- [ ] `case-study.md`
- [ ] `quickstart.md`
- [ ] `benchmark-results/`
- [ ] `runbook.md`

## Acceptance checks

- [ ] All four sessions attempted in sequence; any blocked steps explicitly labeled.
- [ ] Commands/configuration, versions, device and results recorded; no invented metrics.
- [ ] Rerun the main exercise from a clean environment or document why it cannot be rerun.
- [ ] Answer the questions below in your own words.
- [ ] Commit deliverables and update the root progress checkbox only after completion.

## Self-test / interview practice

- How would you size capacity for a given SLO?
- What would you optimize first and why?
- What would you change at 10× traffic?

## Troubleshooting and constraints

If no cloud/multi-GPU measurements, state the actual hardware and avoid claims of production readiness. Use only public/synthetic data, keep credentials outside Git, and tear down paid resources after testing. Check command flags against the pinned installed version; documentation evolves.

## Hands-on reference repository / playbook

**Primary:** [vLLM production stack](https://github.com/vllm-project/production-stack). Use its deployment, routing, cache and monitoring architecture as a review checklist; document differences from your own platform. Optional: [Hands-On LLM Serving and Optimization code](https://github.com/orca3/llm-model-inference).

- [ ] Record the upstream revision, what you adapted and evidence from your own implementation. Check licenses, dependencies and costs before running examples.

## Curated technical reading and course track

Use these selections **within the existing study sessions**, not in addition to the weekly time budget. Estimates are for selected material, not full courses.

1. **Start here:** [Google SRE: Production service best practices](https://sre.google/sre-book/service-best-practices/) — production review checklist (25 min).
2. **Technical deep dive:** [Google Cloud: efficient frontier of inference](https://cloud.google.com/blog/topics/developers-practitioners/five-techniques-to-reach-the-efficient-frontier-of-llm-inference) — compare optimization levers with your results (25 min).
3. **Apply:** Write a decision record with evidence, SLOs, limitations and a cost/latency/throughput trade-off.

**Optional:** [Inference Academy](https://inferenceacademy.com/courses) — independent supplementary course catalog; access terms and quality of individual lessons not evaluated.

Sources checked for relevance on 10 December 2026. Course access/registration may vary; no paid course is required. Commands and exercises have not been tested on your hardware.

## Optional deeper study

[vLLM production stack](https://github.com/vllm-project/production-stack)

## Study log

| Date | What I tried | Evidence | What I learned / blocker |
|---|---|---|---|
| | | | |

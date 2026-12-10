# Week 5 — Observability

[Course home](../../README.md) · [Previous week](../week-04/README.md) · [Next week](../week-06/README.md)

## Goal

Connect user-visible latency to model and hardware behavior.

**Prerequisite:** Complete the previous week's core deliverables or explicitly document missing hardware.

## Follow this order — required track

Do not start optional readings until these sessions are complete. Split sessions across days as needed; estimates exclude unexpected setup/debugging.

### Session 1 (45 min)

- [ ] Read [vLLM metrics](https://docs.vllm.ai/en/latest/design/metrics/) and identify counter, gauge, histogram and units; inspect /metrics for actual metric names.
- [ ] Save notes and evidence before moving on.

### Session 2 (60 min)

- [ ] Study [Prometheus querying](https://prometheus.io/docs/prometheus/latest/querying/basics/) and [DCGM exporter](https://docs.nvidia.com/datacenter/cloud-native/gpu-telemetry/latest/dcgm-exporter.html). Learn rate() and histogram_quantile().
- [ ] Save notes and evidence before moving on.

### Session 3 (120 min)

- [ ] Install Prometheus/Grafana in lab cluster or local Compose; configure scrape targets for vLLM and DCGM on GPU. Build panels for p95 TTFT, TPOT, output token rate, running/waiting requests, KV cache usage, GPU activity and framebuffer memory.
- [ ] Save notes and evidence before moving on.

### Session 4 (90 min)

- [ ] Run Week 2 load sweep. Annotate traffic changes and identify where queue grows; define provisional TTFT/TPOT SLOs from baseline, and add an alert for sustained queue or errors. Export dashboard JSON.
- [ ] Save notes and evidence before moving on.

## Deliverables

- [ ] `dashboard.json`
- [ ] `prometheus-config.yaml`
- [ ] `observations.md`

## Acceptance checks

- [ ] All four sessions attempted in sequence; any blocked steps explicitly labeled.
- [ ] Commands/configuration, versions, device and results recorded; no invented metrics.
- [ ] Rerun the main exercise from a clean environment or document why it cannot be rerun.
- [ ] Answer the questions below in your own words.
- [ ] Commit deliverables and update the root progress checkbox only after completion.

## Self-test / interview practice

- Why use rate on counters?
- Why not average p95 across pods?
- What does high GPU utilization not tell you?

## Troubleshooting and constraints

If metrics are missing, inspect raw scrape endpoint, target status and version-specific labels. Mock GPU metrics must be marked synthetic. Use only public/synthetic data, keep credentials outside Git, and tear down paid resources after testing. Check command flags against the pinned installed version; documentation evolves.

## Hands-on reference repository / playbook

**Primary reference (use during the existing implementation session):** [vLLM production stack](https://github.com/vllm-project/production-stack)

- [ ] Locate its monitoring configuration and compare its dashboards/scrape configuration with your Week 5 implementation; verify metric names on your own runtime.
- [ ] Record the upstream URL, commit/tag used, what you adapted, and what you learned. Keep your own implementation and measured evidence.

**Optional extension (only after completing the core lab):** [vLLM course](https://www.deeplearning.ai/courses/fast-and-efficient-llm-inference-with-vllm) — watch live batching and memory metrics.

Review licenses and dependencies; pin upstream versions, inspect scripts before running, and do not provision paid infrastructure automatically. Examples are references, not verified executions in your environment.

## Curated technical reading and course track

Use these selections **within the existing study sessions**, not in addition to the weekly time budget. Estimates are for selected material, not full courses.

1. **Start here:** [Prometheus Getting Started](https://prometheus.io/docs/prometheus/latest/getting_started/) — scrape and query tutorial (30 min).
2. **Technical deep dive:** [Grafana Fundamentals](https://grafana.com/tutorials/grafana-fundamentals/) — data sources, dashboards and Explore (45 min).
3. **Apply:** Replace sample metrics with vLLM metrics; export dashboard and explain a latency spike.

**Optional:** [Grafana + Prometheus first dashboards](https://grafana.com/docs/grafana/latest/fundamentals/getting-started/first-dashboards/get-started-grafana-prometheus/).

Sources checked for relevance on 10 December 2026. Course access/registration may vary; no paid course is required. Commands and exercises have not been tested on your hardware.

## Optional deeper study

[Grafana documentation](https://grafana.com/docs/)

## Study log

| Date | What I tried | Evidence | What I learned / blocker |
|---|---|---|---|
| | | | |

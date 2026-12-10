# Week 6 — Reliability and autoscaling

[Course home](../../README.md) · [Previous week](../week-05/README.md) · [Next week](../week-07/README.md)

## Goal

Find saturation and demonstrate recovery.

**Prerequisite:** Complete the previous week's core deliverables or explicitly document missing hardware.

## Follow this order — required track

Do not start optional readings until these sessions are complete. Split sessions across days as needed; estimates exclude unexpected setup/debugging.

### Session 1 (45 min)

- [ ] Read [HPA](https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/) and [KEDA](https://keda.sh/docs/). Distinguish workload replicas from node provisioning.
- [ ] Save notes and evidence before moving on.

### Session 2 (60 min)

- [ ] Design steady, burst and overload workloads. Set a provisional latency SLO and maximum inflight requests; define timeout and retry budgets. Avoid retrying partial streams automatically.
- [ ] Save notes and evidence before moving on.

### Session 3 (120 min)

- [ ] Implement async load driver or reuse vLLM bench; test controlled pod deletion, request cancellation, burst above capacity and invalid requests. Record failed/timeout requests and time to recovery.
- [ ] Save notes and evidence before moving on.

### Session 4 (90 min)

- [ ] Configure HPA external/custom metrics or KEDA Prometheus scaler with a version-compatible metric adapter. Observe scale-up/down and cold start; if only one GPU, test replica logic on mock pods and explain capacity constraints.
- [ ] Save notes and evidence before moving on.

## Deliverables

- [ ] `load-test.py`
- [ ] `scaler.yaml`
- [ ] `failure-report.md`

## Acceptance checks

- [ ] All four sessions attempted in sequence; any blocked steps explicitly labeled.
- [ ] Commands/configuration, versions, device and results recorded; no invented metrics.
- [ ] Rerun the main exercise from a clean environment or document why it cannot be rerun.
- [ ] Answer the questions below in your own words.
- [ ] Commit deliverables and update the root progress checkbox only after completion.

## Self-test / interview practice

- Why is CPU utilization a weak GPU scaling signal?
- How does retry amplification happen?
- What is the difference between goodput and throughput?

## Troubleshooting and constraints

Cap load and test only your own service. Verify external metric values before relying on autoscaling. Use only public/synthetic data, keep credentials outside Git, and tear down paid resources after testing. Check command flags against the pinned installed version; documentation evolves.

## Hands-on reference repository / playbook

**Primary reference (use during the existing implementation session):** [vLLM production stack](https://github.com/vllm-project/production-stack)

- [ ] Inspect its routing and deployment configuration. Compare its request dispatch with your bounded-concurrency implementation and document overload behavior; keep HPA/KEDA docs as primary scaling guidance.
- [ ] Record the upstream URL, commit/tag used, what you adapted, and what you learned. Keep your own implementation and measured evidence.

**Optional extension (only after completing the core lab):** [AKS LLM platform](https://github.com/adminless-io/aks-llm-platform) — community Terraform/KEDA example; review configuration only, do not provision resources.

Review licenses and dependencies; pin upstream versions, inspect scripts before running, and do not provision paid infrastructure automatically. Examples are references, not verified executions in your environment.

## Curated technical reading and course track

Use these selections **within the existing study sessions**, not in addition to the weekly time budget. Estimates are for selected material, not full courses.

1. **Start here:** [Google SRE: Handling Overload](https://sre.google/sre-book/handling-overload/) — capacity, throttling and overload behavior (35 min).
2. **Technical deep dive:** [Google SRE: Service Best Practices](https://sre.google/sre-book/service-best-practices/) — overload and failures (20 min).
3. **Apply:** Translate reading into queue bounds, retry policy and fault-injection tests; assess goodput.

**Optional:** [Google SRE book](https://sre.google/sre-book/table-of-contents/) — Addressing Cascading Failures.

Sources checked for relevance on 10 December 2026. Course access/registration may vary; no paid course is required. Commands and exercises have not been tested on your hardware.

## Optional deeper study

[Google SRE book](https://sre.google/sre-book/table-of-contents/)

## Study log

| Date | What I tried | Evidence | What I learned / blocker |
|---|---|---|---|
| | | | |

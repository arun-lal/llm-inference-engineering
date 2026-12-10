# Week 9 — KServe

[Course home](../../README.md) · [Previous week](../week-08/README.md) · [Next week](../week-10/README.md)

## Goal

Understand what a model-serving control plane adds beyond Helm.

**Prerequisite:** Complete the previous week's core deliverables or explicitly document missing hardware.

## Follow this order — required track

Do not start optional readings until these sessions are complete. Split sessions across days as needed; estimates exclude unexpected setup/debugging.

### Session 1 (45 min)

- [ ] Read [LLMInferenceService overview](https://kserve.github.io/website/docs/model-serving/generative-inference/llmisvc/llmisvc-overview). Distinguish standard InferenceService from LLMInferenceService.
- [ ] Save notes and evidence before moving on.

### Session 2 (60 min)

- [ ] Read [installation guide](https://kserve.github.io/website/docs/admin-guide/kubernetes-deployment-llmisvc). Select a released compatible KServe/Kubernetes/Gateway stack; do not mix next and stable documentation.
- [ ] Save notes and evidence before moving on.

### Session 3 (120 min)

- [ ] Follow the [first LLM tutorial](https://kserve.github.io/website/docs/getting-started/genai-first-llmisvc), starting CPU quickstart if GPU unavailable. Inspect CRDs, events, generated Deployments and routing resources; test endpoint.
- [ ] Save notes and evidence before moving on.

### Session 4 (90 min)

- [ ] Compare custom resource workflow with your Week 4 chart. Change a supported model configuration and watch reconciliation; document rollback path and dependency overhead.
- [ ] Save notes and evidence before moving on.

## Deliverables

- [ ] `kserve-manifest.yaml`
- [ ] `deployment-notes.md`
- [ ] `adr-kserve.md`

## Acceptance checks

- [ ] All four sessions attempted in sequence; any blocked steps explicitly labeled.
- [ ] Commands/configuration, versions, device and results recorded; no invented metrics.
- [ ] Rerun the main exercise from a clean environment or document why it cannot be rerun.
- [ ] Answer the questions below in your own words.
- [ ] Commit deliverables and update the root progress checkbox only after completion.

## Self-test / interview practice

- What is a reconciliation loop?
- What does KServe provision for you?
- When is plain Kubernetes preferable?

## Troubleshooting and constraints

If CRDs or gateway are missing, verify version compatibility and controller logs before changing manifests. Use only public/synthetic data, keep credentials outside Git, and tear down paid resources after testing. Check command flags against the pinned installed version; documentation evolves.

## Hands-on reference repository / playbook

**Primary reference (use during the existing implementation session):** [KServe repository](https://github.com/kserve/kserve) and [LLMInferenceService tutorials](https://kserve.github.io/website/docs/model-serving/generative-inference/llmisvc/tutorials)

- [ ] Use the linked sample manifests from the KServe release matching your cluster. Start with the smallest supported example; inspect CRDs and generated resources before adapting it.
- [ ] Record the upstream URL, commit/tag used, what you adapted, and what you learned. Keep your own implementation and measured evidence.

**Optional extension (only after completing the core lab):** GPT-OSS-20B end-to-end KServe/llm-d guide in the tutorial index — architecture reading only unless hardware permits.

Review licenses and dependencies; pin upstream versions, inspect scripts before running, and do not provision paid infrastructure automatically. Examples are references, not verified executions in your environment.

## Curated technical reading and course track

Use these selections **within the existing study sessions**, not in addition to the weekly time budget. Estimates are for selected material, not full courses.

1. **Start here:** [Red Hat: llm-d Kubernetes-native distributed inferencing](https://developers.redhat.com/articles/2025/05/20/llm-d-kubernetes-native-distributed-inferencing) — architecture overview (25 min).
2. **Technical deep dive:** [Google Cloud: GKE Inference Gateway GA](https://cloud.google.com/blog/products/ai-machine-learning/gke-inference-gateway-and-quickstart-are-ga) — inference-specific routing and deployment concepts (25 min).
3. **Apply:** Contrast gateway/router, KServe control plane and vLLM runtime; proceed with KServe official tutorial already linked.

**Optional:** [llm-d blog](https://llm-d.ai/blog/tags/blog) — select control-plane articles only.

Sources checked for relevance on 10 December 2026. Course access/registration may vary; no paid course is required. Commands and exercises have not been tested on your hardware.

## Optional deeper study

[KServe configuration](https://kserve.github.io/website/docs/model-serving/generative-inference/llmisvc/llmisvc-configuration)

## Study log

| Date | What I tried | Evidence | What I learned / blocker |
|---|---|---|---|
| | | | |

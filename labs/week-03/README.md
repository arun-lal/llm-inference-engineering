# Week 3 — Docker and API serving

[Course home](../../README.md) · [Previous week](../week-02/README.md) · [Next week](../week-04/README.md)

## Goal

Make the service reproducible and safe to consume.

**Prerequisite:** Complete the previous week's core deliverables or explicitly document missing hardware.

## Follow this order — required track

Do not start optional readings until these sessions are complete. Split sessions across days as needed; estimates exclude unexpected setup/debugging.

### Session 1 (45 min)

- [ ] Read [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/) and understand host driver versus container CUDA libraries.
- [ ] Save notes and evidence before moving on.

### Session 2 (45 min)

- [ ] Read [vLLM serving CLI](https://docs.vllm.ai/en/stable/cli/serve/) and inspect supported API parameters, streaming SSE, model IDs and limits.
- [ ] Save notes and evidence before moving on.

### Session 3 (120 min)

- [ ] Pin an official compatible vLLM image tag or digest. Verify docker run --rm --gpus all IMAGE nvidia-smi if image supports it. Build a Compose or shell launch with GPU access, cache volume, localhost port binding, startup limits and secret passed via environment (not tracked).
- [ ] Save notes and evidence before moving on.

### Session 4 (90 min)

- [ ] Write Python smoke tests for /health, /v1/models, chat, streaming completion, invalid model, timeout and server restart. Verify model cache persists and document first versus subsequent startup times.
- [ ] Save notes and evidence before moving on.

## Deliverables

- [ ] `compose.yaml or run.sh`
- [ ] `smoke_test.py`
- [ ] `README notes`

## Acceptance checks

- [ ] All four sessions attempted in sequence; any blocked steps explicitly labeled.
- [ ] Commands/configuration, versions, device and results recorded; no invented metrics.
- [ ] Rerun the main exercise from a clean environment or document why it cannot be rerun.
- [ ] Answer the questions below in your own words.
- [ ] Commit deliverables and update the root progress checkbox only after completion.

## Self-test / interview practice

- What stays on the host?
- How does SSE differ from a single JSON response?
- Why are model downloads a deployment concern?

## Troubleshooting and constraints

If GPU passthrough is unavailable, test API contract using a mock backend; mark it as mock. Use only public/synthetic data, keep credentials outside Git, and tear down paid resources after testing. Check command flags against the pinned installed version; documentation evolves.

## Hands-on reference repository / playbook

**Primary reference (use during the existing implementation session):** [vLLM production stack tutorials](https://github.com/vllm-project/production-stack/blob/main/tutorials/README.md)

- [ ] Read Basic vLLM Configuration and Load Model from Persistent Volume; adapt model/cache settings to your Docker launch, but defer the Helm deployment to Week 4.
- [ ] Record the upstream URL, commit/tag used, what you adapted, and what you learned. Keep your own implementation and measured evidence.

**Optional extension (only after completing the core lab):** [Hands-On LLM Serving and Optimization code](https://github.com/orca3/llm-model-inference) — chapter 3 serving examples.

Review licenses and dependencies; pin upstream versions, inspect scripts before running, and do not provision paid infrastructure automatically. Examples are references, not verified executions in your environment.

## Curated technical reading and course track

Use these selections **within the existing study sessions**, not in addition to the weekly time budget. Estimates are for selected material, not full courses.

1. **Start here:** [Red Hat Get started with vLLM](https://developers.redhat.com/index.php/learn/openshift-ai/get-started-vllm) — serving/API lesson (30–45 min).
2. **Technical deep dive:** [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/) — installation and runtime configuration for your OS (30 min).
3. **Apply:** Turn the example into a pinned container launch and smoke tests.

**Optional:** [vLLM course](https://www.deeplearning.ai/courses/fast-and-efficient-llm-inference-with-vllm) — deployment lesson.

Sources checked for relevance on 10 December 2026. Course access/registration may vary; no paid course is required. Commands and exercises have not been tested on your hardware.

## Optional deeper study

[Docker GPU docs](https://docs.docker.com/engine/containers/resource_constraints/)

## Study log

| Date | What I tried | Evidence | What I learned / blocker |
|---|---|---|---|
| | | | |

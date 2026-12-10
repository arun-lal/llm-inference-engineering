# Week 4 — Kubernetes and GPU scheduling

[Course home](../../README.md) · [Previous week](../week-03/README.md) · [Next week](../week-05/README.md)

## Goal

Deploy a reliable inference workload with explicit resource requirements.

**Prerequisite:** Complete the previous week's core deliverables or explicitly document missing hardware.

## Follow this order — required track

Do not start optional readings until these sessions are complete. Split sessions across days as needed; estimates exclude unexpected setup/debugging.

### Session 1 (60 min)

- [ ] Read [GPU scheduling](https://kubernetes.io/docs/tasks/manage-gpus/scheduling-gpus/) and [GPU Operator](https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/). Understand extended resources, device plugins, node labels and tolerations.
- [ ] Save notes and evidence before moving on.

### Session 2 (60 min)

- [ ] Study [probes](https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/) and [Helm](https://helm.sh/docs/). Design startup vs readiness vs liveness for slow model loading.
- [ ] Save notes and evidence before moving on.

### Session 3 (120 min)

- [ ] Create kind cluster; write mock Deployment and Service; kubectl apply, kubectl get pods, kubectl describe pod, kubectl logs, kubectl port-forward. Package chart with configurable model, image, replica count, resources and cache.
- [ ] Save notes and evidence before moving on.

### Session 4 (120 min)

- [ ] On GPU cluster verify allocatable nvidia.com/gpu; set GPU limits, deploy vLLM, validate readiness and streaming. Run helm lint, helm template, helm upgrade --install and helm rollback after a controlled bad image test.
- [ ] Save notes and evidence before moving on.

## Deliverables

- [ ] `helm/`
- [ ] `manifests/`
- [ ] `deployment-report.md`

## Acceptance checks

- [ ] All four sessions attempted in sequence; any blocked steps explicitly labeled.
- [ ] Commands/configuration, versions, device and results recorded; no invented metrics.
- [ ] Rerun the main exercise from a clean environment or document why it cannot be rerun.
- [ ] Answer the questions below in your own words.
- [ ] Commit deliverables and update the root progress checkbox only after completion.

## Self-test / interview practice

- Why does a GPU pod remain Pending?
- Why should startup probes tolerate model loading?
- What happens during rolling update with only one GPU?

## Troubleshooting and constraints

Do not install GPU Operator into a CPU-only kind cluster expecting GPU support; use mock values. Inspect events and node allocatable. Use only public/synthetic data, keep credentials outside Git, and tear down paid resources after testing. Check command flags against the pinned installed version; documentation evolves.

## Hands-on reference repository / playbook

**Primary reference (use during the existing implementation session):** [Minimal Helm Installation](https://github.com/vllm-project/production-stack/blob/main/tutorials/01-minimal-helm-installation.md)

- [ ] Follow the minimal deployment on compatible GPU infrastructure, then compare chart values and generated manifests with your own chart. Use a mock backend if GPU is unavailable.
- [ ] Record the upstream URL, commit/tag used, what you adapted, and what you learned. Keep your own implementation and measured evidence.

**Optional extension (only after completing the core lab):** [Production stack tutorial index](https://github.com/vllm-project/production-stack/blob/main/tutorials/README.md) — Kubernetes setup and persistent volume guides.

Review licenses and dependencies; pin upstream versions, inspect scripts before running, and do not provision paid infrastructure automatically. Examples are references, not verified executions in your environment.

## Curated technical reading and course track

Use these selections **within the existing study sessions**, not in addition to the weekly time budget. Estimates are for selected material, not full courses.

1. **Start here:** [Learn Kubernetes Basics](https://kubernetes.io/docs/tutorials/kubernetes-basics/) — deploy, expose, scale and update (60 min refresher).
2. **Technical deep dive:** [GPU scheduling](https://kubernetes.io/docs/tasks/manage-gpus/scheduling-gpus/) — extended resources and node selection (20 min).
3. **Apply:** Deploy mock service locally, then adapt Helm to the GPU workload.

**Optional:** [Microsoft Learn: develop and deploy applications on Kubernetes](https://learn.microsoft.com/en-us/training/paths/develop-deploy-applications-kubernetes/).

Sources checked for relevance on 10 December 2026. Course access/registration may vary; no paid course is required. Commands and exercises have not been tested on your hardware.

## Optional deeper study

[Kubernetes Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/)

## Study log

| Date | What I tried | Evidence | What I learned / blocker |
|---|---|---|---|
| | | | |

# Week 11 — AKS, Terraform and CI/CD

[Course home](../../README.md) · [Previous week](../week-10/README.md) · [Next week](../week-12/README.md)

## Goal

Make deployment repeatable and cloud costs explicit.

**Prerequisite:** Complete the previous week's core deliverables or explicitly document missing hardware.

## Follow this order — required track

Do not start optional readings until these sessions are complete. Split sessions across days as needed; estimates exclude unexpected setup/debugging.

### Session 1 (60 min)

- [ ] Read [AKS GPU nodes](https://learn.microsoft.com/azure/aks/gpu-cluster), [Terraform docs](https://developer.hashicorp.com/terraform/docs) and [KAITO](https://github.com/kaito-project/kaito). Check regional quota/pricing; design one small GPU pool plus system pool.
- [ ] Save notes and evidence before moving on.

### Session 2 (60 min)

- [ ] Create Terraform configuration with variables for region, SKU, node count, identity and network. Run terraform fmt -check, init, validate, plan. Review billable resources; do not apply without a budget.
- [ ] Save notes and evidence before moving on.

### Session 3 (120 min)

- [ ] Write GitHub Actions workflow for Python tests, helm lint/template and manifest checks. For Azure deployment use [OIDC authentication](https://learn.microsoft.com/azure/developer/github/connect-from-azure-openid-connect); isolate deployment into manually triggered environment.
- [ ] Save notes and evidence before moving on.

### Session 4 (90 min)

- [ ] If approved budget and quota exist, apply, deploy chart, smoke test via private endpoint or port-forward, collect metrics, roll back and terraform destroy. Verify all resources removed. Otherwise submit plan and local pipeline evidence.
- [ ] Save notes and evidence before moving on.

## Deliverables

- [ ] `infra/`
- [ ] `workflow.yaml`
- [ ] `runbook.md`
- [ ] `cost-estimate.md`

## Acceptance checks

- [ ] All four sessions attempted in sequence; any blocked steps explicitly labeled.
- [ ] Commands/configuration, versions, device and results recorded; no invented metrics.
- [ ] Rerun the main exercise from a clean environment or document why it cannot be rerun.
- [ ] Answer the questions below in your own words.
- [ ] Commit deliverables and update the root progress checkbox only after completion.

## Self-test / interview practice

- Why separate system and GPU pools?
- Why use OIDC instead of static credentials?
- What resources may still cost money after stopping pods?

## Troubleshooting and constraints

Budget alerts do not cap spending. Keep state protected, never commit secrets; do not apply on employer subscriptions. Use only public/synthetic data, keep credentials outside Git, and tear down paid resources after testing. Check command flags against the pinned installed version; documentation evolves.

## Hands-on reference repository / playbook

**Primary:** [Azure Samples AKS Labs — KAITO workshop](https://azure-samples.github.io/aks-labs/docs/ai-workloads-on-aks/kaito-workspace-headlamp/). Compare GPU provisioning and managed monitoring with your Terraform/Helm design; execute only with approved budget. Optional: [Dynamo on AKS](https://github.com/maljazaery/Dynamo_on_AKS), community architecture reference.

- [ ] Record the upstream revision, what you adapted and evidence from your own implementation. Check licenses, dependencies and costs before running examples.

## Curated technical reading and course track

Use these selections **within the existing study sessions**, not in addition to the weekly time budget. Estimates are for selected material, not full courses.

1. **Start here:** [Microsoft Learn: Deploy applications to AKS](https://learn.microsoft.com/en-us/training/modules/deploy-apps-azure-kubernetes-service/) — selected deployment exercises (45 min).
2. **Technical deep dive:** [AKS Terraform quickstart](https://learn.microsoft.com/en-us/azure/aks/learn/quick-kubernetes-deploy-terraform) — configuration and plan (30 min).
3. **Apply:** Adapt sample Terraform and CI to the existing lab; do not apply without explicit budget.

**Optional:** [Microsoft Learn: GitHub Actions CD](https://learn.microsoft.com/en-us/training/modules/github-actions-cd/) and [Deploy and monitor AKS](https://learn.microsoft.com/en-us/training/paths/deploy-monitor-apps-azure-kubernetes-service/).

Sources checked for relevance on 10 December 2026. Course access/registration may vary; no paid course is required. Commands and exercises have not been tested on your hardware.

## Optional deeper study

[Azure pricing calculator](https://azure.microsoft.com/pricing/calculator/)

## Study log

| Date | What I tried | Evidence | What I learned / blocker |
|---|---|---|---|
| | | | |

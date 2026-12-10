# LLM Inference Engineering

A hands-on 12-week roadmap to build, benchmark and operate a production-style LLM inference platform. The goal is to understand inference performance and infrastructure, not simply deploy a model.

**Status:** 0/12 weeks complete. Suggested pace: 5–7 hours/week. Advance when exit criteria are met.

## Target architecture

```mermaid
flowchart TD
  A[API clients / RAG / agents] --> B[Authenticated gateway]
  B --> C[Inference-aware router]
  C --> D[vLLM GPU replicas]
  D --> E[Kubernetes GPU nodes]
  D -. metrics .-> F[Prometheus / Grafana / DCGM]
  G[Helm / Terraform / CI-CD] --> E
```

Start with one model on one GPU. Add complexity only when justified by experiments.

## Progress tracker

- [ ] [Week 1: Inference fundamentals](labs/week-01/README.md)
- [ ] [Week 2: vLLM and benchmarking](labs/week-02/README.md)
- [ ] [Week 3: Docker and API serving](labs/week-03/README.md)
- [ ] [Week 4: Kubernetes and GPU scheduling](labs/week-04/README.md)
- [ ] [Week 5: Observability](labs/week-05/README.md)
- [ ] [Week 6: Reliability and autoscaling](labs/week-06/README.md)
- [ ] [Week 7: Quantization and memory](labs/week-07/README.md)
- [ ] [Week 8: Caching and runtime comparison](labs/week-08/README.md)
- [ ] [Week 9: KServe](labs/week-09/README.md)
- [ ] [Week 10: llm-d and distributed inference](labs/week-10/README.md)
- [ ] [Week 11: Azure AKS and DevOps](labs/week-11/README.md)
- [ ] [Week 12: Capstone](labs/week-12/README.md)

## Prerequisites

- Git, Python, Docker, kubectl, Helm, kind or Minikube.
- Supported NVIDIA GPU for real GPU benchmarks; CPU/mock serving is fine for infrastructure labs.
- Choose a small instruction-tuned open-weight model, e.g. Qwen2.5-0.5B-Instruct, after checking license and hardware requirements.
- Pin runtime versions, container tags and model revisions.
- Set a GPU spending limit; do not commit credentials, private datasets or weights.

## How to study without getting lost

Start with [Week 1](labs/week-01/README.md). Each week has four ordered sessions, time estimates, required readings, exercises, deliverables, self-test questions and optional deeper study. Do the required track first; do not collect more tutorials. Keep a single study log in that week's directory. If blocked by hardware, use the documented fallback and record the limitation. Resume unfinished work before starting another module. Typical pace: 5–7 hours/week, flexible around work.

## Course phases and weekly rhythm

| Phase | Weeks | Focus |
|---|---|---|
| 1 | 1–2 | Inference foundations |
| 2 | 3–4 | Serving infrastructure |
| 3 | 5–6 | Operational engineering |
| 4 | 7–8 | Performance engineering |
| 5 | 9–10 | Distributed inference |
| 6 | 11–12 | Cloud and production engineering |

Suggested rhythm: Tuesday 60 minutes theory; Thursday 60 minutes preparation; Saturday 120 minutes implementation; Sunday 120 minutes experiments and commits. Adjust to the weekly session estimates.

## Curated hands-on repositories

Each weekly README contains a primary reference exercise and optional extension. Use these within the existing sessions, not as a second curriculum.

| Reference | Weeks | Purpose |
|---|---|---|
| [LLMs from Scratch — KV cache](https://github.com/rasbt/LLMs-from-scratch/blob/main/ch04/03_kv-cache/README.md) | 1 | Implement cache |
| [Nano-vLLM](https://github.com/GeeeekExplorer/nano-vllm) | 2, 8 | Read engine internals |
| [vLLM production stack tutorials](https://github.com/vllm-project/production-stack/blob/main/tutorials/README.md) | 3–6, 8, 12 | Deployment and operations reference |
| [LLM Compressor](https://github.com/vllm-project/llm-compressor) | 7 | Quantization |
| [KServe tutorials](https://kserve.github.io/website/docs/model-serving/generative-inference/llmisvc/tutorials) | 9 | Serving manifests |
| [llm-d benchmarking workshop](https://github.com/llm-d/llm-d-benchmark/blob/main/docs/tutorials/kubecon/README.md) | 10 | Distributed benchmarks |
| [Azure AKS Labs](https://azure-samples.github.io/aks-labs/docs/ai-workloads-on-aks/kaito-workspace-headlamp/) | 11 | Azure deployment playbook |

References reviewed December 2026; lab execution is not yet validated. Pin compatible releases and do not blindly run GPU provisioning scripts.

## Curated technical blogs, courses and documentation

The weekly READMEs now include a selected reading/course track with estimated reading time, an application exercise and optional deeper study. These replace or complement existing study sessions; they are not an additional syllabus.

| Week | Recommended source | Focus |
|---|---|---|
| 1 | [Stanford CS336](https://cs336.stanford.edu/) · [NVIDIA inference optimization](https://developer.nvidia.com/blog/mastering-llm-techniques-inference-optimization/) | Inference fundamentals, memory |
| 2 | [DeepLearning.AI vLLM course](https://www.deeplearning.ai/courses/fast-and-efficient-llm-inference-with-vllm) · [Inside vLLM](https://vllm.ai/blog/2025-09-05-anatomy-of-vllm) | Engine internals and benchmarking |
| 3 | [Red Hat vLLM learning path](https://developers.redhat.com/index.php/learn/openshift-ai/get-started-vllm) | Serving and API deployment |
| 4 | [Kubernetes Basics](https://kubernetes.io/docs/tutorials/kubernetes-basics/) | Orchestration |
| 5 | [Prometheus tutorial](https://prometheus.io/docs/prometheus/latest/getting_started/) · [Grafana Fundamentals](https://grafana.com/tutorials/grafana-fundamentals/) | Metrics and dashboards |
| 6 | [Google SRE: Handling Overload](https://sre.google/sre-book/handling-overload/) | Reliability |
| 7 | [vLLM course](https://www.deeplearning.ai/courses/fast-and-efficient-llm-inference-with-vllm) · [GPU MODE](https://github.com/gpu-mode/lectures) (optional) | Quantization and GPU internals |
| 8 | [Google Cloud inference efficient frontier](https://cloud.google.com/blog/topics/developers-practitioners/five-techniques-to-reach-the-efficient-frontier-of-llm-inference) | Caching and performance |
| 9 | [Red Hat llm-d architecture](https://developers.redhat.com/articles/2025/05/20/llm-d-kubernetes-native-distributed-inferencing) | Kubernetes inference architecture |
| 10 | [Red Hat distributed inference patterns](https://developers.redhat.com/articles/2026/06/24/optimizing-distributed-ai-inference-advanced-deployment-patterns) · [llm-d P/D guide](https://llm-d.ai/docs/well-lit-paths/foundations/pd-disaggregation) | Distributed inference |
| 11 | [Microsoft Learn AKS](https://learn.microsoft.com/en-us/training/paths/deploy-monitor-apps-azure-kubernetes-service/) · [Terraform AKS quickstart](https://learn.microsoft.com/en-us/azure/aks/learn/quick-kubernetes-deploy-terraform) | Cloud and DevOps |
| 12 | [Google SRE service best practices](https://sre.google/sre-book/service-best-practices/) | Production review and capstone |

Source relevance reviewed 10 December 2026. Registration, course access, GPU availability and cloud charges vary. No paid course is required; external exercises are not yet executed in your environment.

## Weekly labs

### Week 1 — Inference fundamentals

**Study:** Tokenization, attention, prefill/decode, KV cache, memory bandwidth

- [ ] Read the concepts and official documentation.
- [ ] Implement: Run a small Transformers model; implement token-by-token generation; compare prompt lengths; estimate weights and KV-cache memory.
- [ ] Record commands, versions, measurements, failures and lessons.
- [ ] Commit code and results.

**Exit criterion:** Baseline Python script and explanation of bottlenecks.

**Resource:** https://huggingface.co/docs/transformers/

### Week 2 — vLLM and benchmarking

**Study:** PagedAttention, continuous batching, scheduling, streaming

- [ ] Read the concepts and official documentation.
- [ ] Implement: Launch vLLM on a supported GPU; query OpenAI-compatible endpoints; benchmark concurrency 1, 4, 8, 16 with fixed workloads.
- [ ] Record commands, versions, measurements, failures and lessons.
- [ ] Commit code and results.

**Exit criterion:** Raw benchmark results and baseline report.

**Resource:** https://docs.vllm.ai/

### Week 3 — Docker and API serving

**Study:** GPU containers, model caching, API contracts

- [ ] Read the concepts and official documentation.
- [ ] Implement: Run official vLLM container; mount model cache; test health, streaming, invalid requests, timeouts and shutdown; document reproducible launch.
- [ ] Record commands, versions, measurements, failures and lessons.
- [ ] Commit code and results.

**Exit criterion:** Container launch configuration and smoke tests.

**Resource:** https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/

### Week 4 — Kubernetes and GPU scheduling

**Study:** Deployments, Services, probes, GPU requests, taints, Helm

- [ ] Read the concepts and official documentation.
- [ ] Implement: Practice on kind with a mock backend; on GPU cluster configure device plugin/operator, deploy vLLM with startup/readiness probes and cache; test Helm rollback.
- [ ] Record commands, versions, measurements, failures and lessons.
- [ ] Commit code and results.

**Exit criterion:** Helm deployment and successful API test.

**Resource:** https://kubernetes.io/docs/tasks/manage-gpus/scheduling-gpus/

### Week 5 — Observability

**Study:** Prometheus, Grafana, DCGM, SLOs

- [ ] Read the concepts and official documentation.
- [ ] Implement: Scrape vLLM and GPU metrics; build dashboards for TTFT, TPOT, throughput, queue depth, VRAM and utilization; correlate with load.
- [ ] Record commands, versions, measurements, failures and lessons.
- [ ] Commit code and results.

**Exit criterion:** Dashboard JSON, screenshots and bottleneck analysis.

**Resource:** https://docs.nvidia.com/datacenter/cloud-native/gpu-telemetry/latest/dcgm-exporter.html

### Week 6 — Reliability and autoscaling

**Study:** Backpressure, retries, HPA/KEDA, node scaling

- [ ] Read the concepts and official documentation.
- [ ] Implement: Test burst traffic, pod loss, cancellation and overload; configure bounded concurrency; measure recovery and cold starts; try queue-based scaling.
- [ ] Record commands, versions, measurements, failures and lessons.
- [ ] Commit code and results.

**Exit criterion:** Load/failure report and capacity limits.

**Resource:** https://keda.sh/docs/

### Week 7 — Quantization and memory

**Study:** BF16/FP16, AWQ/GPTQ, context length, quality

- [ ] Read the concepts and official documentation.
- [ ] Implement: Compare supported precision and quantized checkpoints under identical workload; sweep context/concurrency; test quality with fixed evaluation set.
- [ ] Record commands, versions, measurements, failures and lessons.
- [ ] Commit code and results.

**Exit criterion:** Quality-memory-latency trade-off report.

**Resource:** https://docs.vllm.ai/

### Week 8 — Caching and runtime comparison

**Study:** Prefix caching, scheduling, SGLang

- [ ] Read the concepts and official documentation.
- [ ] Implement: Compare shared vs unique prompts, cold vs warm cache and scheduler settings; benchmark vLLM versus SGLang with matched hardware/model/precision.
- [ ] Record commands, versions, measurements, failures and lessons.
- [ ] Commit code and results.

**Exit criterion:** Controlled comparison and recommendations.

**Resource:** https://github.com/sgl-project/sglang

### Week 9 — KServe

**Study:** Model-serving control plane, LLMInferenceService

- [ ] Read the concepts and official documentation.
- [ ] Implement: Check version compatibility; deploy a supported model service; test discovery, readiness and rollout; compare with direct Helm.
- [ ] Record commands, versions, measurements, failures and lessons.
- [ ] Commit code and results.

**Exit criterion:** Deployment and architecture decision record.

**Resource:** https://kserve.github.io/website/

### Week 10 — llm-d and distributed inference

**Study:** Tensor/pipeline parallelism, cache-aware routing, prefill/decode disaggregation

- [ ] Read the concepts and official documentation.
- [ ] Implement: Study llm-d; if budget permits, deploy multiple GPU replicas and compare routing under shared-prefix workload; examine NCCL and interconnect. Otherwise document architecture/simulation explicitly.
- [ ] Record commands, versions, measurements, failures and lessons.
- [ ] Commit code and results.

**Exit criterion:** Distributed experiment or clearly labeled architecture study.

**Resource:** https://github.com/llm-d/llm-d

### Week 11 — Azure AKS and DevOps

**Study:** Terraform, GPU pools, GitHub Actions, OIDC

- [ ] Read the concepts and official documentation.
- [ ] Implement: Check quota and cost; provision smallest viable cluster; automate lint, tests and Helm rendering; deploy authenticated endpoint; test rollback and teardown.
- [ ] Record commands, versions, measurements, failures and lessons.
- [ ] Commit code and results.

**Exit criterion:** Infrastructure code and CI/CD workflow.

**Resource:** https://learn.microsoft.com/azure/aks/gpu-cluster

### Week 12 — Capstone

**Study:** End-to-end production-style inference platform

- [ ] Read the concepts and official documentation.
- [ ] Implement: Integrate gateway, vLLM, Kubernetes, observability and benchmark tooling; rerun baseline and optimized variants; publish architecture, quickstart, demo, runbook and limitations.
- [ ] Record commands, versions, measurements, failures and lessons.
- [ ] Commit code and results.

**Exit criterion:** Reproducible project and engineering case study.

**Resource:** https://github.com/vllm-project/production-stack

## Benchmark protocol

Record GPU model/count, VRAM, driver/CUDA, runtime and model revisions, dtype, context length, cache state, request arrival pattern, prompt/output length, concurrency, repetitions and failures. Warm up before measurement; repeat at least three times where practical. Compare equivalent workloads and retain raw data.

| Metric | Meaning |
|---|---|
| TTFT | Time to first generated token |
| TPOT | Time per output token after first token |
| ITL | Inter-token latency |
| E2E p95/p99 | Tail request latency |
| Throughput | Aggregate output tokens/s; report input separately |
| Goodput | Successful requests/s meeting SLOs |
| GPU utilization / VRAM | Hardware activity and memory pressure |
| Cost per million output tokens | Hourly cost × 1,000,000 / (3600 × sustained output tokens/s) |

## Repository structure (populate during labs)

```text
README.md
labs/week-01/ ... week-12/
serving/
helm/
observability/
benchmarks/
distributed/
infra/
reports/
.github/workflows/
```

## Learning workflow

Read → predict → implement → measure → explain → commit. Record architecture decisions and mark tasks complete only when evidence exists. No implementation or benchmark is claimed complete yet.

## Cost and security guardrails

Use local CPU Kubernetes for infrastructure exercises and short-lived rented GPUs for real performance tests. Check pricing and quota before provisioning; budget alerts are not hard spending caps. Shut down and delete billable resources after experiments. Use authenticated private endpoints, synthetic/public prompts and no sensitive logs.

## Additional resources

- [Inside vLLM](https://vllm.ai/blog/2025-09-05-anatomy-of-vllm)
- [PagedAttention paper](https://arxiv.org/abs/2309.06180)
- [vLLM benchmarks](https://docs.vllm.ai/en/latest/benchmarking/cli/)
- [NVIDIA GPU Operator](https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/)
- [Gateway API Inference Extension](https://github.com/kubernetes-sigs/gateway-api-inference-extension)
- [KAITO](https://github.com/kaito-project/kaito)

## Portfolio outcome

A reproducible inference platform, measured latency/throughput/cost trade-offs, GPU monitoring, deployment automation and a technical case study. This is a learning project, not a claim of production readiness.

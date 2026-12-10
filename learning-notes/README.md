# LLM Inference Engineering — Visual Learning Notes

Companion to the [12-week roadmap](../README.md). These are study notes, not completed lab results. All numerical examples are illustrative unless stated otherwise.

## 1. Text to tokens to hidden states

```mermaid
flowchart TD
 A["Why is the sky blue?"] --> B["Tokenizer: token IDs [B,S]"]
 B --> C["Embedding lookup: [B,S,D]"]
 C --> D["Transformer blocks × L"]
 D --> E["Final normalization + last hidden state"]
 E --> F["LM head: vocabulary logits"]
 F --> G["Sampling / greedy selection"]
 G --> H["Detokenize and stream"]
 G --> I["Append token and reuse KV cache"]
 I --> D
```

A tokenizer maps text pieces to integer IDs using a fixed vocabulary. Pieces need not be whole words. IDs are indices, not semantic magnitudes. Chat templates add role/control tokens before tokenization.

For a toy prompt of six tokens and hidden width 4096, embedding lookup changes [1,6] into [1,6,4096]. A vocabulary of 128,000 needs an embedding matrix of shape [128000,4096]. The same token starts with the same learned vector; context changes its later hidden states. Think of "bank" in a river versus a financial context. Unlike pooled sentence embeddings in RAG, these are per-token hidden vectors.

Position matters: "dog bites man" differs from "man bites dog". RoPE rotates query and key coordinate pairs according to position, encoding relative offsets in dot products. It is applied inside attention, not necessarily added to the embedding.

## 2. Inside a Transformer block

```mermaid
flowchart TD
 X[Hidden states] --> N[RMSNorm]
 N --> A[Multi-head causal self-attention]
 A --> R[Residual addition]
 X --> R
 R --> N2[RMSNorm]
 N2 --> M[Feed-forward / gated MLP]
 M --> R2[Residual addition]
 R --> R2
 R2 --> Y[Next layer]
```

This is a common pre-norm design, not a universal architecture. Attention exchanges information across positions; the MLP transforms each position independently. Residual paths preserve information. A typical gated SwiGLU MLP uses two input projections, an elementwise gate and an output projection.

### Q, K, V

For hidden states X, Q=XWQ, K=XWK, V=XWV. Query describes what to match, key what can be matched, value what information is returned. These are learned projections, not literal words or explicit search queries.

$$
A=\operatorname{softmax}(QK^T/\sqrt{d_h}+M),\qquad O=AV
$$

The causal mask M is zero for allowed positions and negative infinity for future positions. Softmax operates over keys for each query. Example allowed positions:

| Query / key | Why | is | the | sky | blue | ? |
|---|---|---|---|---|---|---|
| Why | ✓ | | | | | |
| is | ✓ | ✓ | | | | |
| the | ✓ | ✓ | ✓ | | | |
| sky | ✓ | ✓ | ✓ | ✓ | | |
| blue | ✓ | ✓ | ✓ | ✓ | ✓ | |
| ? | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |

For the query "blue", illustrative scaled scores [0.3,0.5,0.7,3.8,2.1] give softmax weights approximately [2.4%,2.9%,3.6%,77.0%,14.1%]. Multiply each value vector by its weight and sum. Real weights differ across layers and heads; attention is not a definitive explanation of model reasoning.

Multi-head attention uses multiple projections. At width 4096 with 32 query heads, head width is typically 128. Concatenate head outputs and apply an output projection. MHA uses one KV head per query head; GQA shares KV heads among groups; MQA shares a single KV head. GQA/MQA reduce KV memory.

## 3. LM head and output selection

After L blocks, the final hidden tensor remains [B,S,D]. The last prompt position predicts the first response token. The LM head projects [B,D] to [B,Vocab], producing logits. It may share embedding weights.

$$
p_i=\frac{\exp(z_i/T)}{\sum_j\exp(z_j/T)}
$$

Greedy selects the highest logit. Temperature controls distribution sharpness; lower is more concentrated. Top-k keeps k highest candidates. Top-p keeps the smallest sorted prefix whose cumulative probability reaches p. Sampling draws from the renormalized remaining distribution. Implementations can vary in filtering order. Temperature zero is generally handled as greedy, not division by zero.

Example logits: The 8.2, Sunlight 7.1, It 6.5, Because 6.0, Blue 4.2, Banana -2.1. A toy six-token distribution is not the full model vocabulary.

Autoregressive generation: prompt → The → sky → appears → blue … until EOS, stop condition or length limit. A real tokenizer may split these pieces differently.

## 4. Prefill, decode and KV caching

```mermaid
flowchart LR
 P[All prompt tokens] --> F[Prefill: parallel causal forward]
 F --> C[(Per-layer K and V)]
 F --> T[First generated token]
 T --> D[Decode: newest token Q K V]
 C --> D
 D --> C
 D --> T
```

Prefill processes prompt positions in parallel and produces logits for the first output. Decode feeds the most recently selected token, computes its new Q/K/V at each layer, and attends to cached K/V plus its own. Earlier queries are unnecessary: earlier outputs have already been computed. Earlier hidden states do not change under causal attention when tokens are appended. Cache entries are per layer; they are not model weights or an answer database.

Without caching a naive forward recomputes the growing prefix. With caching the new query still attends to the entire allowed prefix, so attention work per decode step grows with context length for full attention.

Raw KV bytes for full attention = 2 × layers × batch × cached length × KV heads × head dimension × bytes per element. Example: 32 layers, 8 KV heads, head dimension 128, BF16, batch 1, 8192 tokens = 1 GiB. With 32 KV heads = 4 GiB. This excludes weights, activations, allocation overhead and quantization metadata. For variable lengths use total cached token count rather than B×S.

```python
# Conceptual generation loop; actual APIs require positions/masks.
logits, cache = model.forward(prompt_ids, use_cache=True)
for _ in range(max_new_tokens):
    token = sample(logits[:, -1, :])
    if token == eos_id:
        break
    stream(token)
    logits, cache = model.forward(token, past_key_values=cache, use_cache=True)
```

Prefill is often compute-intensive; decode is often bandwidth-bound, especially at low batch sizes. Measure rather than assume. TTFT includes queueing and prefill; TPOT measures average time per subsequent output token; ITL measures individual gaps.

## 5. Three architecture families

| Architecture | Attention | Typical examples | Tasks |
|---|---|---|---|
| Encoder-only | Bidirectional self-attention | BERT, RoBERTa, SBERT | Embeddings, classification, reranking |
| Encoder-decoder | Encoder bidirectional, decoder causal, cross-attention | T5, BART, Whisper, TrOCR | Translation, summarization, speech, OCR |
| Decoder-only | Causal self-attention | GPT-style, Llama, Mistral | General-purpose generation |

```mermaid
flowchart LR
 subgraph Encoder-only
 A[Text] --> B[Encoder] --> C[Representations / task head]
 end
 subgraph Encoder-decoder
 D[Source] --> E[Encoder] --> F[Decoder cross-attention]
 G[Previous target tokens] --> F --> H[Next target token]
 end
 subgraph Decoder-only
 I[Prompt + generated prefix] --> J[Decoder stack] --> K[Next token]
 end
```

In cross-attention, Q is projected from decoder states, K/V from encoder states. Each target query can see all unmasked source positions. For translation, encode "The sky is blue", then decode "Der Himmel ist blau". TrOCR uses image patches in a vision encoder and a text decoder; Whisper uses audio features. A standard encoder-decoder can cache fixed source cross-attention K/V as well as growing target self-attention K/V.

RAG typically uses an embedding model → vector retrieval → optional reranker → generative decoder-only model. Embedding architecture varies by model.

## 6. Why decoder-only became attractive

- **Uniform stack:** no distinct encoder or cross-attention subsystem; prompt and continuation share parameters. This simplifies architectural and serving interfaces, not necessarily parameter count or FLOPs.
- **Raw-text training:** next-token targets come from shifting text by one position. No task labels or corruption scheme required. Encoder-decoder models can also learn self-supervised objectives (T5 span corruption).
- **Dense supervision:** predictions for all eligible positions can be computed in parallel with a causal mask and teacher forcing. Both architectures can train in parallel; only inference is sequential by default.
- **Unified tasks:** translation, classification, code and answers become continuations. Instruction following and tool calling generally require post-training and runtime orchestration.
- **In-context learning:** examples in a prompt can adapt behavior without updating weights. Not exclusive to decoder-only.
- **Append-only chat:** system, user, assistant, tool calls and results become one templated sequence.
- **Prefix cache reuse:** if exact token prefix, positions, model and cache configuration match, previous states remain valid. A bidirectional encoder generally needs re-encoding when source tokens are appended. With a fixed source, encoder-decoder caching works well.
- **Ecosystem:** common inference engines and distributed GPU kernels are extensively optimized for decoder-only workloads; this is partly an adoption advantage rather than an inherent theorem.

Training objective:

$$
P(x_{1:n})=\prod_{t=1}^nP(x_t\mid x_{<t}),\qquad
\mathcal L=-\sum_t\log P(x_t\mid x_{<t})
$$

Teacher forcing example: input [The, sky, is, blue] → targets [sky, is, blue, because] in one training forward pass. During inference only the next sampled token is available.

Few-shot example: "Incorrect invoice → Billing; cannot reset password → Account; charged twice →" predicts Billing. No gradient updates occur.

### Computational trade-offs

For S source tokens and T target positions, count allowed query-key pairs per attention head: encoder S² per layer, decoder self-attention T(T+1)/2 per layer, cross-attention ST per decoder layer. Decoder-only full sequence uses (S+T)(S+T+1)/2 per layer. These simplified counts omit exact boundary shifts and all MLP, projection, memory and hardware costs. Equal layer counts do not imply equal parameters. A 16+16 encoder-decoder only executes 16 decoder layers during generation, while a 32-layer decoder-only executes all 32. Neither is universally faster. Fixed-source tasks and different modalities can favor encoder-decoder designs.

## 7. Production optimization map

| Technique | Purpose |
|---|---|
| FlashAttention | Tiled exact attention, less intermediate memory traffic |
| PagedAttention | Block-based KV allocation, less fragmentation |
| Continuous batching | Admit/finish requests dynamically |
| Prefix caching | Reuse exact shared prompt KV states |
| GQA/MQA | Fewer KV heads |
| Quantization | Lower weight/cache precision, memory and potentially latency |
| Speculative decoding | Propose multiple tokens and verify with target model |
| Chunked prefill | Schedule prompt chunks alongside decoding |
| Tensor parallelism | Split within layers |
| Pipeline parallelism | Split layer groups |
| CUDA Graphs | Reduce repeated kernel launch overhead |

## 8. Revision and practical labs

Open the [interactive companion](interactive.html) locally in a browser after downloading it. It is a standalone HTML file with no external dependencies. GitHub's file viewer does not execute its JavaScript.

Suggested exercises: print actual tokenizer IDs, inspect tensor shapes, implement causal attention in PyTorch, compare cached and uncached logits within numerical tolerance, measure TTFT/TPOT and VRAM across context lengths, and compare measured KV size against formula. Use the existing [Week 1 lab](../labs/week-01/README.md).

Self-test: Why cache K/V rather than Q? Why can a causal prefix be reused? Why is training parallel? What changes in cross-attention? Why are decoder-only models not always faster?

## References

- [Attention Is All You Need](https://arxiv.org/abs/1706.03762)
- [BERT](https://arxiv.org/abs/1810.04805)
- [T5](https://arxiv.org/abs/1910.10683)
- [GPT-3 / few-shot learning](https://arxiv.org/abs/2005.14165)
- [RoFormer / RoPE](https://arxiv.org/abs/2104.09864)
- [GQA](https://arxiv.org/abs/2305.13245)
- [FlashAttention](https://arxiv.org/abs/2205.14135)
- [PagedAttention](https://arxiv.org/abs/2309.06180)
- [TrOCR](https://arxiv.org/abs/2109.10282)
- [Whisper](https://arxiv.org/abs/2212.04356)
- [The Illustrated Transformer](https://jalammar.github.io/illustrated-transformer/)
- [Stanford CS336](https://cs336.stanford.edu/)
- [Hugging Face Transformers](https://huggingface.co/docs/transformers/)
- [vLLM documentation](https://docs.vllm.ai/)

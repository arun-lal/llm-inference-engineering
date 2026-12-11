We know how an LLM predicts and selects the next token. But how does it know that its answer is complete? There are three common mechanisms for stopping generation.

## End-of-sequence (EOS) token

An EOS token is a special token in the model's vocabulary that marks the end of a sequence. The model learns during training when it is appropriate to predict it.

<!--WIDGET:eos-->

The EOS token itself is normally not shown to the user. It signals the inference engine to end generation. Its representation and token ID vary between models, and chat models can also use dedicated end-of-turn tokens.

## Maximum output tokens

Sometimes the model doesn't produce EOS soon enough, so we impose a hard limit. With `max_new_tokens = 5`, the engine generates at most five additional tokens, even if the answer is incomplete.

<!--WIDGET:budget-->

This is why LLM responses sometimes end in the middle of a sentence.

| Parameter | Meaning |
|---|---|
| `max_new_tokens` | Maximum number of additional generated tokens |
| Context window | Maximum supported sequence length, including input and generated tokens |

A large context window doesn't mean the model will generate a long answer.

## Stop sequences

We can also tell the inference engine to stop when a particular text sequence appears in the generated output. Imagine generating a structured answer with the stop sequence `END`:

<!--FIG:stopseq-->

Unlike EOS, a stop sequence is usually configured by the application. It may span several tokens, so the engine has to detect it across generation steps. Whether the matched text is returned depends on the implementation.

## How the engine makes the decision

<!--FIG:stopflow-->

A simplified Python example:

```python
generated = []

for _ in range(max_new_tokens):
    logits = model_forward(prompt_tokens + generated)
    next_token = sample(logits)

    if next_token == eos_token_id:
        break

    generated.append(next_token)

    if stop_sequence in decode(generated):
        break
```

This pseudocode shows the control flow without execution optimizations such as KV caching. Removing the stop sequence from the returned text would be handled separately.

## Why this matters in production

In RAG and agentic applications, stopping criteria help you control:

- Response length and inference costs.
- Latency and resource consumption.
- Whether an answer has been truncated.
- Boundaries of generated text in custom protocols.

Structured outputs still need proper schema validation; stopping criteria alone cannot guarantee valid JSON.

> **Remember.** The model predicts tokens, but the inference engine runs the generation loop and decides when to end it. Next: the complete generation loop.

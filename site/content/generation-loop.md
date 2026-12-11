We have studied every component on its own. Now let's connect them and see how they work together inside an inference engine.

## The complete picture

<!--FIG:genloop-->

This entire prediction and selection process repeats for every new token. The transformer predicts the logits. The inference engine controls how those logits are processed, how a token is selected and when generation ends.

## A mini inference engine

Let's simulate a small language model with five possible tokens. Set the decoding parameters, then generate the answer one token at a time. The logits are illustrative and the decoding calculations are real; it is not a trained model.

<!--WIDGET:engine-->

Try these experiments:

- Set temperature to zero and observe greedy decoding.
- Raise the temperature and set Top-P to 1.0 to allow less likely tokens.
- Set the token budget to 1 to observe early termination.
- Generate until EOS appears.

Notice how the next-token logits change as tokens are appended to the context.

## The entire loop in Python

```python
generated = []

for _ in range(max_new_tokens):

    # 1. Forward pass
    logits = model_forward(prompt_tokens + generated)

    # 2. Apply token penalties
    logits = apply_penalties(logits, generated)

    # 3. Select the next token
    if temperature == 0:
        next_token = np.argmax(logits)

    else:
        logits = logits / temperature
        logits = top_k_filter(logits, k)
        probs = softmax(logits)
        probs = top_p_filter_and_normalize(probs, p)

        next_token = np.random.choice(
            len(probs),
            p=probs
        )

    # 4. Check EOS
    if next_token == eos_token_id:
        break

    # 5. Append the selected token
    generated.append(next_token)

    # 6. Check external stop sequence
    if stop_sequence and stop_sequence in decode(generated):
        break

# 7. Convert token IDs into text
output = decode(generated)
```

This is conceptual pseudocode. A production implementation also handles stop-sequence removal, context limits, streaming, batching, request cancellation and KV caching.

## Module 1 cheat sheet

| Component | Purpose |
|---|---|
| Autoregression | Generates one token at a time |
| Logits | Raw model predictions |
| Softmax | Converts logits into probabilities |
| Greedy decoding | Selects the highest-scoring token |
| Temperature | Controls distribution sharpness |
| Top-K | Limits the number of candidates |
| Top-P | Limits candidates by cumulative probability |
| Token penalties | Adjust scores of previously seen tokens |
| EOS and stopping criteria | Determine when generation ends |

One fundamental distinction to keep for the rest of the course:

| | The language model | The inference engine |
|---|---|---|
| Does | Calculates what could come next | Manages execution, selection and termination |
| Is | A neural network | A runtime system |

> **Module 1 complete.** Next module: Transformer internals, starting with tokenization and how input text becomes numerical representations.

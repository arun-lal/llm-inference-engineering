Temperature is a parameter that controls how concentrated or spread out the next-token probability distribution is.

- **Low temperature:** the model strongly favors high-scoring tokens.
- **High temperature:** lower-scoring tokens get a greater chance of being selected.

## Build your intuition

<!--WIDGET:temperature-->

Try changing the temperature from **0.1 to 2.0.** Notice something important: the original logits stay the same. Only the way they are converted into probabilities changes.

## What happens mathematically?

Remember the softmax formula? We simply introduce a new variable, $T$:

$$P_i = \frac{e^{z_i/T}}{\sum_{j=1}^{N} e^{z_j/T}}$$

| Notation | Meaning |
|---|---|
| $P_i$ | Probability of token $i$ |
| $z_i$ | Original logit of token $i$ |
| $T$ | Temperature |
| $z_i/T$ | Logit divided by temperature |
| $\sum$ | Add all the calculated exponential values |

In simple words: **divide every logit by the temperature before applying softmax.**

<!--FIG:tempcompare-->

## Python implementation

```python
import numpy as np

logits = np.array([3, 2, 1, 0])
temperature = 0.5

scaled_logits = logits / temperature

exp_values = np.exp(scaled_logits - scaled_logits.max())
probabilities = exp_values / exp_values.sum()
```

That's essentially what temperature scaling does. Temperature zero is handled separately as greedy decoding rather than literally dividing by zero.

## Why it matters for RAG applications

| Use case | Starting temperature |
|---|---|
| Structured data extraction | 0–0.2 |
| Factual RAG answers | 0–0.3 |
| Conversational assistant | 0.5–0.8 |
| Creative brainstorming | 0.8–1.2 |

These are illustrative starting points, not universal rules.

**Important:** lower temperature does not guarantee factual accuracy or eliminate hallucinations. It makes token selection more predictable, not necessarily more correct.

> **Pause.** With temperature, even a very unlikely token keeps a small chance of being selected. What if we want to **exclude unlikely tokens completely** before sampling? That is where Top-K sampling comes in.

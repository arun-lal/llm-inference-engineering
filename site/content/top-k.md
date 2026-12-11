Temperature changes the probability distribution, but even extremely unlikely tokens keep a chance of being selected.

**Top-K sampling restricts sampling to the K highest-scoring tokens.** All other tokens are excluded.

## Build your intuition

Consider a simplified vocabulary with six possible next tokens.

<!--WIDGET:topk-->

Notice what happens when you change K:

- **K = 1:** only Berlin remains. This is equivalent to greedy decoding.
- **K = 3:** only Berlin, Munich and Frankfurt can be selected.
- **K = 6:** all six tokens remain eligible.

## Why do we normalize again?

Suppose K = 3. The retained probabilities add up to only 87%: $50 + 25 + 12 = 87$.

But for random sampling, the probability distribution must add up to 100%. So we divide each retained probability by the total retained probability.

| Token | Original | Recalculated |
|---|---|---|
| Berlin | 50% | 50 ÷ 87 = 57.47% |
| Munich | 25% | 25 ÷ 87 = 28.74% |
| Frankfurt | 12% | 12 ÷ 87 = 13.79% |
| Others | 13% | 0% |
| **Total** | **100%** | **100%** |

This process is called **renormalization**. In practice, an inference engine can also mask excluded logits with negative infinity and then apply softmax.

## Python implementation

```python
import numpy as np

tokens = np.array([
    "Berlin", "Munich", "Frankfurt",
    "Hamburg", "London", "Paris"
])

probs = np.array([0.50, 0.25, 0.12, 0.07, 0.04, 0.02])

k = 3

# Find indices of the K highest probabilities
indices = np.argsort(probs)[-k:]

# Keep only the selected probabilities
top_probs = probs[indices]

# Renormalize
top_probs = top_probs / top_probs.sum()

# Sample from the remaining tokens
token = np.random.choice(tokens[indices], p=top_probs)
```

## Where does Top-K fit in the inference pipeline?

<!--FIG:topkpipe-->

**The key difference:** temperature reshapes the distribution, whereas Top-K restricts which tokens are eligible for selection.

> **Pause.** Top-K has an interesting limitation: it always keeps a fixed number of tokens, however confident the model is. That's the problem Top-P sampling addresses.

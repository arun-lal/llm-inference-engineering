Top-K always keeps a **fixed number of tokens**, whatever their probabilities.

Top-P takes a different approach. It keeps the smallest group of highest-probability tokens whose combined probability reaches a given threshold. It is also called **nucleus sampling**.

## Build your intuition

Suppose we set `top_p = 0.8`. We sort the tokens by probability and keep adding them until their cumulative probability reaches at least 80%.

<!--WIDGET:topp-->

With Top-P = 0.8, we actually keep 87% of the original probability mass. That's because the token that crosses the 80% threshold is included whole.

## Why is Top-P adaptive?

This is the most important difference from Top-K.

<!--FIG:topp-adaptive-->

The same Top-P setting can keep a different number of tokens at every generation step.

## Mathematical notation

$$\sum_{i=1}^{k} p_i \ge P$$

| Symbol | Meaning |
|---|---|
| $p_i$ | Probability of the token ranked at position $i$ |
| $\sum$ | Add the probabilities together |
| $k$ | Number of retained tokens |
| $P$ | Top-P threshold |
| $\ge$ | Greater than or equal to |

In plain English: **keep adding the highest probabilities until their sum reaches or exceeds the threshold**, and choose the smallest possible $k$.

## Python implementation

```python
import numpy as np

tokens = np.array([
    "Berlin", "Munich", "Frankfurt",
    "Hamburg", "London", "Paris"
])

probs = np.array([0.50, 0.25, 0.12, 0.07, 0.04, 0.02])
top_p = 0.8

# Sort by probability, highest first
indices = np.argsort(-probs)
sorted_probs = probs[indices]

# Calculate cumulative probabilities
cumulative = np.cumsum(sorted_probs)
# [0.50, 0.75, 0.87, 0.94, 0.98, 1.00]

# Find where we reach the threshold
k = np.searchsorted(cumulative, top_p) + 1

# Retain and renormalize
selected = indices[:k]
filtered_probs = probs[selected]
filtered_probs /= filtered_probs.sum()

# Sample the token
token = np.random.choice(
    tokens[selected],
    p=filtered_probs
)
```

## Remember the distinction

| Parameter | What it controls |
|---|---|
| Temperature | Shape of the probability distribution |
| Top-K | Maximum number of eligible tokens |
| Top-P | Cumulative probability mass of eligible tokens |

> **Pause.** We now understand the main parameters that control how an LLM selects its next token.

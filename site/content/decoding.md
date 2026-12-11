We now know how an LLM produces a probability distribution over its vocabulary. But how does it actually **choose the next token?** There are two fundamental approaches.

## Greedy decoding

Always select the token with the highest probability.

<!--FIG:greedy-->

Mathematically, we write this as:

$$t = \arg\max_i P_i$$

- $P_i$: probability of token number $i$.
- **arg max:** find the index with the highest value.
- $t$: index of the selected token.

In Python:

```python
import numpy as np

probabilities = [0.70, 0.15, 0.10, 0.05]

token_id = np.argmax(probabilities)
# 0 → Berlin
```

## Random sampling

Instead of always selecting the highest-probability token, we randomly select a token according to its probability. Think of it as a weighted lottery.

<!--WIDGET:sampling-->

Sample several times. Berlin appears most often, but other tokens can be selected too.

In Python:

```python
import numpy as np

tokens = ["Berlin", "Munich", "Frankfurt", "Hamburg"]
probabilities = [0.70, 0.15, 0.10, 0.05]

token = np.random.choice(tokens, p=probabilities)
```

## Why does this matter?

| Greedy decoding | Random sampling |
|---|---|
| Always picks the highest score | Samples based on probabilities |
| More predictable | More diverse |
| Can become repetitive | Can select less likely tokens |

This is one reason why an LLM can generate different answers to the exact same prompt.

> **Pause.** Can we control how random this sampling is? That is precisely what the temperature parameter does, the next lesson.

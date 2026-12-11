In the previous lesson, we learned that an LLM generates one token at a time.

But how does it know that **Berlin** is more likely than **Munich**?

## Logits: a raw score for every token

When the input passes through the transformer, the model produces a numerical score for every token in its vocabulary. These raw scores are called **logits**.

<!--FIG:logits-->

Notice that logits can be positive or negative. They are **not probabilities yet.**

## Converting logits into probabilities

We apply a mathematical function called **softmax**:

$$P_i = \frac{e^{z_i}}{\sum_{j} e^{z_j}}$$

where $z_i$ is the logit of a particular token. Try changing the logits below and watch how the probabilities respond.

<!--WIDGET:softmax-->

Remember the distinction:

- **Logits:** raw scores produced by the model.
- **Softmax:** converts those scores into a probability distribution.
- **Probabilities:** the relative likelihood of each next token.

> **Pause.** If Berlin has the highest probability, does the LLM always select Berlin? That is where decoding and token sampling come in.

## Study interlude: reading the notation

Whenever we meet a formula, we'll explain what each symbol means, how to read it in plain English, how to calculate it with actual numbers, and how to implement it in Python. Let's revisit softmax before moving on.

$$P_i = \frac{e^{z_i}}{\sum_{j=1}^{N} e^{z_j}}$$

| Symbol | Meaning |
|---|---|
| $P_i$ | Probability of token number $i$ |
| $z_i$ | Logit of token number $i$ |
| $e$ | A mathematical constant ≈ 2.718 |
| $\sum$ | Sigma: add everything together |
| $j$ | Index used to iterate through tokens |
| $N$ | Total number of tokens in the vocabulary |

## Let's calculate it

Suppose our vocabulary has only three tokens: Berlin, Munich and London, with logits 3, 2 and 1.

**Step 1: exponentiate each logit and add them up.** $20.09 + 7.39 + 2.72 \approx 30.20$

**Step 2: divide each value by the total.**

<!--FIG:softmaxcalc-->

## The same formula in Python

```python
import numpy as np

logits = np.array([3, 2, 1])

exp_values = np.exp(logits)
probabilities = exp_values / np.sum(exp_values)

print(probabilities)
# [0.6652, 0.2447, 0.0900]
```

The intimidating notation translates into just two lines of Python. We'll use this approach throughout: intuition, then notation, then a numerical example, then code.

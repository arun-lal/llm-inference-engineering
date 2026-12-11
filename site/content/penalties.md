So far, temperature, Top-K and Top-P have reshaped the distribution of possible next tokens. But what if the LLM keeps repeating itself? Consider an LLM generating:

*AI is transforming industries. AI is transforming businesses. AI is transforming society.*

Although grammatically correct, the output becomes repetitive. We can influence this by adjusting the logits of tokens that have already appeared in the context the penalty looks at.

## Frequency penalty

The more often a token has appeared, the more its logit is reduced.

<!--WIDGET:frequency-->

Increase the penalty and watch the probability of **AI** fall, because it has appeared four times.

$$z'_i = z_i - \alpha_f \, c_i$$

| Symbol | Meaning |
|---|---|
| $z_i$ | Original logit |
| $z'_i$ | Adjusted logit |
| $\alpha_f$ | Frequency penalty strength |
| $c_i$ | Number of times the token appeared |

For AI, with a penalty of 0.5: $4.0 - (0.5 \times 4) = 2.0$. We simply subtract the penalty multiplied by the number of occurrences.

## Presence penalty

Presence penalty doesn't care how many times a token appeared, only whether it has appeared before.

$$z'_i = z_i - \alpha_p \, \mathbf{1}(c_i > 0)$$

The notation $\mathbf{1}(c_i > 0)$ is an **indicator function**: its value is 1 if the token has appeared before, and 0 otherwise. Compare both penalties at the same strength, 0.5:

<!--FIG:penaltycompare-->

Frequency penalty discourages repeated usage. Presence penalty encourages introducing new tokens.

## Repetition penalty

Another common approach is a multiplicative repetition penalty. Rather than subtracting a fixed amount, it scales the logits of previously seen tokens. For a repetition penalty of 1.2:

- Positive logit: divide by 1.2.
- Negative logit: multiply by 1.2.
- Unseen token: leave unchanged.

| Original logit | Previously seen? | Adjusted logit |
|---|---|---|
| 4.0 | Yes | 3.33 |
| −2.0 | Yes | −2.40 |
| 3.0 | No | 3.00 |

Both positive and negative logits become smaller for previously seen tokens. This sign-aware implementation is a common convention, though details vary between inference engines.

## Python implementation

```python
import numpy as np

logits = np.array([4.0, 3.2, 2.8, 2.5])
counts = np.array([4, 2, 1, 0])

frequency_penalty = 0.5
presence_penalty = 0.5

adjusted_logits = (
    logits
    - frequency_penalty * counts
    - presence_penalty * (counts > 0)
)
```

The adjusted logits then go on to temperature scaling, filtering and sampling.

## Why it matters in RAG systems

| Penalty | Main purpose |
|---|---|
| Frequency | Discourage excessive token repetition |
| Presence | Increase lexical diversity |
| Repetition | Reduce likelihood of previously seen tokens |

For factual RAG applications, start with penalties disabled. The model may legitimately need to repeat product names, medical terminology or references from retrieved documents.

**Important:** these penalties operate on tokens, not on the meaning of whole sentences. They cannot reliably remove every repeated idea.

> **Pause.** The next lesson covers how the model knows **when to stop generating**.

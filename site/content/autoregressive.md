These lessons follow one path every time: **intuition → mathematical notation → numerical example → code.** One concept at a time, intuition before detail, and each idea tied back to production AI systems. You don't need to memorize the formulas; understanding what they do matters much more.

## One token at a time

Let's start with a fundamental question: **how does an LLM actually generate text?**

Suppose you give an LLM the prompt *The capital of Germany is*. The model scores every possible next token, and a few are far more likely than the rest.

<!--FIG:nexttoken-->

The LLM doesn't generate the entire answer in one operation. It predicts **one next token** based on the input context.

That token then becomes part of the context for predicting the following token.

This repeated process is called **autoregressive generation.**

> **Pause.** We haven't yet discussed how the model calculates these probabilities or selects a token. That is the next lesson.

# Inference Time Calculator

A small interactive probability calculator: estimate how many independent AI model attempts are needed to reach a target probability that **at least one** attempt succeeds.

**Live demo:** enable GitHub Pages for this repository (Settings → Pages → Deploy from a branch → `main` / root).

![Project status](https://img.shields.io/badge/status-learning%20project-78e0c3)
![No dependencies](https://img.shields.io/badge/dependencies-none-success)
![License](https://img.shields.io/badge/license-MIT-blue)

## The idea

Suppose one attempt has probability `p` of fixing a bug. Its failure probability is `1 - p`.

If attempts are independent, the probability that all `n` attempts fail is:

```text
P(all fail) = (1 - p)^n
```

The event “at least one succeeds” is the complement of “all fail”:

```text
P(at least one success) = 1 - (1 - p)^n
```

To find the smallest number of attempts that reaches a target probability `t`, solve:

```text
1 - (1 - p)^n >= t
n >= ln(1 - t) / ln(1 - p)
```

Since the number of attempts must be a whole number, round **up**:

```text
n = ceil( ln(1 - t) / ln(1 - p) )
```

## Features

- Adjustable single-attempt success probability.
- Adjustable target probability.
- Minimum required attempt count, calculated automatically.
- Live graph of attempts versus probability of at least one success.
- Complement-rule and logarithm explanations.
- Explicit note about the independence assumption.
- Responsive layout; no external libraries or build tools.

## Run locally

No installation is required.

1. Clone or download this repository.
2. Open `index.html` in a browser.

## Deploy with GitHub Pages

1. Push the project files to a GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`.
5. Save. GitHub will provide the public site URL.

## Assumptions and limitations

The calculator assumes:
1. Every attempt has the same probability `p` of success.
2. Attempts are independent.
3. “Success” is defined consistently across attempts.

These assumptions may not hold in real AI systems. For example, if every copy receives the same incomplete bug report, their failures may be correlated. In that case, multiplying the failure probabilities can overestimate the chance of at least one success.

The calculator is an educational model, not a guarantee of real-world model performance.

## Project structure

```text
inference-time-calculator/
├── index.html
├── styles.css
├── app.js
├── README.md
├── LICENSE
└── .gitignore
```

## Learning outcomes

- Events and complements
- Independence and correlated outcomes
- Multiplication rule
- Exponential decay
- Logarithms as the inverse of exponentiation
- Inequalities and ceiling / rounding up

## Possible next improvements

- Compare two models with different single-attempt success rates.
- Add a simulation mode that samples random outcomes.
- Add a cost-per-attempt input and cost-versus-confidence comparison.
- Add a warning or model for correlated attempts.

## Credits

Created as a learning project inspired by probability concepts in Stanford's Probability for AI material.

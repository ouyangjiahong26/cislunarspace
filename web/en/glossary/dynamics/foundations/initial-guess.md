---
title: Initial Guess
description: 'The initial values of variables provided when iteratively solving nonlinear programming or optimal control problems. Direct collocation methods have some robustness to initial guesses, but low-thrust trajectory problems are highly nonlinear and the solution space contains multiple local optima, so initial guesses with clear physical meaning must be constructed. The paper uses a four-step method: first integrate along the positive thrust direction assuming thrust to determine the first-stage state, then integrate backward to determine the third-stage state, then solve a Lambert problem to connect the two stages, and finally fill the grid with nodes equally spaced in true anomaly.'
keywords: Initial Guess, three-body problem, initial guess, dynamical bifurcation, orbital mechanics
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: Initial Guess
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Initial Guess Explained | Term Definition
  description: 'The initial values of variables provided when iteratively solving nonlinear programming or optimal control problems. Direct collocation methods have some robustness to initial guesses, but low-thrust trajectory problems are highly nonlinear and the solution space contains multiple local optima, so initial guesses with clear physical meaning must be constructed. The paper uses a four-step method: first integrate along the positive thrust direction assuming thrust to determine the first-stage state, then integrate backward to determine the third-stage state, then solve a Lambert problem to connect the two stages, and finally fill the grid with nodes equally spaced in true anomaly.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Initial Guess Explained | Term Definition
  description: 'The initial values of variables provided when iteratively solving nonlinear programming or optimal control problems. Direct collocation methods have some robustness to initial guesses, but low-thrust trajectory problems are highly nonlinear and the solution space contains multiple local optima, so initial guesses with clear physical meaning must be constructed. The paper uses a four-step method: first integrate along the positive thrust direction assuming thrust to determine the first-stage state, then integrate backward to determine the third-stage state, then solve a Lambert problem to connect the two stages, and finally fill the grid with nodes equally spaced in true anomaly.'
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/initial-guess/
---

# Initial Guess

## Definition

The initial values of variables provided when iteratively solving nonlinear programming or optimal control problems. Direct collocation methods have some robustness to initial guesses, but low-thrust trajectory problems are highly nonlinear and the solution space contains multiple local optima, so initial guesses with clear physical meaning must be constructed. The paper uses a four-step method: first integrate along the positive thrust direction assuming thrust to determine the first-stage state, then integrate backward to determine the third-stage state, then solve a Lambert problem to connect the two stages, and finally fill the grid with nodes equally spaced in true anomaly\cite{bettsOptimalLowThrust2003,conwaySpacecraftTrajectoryOptimization2010}.

## Application Value

In orbit design and control, this concept plays an important role in understanding spacecraft motion characteristics and mission design in cislunar space.

## Related Concepts

- Minimum Norm Solution
- Rigid Body Dynamics
- [Variable-Size Design Space (VSDS)](/en/glossary/fundamentals/variable-size-design-space/)
- Analytical Gradient

## References

- Spreen 2021, bibliographic entry to be completed

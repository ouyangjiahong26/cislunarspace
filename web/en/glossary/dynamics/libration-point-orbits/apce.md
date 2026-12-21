---
title: Adaptive Polynomial Chaos Expansion
description: An adaptive polynomial chaos expansion surrogate model that overcomes the curse of dimensionality through adaptive coefficient regression methods such as least angle regression, and is used to efficiently solve uncertain multi-revolution Lambert problems.
keywords: adaptive polynomial chaos expansion, Adaptive Polynomial Chaos Expansion, APCE, cislunar space, cislunar
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Adaptive Polynomial Chaos Expansion
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Adaptive Polynomial Chaos Expansion Explained | Term Definition
  description: An adaptive polynomial chaos expansion surrogate model that overcomes the curse of dimensionality through adaptive coefficient regression methods such as least angle regression, and is used to efficiently solve uncertain multi-revolution Lambert problems.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Adaptive Polynomial Chaos Expansion Explained | Term Definition
  description: An adaptive polynomial chaos expansion surrogate model that overcomes the curse of dimensionality through adaptive coefficient regression methods such as least angle regression, and is used to efficiently solve uncertain multi-revolution Lambert problems.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/apce/
---

# Adaptive Polynomial Chaos Expansion

## Definition

Adaptive polynomial chaos expansion is a surrogate model for uncertainty propagation: the output under random inputs is represented as a series of orthogonal polynomials in the input random variables, and adaptive coefficient regression such as least angle regression keeps only the basis terms with the largest contributions so that the expansion stays sparse and tractable in higher dimensions. It is used to solve the uncertain multi-revolution Lambert problem efficiently \cite{duanAdaptivePolynomialChaos2025}.

## Physical Mechanism and Engineering Value

The number of terms in a standard polynomial chaos expansion grows combinatorially with input dimension and polynomial order, so a direct fit suffers from the curse of dimensionality. The adaptive version selects basis functions one at a time according to their correlation with the output, determines the coefficients from far fewer samples than the full basis would need, and stops adding terms when the validation error no longer improves. In the uncertain multi-revolution Lambert problem the inputs are the erroneous initial and final positions and the time of flight, and the outputs are quantities such as the velocity increments returned by the Lambert solution \cite{schumacherUncertainLambertProblem2015}. Every Lambert solve is iterative, so a direct Monte Carlo campaign is expensive, whereas the trained surrogate yields means, variances, and quantiles at near-analytic cost \cite{duanAdaptivePolynomialChaos2025}.

In engineering this suits early-stage assessment of how sensitive a maneuver is to navigation errors and how robust the different revolution-count solutions are. The limitation is that multi-revolution solutions are discontinuous across branch boundaries, which smooth polynomials approximate poorly, so the branches must be modelled separately.

## Related Concepts

- Libration Point Orbit
- State Transition Matrix
- Six-Degree-of-Freedom
- [Gauss Pseudospectral Method](/en/glossary/dynamics/optimal-control/pseudospectral-method/)
- [Lambert Problem](/en/glossary/orbits/lambert-problem/)
- [Monte Carlo Trajectory Shooting](/en/glossary/dynamics/numerical-methods/monte-carlo-trajectory-shooting/)

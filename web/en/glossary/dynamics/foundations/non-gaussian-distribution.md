---
title: Non-Gaussian Distribution
description: Probability distributions that emerge after uncertainty propagates through strongly nonlinear dynamics over long flight times, where linear covariance approximations fail.
keywords: non-Gaussian distribution, Non-Gaussian Distribution, dynamics, control, optimization, stability analysis
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Non-Gaussian Distribution
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Non-Gaussian Distribution Explained | Term Definition
  description: Probability distributions that emerge after uncertainty propagates through strongly nonlinear dynamics over long flight times, where linear covariance approximations fail.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Non-Gaussian Distribution Explained | Term Definition
  description: Probability distributions that emerge after uncertainty propagates through strongly nonlinear dynamics over long flight times, where linear covariance approximations fail.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/non-gaussian-distribution/
---

## Definition

A non-Gaussian distribution is a probability density that does not follow the Gaussian form. In the uncertain Lambert problem, when the flight time is long and the initial position and velocity uncertainties are large, the terminal distribution bends, becomes multimodal, or wraps into a ring under nonlinear dynamics, and linear covariance propagation with the Gaussian assumption no longer applies \cite{duanAdaptivePolynomialChaos2025}.

## Physical Mechanism and Engineering Value

Nonlinear propagation deforms the initial Gaussian: near libration points the saddle structure stretches the distribution into a banana along the unstable direction, and in rendezvous problems long flight times produce multiple peaks in the terminal distribution. Treatments include Monte Carlo sampling, the unscented transform, and polynomial chaos expansion. Polynomial chaos represents random variables as series of orthogonal polynomials and obtains deterministic equations by Galerkin projection, at lower cost than Monte Carlo and with higher-order statistics available. Adaptive polynomial chaos adjusts the order to the convergence of the solution, which suits long, strongly nonlinear Earth-Moon transfers. Engineering uses include collision probability, rendezvous safety corridors, and capture-window assessment.

## Related Concepts

- [Jacobi Integral](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [Coriolis Theorem](/en/glossary/dynamics/foundations/coriolis-theorem/)
- Velocity Function
- [Uncertainty Propagation](/en/glossary/fundamentals/uncertainty-propagation/)
- [Unscented Kalman Filter (UKF)](/en/glossary/fundamentals/ukf/)
- [Lambert Problem](/en/glossary/orbits/lambert-problem/)

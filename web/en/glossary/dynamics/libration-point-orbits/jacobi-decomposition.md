---
title: Jacobi Decomposition
description: An analysis method that decomposes the three-body problem into an inner orbit (the motion of the two-body reduced mass) and an outer orbit (the motion of the third body relative to the center of mass); when the mass ratio or distance ratio is favorable, it can be approximated as two perturbed Keplerian motions.
keywords: Jacobi decomposition, Jacobi Decomposition, dynamics, optimal control, trajectory optimization
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Jacobi Decomposition
  desc: A one-stop resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Jacobi Decomposition Explained | Term Definition
  description: An analysis method that decomposes the three-body problem into an inner orbit (the motion of the two-body reduced mass) and an outer orbit (the motion of the third body relative to the center of mass); when the mass ratio or distance ratio is favorable, it can be approximated as two perturbed Keplerian motions.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Jacobi Decomposition Explained | Term Definition
  description: An analysis method that decomposes the three-body problem into an inner orbit (the motion of the two-body reduced mass) and an outer orbit (the motion of the third body relative to the center of mass); when the mass ratio or distance ratio is favorable, it can be approximated as two perturbed Keplerian motions.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/jacobi-decomposition/
---

# Jacobi Decomposition

## Definition

Jacobi decomposition is a coordinate and motion decomposition of the three-body problem: Jacobi coordinates split the motion into an inner orbit, the two-body motion of the two reduced masses about their barycenter, and an outer orbit, the motion of the third body relative to that barycenter. When the mass ratio or distance ratio is favourable, both can be approximated as perturbed Keplerian motions \cite{marchalThreebodyProblem1990}.

## Physical Mechanism and Engineering Value

Jacobi coordinates diagonalize the kinetic energy, so the inner and outer motions couple only through the potential. If the inner orbit is much smaller than the outer one, or the third body is much less massive than the other two, the coupling is a small perturbation: each orbit is first described by a Keplerian solution, and averaging then yields the secular changes caused by the perturbation. Many cislunar models are products of this decomposition. Taking Earth and the spacecraft as the inner orbit and the Moon as the distant third body gives the third-body perturbation on near-Earth orbits and the starting point of Hill's problem. Taking the Earth-Moon system as the inner orbit and the Sun as the outer orbit gives the hierarchical picture behind the bicircular and quasi-bicircular models. The restricted three-body problem is the limit in which the third mass vanishes.

In engineering the decomposition tells us which body should be the central body and which a perturber on a given arc, which terms to keep in a force model, and where averaging is legitimate in long-term propagation and perturbation analysis. When the inner and outer scales cannot be separated, for instance near the Earth-Moon libration points, the decomposition breaks down and the full three-body model is required.

## Related Concepts

- Three-Body Problem
- Optimal Control
- Trajectory Optimization
- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
- [Hill's Region and Hill Problem](/en/glossary/dynamics/libration-point-orbits/hill-region-and-hill-problem/)
- [Bicircular Restricted Four-Body Problem (BCR4BP)](/en/glossary/dynamics/libration-point-orbits/bcr4bp/)
- [Third-Body Perturbation](/en/glossary/dynamics/libration-point-orbits/third-body-perturbation/)

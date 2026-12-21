---
title: Sampling-Based Reachable Set Approximation Algorithm
description: An algorithm that samples terminal costates on the six-dimensional unit sphere and exploits the duality between minimum-time trajectories and the reachable set boundary to approximate low-thrust reachable sets quickly.
keywords: sampling-based reachable set approximation algorithm, Sampling-Based Reachable Set Approximation Algorithm, dynamics, orbital mechanics, control theory, optimization
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Sampling-Based Reachable Set Approximation Algorithm
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Sampling-Based Reachable Set Approximation Algorithm Explained | Term Definition
  description: An algorithm that samples terminal costates on the six-dimensional unit sphere and exploits the duality between minimum-time trajectories and the reachable set boundary to approximate low-thrust reachable sets quickly.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Sampling-Based Reachable Set Approximation Algorithm Explained | Term Definition
  description: An algorithm that samples terminal costates on the six-dimensional unit sphere and exploits the duality between minimum-time trajectories and the reachable set boundary to approximate low-thrust reachable sets quickly.
  image: /logo.png
permalink: /en/glossary/dynamics/numerical-methods/sampling-based-reachable-set-approximation-algorithm/
---

## Definition

The sampling-based reachable set approximation algorithm exploits the duality of Pontryagin's principle to estimate quickly the set of states a low-thrust spacecraft can reach within a given time. Every point on the boundary of a minimum-time reachable set corresponds to an optimal trajectory whose terminal costate lies on the six-dimensional unit sphere. The algorithm samples terminal costates on the sphere, integrates the adjoint and state equations backward for each sample, and obtains the endpoint of a minimum-time trajectory; many endpoints approximate the reachable set boundary \cite{bowerfindRapidApproximationLowthrust2024}.

## Physical Mechanism and Engineering Value

Direct computation of a reachable set requires forward integration on a state-space grid, and the curse of dimensionality makes the cost grow exponentially with precision. The sampling algorithm turns the problem into a family of two-point boundary value problems, one backward integration per sample, with linear cost in the number of samples and natural parallelism. Accuracy is set by the sampling density and the costate distribution, and uniform sampling on the sphere covers the boundary in all directions. Cislunar uses include feasibility screening of low-thrust transfers, rapid assessment of launch windows, and initial guesses for direct optimization.

## Related Concepts

- [Libration Point](/en/glossary/dynamics/libration-point-orbits/libration-point/)
- [Low-Thrust Trajectory](/en/glossary/orbits/low-thrust-trajectory/)
- [Optimal Control and Trajectory Optimization](/en/glossary/dynamics/optimal-control/)
- [Numerical Methods and Orbit Determination](/en/glossary/dynamics/numerical-methods/)

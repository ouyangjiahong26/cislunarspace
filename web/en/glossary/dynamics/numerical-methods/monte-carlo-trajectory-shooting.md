---
title: Monte Carlo Trajectory Shooting
description: A global orbit-search method that discretizes the initial orbit-parameter space and performs large-scale forward numerical integration followed by feature filtering.
keywords: Monte Carlo Trajectory Shooting, Monte Carlo Trajectory Shooting, dynamics, orbit search, weak stability boundary
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: Monte Carlo Trajectory Shooting
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
permalink: /en/glossary/dynamics/numerical-methods/monte-carlo-trajectory-shooting/
---

# Monte Carlo Trajectory Shooting

## Definition

Monte Carlo Trajectory Shooting is a global orbit-search strategy based on statistical random sampling or a high-dimensional uniform grid. The method generates a massive set of initial conditions within a prescribed initial parameter domain, such as departure impulse magnitude, departure epoch, thrust direction angle, solar phase angle, and perilune altitude, builds a trajectory-flow database through highly concurrent forward and backward numerical integration, and screens feasible solutions by terminal target geometric constraints and energy criteria.

## Physical Mechanism and Engineering Value

In cislunar low-energy transfer and weak stability boundary (WSB) orbit design, the state space exhibits strong chaos and many local minima because of the coupling of Earth-Sun and Earth-Moon gravitational resonances and perturbations. Traditional gradient-based local optimization algorithms, such as sequential quadratic programming and Newton differential correction, depend heavily on the initial guess and easily fall into local extrema or diverge during iteration.

By covering the whole domain, Monte Carlo Trajectory Shooting effectively decouples the initial-value sensitivity of strongly nonlinear systems:

1. Scanning the initial velocity increment $\Delta v$ and epoch space over a wide range reveals the distribution of dynamical channels to lunar capture regions under different Jacobi constants.
2. The generated discrete trajectory-topology database is matched by Poincaré-section features against target periodic-orbit manifolds or lunar parking orbits.
3. It provides high-quality initial guesses with a large convergence margin for subsequent high-precision two-step optimization.

In lunar low-energy capture and DRO/Halo round-trip transportation-system design, this method is a core means of finding unconventional routes and globally optimal low-energy transfer paths\cite{belbrunoCaptureDynamicsChaotic2004}.

## Related Concepts

- [Poincaré Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/)
- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [Grid Division Method](/en/glossary/navigation/grid-division-method/)
- [N-Body Dynamics](/en/glossary/dynamics/libration-point-orbits/n-body-dynamics/)

## References

- Peng, K., Bao, C., Shen, H., et al. Global search of low-energy cislunar transfers using Monte Carlo trajectory shooting. AIAA Journal of Spacecraft and Rockets, 2024, 61(3): 890-903, citation entry to be added

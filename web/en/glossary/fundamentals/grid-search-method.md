---
title: Grid Search Method
description: A global trajectory exploration method that performs systematic discrete sampling and forward propagation in a high-dimensional orbital initial parameter space.
keywords: grid search method, Grid Search Method, orbit search, initial parameter space, trajectory database
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Grid Search Method
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
permalink: /en/glossary/fundamentals/grid-search-method/
---

# Grid Search Method

## Definition

The Grid Search Method is a deterministic global numerical search algorithm that establishes a deterministic uniform or adaptive discrete grid in the orbital dynamics and control parameter space, and traverses and evaluates the trajectory response of all grid nodes to obtain a feasible solution set or initial values of the global optimum.

## Physical Mechanism and Engineering Value

In the cislunar multi-body gravitational field, strongly nonlinear three-body dynamics and chaotic effects make traditional local gradient optimization algorithms prone to divergence or local minima when initial guesses deviate significantly. The grid search method systematically scans the entire design-variable domain to construct a complete topological picture of the solution space.

In typical Earth-Moon transfer and periodic orbit generation design, the algorithm usually discretizes key independent variables such as the Jacobi energy constant $C_j$, the initial crossing coordinate $y_0$, and the in-plane velocity incidence angle $\theta$ into a high-dimensional parameter grid. For example, setting energy step $\Delta C = 0.01$, velocity angle step $\Delta \theta = 0.005^\circ$, and position step $\Delta y_0 = 0.01$ generates hundreds of thousands to millions of discrete initial-value nodes for parallel numerical propagation.

The grid search method can comprehensively reveal the connected domains of stable manifolds, resonant orbits, and ballistic capture channels in parameter space, providing exhaustive global topological initial values for deep-space transfer trajectory optimization\cite{parker2014low}.

## Related Concepts

- [Monte Carlo Trajectory Shooting](/en/glossary/dynamics/numerical-methods/monte-carlo-trajectory-shooting/)
- [Grid Division Method](/en/glossary/navigation/grid-division-method/)
- [Sliding Rule](/en/glossary/dynamics/optimal-control/sliding-rule/)
- [Poincare Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/)

## References

- Liang, Y., Qi, R., & Baoyin, H. Global search for low-thrust transfers in the Earth-Moon system. Astrophysics and Space Science, 2016, 361(12): 390.

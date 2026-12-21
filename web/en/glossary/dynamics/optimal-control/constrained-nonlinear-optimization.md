---
title: Constrained Nonlinear Optimization
description: A nonlinear optimization method that seeks the optimal solution of an objective function under given constraints. This article uses MATLAB's fmincon to optimize direct transfer trajectories with the objective of minimizing the DRO insertion velocity increment.
keywords: Constrained Nonlinear Optimization, Constrained Nonlinear Optimization, orbital dynamics, multibody problem, perturbation
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Constrained Nonlinear Optimization
  desc: A one-stop learning resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Constrained Nonlinear Optimization Explained | Term Definition
  description: A nonlinear optimization method that seeks the optimal solution of an objective function under given constraints. This article uses MATLAB's fmincon to optimize direct transfer trajectories with the objective of minimizing the DRO insertion velocity increment.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Constrained Nonlinear Optimization Explained | Term Definition
  description: A nonlinear optimization method that seeks the optimal solution of an objective function under given constraints. This article uses MATLAB's fmincon to optimize direct transfer trajectories with the objective of minimizing the DRO insertion velocity increment.
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/constrained-nonlinear-optimization/
related:
  - ref: dynamics/optimal-control/distributionally-robust-optimization
    relation: related
---

# Constrained Nonlinear Optimization

## Definition

Constrained Nonlinear Optimization is the mathematical problem of minimizing a nonlinear objective subject to a set of equality or inequality constraints, where at least one of the objective or constraints is a nonlinear function of the decision variables. In cislunar transfer design it can optimize the impulsive parameters of a direct transfer, for example with MATLAB's fmincon using the DRO insertion velocity increment as the objective \cite{welchMissionConsiderationsTransfers2015a}.

## Physical Mechanism and Engineering Value

A nonlinear programming solver starts from an initial guess and, at each step, builds a local quadratic model from the gradients of the objective and constraints, finds a search direction that decreases the model while moving toward feasibility, and fixes the step length by a line search or a trust region. The way constraints are handled defines the algorithm class: sequential quadratic programming solves a subproblem with the Hessian of the Lagrangian as its quadratic term and the linearized constraints as its constraints, while interior-point methods add a barrier term to the inequality constraints and turn the problem into a sequence of smooth unconstrained ones. Both satisfy the Karush-Kuhn-Tucker conditions at convergence, and the multipliers tell which constraints are active.

In orbit design the decision variables can be the timing, direction, and magnitude of impulses, the constraints are the position, velocity, or orbital elements at arrival, the objective is the total velocity increment or propellant, and dynamics from the circular restricted three-body problem to a full ephemeris model can be embedded directly. Unlike linear programming, nonlinear programming guarantees only a local optimum, and cislunar transfer objectives often have several local minima, so multiple starts or a global algorithm locate the basin first and a local solver refines it. General-purpose solvers such as fmincon accept user-defined dynamics directly, but convergence depends on gradient quality and the initial guess, and solution time grows rapidly with the number of impulses.

## Related Concepts

- [Karush-Kuhn-Tucker Conditions](/en/glossary/dynamics/optimal-control/kkt-system/)
- [Constrained Markov Decision Process](/en/glossary/dynamics/optimal-control/cmdp/)
- [Optimal Multi-Impulse (Opt-MI)](/en/glossary/dynamics/optimal-control/opt-mi/)
- [Laplace Method](/en/glossary/dynamics/foundations/laplace-method/)
- [Distributionally Robust Optimization](/en/glossary/dynamics/optimal-control/distributionally-robust-optimization/)
- Lunar Fly-by Method
- Reachability Set
- Maximum-Energy Escape Trajectory

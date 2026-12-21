---
title: Constrained Functional
description: A function constructed within the TFC framework that always satisfies pre-specified boundary constraints regardless of the values of the free functions. For the Lambert problem, one constrained functional is constructed for each of the three variables p(t), θ(t), and h(t).
keywords: Constrained Functional, Constrained Functional, orbital dynamics, multibody problem, libration point
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Constrained Functional
  desc: A one-stop learning resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Constrained Functional Explained | Term Definition
  description: A function constructed within the TFC framework that always satisfies pre-specified boundary constraints regardless of the values of the free functions. For the Lambert problem, one constrained functional is constructed for each of the three variables p(t), θ(t), and h(t).
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Constrained Functional Explained | Term Definition
  description: A function constructed within the TFC framework that always satisfies pre-specified boundary constraints regardless of the values of the free functions. For the Lambert problem, one constrained functional is constructed for each of the three variables p(t), θ(t), and h(t).
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/constrained-functional/
---

# Constrained Functional

## Definition

A Constrained Functional is the expression used in the Theory of Functional Connections (TFC) to represent the unknown function. It consists of a free function plus a set of correction terms fixed by the boundary conditions, and it satisfies the pre-specified boundary constraints no matter what value the free function takes. For the Lambert problem one constrained functional is built for each of the three variables, the radius p(t), the polar angle θ(t), and the out-of-plane coordinate h(t) \cite{criscolaApplicationTheoryFunctional2024}.

## Physical Mechanism and Engineering Value

TFC first separates the requirement of meeting the boundary conditions from the unknown function: a set of linearly independent basis functions is chosen, and the linear combination that exactly meets each boundary condition is the correction term. The free function lives in the same space, is multiplied by a switching factor that vanishes at the boundaries, and is added to the correction term, so the boundary values are set entirely by the correction term while the interior shape is adjusted by the free function. The constrained functional thereby turns a functional optimization problem with boundary conditions into an unconstrained one whose only unknowns are the expansion coefficients of the free function, solvable directly by least squares or nonlinear programming.

In the Lambert problem the boundary conditions are the positions and velocities at both ends. Substituting the constrained functional into the second-order differential equation and evaluating the residual at collocation points gives an objective equal to the sum of squared residuals, which is minimized over the coefficients. Unlike shooting, every iterate satisfies the endpoint conditions, so there is no sensitivity of the endpoint miss to the initial guess. Compared with pseudospectral methods, the boundary conditions no longer enter the system as constraints. The price is that convergence depends on the choice of basis functions, and high-order bases become ill-conditioned over long time intervals, so interval splitting or orthogonal polynomials are needed to keep the computation stable.

## Related Concepts

- [Direct Collocation](/en/glossary/dynamics/optimal-control/direct-collocation/)
- [Constrained Nonlinear Optimization](/en/glossary/dynamics/optimal-control/constrained-nonlinear-optimization/)
- Libration Point Orbit
- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- Impulsive Maneuver
- [Halo Orbit](/en/glossary/orbits/halo-orbit/)

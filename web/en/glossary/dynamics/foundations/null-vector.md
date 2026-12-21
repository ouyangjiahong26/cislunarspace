---
title: Null Vector
description: The null-space vector of the Jacobian matrix, pointing in the tangent direction of family continuation.
keywords: null vector, Null Vector, orbital dynamics, three-body problem, libration point
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Null Vector
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Null Vector Explained | Term Definition
  description: The null-space vector of the Jacobian matrix, pointing in the tangent direction of family continuation.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Null Vector Explained | Term Definition
  description: The null-space vector of the Jacobian matrix, pointing in the tangent direction of family continuation.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/null-vector/
---

# Null Vector

## Definition

A null vector is a vector in the null space of a constraint Jacobian matrix, a nonzero direction that the matrix maps to zero. In the continuation of periodic orbit families and transfer families it points along the tangent of the family, the direction in which the solution moves as the parameter changes continuously \cite{spreenTrajectoryDesignTargeting2021}.

## Physical Mechanism and Engineering Value

Write the initial state and period of a periodic orbit as a vector that the corrected solution keeps on the constraint equations. When the rank of the constraint Jacobian is lower than the number of variables, a null space exists, and directions in it leave the constraint residual unchanged. A family parameterized by the Jacobi constant or an amplitude keeps satisfying the constraints along the way, so the family tangent must be mapped to zero by the Jacobian, which makes it a null vector. Numerically, a singular value decomposition of the Jacobian returns the right singular vector of the smallest singular value as the null vector. Continuation moves the current solution a small step along the null vector as the next initial guess and pulls it back onto the constraint manifold with differential correction, which walks along the family point by point without a new search.

In computing halo, distant retrograde, and Lyapunov orbit families in cislunar space, the null vector gives the automatic continuation direction from a known orbit to its neighbors and underpins orbit libraries and bifurcation searches. At a bifurcation the null space gains dimensions and extra constraints such as fixed period, fixed amplitude, or symmetry are needed to continue. The limits are that the null vector is only a local tangent, large steps break the linearization and call for adaptive steps, and near bifurcations the Jacobian is nearly singular and the null vector loses accuracy.

## Related Concepts

- [Null Space Vector](/en/glossary/dynamics/foundations/null-space-vector/)
- [Differential Correction and Shooting Method](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [System Translation](/en/glossary/dynamics/foundations/system-translation/)
- [Minimum Euclidean Norm](/en/glossary/dynamics/foundations/minimum-euclidean-norm/)
- [Characteristic Multiplier](/en/glossary/dynamics/foundations/characteristic-multiplier/)
- [Patch Point](/en/glossary/dynamics/foundations/patch-point/)
- [Zero-Velocity Surface (ZVS)](/en/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)
- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
- [Integral Invariant](/en/glossary/dynamics/numerical-methods/integral-invariant/)

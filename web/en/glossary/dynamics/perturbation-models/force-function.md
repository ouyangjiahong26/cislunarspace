---
title: Force Function
description: The negative of the potential function, i.e., F=-V. In the restricted three-body problem, the force function depends explicitly on time (inertial frame) or is time-independent (rotating frame).
keywords: Force Function
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Force Function
  desc: A one-stop resource for cislunar research frontiers, terminology definitions, and tools.
  image: /logo.png
og:
  title: Force Function Explained | Term Definition
  description: The negative of the potential function, i.e., F=-V. In the restricted three-body problem, the force function depends explicitly on time (inertial frame) or is time-independent (rotating frame).
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Force Function Explained | Term Definition
  description: The negative of the potential function, i.e., F=-V. In the restricted three-body problem, the force function depends explicitly on time (inertial frame) or is time-independent (rotating frame).
  image: /logo.png
permalink: /en/glossary/dynamics/perturbation-models/force-function/
---

# Force Function

## Definition

The force function is the negative of the potential function, F = -V, introduced so that the acceleration can be written directly as its gradient without a leading minus sign. In the restricted three-body problem the force function is independent of time in the rotating frame and depends explicitly on time in the inertial frame, because the two primaries move \cite{szebehelyTheoryOrbitRestricted1967}.

## Physical Mechanism and Engineering Value

In the rotating frame of the circular restricted three-body problem the force function consists of the Newtonian gravity terms of the two primaries and the centrifugal term of the rotating frame. Its partial derivatives give the acceleration components on the right-hand side of the equations of motion, which is what numerical integration and differential correction evaluate. Because the force function does not vary with time in the rotating frame, twice the force function minus the speed squared is conserved. This is the Jacobi integral, and the surfaces on which the force function equals a constant are the zero-velocity surfaces that separate reachable and forbidden regions. In the inertial frame the primaries move, the force function becomes time dependent, and the energy integral disappears.

In cislunar practice the time dependence decides whether energy can serve as a quick screen: in the rotating frame the Jacobi constant tells at once which orbit families and transfers are feasible, while in the inertial frame or a real force model each trajectory must be integrated. The stationary points of the force function are the libration points, and its second partial derivatives form the coefficient matrix of the linearized equations, the starting point for periodic orbit analysis, stability analysis, and invariant manifold computation \cite{szebehelyTheoryOrbitRestricted1967}.

## Related Concepts

- Cluster Aggregation
- [Pseudospectral Method](/en/glossary/dynamics/optimal-control/pseudospectral-method/)
- [Potential Function](/en/glossary/dynamics/perturbation-models/potential-function/)
- [Jacobi Integral](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [Zero-Velocity Surface (ZVS)](/en/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)

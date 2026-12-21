---
title: Matching Conditions
description: Continuity conditions that the state variables and co-state variables of adjacent arcs must satisfy at the interface in multi-arc trajectory optimization.
keywords: Matching Conditions, orbital dynamics, many-body problem, perturbation
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Matching Conditions
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Matching Conditions Explained | Term Definition
  description: Continuity conditions that the state variables and co-state variables of adjacent arcs must satisfy at the interface in multi-arc trajectory optimization.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Matching Conditions Explained | Term Definition
  description: Continuity conditions that the state variables and co-state variables of adjacent arcs must satisfy at the interface in multi-arc trajectory optimization.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/matching-conditions/
---

# Matching Conditions

## Definition

Matching conditions are the continuity conditions that adjacent arcs of a multi-arc trajectory must satisfy at their interface: the state variables are continuous, and the costate variables are continuous or jump as the optimality conditions require. Only when they hold does the assembled piecewise solution remain the optimal solution of the original single-arc problem \cite{pozziOptimalLowthrustOrbit2025}.

## Physical Mechanism and Engineering Value

Solving the whole trajectory as one arc turns ill conditioned once thrust switches, lunar close passes, and long integration times are involved. Multiple shooting cuts the trajectory into arcs at interfaces, integrates each arc on its own, and writes the continuity requirements at the interfaces as equality constraints solved together with the terminal constraints by a Newton iteration or a nonlinear program \cite{bockMultipleShootingAlgorithm1984}. State continuity is a physical requirement, since position and velocity cannot jump. Costate continuity follows from the first-order necessary conditions: with no impulse at the interface the costates on both sides are equal, and when the interface time is also free the Hamiltonians are equal as well. An impulse or an active state constraint at the interface changes the costates and the Hamiltonian through the corresponding jump conditions. All of these belong to the matching conditions.

In cislunar transfers the arcs are usually split at events such as thrust switches, entry into the lunar sphere of influence, or the hand-over from the Sun-Earth system to the Earth-Moon system. Matching conditions let each arc use its own dynamical model and integrator, widen the tolerance to initial guesses. The price is a constraint count that grows with the number of interfaces. Interface positions can be fixed or left free so that the optimizer picks the switching times. Ignoring the costates may yield a feasible but non-optimal solution, so matching conditions are essential in indirect methods.

## Related Concepts

- [Multi-arc Trajectory Optimization](/en/glossary/dynamics/optimal-control/multi-arc-trajectory-optimization/)
- [Patch Point](/en/glossary/dynamics/foundations/patch-point/)
- [Weierstrass-Erdmann Corner Conditions](/en/glossary/dynamics/foundations/weierstrass-erdmann-corner-conditions/)
- [Subarc](/en/glossary/dynamics/foundations/subarc/)
- [Interior Interval](/en/glossary/dynamics/foundations/interior-interval/)
- [Laplace Method](/en/glossary/dynamics/foundations/laplace-method/)

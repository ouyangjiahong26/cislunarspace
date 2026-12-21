---
title: Euler Quintic Equation
description: A quintic algebraic equation used to determine the distance parameter γ of collinear libration points in the circular restricted three-body problem.
keywords: Euler quintic equation, Euler Quintic Equation, orbital dynamics, three-body problem, libration point
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Euler Quintic Equation
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Euler Quintic Equation Explained | Term Definition
  description: A quintic algebraic equation used to determine the distance parameter γ of collinear libration points in the circular restricted three-body problem.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Euler Quintic Equation Explained | Term Definition
  description: A quintic algebraic equation used to determine the distance parameter γ of collinear libration points in the circular restricted three-body problem.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/euler-quintic-equation/
---

# Euler Quintic Equation

## Definition

The Euler quintic equation is the quintic algebraic equation that determines the distance parameter γ of the collinear libration points in the circular restricted three-body problem \cite{gomezDynamicsMissionDesign2001f}.

## Physical Mechanism and Engineering Value

The collinear libration points L1, L2, and L3 lie on the line joining the two primaries, where the gravitational pulls of the two bodies balance the centrifugal force in the rotating frame. Let γ be the distance from the point to the nearer primary divided by the primary separation. Rearranging the balance condition in terms of γ gives a quintic polynomial with powers of γ from one to five and a constant term μ, where the coefficients of the fourth and third powers involve 3-μ and 3-2μ, the signs change with the libration point considered, and μ is the ratio of the smaller mass to the total mass. A quintic has no general formula in radicals, so the real root is found numerically by Newton iteration. For small μ the roots for L1 and L2 approach the cube root of μ over three, which serves as the initial guess.

Once γ is known the location of the collinear points follows, and it anchors the width of the neck of the Hill region at the point, the local coordinates scaled by γ, and the distance of halo and Lyapunov orbits from the Moon. Coordinate scaling in analytical expansions and asymptotic solutions are all built on γ, so it is the first quantity to compute in libration point orbit theory.

## Related Concepts

- Multiple Segment Trajectory Design
- [Zero-Velocity Surface](/en/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)
- [Null Vector](/en/glossary/dynamics/foundations/null-vector/)
- [Circular Restricted Three-Body Problem](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
- [Collinear Libration Points](/en/glossary/dynamics/libration-point-orbits/collinear-libration-points/)
- [Hill's Region and Hill Problem](/en/glossary/dynamics/libration-point-orbits/hill-region-and-hill-problem/)

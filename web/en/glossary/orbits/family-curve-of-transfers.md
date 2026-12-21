---
title: Family Curve of Transfers
description: The complete family of transfer solutions obtained by pseudo-arclength continuation, parameterized by the Jacobi constant and showing minima, maxima, and inflection points.
keywords: family curve of transfers, Family Curve of Transfers, orbit design, transfer orbit, periodic orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Family Curve of Transfers
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Family Curve of Transfers Explained | Term Definition
  description: The complete family of transfer solutions obtained by pseudo-arclength continuation, parameterized by the Jacobi constant and showing minima, maxima, and inflection points.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Family Curve of Transfers Explained | Term Definition
  description: The complete family of transfer solutions obtained by pseudo-arclength continuation, parameterized by the Jacobi constant and showing minima, maxima, and inflection points.
  image: /logo.png
permalink: /en/glossary/orbits/family-curve-of-transfers/
related:
  - ref: navigation/proximity-operations
    relation: related
---

## Definition

A family curve of transfers is the complete family of solutions of a transfer two-point boundary value problem obtained by pseudo-arclength continuation. Continuing in the Jacobi constant or energy, each parameter value yields one transfer orbit; plotting the velocity increment or flight time against the parameter gives the family curve. Local minima, local maxima, and inflection points appear on the curve, corresponding respectively to optimal transfers, bifurcations, and changes in solution stability \cite{capdevilaTransferNetworkLinking2018}.

## Physical Mechanism and Engineering Value

Pseudo-arclength continuation uses arc length rather than the parameter as the continuation variable, so it passes fold points that defeat plain parameter continuation and tracks branches completely. The minima of the curve are the most fuel-efficient transfers at a given energy and are preferred in design; near maxima and inflection points the solutions are sensitive to parameters and should be avoided. Each edge of a transfer network is a family curve, and the network cost is set by the minima of the curves. In Earth-Moon transfers the curve also reveals the transition from impulsive to manifold-based solutions: as energy decreases, the solutions move from the impulsive type to the manifold type.

## Related Concepts

- [Proximity Operations](/en/glossary/navigation/proximity-operations/)
- [Lyapunov Periodic Orbit](/en/glossary/orbits/lyapunov-orbit/)
- Deflection Angle
- [Grouping of Transfers](/en/glossary/orbits/grouping-of-transfers/)
- [Numerical Continuation](/en/glossary/dynamics/numerical-methods/continuation/)
- [Low-Energy Transfer](/en/glossary/orbits/low-energy-transfer/)

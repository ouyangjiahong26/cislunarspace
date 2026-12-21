---
title: Transfer Cost Heat Map
description: A visualization with the Jacobi constants of two orbits as axes and color encoding the estimated velocity increment, used to screen transfer pairings.
keywords: transfer cost heat map, Transfer Cost Heat Map, navigation, orbit determination, GNSS
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Transfer Cost Heat Map
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Transfer Cost Heat Map Explained | Term Definition
  description: A visualization with the Jacobi constants of two orbits as axes and color encoding the estimated velocity increment, used to screen transfer pairings.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Transfer Cost Heat Map Explained | Term Definition
  description: A visualization with the Jacobi constants of two orbits as axes and color encoding the estimated velocity increment, used to screen transfer pairings.
  image: /logo.png
permalink: /en/glossary/navigation/transfer-cost-heat-map/
---

## Definition

A transfer cost heat map uses the Jacobi constants of two periodic orbits as horizontal and vertical axes and estimates the velocity increment needed to transfer from one orbit to the other at each grid cell, with color encoding the cost. In on-orbit servicing network design it quickly finds inexpensive pairings among a large set of candidate orbits, after which only a few candidates are solved precisely \cite{waldeckerOnorbitServicingNetworks2025}.

## Physical Mechanism and Engineering Value

The cost at each cell has three parts: the maneuver implied by the energy difference between the two orbits, the manifold mismatch on the Poincare section, and the time or impulse needed for phasing. Pairings with similar energies fall in a low-cost band, and the cost rises steeply as the energy difference grows. The value of the heat map is that it compresses a higher-dimensional search into a two-dimensional picture, so designers can see the feasible band and the cheapest pairing region at a glance and decide which pairings merit multiple shooting or direct optimization. Its limitation is that the estimates depend on the assumed section and phase, so it is a screening tool rather than a final solver.

## Related Concepts

- [Summation Combination of Dual One-Way Ranging](/en/glossary/navigation/bidirectional-inter-satellite-ranging/)
- Cuboidal Spatial Grid
- Deflection Angle
- [Time-Optimal Transfer](/en/glossary/dynamics/optimal-control/fuel-optimal/)
- [Family Curve of Transfers](/en/glossary/orbits/family-curve-of-transfers/)
- [Grouping of Transfers](/en/glossary/orbits/grouping-of-transfers/)
- [Jacobi Integral / Jacobi Constant](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)

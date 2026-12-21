---
title: Allowed Region
description: Under the constraint of the Jacobi constant, the spatial region that a spacecraft can reach with sufficient kinetic energy.
keywords: allowed region, Allowed Region, orbital dynamics, control theory, numerical simulation
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Allowed Region
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Allowed Region Explained | Term Definition
  description: Under the constraint of the Jacobi constant, the spatial region that a spacecraft can reach with sufficient kinetic energy.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Allowed Region Explained | Term Definition
  description: Under the constraint of the Jacobi constant, the spatial region that a spacecraft can reach with sufficient kinetic energy.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/allowed-region/
---

# Allowed Region

## Definition

The allowed region is the spatial region where the kinetic energy of a spacecraft is nonnegative for a given Jacobi constant, which is the part of space outside the forbidden regions bounded by the zero-velocity surface \cite{szebehelyTheoryOrbitRestricted1967}.

## Physical Mechanism and Engineering Value

In the circular restricted three-body problem the Jacobi integral gives the speed squared as twice the effective potential minus the Jacobi constant. Requiring the speed squared to be nonnegative means the effective potential must be at least half the Jacobi constant, and the set carved out by this inequality is the allowed region. Its boundary is the zero-velocity surface where the speed vanishes. The topology changes with the Jacobi constant. Above the critical value of L1 the Earth region and the Moon region are separated and a spacecraft stays in its own region. Below the L1 value the two connect, below the L2 value the lunar region opens outward, and as the values at L3 and the triangular points are passed the regions merge until everything is connected.

In engineering the allowed region is the first test of whether one location can be reached from another at a given energy. A low-energy transfer requires the departure and target points to lie in the same connected allowed region, or a maneuver that changes the Jacobi constant until the regions connect. The critical value at Earth-Moon L1 sets the energy threshold at which the lunar region opens to the Earth region. The allowed region says only what is possible, not the path or the time. Four-body and ephemeris models have no Jacobi integral, so the allowed region must be approximated by other energy-like indices or numerically.

## Related Concepts

- [Forbidden Region](/en/glossary/dynamics/foundations/forbidden-region/)
- [Zero-Velocity Surface (ZVS)](/en/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)
- [Jacobi Integral / Jacobi Constant](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [Hill's Region and Hill Problem](/en/glossary/dynamics/libration-point-orbits/hill-region-and-hill-problem/)
- [Energy Level](/en/glossary/dynamics/libration-point-orbits/energy-level/)
- [Orbital Perturbations](/en/glossary/fundamentals/orbital-perturbations/)
- [Cislunar Transfer Design Elements](/en/glossary/dynamics/foundations/cislunar-transfer-design-elements/)
- [Spacecraft Formation Flying](/en/glossary/dynamics/relative-guidance-control/spacecraft-formation-flying/)

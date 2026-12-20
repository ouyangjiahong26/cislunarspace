---
title: Adaptive Trajectory Design Catalog (ATD)
description: A standardized parameter database that collects periodic and quasi-periodic orbit families and their manifold characteristics in the cislunar three-body system.
keywords: Adaptive Trajectory Design Catalog, ATD, orbit library, periodic orbit families, trajectory design
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: Adaptive Trajectory Design Catalog
  desc: A retrieval library of standardized cislunar orbit families and manifold parameters.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/atd/
---

# Adaptive Trajectory Design Catalog (ATD)

## Definition

A standardized numerical database jointly established by academia and engineering institutions, categorizing periodic orbits, quasi-periodic tori, resonant orbits, and their stable and unstable manifold branch data under the circular restricted three-body problem and realistic ephemeris models.

## Physical Mechanism and Engineering Value

The complex multibody dynamics of cislunar space are nonlinear, making it difficult to obtain global orbit solutions directly through elementary analytical formulas. The Adaptive Trajectory Design Catalog stores, through offline high-precision computation, the initial state vectors, Jacobi constants, periods, and monodromy matrix eigenvalues of each orbit family. In actual mission design, engineers do not need to traverse phase space from scratch; they can directly retrieve seed orbits and manifold nodes from the catalog as initial values, greatly improving the convergence speed and trajectory search efficiency of multi-segment shooting algorithms.

## Related Concepts

- [Shooting Method](/en/glossary/navigation/differential-correction/)
- [Orbit Continuation](/en/glossary/dynamics/numerical-methods/continuation/)
- [Resonant Orbits](/en/glossary/orbits/resonant-orbit-family/)

## References

- Zimovan-Spreen et al., 2022, Adaptive Trajectory Design Catalog for Cislunar Space Missions, bibliographic details to be completed

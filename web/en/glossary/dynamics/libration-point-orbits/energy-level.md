---
title: Energy Level
description: A specific value of the Jacobi constant, which fixes the zero-velocity-surface topology and the bifurcation locations of periodic-orbit families.
keywords: Energy Level, Energy Level, orbital mechanics, optimal control, trajectory optimization
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Energy Level
  desc: A one-stop learning resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Energy Level Explained | Term Definition
  description: A specific value of the Jacobi constant, which fixes the zero-velocity-surface topology and the bifurcation locations of periodic-orbit families.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Energy Level Explained | Term Definition
  description: A specific value of the Jacobi constant, which fixes the zero-velocity-surface topology and the bifurcation locations of periodic-orbit families.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/energy-level/
---

## Definition

An energy level is a specific value of the Jacobi constant $C=2\Omega-v^2$, where $\Omega$ is the effective potential in the rotating frame and $v$ is the velocity in that frame. In the circular restricted three-body problem $C$ is conserved along an orbit, which is equivalent to confining the orbit to one energy level. Each energy level corresponds to a fixed zero-velocity surface and a set of periodic-orbit families \cite{szebehelyTheoryOrbitRestricted1967}.

## Physical Mechanism and Engineering Value

Energy levels map one-to-one onto zero-velocity-surface topology. The critical values $C_1$ through $C_{4,5}$ divide the energy axis into intervals with different accessible-region shapes. Periodic-orbit families are organized along the energy axis by bifurcations: the Lyapunov family bifurcates into the halo family at one energy level, and the halo family changes stability at others. A Poincare section is usually drawn at a fixed energy level, and manifold intersections on the section correspond to transfer orbits, so the energy level is the first parameter of a transfer search. In ephemeris models $C$ is no longer conserved, but the instantaneous energy level still partitions the accessible region.

## Related Concepts

- [Hybrid Differential Dynamic Programming](/en/glossary/dynamics/optimal-control/hddp/)
- [Shape Method](/en/glossary/dynamics/optimal-control/shape-based-method/)
- Differential Dynamic Programming (DDP)
- Second-Order Cone Programming (SOCP)
- [Energy Range](/en/glossary/dynamics/libration-point-orbits/energy-range/)
- [Zero-Velocity Surface (ZVS)](/en/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)
- [Jacobi Integral / Jacobi Constant](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)

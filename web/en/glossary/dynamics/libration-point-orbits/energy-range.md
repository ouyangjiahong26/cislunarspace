---
title: Energy Range
description: Intervals of the Jacobi constant that determine which libration-point necks are open and which periodic-orbit segments and transfers are accessible.
keywords: Energy Range, Energy Range, orbital mechanics, optimal control, trajectory optimization
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Energy Range
  desc: A one-stop learning resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Energy Range Explained | Term Definition
  description: Intervals of the Jacobi constant that determine which libration-point necks are open and which periodic-orbit segments and transfers are accessible.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Energy Range Explained | Term Definition
  description: Intervals of the Jacobi constant that determine which libration-point necks are open and which periodic-orbit segments and transfers are accessible.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/energy-range/
---

## Definition

An energy range is an interval of the Jacobi constant $C$ used to decide which zero-velocity-surface necks are open and which transfers are possible. For the Earth-Moon system, as $C$ decreases it passes the critical values $C_1$ through $C_{4,5}$. For $C>C_1$ the Earth and Moon regions are fully separated; for $C_2<C<C_1$ the L1 neck is open; for $C_3<C<C_2$ the L2 neck is open as well; for $C<C_3$ the spacecraft can leave the Earth-Moon system; and for $C<C_{4,5}$ the triangular points are also reachable. The feasible domain of two-impulse Earth-Moon transfers is divided by these critical values into ranges a, b, c, and d \cite{topputoOptimalTwoimpulseEarth2013a}.

## Physical Mechanism and Engineering Value

Energy ranges map directly onto transfer topology. Only orbits with $C$ below $C_1$ can enter the Moon region without an impulse, so arrival orbits that can be ballistically captured must lie in $C_2<C<C_1$. In design, the energy range first screens the feasible region, and a Poincare section then locates concrete transfers within it, shrinking the search space by orders of magnitude. The near-rectilinear halo orbit family occupies an interval on the $C$ axis, and the stability changes within the family correspond to $C$ boundaries, so the energy range is also a coordinate for orbit-family classification.

## Related Concepts

- [Hybrid Differential Dynamic Programming](/en/glossary/dynamics/optimal-control/hddp/)
- [Shape Method](/en/glossary/dynamics/optimal-control/shape-based-method/)
- Differential Dynamic Programming (DDP)
- Second-Order Cone Programming (SOCP)
- [Zero-Velocity Surface (ZVS)](/en/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)
- [Jacobi Integral / Jacobi Constant](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [Low-Energy Transfer](/en/glossary/orbits/low-energy-transfer/)

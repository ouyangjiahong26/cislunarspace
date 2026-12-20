---
title: Tangential
description: The geometric tangency state and tangential maneuver mode in which two spatial orbits at a common intersection point not only coincide in position but have fully collinear, parallel velocity vectors.
keywords: Tangential, orbit design, orbital mechanics, transfer orbit, periodic orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: Tangential
  desc: Your one-stop resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
permalink: /en/glossary/orbits/tangential/
---

# Tangential

## Definition

Tangential refers to the geometric relationship in which two spatial orbits or manifold trajectories at a specific intersection point have strictly coincident position vectors and fully parallel unit tangent velocity vectors. In orbit control, it also refers to a tangential maneuver strategy in which the thrust vector is strictly aligned with the spacecraft's instantaneous velocity tangent direction.

## Physical Mechanism and Engineering Value

Tangential contact and tangential maneuvers exhibit the highest energy conversion efficiency and special dynamical topological properties in cislunar orbit design:

1. Orbit energy extrema and the Oberth effect: according to variational principles in astrodynamics, tangential thrust applied along the velocity vector maximizes the rate of change of mechanical energy per unit impulse ($dE/dt = \mathbf{v} \cdot \mathbf{a_T}$), and is the standard form for eliminating ineffective transverse components and achieving optimal energy transitions.
2. Periodic orbit family contact and transfer bridges: in the restricted three-body problem, the distant retrograde orbit (DRO) family at certain Jacobi constants has an exact tangential geometric relationship with the planar Lyapunov orbit family around the collinear Lagrange points. Using this tangency point, a spacecraft needs only a single impulse or even a zero-impulse tangential perturbation to smoothly enter the long-term stable DRO from the libration-point manifold.
3. Poincaré section phase-space contact: the tangency point appears in the Poincaré section map as a tangency bifurcation point of the Poincaré curve, providing a definite dynamical boundary condition for connectivity analysis of global trajectory branches in multi-body gravitational fields \cite{XuMingDiYueDiNengZhuanYiDeFaShengTiaoJianJiGuiJiGouZao2010}.

## Related Concepts

- [Transfer Family](/en/glossary/orbits/transfer-family/)
- [Trajectory Section Width](/en/glossary/orbits/trajectory-section-width/)
- [Orbit Maintenance Cost](/en/glossary/orbits/orbit-maintenance-cost/)
- [Perilune Selenocentric Distance](/en/glossary/orbits/the-distance-from-the-moons-center-to-the-closest-point-of-a-transfer-trajectory-or-invariant-manifo/)

## References

- Mingotti G, Topputo F, Bernelli-Zazzera F. Low-energy transfers to distant retrograde orbits. *Celestial Mechanics and Dynamical Astronomy*, 2012, 114(1): 169-186.

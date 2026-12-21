---
title: Conservative System
description: A dynamical system whose phase-space volume is preserved. The criterion is that the absolute value of the Jacobian determinant equals 1. Dissipative terms cannot be introduced into a conservative system.
keywords: Conservative System, Conservative System, orbit, dynamics, control
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Conservative System
  desc: A one-stop learning resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Conservative System Explained | Term Definition
  description: A dynamical system whose phase-space volume is preserved. The criterion is that the absolute value of the Jacobian determinant equals 1. Dissipative terms cannot be introduced into a conservative system.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Conservative System Explained | Term Definition
  description: A dynamical system whose phase-space volume is preserved. The criterion is that the absolute value of the Jacobian determinant equals 1. Dissipative terms cannot be introduced into a conservative system.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/conservative-system/
---

# Conservative System

## Definition

A conservative system is a dynamical system whose phase-space volume is preserved by the flow. A symplectic flow always preserves volume, though the converse need not hold. The criterion is that the absolute value of the determinant of the Jacobian matrix of the flow, the state transition matrix, equals 1. Dissipative terms cannot be introduced: damping or drag exchanges energy in one direction, the determinant departs from 1, and the system becomes dissipative \cite{cellettiStabilityChaosCelestial2010}.

## Physical Mechanism and Engineering Value

Hamiltonian systems are the typical conservative systems, and their flows obey Liouville's theorem: a blob of initial phase points keeps its volume. The linearized flow is the symplectic state transition matrix, whose determinant is always 1, which is why the monodromy matrix of a libration point orbit has unit determinant. Volume preservation fixes the possible long-term behavior. There are no attractors, orbits cannot converge to an attracting set, and only periodic, quasi-periodic, or chaotic motion occurs. The circular restricted three-body problem is conservative, has the Jacobi integral, and confines trajectories to an energy surface.

Conservativity shapes cislunar orbit design. No natural mechanism pulls a spacecraft onto a target orbit, so stationkeeping must remove errors actively, and libration point orbit stability is about errors not growing rather than errors decaying. Periodic and quasi-periodic orbits come in families that continue in the Jacobi constant or amplitude, which is the basis of continuation searches of cislunar orbit families \cite{doedelComputationPeriodicSolutions2003}. In conservative models the eigenvalues of the monodromy matrix come in reciprocal pairs, so errors grow exponentially along unstable directions and contract along stable ones, which is where stable manifolds come from, without the all-direction contraction of dissipative systems.

## Related Concepts

- [Dissipative System](/en/glossary/dynamics/foundations/dissipative-system/)
- [Hamiltonian](/en/glossary/dynamics/foundations/hamiltonian/)
- [Zero-Velocity Surface (ZVS)](/en/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)
- [Lyapunov Stability](/en/glossary/dynamics/libration-point-orbits/lyapunov-stability/)
- [Space Manifold Dynamics (SMD)](/en/glossary/dynamics/libration-point-orbits/space-manifold-dynamics/)
- [Spacecraft Local Orbital Coordinate Frames](/en/glossary/dynamics/libration-point-orbits/orbital-coordinate-frames/)

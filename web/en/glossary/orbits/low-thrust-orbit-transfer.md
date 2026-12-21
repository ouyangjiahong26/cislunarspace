---
title: Low-thrust Orbit Transfer
description: An orbital maneuver achieved with continuous low-thrust engines; it requires less propellant than chemical impulsive thrust but takes longer flight time.
keywords: low-thrust orbit transfer, Low-thrust Orbit Transfer, orbit, transfer, periodic orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Low-thrust Orbit Transfer
  desc: One-stop learning for cislunar space research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Low-thrust Orbit Transfer Explained | Term Definition
  description: An orbital maneuver achieved with continuous low-thrust engines; it requires less propellant than chemical impulsive thrust but takes longer flight time.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Low-thrust Orbit Transfer Explained | Term Definition
  description: An orbital maneuver achieved with continuous low-thrust engines; it requires less propellant than chemical impulsive thrust but takes longer flight time.
  image: /logo.png
permalink: /en/glossary/orbits/low-thrust-orbit-transfer/
related:
  - ref: orbits/multi-revolution-transfer
    relation: related
---

# Low-thrust Orbit Transfer

## Definition

A low-thrust orbit transfer is an orbital maneuver carried out with a continuous low-thrust engine. Compared with chemical impulsive thrust, it needs less propellant but takes a longer flight time \cite{pozziOptimalLowthrustOrbit2025}.

## Physical Mechanism and Engineering Value

Electric propulsion has a far higher specific impulse than chemical propulsion, so each unit of propellant delivers more velocity change, but the thrust is small and the acceleration is far below gravitation. The orbit therefore changes slowly and continuously instead of being stitched from a few impulses. Mathematically the transfer is an optimal control problem: minimize fuel or time under a thrust magnitude bound and a specific impulse, and Pontryagin's principle gives a bang-bang structure in which the thrust points along the primer vector (the costate vector conjugate to velocity) and takes either zero or its bound. In the circular restricted three-body problem, placing the thrust arcs where the dynamics are sensitive, near manifolds or close to the Moon, buys a larger orbit change for the same velocity change.

Direct methods, successive convex optimization, or indirect methods solve the problem, with thrust-magnitude continuation or the energy-to-fuel homotopy improving convergence. In engineering it suits cargo and deep-space missions, but long flights bring navigation error, missed thrust events, and power constraints. Combining it with invariant manifolds shortens the flight time.

## Related Concepts

- Lunar Free-Return Orbit (LFO)
- [Weak Stability Boundary-like Ballistic Transfer (WSB-like)](/en/glossary/orbits/weak-stability-boundary-transfer-trajectory/)
- [Planar Lunar Orbit](/en/glossary/orbits/moon-centered-orbit/)
- [Single-shooting Differential Corrector](/en/glossary/orbits/ssdc/)
- [Multi-Revolution Transfer](/en/glossary/orbits/multi-revolution-transfer/)
- [Forced Coast](/en/glossary/dynamics/perturbation-models/forced-coast/)
- [Low-Thrust Trajectory](/en/glossary/orbits/low-thrust-trajectory/)
- [Control Acceleration](/en/glossary/orbits/control-acceleration/)
- [Energy-to-Fuel Homotopy Continuation](/en/glossary/orbits/energy-to-fuel-homotopy-continuation/)
- [Missed Thrust Event (MTE)](/en/glossary/orbits/missed-thrust-event/)
- [Thrust-Magnitude Continuation](/en/glossary/orbits/thrust-magnitude-continuation/)

---
title: Periodic Orbit Family
description: A set of periodic orbits that vary continuously with a certain parameter, such as the Halo orbit family .
keywords: Periodic Orbit Family, transfer orbit, periodic orbit, Halo orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Periodic Orbit Family
  desc: A one-stop learning resource for cislunar space research frontiers, terminology definitions, and tools.
  image: /logo.png
og:
  title: Periodic Orbit Family Explained | Terminology Definition
  description: A set of periodic orbits that vary continuously with a certain parameter, such as the Halo orbit family .
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Periodic Orbit Family Explained | Terminology Definition
  description: A set of periodic orbits that vary continuously with a certain parameter, such as the Halo orbit family .
  image: /logo.png
permalink: /en/glossary/orbits/periodic-orbit-family/
---

# Periodic Orbit Family

## Definition

A periodic orbit family is a set of periodic orbits that vary continuously with one parameter, usually the Jacobi constant, the energy, or one of the amplitudes, such as the halo orbit family \cite{gaoLowthrustStationkeepingControl2023}. Neighbouring members are geometrically close, and the way a family evolves, through bifurcations and terminations, reflects the global dynamical structure of the system.

## Physical Mechanism and Engineering Value

A family is computed by numerical continuation: starting from a known periodic solution, the period or one state component is used as the continuation variable, differential correction keeps the periodicity conditions, and the solver steps to the neighbouring member. As the Jacobi constant varies along the family, members may turn from stable to unstable, meet another family at a bifurcation, or terminate on a collision or degenerate orbit \cite{liStabilityBifurcationAnalyses2021}. The eigenvalue multipliers of the monodromy matrix give each member's stability and the local direction of its invariant manifolds.

In engineering, a family maps mission requirements into parameter space: amplitude, period, observation geometry, and station-keeping cost all vary along it, so designers screen the whole family for members that satisfy the constraints. Transfer design uses the family's continuity to build initial guesses, as in orbit chaining, and once a target orbit is chosen its station-keeping strategy is assessed on that member and its neighbours. Low-thrust station-keeping studies for near-rectilinear halo orbits are carried out on specific members of the halo family \cite{gaoLowthrustStationkeepingControl2023}.

## Related Concepts

- [Low-Energy Lunar Transfer](/en/glossary/orbits/low-energy-transfer/)
- [Inner and Outer Transfer](/en/glossary/orbits/low-energy-transfer/)
- Phasing Trajectory
- Periapsis Distance
- [Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Resonant Orbit Family](/en/glossary/orbits/resonant-orbit-family/)
- [Numerical Continuation](/en/glossary/dynamics/numerical-methods/continuation/)
- [Orbit Chaining](/en/glossary/orbits/orbit-chaining/)

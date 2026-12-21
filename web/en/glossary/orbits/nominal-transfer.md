---
title: Nominal Transfer
description: The baseline transfer computed in the circular restricted three-body problem or an ephemeris model under nominal parameters, used as the reference for navigation corrections and guidance.
keywords: Nominal Transfer, orbit design, orbit transfer, periodic orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Nominal Transfer
  desc: One-stop learning for cislunar space research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Nominal Transfer Explained | Term Definition
  description: The baseline transfer computed in the circular restricted three-body problem or an ephemeris model under nominal parameters, used as the reference for navigation corrections and guidance.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Nominal Transfer Explained | Term Definition
  description: The baseline transfer computed in the circular restricted three-body problem or an ephemeris model under nominal parameters, used as the reference for navigation corrections and guidance.
  image: /logo.png
permalink: /en/glossary/orbits/nominal-transfer/
---

## Definition

A nominal transfer is the baseline transfer orbit obtained under a nominal model (the circular restricted three-body problem, patched two three-body systems, or a high-fidelity ephemeris) and nominal design parameters. The spacecraft is meant to follow it, while navigation errors, thrust misexecution, and model errors are removed by corrective maneuvers and closed-loop guidance. In cislunar space, a nominal transfer is first approximated by manifold patching or a Lambert-type impulsive solution, then converged by differential correction to satisfy the endpoint and continuity constraints, and finally transitioned to the ephemeris model \cite{guzzettiRapidTrajectoryDesign2016}.

## Physical Mechanism and Engineering Value

The nominal transfer fixes one solution of the two-point boundary value problem as a flyable reference. Its design parameters include the departure and arrival orbits, the Jacobi constant or energy, the departure phase, and the flight time. Their continuous variation forms transfer families, and the derivatives of the nominal solution with respect to these parameters give the tangent to the family curves, which quantifies launch-window and insertion sensitivity. In flight, the difference between the measured state and the nominal state feeds the guidance law and yields corrective impulses, so the accuracy of the nominal solution sets the size of the corrections. Low-energy nominal solutions depend on the Sun-Earth-Moon phase, which drifts and leaves only a few usable days per month.

## Related Concepts

- Periodic Orbit
- Libration Point Orbit
- Orbit Transfer
- [Low-Energy Transfer](/en/glossary/orbits/low-energy-transfer/)
- [Differential Correction and Shooting Method](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [Nominal Orbit](/en/glossary/orbits/nominal-orbit/)

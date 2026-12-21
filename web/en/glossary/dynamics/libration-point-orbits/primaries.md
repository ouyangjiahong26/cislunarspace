---
title: Primaries
description: The two massive bodies in circular orbit in the restricted three-body problem. The larger is denoted m₁ and the smaller m₂, and the third body's mass m₃ is much smaller than both.
keywords: primaries, Primaries, orbit design, optimal control, dynamics modeling, impulse maneuver
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Primaries
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Primaries Explained | Term Definition
  description: The two massive bodies in circular orbit in the restricted three-body problem. The larger is denoted m₁ and the smaller m₂, and the third body's mass m₃ is much smaller than both.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Primaries Explained | Term Definition
  description: The two massive bodies in circular orbit in the restricted three-body problem. The larger is denoted m₁ and the smaller m₂, and the third body's mass m₃ is much smaller than both.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/primaries/
---

# Primaries

## Definition

The primaries are the two massive bodies in circular orbit in the restricted three-body problem. The larger is denoted m₁ and the smaller m₂, and the third body's mass m₃ is so much smaller than both that it does not affect the primaries' motion \cite{szebehelyTheoryOrbitRestricted1967}.

## Physical Mechanism and Engineering Value

The primaries revolve about their common barycenter with the same angular velocity. Normalizing their separation, total mass, and angular velocity leaves a single parameter, the mass ratio, in the equations of motion. The locations of the five libration points, the shape of the Hill region, and the stability of periodic orbit families are all set by it. In the Earth-Moon system the primaries are Earth and Moon. In the Sun-Earth system they are the Sun and Earth. Choosing the primaries is choosing the three-body model: Earth-Moon libration point orbits use Earth and Moon, observing orbits near the Sun-Earth L2 use the Sun and Earth, and accounting for the Sun's effect on cislunar space requires a third massive body and a bicircular or four-body model.

In engineering, the choice of primaries fixes the orientation of the rotating frame, the normalization constants, and the conversion of dimensionless results back to physical units, and it sets the degree of instability near the libration points, which drives station-keeping cost and transfer time scales. Departures from the circular assumption, such as eccentricity and lunar inclination, are treated as perturbations in ephemeris models \cite{gomezDynamicsMissionDesign2001Vol1}.

## Related Concepts

- [Adjoint-Control Transformation](/en/glossary/dynamics/optimal-control/adjoint-control-transformation/)
- [Lyapunov Orbit](/en/glossary/orbits/lyapunov-orbit/)
- State Transition Matrix
- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
- [Libration Point / Lagrange Point](/en/glossary/dynamics/libration-point-orbits/libration-point/)
- [Bicircular Restricted Four-Body Problem (BCR4BP)](/en/glossary/dynamics/libration-point-orbits/bcr4bp/)
- [Sun-Earth System](/en/glossary/orbits/sun-earth-system/)

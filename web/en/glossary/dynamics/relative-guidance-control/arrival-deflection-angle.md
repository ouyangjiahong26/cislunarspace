---
title: Arrival Deflection Angle
description: The angle between the insertion velocity vector and the local DRO velocity at arrival, positive counterclockwise.
keywords: arrival deflection angle, Arrival Deflection Angle, orbital dynamics, multibody problem, perturbation
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Arrival Deflection Angle
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Arrival Deflection Angle Explained | Term Definition
  description: The angle between the insertion velocity vector and the local DRO velocity at arrival, positive counterclockwise.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Arrival Deflection Angle Explained | Term Definition
  description: The angle between the insertion velocity vector and the local DRO velocity at arrival, positive counterclockwise.
  image: /logo.png
permalink: /en/glossary/dynamics/relative-guidance-control/arrival-deflection-angle/
---

## Definition

The arrival deflection angle is the angle, positive counterclockwise and negative clockwise, between the impulse velocity vector applied at arrival and the local velocity vector of the distant retrograde orbit. It measures how far the velocity vector must be rotated to become tangent to the target orbit and is a geometric parameter of DRO capture analysis \cite{wangMechanismAnalysisDRO2025}.

## Physical Mechanism and Engineering Value

The deflection angle, together with the insertion velocity increment and the arrival relative velocity, sets the capture cost. An angle near zero means the arrival velocity is already tangent to the DRO and only a radial correction is needed; an angle near $\pi$ means reversal, with a velocity increment of about twice the speed. In projection-surface matching, the deflection angles of different capture families form feasible regions, and design picks points with small angle and small insertion impulse. The angle also depends on solar phase and transfer type: low-energy transfers arriving along manifolds usually have small deflection angles, while direct transfers have large ones.

## Related Concepts

- Lunar Fly-by Method
- Reachability Set
- Maximum-Energy Escape Trajectory
- [Laplace Method](/en/glossary/dynamics/foundations/laplace-method/)
- [Lunar DRO Insertion Delta-V](/en/glossary/orbits/v/)
- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)
- [DRO Capture Projection Surface](/en/glossary/observation/dro-capture-projection-surface/)

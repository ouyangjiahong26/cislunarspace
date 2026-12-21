---
title: Single-shooting Differential Corrector
description: A shooting method that generates periodic orbits by adjusting the initial velocity so that the trajectory intersects a specified plane perpendicularly; commonly used to generate quasi-periodic DROs in full-ephemeris models.
keywords: Single-shooting Differential Corrector, Single-shooting Differential Corrector, SSDC, orbit, transfer, periodic orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Single-shooting Differential Corrector
  desc: Your one-stop resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Single-shooting Differential Corrector Explained | Term Definition
  description: A shooting method that generates periodic orbits by adjusting the initial velocity so that the trajectory intersects a specified plane perpendicularly; commonly used to generate quasi-periodic DROs in full-ephemeris models.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Single-shooting Differential Corrector Explained | Term Definition
  description: A shooting method that generates periodic orbits by adjusting the initial velocity so that the trajectory intersects a specified plane perpendicularly; commonly used to generate quasi-periodic DROs in full-ephemeris models.
  image: /logo.png
permalink: /en/glossary/orbits/ssdc/
---

# Single-shooting Differential Corrector

## Definition

A single-shooting differential corrector is a shooting method that generates periodic orbits by guessing an initial state, integrating for half a period or a full period, and correcting the initial velocity with the state transition matrix until the trajectory crosses a specified plane perpendicularly. It is commonly used to generate quasi-periodic DROs in full-ephemeris models \cite{wangJointNavigationPerformance2019}.

## Physical Mechanism and Engineering Value

In the circular restricted three-body problem, a periodic orbit symmetric about the x-axis crosses that axis with velocity perpendicular to it, so the integration starts on the axis with zero radial velocity and runs to the next crossing, where the transverse velocity component must vanish. The derivatives of this constraint with respect to the initial velocity come from the state transition matrix, and a few Newton iterations converge. A full-ephemeris model has no such symmetry, but DROs are stable and errors within one period do not grow, so the condition is relaxed to a perpendicular crossing of some reference plane, for example the Earth-Moon line at the epoch. The corrected trajectory repeats its geometry every revolution without closing exactly, which is a quasi-periodic DRO.

Single shooting is simple and fast, suited to generating DRO families in bulk as target orbits for navigation constellations and transfers. For unstable orbits, multiple shooting should be used instead so that exponential divergence within the integration span does not eat the correction accuracy.

## Related Concepts

- Lunar Free-Return Orbit (LFO)
- [Weak Stability Boundary-like Ballistic Transfer (WSB-like)](/en/glossary/orbits/weak-stability-boundary-transfer-trajectory/)
- [Planar Lunar Orbit](/en/glossary/orbits/moon-centered-orbit/)
- [Low-thrust Orbit Transfer](/en/glossary/orbits/low-thrust-orbit-transfer/)
- [Direct Shooting](/en/glossary/dynamics/optimal-control/direct-shooting/)
- [Differential Correction and Shooting Method](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [Multiple Shooting Method](/en/glossary/orbits/multiple-shooting/)
- [Orthogonal Plane-Crossing Condition](/en/glossary/orbits/orthogonal-plane-crossing-condition/)
- [Quasi-Periodic Distant Retrograde Orbit (QPDRO)](/en/glossary/orbits/quasi-periodic-dro/)
- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)

---
title: Halo Orbit Insertion (HOI)
description: An insertion method in which the spacecraft performs a final maneuver near the Halo orbit to enter the Halo orbit directly. In the Genesis mission, after flying along the transfer orbit to the libration-point region, the spacecraft matched the Halo orbit at a predetermined position and time with a single velocity-increment impulse. Compared with stable-manifold insertion, the target of HOI is the orbit itself (a curve), so the parameter space is smaller and optimization converges better.
keywords: Halo orbit insertion, Halo Orbit Insertion, HOI, HOI, orbits
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Halo Orbit Insertion (HOI)
  desc: A one-stop learning resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Halo Orbit Insertion (HOI) Explained | Term Definition
  description: An insertion method in which the spacecraft performs a final maneuver near the Halo orbit to enter the Halo orbit directly. In the Genesis mission, after flying along the transfer orbit to the libration-point region, the spacecraft matched the Halo orbit at a predetermined position and time with a single velocity-increment impulse. Compared with stable-manifold insertion, the target of HOI is the orbit itself (a curve), so the parameter space is smaller and optimization converges better.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Halo Orbit Insertion (HOI) Explained | Term Definition
  description: An insertion method in which the spacecraft performs a final maneuver near the Halo orbit to enter the Halo orbit directly. In the Genesis mission, after flying along the transfer orbit to the libration-point region, the spacecraft matched the Halo orbit at a predetermined position and time with a single velocity-increment impulse. Compared with stable-manifold insertion, the target of HOI is the orbit itself (a curve), so the parameter space is smaller and optimization converges better.
  image: /logo.png
permalink: /en/glossary/orbits/hoi/
related:
  - ref: orbits/tcm
    relation: related
---

# Halo Orbit Insertion (HOI)

## Definition

An insertion method in which the spacecraft performs a final maneuver near the Halo orbit to enter the Halo orbit directly. In the Genesis mission, after flying along the transfer orbit to the libration-point region, the spacecraft matched the Halo orbit at a predetermined position and time with a single velocity-increment impulse \cite{serbanHaloOrbitMission2002}. Compared with stable-manifold insertion, the target of HOI is the orbit itself (a curve), so the parameter space is smaller and optimization converges better \cite{serbanHaloOrbitMission2002}.

## Application Value

This term has important application value in cislunar mission planning and execution.

## Physical Mechanism and Engineering Value

A Halo orbit is an unstable periodic orbit in the three-body gravitational field. Its phase-space saddle structure means that if the spacecraft deviates from the orbit, it will rapidly diverge and drift away along the unstable manifold. The timing and velocity increment vector of Halo orbit insertion must be computed precisely. Usually the point of minimum orbital velocity or the point tangent to the invariant manifold is chosen as the burn location, so as to minimize insertion fuel consumption and ensure entry into a closed periodic orbit.

## Related Concepts

- Libration Point Orbit (LPO)
- [Minimum Parking Orbit (MPO)](/en/glossary/orbits/mpo/)
- [Super-Geostationary Transfer Orbit (sGTO)](/en/glossary/orbits/sgto/)
- Deployment Trajectory
- [Trajectory Correction Maneuver](/en/glossary/orbits/tcm/)
- [Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [Differential Correction](/en/glossary/dynamics/numerical-methods/differential-correction/)

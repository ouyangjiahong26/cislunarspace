---
title: Reference Orbit
description: A nominal orbit used in space navigation systems and constellation design as a theoretical baseline, nominal geometric configuration, or central trajectory for state estimation.
keywords: reference orbit, Reference Orbit, navigation constellation, orbital baseline, nominal trajectory
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-12
wechatShare:
  title: Reference Orbit
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
permalink: /en/glossary/navigation/reference-orbit/
related:
  - ref: navigation/pnt
    relation: related
---

# Reference Orbit

## Definition

A reference orbit refers to a theoretical periodic or quasi-periodic orbit used in the demonstration of cislunar navigation and communication constellations, autonomous orbit determination filtering, relative guidance, and autonomous station-keeping control as the system's nominal motion baseline, Taylor expansion center, and geometric configuration alignment baseline.

## Physical Mechanism and Engineering Value

In the cislunar three-body gravitational environment, the dynamical characteristics of the reference orbit determine the overall indicators of system-wide coverage, tracking and control, and maintenance cost:

1. Configuration coverage and geometric dilution of precision: The spatial geometric orientation of the reference orbit determines its visibility multiplicity and [Geometric Dilution of Precision (GDOP)](/en/glossary/navigation/dilution-of-precision/) for the lunar south pole, polar permanently shadowed craters, and cislunar transfer corridors. For example, a high-eccentricity Near-Rectilinear Halo Orbit (NRHO) has a long dwell time near the Moon and can provide long-term stable elevation-angle coverage of the lunar polar regions\cite{JinShouCongJiYuNRHODeYueQiuQuanQiuDingWeiXiTongXingZuoYanJiu2025}.
2. Dynamical stability and maintenance cost: The Distant Retrograde Orbit (DRO) has extremely high orbit self-stability, with an annual average orbit maintenance velocity increment close to zero. In contrast, collinear libration-point Halo orbits and NRHOs are weakly unstable and require periodic millimeter-per-second-level small control pulses applied based on the reference orbit\cite{whitleyOptionsStagingOrbits2016}.
3. Linearization baseline for state filtering: In the extended Kalman filter and in integrating variational equations for orbit prediction, the reference orbit serves as the central nominal orbit, ensuring convergence and numerical stability of deviation motion within the locally linearized region.

Scientific selection of reference orbits is the primary prerequisite for the top-level architecture design of cislunar space-based [Positioning, Navigation, and Timing](/en/glossary/navigation/pnt/) systems and communication relay constellations.

## Related Concepts

- [Halo Orbit Rendezvous](/en/glossary/navigation/halo-orbit-rendezvous/)
- [Orbit Maintenance Cost](/en/glossary/orbits/orbit-maintenance-cost/)
- [Unscented Transformation, UT](/en/glossary/navigation/ut/)
- [Wait Time](/en/glossary/navigation/wt/)
- [Positioning, Navigation, and Timing (PNT)](/en/glossary/navigation/pnt/)

---
title: Orbit Maintenance Cost
description: The cumulative velocity increment and propellant fraction a spacecraft must expend over its entire orbital lifetime to overcome natural gravitational perturbations, non-gravitational perturbations, and orbital instability.
keywords: Orbit Maintenance Cost, orbit keeping, perturbation control, station keeping
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-12
wechatShare:
  title: Orbit Maintenance Cost
  desc: A one-stop learning resource for cislunar space research frontiers, terminology definitions, and tools.
  image: /logo.png
permalink: /en/glossary/orbits/orbit-maintenance-cost/
related:
  - ref: orbits/llo
    relation: related
---

# Orbit Maintenance Cost

## Definition

Orbit Maintenance Cost refers to the annual average velocity increment ($\Delta v$) and propellant mass fraction required for a spacecraft to execute a long-duration station-keeping mission on a specific nominal orbit (such as a near-rectilinear Halo orbit NRHO, a Halo orbit, a distant retrograde orbit DRO, or a low lunar orbit LLO), eliminating external perturbations and initial orbit insertion errors through closed-loop orbit control and ensuring the spacecraft remains within the nominal orbit corridor.

## Physical Mechanism and Engineering Value

The complex dynamical perturbation environment in cislunar space causes the maintenance costs of different orbit configurations to differ by orders of magnitude:

1. Intrinsic orbital stability: Distant retrograde orbits (DROs) possess long-term self-stability under perturbations, with intrinsic characteristic multipliers of unit modulus and theoretically very low maintenance costs of less than 1–2 m/s/year \cite{bezroukLongDurationStability2014}. In contrast, collinear libration-point Halo orbits and some NRHOs exhibit saddle-point unstable modes (multiplier magnitude greater than 1), where small perturbations diverge exponentially over time and require optimal sliding-mode control or Floquet-mode target-point maneuvers to periodically apply small-thrust impulses \cite{guzzettiStationkeepingAnalysisSpacecraft2017}.
2. Coupling of perturbation sources: Low lunar orbits are strongly perturbed by lunar high-order non-spherical gravity (mascons), causing rapid drift in eccentricity and inclination, with annual maintenance costs as high as tens to hundreds of meters per second. High libration-point orbits are mainly affected by solar third-body gravitational perturbations and solar radiation pressure (SRP).
3. Lifetime design baseline: Orbit maintenance cost is a key criterion determining propellant loading, dry-to-wet mass ratio, payload fraction, and on-orbit operational lifetime for deep-space probes and lunar space stations.

## Related Concepts

- [Reference Orbit](/en/glossary/navigation/reference-orbit/)
- [Lunar Synodic Resonance (LSR)](/en/glossary/dynamics/libration-point-orbits/lsr/)
- [GRAIL Gravity Field Model](/en/glossary/observation/grgm660prim/)
- [Tangential](/en/glossary/orbits/tangential/)
- [Low Lunar Orbit (LLO)](/en/glossary/orbits/llo/)

## References

- Chen Shiyu, Xu Ming, Peng Qibo. Orbit Design and Maintenance Control Methods for Cislunar Constellations. Acta Aeronautica et Astronautica Sinica, 2024, 45(12): 328841.

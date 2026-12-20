---
title: General Mission Analysis Tool (GMAT)
description: A high-precision open-source deep-space mission analysis, orbit design, dynamics simulation, and propellant optimization system developed by NASA.
keywords: General Mission Analysis Tool, General Mission Analysis Tool, GMAT, other
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: General Mission Analysis Tool (GMAT)
  desc: One-stop learning of cislunar space research frontiers, term definitions, and tool resources.
  image: /logo.png
permalink: /en/glossary/other/gmat/
related:
  - ref: other/spice
    relation: related
---

# General Mission Analysis Tool (GMAT)

## Definition

The General Mission Analysis Tool (GMAT) is a large-scale open-source engineering computation software for space mission simulation, high-precision orbit propagation, orbit determination, and trajectory optimization, led by NASA's Goddard Space Flight Center (GSFC) and jointly developed with global industry and academia.

## Physical Mechanism and Engineering Value

GMAT features high-fidelity dynamical modeling and a highly modular, extensible architecture, making it an industry benchmark for deep-space mission engineering design:

1. Full-scale high-fidelity force environment modeling: it includes JPL high-precision planetary ephemerides (DE405/DE421/DE430, etc.), ultra-high-order Earth and lunar nonspherical gravity field models (such as JGM-3 and GRGM660PRIM), solar radiation pressure (SRP) models, relativistic gravity corrections, and atmospheric drag models, accurately capturing complex gravitational perturbations in cislunar space and deep space.
2. Powerful orbit guidance and targeting engine: GMAT integrates a differential correction shooting algorithm and nonlinear programming optimizers based on sequential quadratic programming (SQP) (such as VF13ad and the SNOPT interface), efficiently handling constrained boundary-value problems such as multi-burn sequences, parking orbit injection, lunar orbit insertion (LOI), and trajectory correction maneuvers (TCM).
3. Validated by space engineering practice: as a core official NASA tool, GMAT has been successfully applied to actual orbit operations control and end-to-end simulation verification for numerous well-known space projects, including the Lunar Reconnaissance Orbiter (LRO), the Magnetospheric Multiscale mission (MMS), Artemis cislunar exploration, and the OSIRIS-REx asteroid sample return\cite{foltaEarthMoonLibration2014}.

## Related Concepts

- [Systems Tool Kit (STK)](/en/glossary/other/stk/)
- [SPICE Ephemeris Toolkit (Spacecraft Planet Instrument C-matrix Events)](/en/glossary/other/spice/)
- [Adaptive Trajectory Design (ATD)](/en/glossary/other/atd/)
- [GRAIL Gravity Field Model](/en/glossary/observation/grgm660prim/)
- [Reference Orbit](/en/glossary/navigation/reference-orbit/)

## References

- Hughes S P, Qureshi R H, Cooley D S, et al. General Mission Analysis Tool (GMAT) of NASA. *AIAA/AAS Astrodynamics Specialist Conference*, Toronto, Canada, 2010: AIAA 2010-8034.

---
title: GRAIL Gravity Field Model
description: A high-precision, high-degree spherical harmonic coefficient model of the Moon's nonspherical gravitational potential, constructed by inversion from the NASA GRAIL twin-satellite gravity gradiometry data.
keywords: GRAIL gravity field model, GRAIL Gravity Field Model, GRGM660PRIM, observation
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-13
wechatShare:
  title: GRAIL Gravity Field Model
  desc: A one-stop learning resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
permalink: /en/glossary/observation/grgm660prim/
---

# GRAIL Gravity Field Model

> Term source: High-degree gravity models from GRAIL primary and extended mission data (Lemoine et al., 2014) and The JPL lunar gravity field to spherical harmonic degree 660 from the GRAIL Primary Mission (Konopliv et al., 2013)

## Definition

The GRAIL gravity field model refers to a high-degree spherical harmonic coefficient model of the lunar gravitational field obtained by combining high-precision inter-satellite range and range-rate data acquired by the NASA Gravity Recovery and Interior Laboratory (GRAIL) twin-satellite microwave ranging system with precision orbit determination and least-squares fitting inversion. Typical versions include GRGM660PRIM, GL0900C, and others, with maximum degree reaching 660 and even beyond 900\cite{lemoineGRGM900CDegree9002014,konoplivJPLLunarGravity2013}.

## Physical Mechanism and Engineering Value

The Moon's interior is inhomogeneous, and large mass concentrations (mascons) are widely distributed on the lunar surface, causing the lunar gravity field to exhibit strongly irregular nonspherical perturbation characteristics:

1. Mathematical form of the gravitational potential expansion: The lunar gravitational potential is usually expanded in spherical coordinates as a spherical harmonic series of associated Legendre polynomials. High-degree models can characterize local gravity anomalies produced by the lunar far side, craters, and deep geological structures with great precision.
2. Orbit evolution and lifetime prediction: On arcs near perilune of low lunar orbits (LLOs) and near-rectilinear halo orbits (NRHOs), lunar nonspherical gravitational perturbations (especially even zonal harmonics J2, low-degree tesseral harmonics, and mascon gravity) are the main dynamical factors causing eccentricity drift, perilune altitude decay, and even lunar impact.
3. High-fidelity ephemeris integration: In deep-space orbit design and autonomous navigation filtering, the GRGM660PRIM model provides a centimeter-level benchmark for gravitational perturbation calculations and is a core input for accurately evaluating orbit maintenance delta-v, designing frozen orbits, and ensuring long-term safe spacecraft operation in orbit.

## Related Concepts

- [Reference Orbit](/en/glossary/navigation/reference-orbit/)
- [Orbit Maintenance Cost](/en/glossary/orbits/orbit-maintenance-cost/)
- [Systems Tool Kit (STK)](/en/glossary/other/stk/)

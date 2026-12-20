---
title: Systems Tool Kit (STK)
description: An industry-grade commercial software suite widely used for full-lifecycle space mission design, orbital dynamics simulation, sensor coverage and line-of-sight analysis, and multi-domain collaborative assessment.
keywords: Satellite Tool Kit, Systems Tool Kit, STK, other
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Systems Tool Kit (STK)
  desc: A one-stop learning resource for cislunar space research frontiers, terminology definitions, and tools.
  image: /logo.png
permalink: /en/glossary/other/stk/
related:
  - ref: other/spice
    relation: related
---

# Systems Tool Kit (STK)

## Definition

Systems Tool Kit (formerly Satellite Tool Kit, STK) is a commercial software platform for high-fidelity space and multi-domain joint operations mission modeling, orbital dynamics simulation, and space situational awareness, developed by Analytical Graphics, Inc. (AGI) under Ansys of the United States.

## Physical Mechanisms and Engineering Value

STK has deep engineering accumulation in space mission geometry computation, dynamics propagation, and multi-physics collaborative simulation:

1. Multi-fidelity orbit propagation and deep space maneuver modules: STK includes two-line element SGP4/SDP4 propagators, a high-precision numerical orbit propagator (HPOP), and the Astrogator professional maneuver flight planning module for cislunar and deep space missions, supporting multiple shooting corrections, low-thrust continuous propulsion, and gravity-assist flyby trajectory design.
2. Complex space-time geometry and line-of-sight link analysis: it accurately computes line-of-sight geometric access windows (Access) between a spacecraft and lunar landing sites, ground TT&C stations, and space relay satellites, antenna gain and carrier-to-noise ratio, solar array illumination and occultation ratios, and sensor effective coverage revisit periods.
3. Full-lifecycle digital engineering collaboration: STK supports seamless secondary development and automated testing through MATLAB, Python, and C++ APIs, and is widely used in cislunar communication and navigation constellation architecture studies, illumination assessment of lunar polar lander landing sites, and engineering development and flight operations of cislunar space situational awareness (SDA) systems\cite{foltaEarthMoonLibration2014}.

## Related Concepts

- [General Mission Analysis Tool (GMAT)](/en/glossary/other/gmat/)
- [SPICE Toolkit (Spacecraft Planet Instrument C-matrix Events)](/en/glossary/other/spice/)
- [Adaptive Trajectory Design (ATD)](/en/glossary/other/atd/)
- [GRAIL Gravity Field Model](/en/glossary/observation/grgm660prim/)
- [Reference Orbit](/en/glossary/navigation/reference-orbit/)

## References

- Analytical Graphics, Inc. *STK Astrogator Users Guide*. Exton, PA: AGI, 2021.

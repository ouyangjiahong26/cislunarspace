---
title: Multi-Body Constellation
description: A constellation system in which multiple satellites are deployed in various orbits such as lunar orbits and libration point orbits to jointly provide lunar surface coverage, relay communication, and navigation positioning. Typical designs include a two-satellite relay for continuous coverage of the lunar south pole and hybrid-orbit full-lunar-surface coverage schemes.
keywords: Constellation, multi-body constellation, lunar south pole coverage, full lunar surface coverage, near-Moon space constellation
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-12
wechatShare:
  title: Multi-Body Constellation
  desc: One-stop learning for cislunar space research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Multi-Body Constellation Explained | Term Definition
  description: A constellation system in which multiple satellites are deployed in various orbits such as lunar orbits and libration point orbits to jointly provide lunar surface coverage, relay communication, and navigation positioning. Typical designs include a two-satellite relay for continuous coverage of the lunar south pole and hybrid-orbit full-lunar-surface coverage schemes.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Multi-Body Constellation Explained | Term Definition
  description: A constellation system in which multiple satellites are deployed in various orbits such as lunar orbits and libration point orbits to jointly provide lunar surface coverage, relay communication, and navigation positioning. Typical designs include a two-satellite relay for continuous coverage of the lunar south pole and hybrid-orbit full-lunar-surface coverage schemes.
  image: /logo.png
permalink: /en/glossary/orbits/multi-body-constellation/
related:
  - ref: orbits/elfo
    relation: related
---

# Multi-Body Constellation

## Definition

A constellation is a system of multiple satellites working cooperatively. Cislunar constellations deploy satellites in various orbits such as lunar orbits and libration point orbits to provide lunar surface coverage, relay communication, and navigation positioning services. multi-body constellation is the conventional term in the literature (e.g., Trabacchin 2025), referring to multi-satellite/multi-body-orbit constellations without a stricter formal definition. Coverage performance metrics: single-coverage time percentage (CTP) and continuous single-coverage area ratio (SCP) \cite{gao2020coverage}. Navigation requirements use the quadruple coverage ratio (percentage of time at least 4 satellites are simultaneously visible) and the time percentage of [geometric dilution of precision (GDOP)](/en/glossary/navigation/dilution-of-precision/) \cite{chenOrbitDesignMethod2024}.

## Lunar South Pole Coverage

A single satellite in a southern halo orbit (including near-rectilinear) is visible to the south pole only for most of the orbital period (about 63.5% for a 12-day L1 halo, about 96.4% for a 7-day L2 near-rectilinear halo), so continuous coverage requires a two-satellite relay: place two satellites with offset phases (half a period apart) in the same orbit, or place one satellite in each of two orbits with commensurable periods. Five combinations reach 100% (such as twin 7-day L2 NRHOs, or a 7-day L2 halo + 14-day butterfly orbit); the 16-day L1+L2 vertical orbit combination is a counterexample (still 98.41% after relaying) \cite{grebowMultibodyOrbitArchitectures2008} (ground station at Shackleton crater, 89.9°S, full-ephemeris model validation over 180 days). For low-thrust transfers to these coverage orbits, see \cite{ozimekLowthrustTransfersEarthmoon2010}. Engineering scheme for a four-satellite south pole communication constellation: 3 satellites in 3:1 sidereal resonant L2 southern halo orbits + 1 satellite in an L1 southern halo orbit, achieving 100% continuous coverage at a minimum elevation angle of 59° \cite{trabacchinDesignOrbitalInfrastructure2025}.

## Full Lunar Surface Coverage

A single orbit type approaches but falls short of 100%: a 4-satellite halo orbit constellation is imperfect on a fine grid (large out-of-plane amplitude halo orbits give good polar coverage but poor equatorial coverage). 3 equally phased planar DRO satellites reach 99.8% but leave permanent gaps at the polar caps. 4 spatial DRO satellites reach about 99.975%. A hybrid 5-satellite constellation (3 halos + 2 DROs) achieves 100% continuous single coverage of the full lunar surface \cite{gao2020coverage}.

## Near-Moon Space Constellation Construction Roadmap

Chen Shiyu 2024 \cite{chenOrbitDesignMethod2024} proposed three stages: 100% single coverage of the south polar region (Earth relay communication) to 100% quadruple coverage of the polar region (navigation) + 100% single coverage of the full Moon (communication), then to 100% quadruple coverage of the full Moon (full-Moon navigation). The final configuration consists of 12 Elliptical Lunar Frozen Orbits (ELFO, 12 h period, 300 km perilune, in two northern and southern groups covering both poles) + 4 9:2 NRHOs + 2 halo orbits (one each at L1 and L2) + 3 2:1 DROs spaced 120° apart, 21 satellites in total, with GDOP≤5 for at least 72% of the time at any point on the lunar surface.

## Terminology Variant Comparison

| Term | Meaning | Source |
|------|---------|--------|
| Multi-body constellation | Conventional term for multi-satellite/multi-body-orbit constellations | \cite{trabacchinDesignOrbitalInfrastructure2025} |
| Lunar south pole coverage orbit | Part of the southern halo family (a single satellite is visible for most of the period; two satellites relay continuously) | \cite{grebowMultibodyOrbitArchitectures2008} |
| Full lunar surface coverage | 100% continuous single coverage with hybrid orbit types | \cite{gao2020coverage} |
| Near-Moon space constellation | Three-stage construction scheme of lunar + libration point orbits | \cite{chenOrbitDesignMethod2024} |
| ELFO | Elliptical Lunar Frozen Orbit (12 h period, 300 km perilune) | \cite{chenOrbitDesignMethod2024} |

## Related Concepts

- [Formation Flight](/en/glossary/orbits/formation-flight/)
- [Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Near-Rectilinear Halo Orbit (NRHO)](/en/glossary/orbits/nrho/)
- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)
- [Elliptical Lunar Frozen Orbit (ELFO)](/en/glossary/orbits/elfo/)

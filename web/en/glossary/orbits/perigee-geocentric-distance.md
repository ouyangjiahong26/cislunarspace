---
title: Perigee Geocentric Distance
description: The spatial scalar distance from the spacecraft's center of mass to the Earth's center of mass at perigee of its geocentric-dominated orbit or Earth–Moon transfer orbit.
keywords: Perigee Geocentric Distance, orbit geometry, Oberth effect, Earth–Moon transfer
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-13
wechatShare:
  title: Perigee Geocentric Distance
  desc: A one-stop learning resource for cislunar space research frontiers, terminology definitions, and tools.
  image: /logo.png
permalink: /en/glossary/orbits/perigee-geocentric-distance/
---

# Perigee Geocentric Distance

## Definition

Perigee Geocentric Distance (denoted $r_p$) is the magnitude of the radial vector from the Earth's center of mass to the closest point (perigee) on the orbit when a spacecraft travels along a geocentric Keplerian ellipse, hyperbola, or Earth–Moon many-body transfer orbit. It equals the sum of the Earth's mean physical radius and the perigee orbital altitude \cite{curtisOrbitalMechanicsEngineering2008}.

## Physical Mechanism and Engineering Value

Perigee geocentric distance is a key geometric state parameter characterizing launch insertion energy, orbit decay constraints, and many-body shooting transfers:

1. Launch energy and the Oberth effect: Perigee geocentric distance is closely related to the energy of the launch vehicle's parking orbit. For a given perigee velocity, a smaller perigee distance corresponds to a deeper geocentric gravitational well, allowing the spacecraft to fully exploit the Oberth effect by applying maneuvers at perigee to maximize kinetic energy conversion efficiency.
2. Atmospheric reentry and safety corridor: Perigee geocentric distance must be strictly greater than the effective boundary of Earth's dense atmosphere (typically above 6578 km, i.e., an altitude above 200 km) to avoid unexpected orbit decay caused by aerodynamic drag. For lunar return missions, the perigee geocentric distance of the return orbit must be precisely controlled so that it falls within the narrow atmospheric reentry corridor.
3. Initial values for transfer orbit shooting: In the design of low-energy Earth–Moon transfers, distant retrograde orbits (DROs), and libration-point orbit insertion, perigee geocentric distance often forms, together with the perigee phase angle and launch velocity increment, the core independent variables for two-impulse shooting of the departure segment \cite{ZhangChenJiYuShuZhiYanTuoDeRiYueZongHeJieLiDRORuGuiCeLue2024}.

## Related Concepts

- [Geocentric Segment](/en/glossary/orbits/geocentric-segment/)
- [Perilune Selenocentric Distance](/en/glossary/orbits/the-distance-from-the-moons-center-to-the-closest-point-of-a-transfer-trajectory-or-invariant-manifo/)
- [Gravity Assist / Swingby](/en/glossary/orbits/gravity-assist-swingby/)
- [Approach Phase](/en/glossary/orbits/approach-phase/)

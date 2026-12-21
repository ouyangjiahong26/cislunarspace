---
title: Inclination Change
description: The change in the angle between an orbital plane and a reference plane. In cislunar space, the inclination of the vertical stable manifold can be significantly amplified during multiple lunar gravity assists, a key physical mechanism for designing NRHO-to-DRO transfers using vertical instability.
keywords: inclination change, Inclination Change, orbit, periodic orbit, Halo orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Inclination Change
  desc: A one-stop learning resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Inclination Change Explained | Term Definition
  description: The change in the angle between an orbital plane and a reference plane. In cislunar space, the inclination of the vertical stable manifold can be significantly amplified during multiple lunar gravity assists, a key physical mechanism for designing NRHO-to-DRO transfers using vertical instability.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Inclination Change Explained | Term Definition
  description: The change in the angle between an orbital plane and a reference plane. In cislunar space, the inclination of the vertical stable manifold can be significantly amplified during multiple lunar gravity assists, a key physical mechanism for designing NRHO-to-DRO transfers using vertical instability.
  image: /logo.png
permalink: /en/glossary/orbits/inclination-change/
---

# Inclination Change

## Definition

An inclination change is a change in the angle between an orbital plane and a reference plane. In cislunar space, the orbital-plane inclination associated with the manifolds of the vertical instability of the L1 and L2 planar Lyapunov orbits can be altered substantially through several lunar gravity assists, which is the key mechanism for designing NRHO-to-DRO transfers that exploit vertical instability \cite{oshimaUseVerticalInstability2019}.

## Physical Mechanism and Engineering Value

Changing inclination with an impulse costs roughly twice the velocity times the sine of half the inclination change, and the gap between a near-rectilinear halo orbit and a planar DRO is large, so a direct plane change is expensive. Three-body dynamics offers an alternative. A planar Lyapunov orbit is unstable in the vertical direction: a small out-of-plane perturbation grows along the direction of the vertical Lyapunov family, and the manifolds attached to this behavior connect motion with a large out-of-plane amplitude to planar motion, the out-of-plane component shrinking as the planar orbit is approached along them. A spacecraft leaving an NRHO flies by the Moon once or several times. Each flyby rotates the orbital plane, and the trajectory finally joins the manifolds near the planar Lyapunov orbit and slides into the planar DRO.

The geometry and count of the flybys set the accumulated inclination change and the flight time. More flybys cost less but take longer. Design selects the flyby sequence for the required change, matches the states across each flyby by differential correction, and checks flyby altitudes in an ephemeris model.

## Related Concepts

- [Heterospace-system Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Halo Orbit Family](/en/glossary/orbits/halo-orbit/)
- Integrated Transfer-Parking-Rendezvous Orbit Design
- [EL1 Lyapunov Orbit](/en/glossary/orbits/lyapunov-orbit/)
- [Near-Rectilinear Halo Orbit (NRHO)](/en/glossary/orbits/nrho/)
- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)
- [Unpowered Lunar Gravity Assist](/en/glossary/orbits/unpowered-lunar-gravity-assist-unpowered-lga/)

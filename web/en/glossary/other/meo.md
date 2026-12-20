---
title: Medium Earth Orbit (MEO)
description: The Earth orbit regime between low Earth orbit and geostationary orbit, and the main operating regime for navigation satellite constellations. Covers altitude range, dynamical characteristics, radiation environment, and its role in cislunar navigation and transfers.
keywords: medium Earth orbit, Medium Earth Orbit, MEO, navigation satellite, GNSS, Van Allen radiation belt, Earth orbit, cislunar transfer
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: Medium Earth Orbit (MEO)
  desc: The Earth orbit regime between low Earth orbit and geostationary orbit, and the main operating regime for navigation satellite constellations.
  image: /logo.png
og:
  title: Medium Earth Orbit (MEO) Explained | Term Definition
  description: The definition, altitude range, dynamical characteristics, and radiation environment of medium Earth orbit, and its role in cislunar navigation and transfers.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Medium Earth Orbit (MEO) Explained | Term Definition
  description: The definition, altitude range, dynamical characteristics, and radiation environment of medium Earth orbit, and its role in cislunar navigation and transfers.
  image: /logo.png
permalink: /en/glossary/other/meo/
aliases:
  - 中地球轨道
  - Medium Earth Orbit
  - MEO
  - 中轨道
related:
  - ref: other/leo
    relation: related
  - ref: other/geo
    relation: related
  - ref: fundamentals/orbital-perturbations
    relation: related
  - ref: orbits/distant-retrograde-orbit-dro
    relation: related
  - ref: navigation/gnss-sidelobe-signal-navigation
    relation: related
  - ref: other/heo
    relation: related
---

# Medium Earth Orbit (MEO)

## Definition

Medium Earth Orbit (MEO) is the Earth orbit regime between low Earth orbit (LEO) and geostationary orbit (GEO), usually taken as an altitude of 2000 km to 35786 km above the ground. The lower bound is the upper bound of LEO and the upper bound is the GEO altitude, so medium Earth orbit has no unique circular orbit but is a continuous band of orbital altitudes\cite{valladoFundamentalsAstrodynamicsApplications2022}.

By Kepler's third law, the MEO period lies between about 2 hours for LEO and one sidereal day for GEO. At 2000 km altitude it is about 127 minutes, near 20000 km altitude about 12 hours, and approaching 35786 km it approaches 24 hours. Navigation satellite constellations are commonly deployed in this regime, using periods that are simple integer ratios to Earth's rotation to achieve repeating ground tracks, which facilitates ground tracking and constellation maintenance.

## Dynamical Characteristics

MEO dynamics are dominated by Earth's nonspherical gravity field. The J2 term causes precession of the right ascension of the ascending node and drift of the argument of perigee, significantly larger than atmospheric drag, which is negligible at this altitude\cite{valladoFundamentalsAstrodynamicsApplications2022}. As altitude increases, the relative importance of luni-solar third-body gravity and solar radiation pressure compared with Earth's central gravity grows, becoming a perturbation source that cannot be neglected in orbit determination and long-term prediction; see [Orbital Perturbations](/en/glossary/fundamentals/orbital-perturbations/).

Medium Earth orbit traverses the Van Allen radiation belts; the altitudes commonly used by navigation constellations lie mainly in the outer belt. Energetic particle radiation is a main constraint on satellite electronics and solar cell design. The choice of orbit altitude and inclination for navigation constellations therefore requires a trade-off between coverage performance and radiation environment.

## Role in Cislunar Missions

Medium Earth orbit is the main operating regime for navigation satellite constellations. MEO satellites of GPS, GLONASS, Galileo, and BeiDou are distributed at this altitude and provide global positioning, navigation, and timing services downward. Cislunar probes can receive sidelobe signals from these satellites, extending the service of ground navigation systems beyond low Earth orbit; see [GNSS Sidelobe Signal Navigation](/en/glossary/navigation/gnss-sidelobe-signal-navigation/).

Medium Earth orbit is also an available arrival altitude for cislunar transfers. Missions parking in distant retrograde orbit (DRO) can target LEO, MEO, or geosynchronous orbit on their return transfer to Earth, with medium Earth orbit as one option\cite{zhangTransfersLunarDROs2021}; see [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/).

## Related Concepts

- [Low Earth Orbit (LEO)](/en/glossary/other/leo/)
- [Geostationary Orbit (GEO)](/en/glossary/other/geo/)
- [High Earth Orbit (HEO)](/en/glossary/other/heo/)
- [Orbital Perturbations](/en/glossary/fundamentals/orbital-perturbations/)
- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)
- [GNSS Sidelobe Signal Navigation](/en/glossary/navigation/gnss-sidelobe-signal-navigation/)

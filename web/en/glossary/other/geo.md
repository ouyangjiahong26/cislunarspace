---
title: Geostationary Orbit (GEO)
description: A prograde circular orbit in Earth's equatorial plane with a period equal to one sidereal day, in which a satellite appears stationary relative to the ground. Covers orbital parameters, station-keeping conditions, perturbations and orbit maintenance, and its roles in staging and deorbiting for cislunar missions.
keywords: geostationary orbit, Geostationary Orbit, GEO, stationary orbit, Earth equatorial orbit, station keeping, north-south control, east-west control, communication satellite, cislunar transfer
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: Geostationary Orbit (GEO)
  desc: An equatorial circular orbit with a period of one sidereal day, in which a satellite appears stationary relative to the ground.
  image: /logo.png
og:
  title: Geostationary Orbit (GEO) Explained | Term Definition
  description: The definition, orbital parameters, station keeping, and role in cislunar missions of geostationary orbit.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Geostationary Orbit (GEO) Explained | Term Definition
  description: An equatorial circular orbit with a period of one sidereal day, in which a satellite appears stationary relative to the ground.
  image: /logo.png
permalink: /en/glossary/other/geo/
aliases:
  - 地球静止轨道
  - Geostationary Orbit
  - GEO
  - 静止轨道
  - Geostationary Earth Orbit
related:
  - ref: other/leo
    relation: related
  - ref: other/meo
    relation: related
  - ref: orbits/sgto
    relation: related
  - ref: orbits/two-phase-transfer
    relation: related
  - ref: orbits/north-south-control
    relation: related
  - ref: other/geo-deorbiting
    relation: related
  - ref: other/heo
    relation: related
---

# Geostationary Orbit (GEO)

## Definition

The geostationary orbit (Geostationary Orbit, GEO) is a prograde circular orbit in Earth's equatorial plane whose orbital period equals Earth's sidereal rotation day. A satellite on this orbit has the same angular velocity as Earth's rotation and remains at the same longitude as seen from the ground, which is why it is called a geostationary orbit\cite{valladoFundamentalsAstrodynamicsApplications2022}.

Strict stationarity requires three conditions: zero orbital inclination, zero eccentricity, and an orbital period equal to one sidereal day (about 23 hours 56 minutes 4 seconds). By Kepler's third law, the semimajor axis is about 42164 km, corresponding to an altitude of about 35786 km above the ground, and the orbital velocity is about 3.07 km/s\cite{valladoFundamentalsAstrodynamicsApplications2022}. Real satellites use station keeping to maintain inclination and eccentricity within small ranges close to zero; they are not required to be strictly zero.

Geostationary orbit is a special case of geosynchronous orbit. Geosynchronous orbit only requires a period of one sidereal day; its orbital plane may be inclined and its eccentricity may be nonzero. With nonzero inclination the ground track forms a north-south figure-eight; with nonzero eccentricity it forms an east-west line segment. Only when both inclination and eccentricity are close to zero does the ground track shrink to a point.

## Perturbations and Orbit Maintenance

Geostationary orbit is not strictly stable. Tesseral harmonics of Earth's nonspherical gravity field cause the satellite to drift in longitude, and luni-solar gravity causes the orbital inclination to increase slowly. The former is corrected by east-west control and the latter by north-south control. North-south control is the main propellant expense, typically on the order of tens of meters per second per year, while east-west control is usually several meters per second per year\cite{valladoFundamentalsAstrodynamicsApplications2022}. Without north-south control, the inclination increases by about 0.85 degrees per year, and after a decade or more the ground track shows pronounced north-south oscillation.

Orbital slots therefore become a scarce resource in geostationary orbit, and frequency and orbital slot coordination must be completed before use.

## Role in Cislunar Missions

At about 42164 km from Earth's center, geostationary orbit already lies outside low Earth orbit. As altitude increases, the relative importance of luni-solar third-body perturbations and solar radiation pressure compared with Earth's central gravity grows, and the shape function for low-thrust transfers must be treated in segments. Low-thrust cislunar transfers often use the geostationary altitude as a staging point: below this altitude third-body effects are weak and can be described by classical shape functions, while above it the shape function must be corrected\cite{vellutiniShapebasedDesignLowthrust2014}. The two-phase transfer is staged at this altitude; see [Two-Phase Transfer](/en/glossary/orbits/two-phase-transfer/).

Geostationary orbit can also serve as a departure or arrival orbit for cislunar transfers. Studies have used impulsive transfers to send geostationary satellites to lunar gravitational capture orbits, providing a path for lunar observation or disposal of communication satellites at the end of their lives\cite{silvaExtendingGeostationaryOrbit2019}. In space debris management, deorbiting and disposal of end-of-life satellites is one class of application of low-energy cislunar transfers; see [GEO Deorbiting](/en/glossary/other/geo-deorbiting/)\cite{liangClassificationCislunarTrajectories2016}.

## Related Concepts

- [Low Earth Orbit (LEO)](/en/glossary/other/leo/)
- [Medium Earth Orbit (MEO)](/en/glossary/other/meo/)
- [High Earth Orbit (HEO)](/en/glossary/other/heo/)
- [Super-Geostationary Transfer Orbit (sGTO)](/en/glossary/orbits/sgto/)
- [Two-Phase Transfer](/en/glossary/orbits/two-phase-transfer/)
- [North-South Control](/en/glossary/orbits/north-south-control/)
- [GEO Deorbiting](/en/glossary/other/geo-deorbiting/)

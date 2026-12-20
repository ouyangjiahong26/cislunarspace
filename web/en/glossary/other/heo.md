---
title: High Earth Orbit (HEO)
description: The Earth orbit regime at altitudes above geostationary orbit. Covers altitude criteria, dynamics and radiation environment, applications in cislunar missions, and the ambiguity of the HEO abbreviation, which also denotes highly elliptical orbit.
keywords: high Earth orbit, High Earth Orbit, HEO, high orbit, geostationary orbit, Earth orbit, Van Allen radiation belt, cislunar space
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: High Earth Orbit (HEO)
  desc: The Earth orbit regime above geostationary altitude, and the distinction between high Earth orbit and highly elliptical orbit.
  image: /logo.png
og:
  title: High Earth Orbit (HEO) Explained | Term Definition
  description: Altitude criteria, dynamics and radiation environment of high Earth orbit, and its role in cislunar missions.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: High Earth Orbit (HEO) Explained | Term Definition
  description: Altitude criteria, dynamics and radiation environment of high Earth orbit, and its role in cislunar missions.
  image: /logo.png
permalink: /en/glossary/other/heo/
aliases:
  - 高地球轨道
  - High Earth Orbit
  - HEO
related:
  - ref: other/leo
    relation: related
  - ref: other/meo
    relation: related
  - ref: other/geo
    relation: related
  - ref: fundamentals/orbital-perturbations
    relation: related
---

# High Earth Orbit (HEO)

## Definition

High Earth Orbit (HEO) refers to the Earth orbit regime at altitudes above geostationary orbit (GEO). The orbital altitude of GEO is about 35786 km and is commonly used as the lower altitude bound of HEO\cite{valladoFundamentalsAstrodynamicsApplications2022}. Different sources draw the boundary somewhat differently: some classify by near-circular orbit altitude, while others use apogee altitude, the latter allowing perigee below the GEO altitude. GEO itself lies on this boundary and is usually discussed as a separate regime.

For near-circular orbits, an altitude above GEO means a semimajor axis greater than about 42164 km, corresponding to an orbital period longer than one sidereal day (about 23 hours 56 minutes 4 seconds). This is the boundary between near-circular HEO and GEO. High Earth orbit has no unified upper bound; when the orbital altitude approaches the lunar orbit, third-body effects of the Moon and the Sun become dominant and the discussion usually shifts to cislunar orbits. The abbreviation HEO also often denotes highly elliptical orbit (Highly Elliptical Orbit) in the literature, sometimes translated as high elliptical orbit; the difference between the two is discussed in the abbreviation ambiguity section below.

## Abbreviation Ambiguity

In the literature HEO has another expansion, namely highly elliptical orbit (Highly Elliptical Orbit). This usage classifies by orbit shape and refers to elliptical orbits with relatively high eccentricity, typical examples being the Molniya orbit and the Tundra orbit. The Molniya orbit has a period of about 12 hours, an inclination of about 63.4 degrees, and its apogee lies over high northern latitudes, serving communication and coverage in high-latitude regions. The Tundra orbit has a period of about one sidereal day and likewise uses a critical inclination of about 63.4 degrees\cite{valladoFundamentalsAstrodynamicsApplications2022}.

High Earth orbit is classified by altitude and does not require high eccentricity; near-circular orbits can also belong to high Earth orbit. Highly elliptical orbit is classified by shape, and its perigee can be as low as low Earth orbit altitude. Both share the abbreviation HEO, so readers must judge from context which is meant. For the HEO constellation in cislunar navigation augmentation research, HEO means highly elliptical orbit\cite{CuiZhiYingJiYuHEOXingZuoZengQiangDeDiYueKongJianBeiDouGNSSDingWeiXingNengFenXi2025}; HEO in cislunar resonant orbit research is also defined as highly elliptical orbit\cite{PengChaoDiYueKongJianDROYuHEO3121GongZhenGuiDaoYanTuoQiuJieJiQiWenDingXingFenXi2018}.

## Dynamics and Environment

As orbital altitude increases, high-order terms of Earth's nonspherical gravity field decay rapidly, and the absolute magnitude of perturbations such as J2 decreases. The relative importance of luni-solar third-body gravity and solar radiation pressure compared with Earth's central gravity grows, becoming a perturbation source that cannot be neglected in orbit determination and long-term prediction\cite{valladoFundamentalsAstrodynamicsApplications2022}; see [Orbital Perturbations](/en/glossary/fundamentals/orbital-perturbations/). Near GEO altitude, luni-solar gravity causes long-term inclination drift and Earth's tesseral harmonics cause longitude drift, so satellites in geosynchronous orbit require north-south and east-west station keeping.

The lower part of high Earth orbit traverses the outer Van Allen radiation belt. The energetic electron environment is one of the main constraints on spacecraft electronics and solar cell design, and dynamic variations of the outer belt also pose deep-charging risks\cite{brunetImprovingElectronRadiation2023}. Because the orbital period is long, eclipse time per revolution and ground visibility arcs are usually longer than in low Earth orbit, so tracking coverage, thermal environment, and power subsystems must be designed for long-period missions. Electrostatic perturbations in high Earth orbit also affect proximity operations and relative motion\cite{wilsonImpactElectrostaticPerturbations2021}.

## Role in Cislunar Missions

High Earth orbit is the part of Earth orbit adjacent to cislunar space. Its orbital energy is higher than that of low Earth orbit, making it a high-orbit platform connecting the two regions. Space-based optical observation is a typical application. High-orbit platforms can observe cislunar space for long durations and track faint targets such as L2 near-rectilinear halo orbits. Thornton et al. evaluated the tracking availability of GEO and HEO optical sensors for faint cislunar targets and reported relationships among observation constellation configuration, lunar avoidance angle, and target signal-to-noise ratio\cite{darrenthorntonDimCislunarTarget2022}.

Highly elliptical orbit constellations can exploit the long dwell time near apogee to enhance the visibility and geometry of BeiDou and GNSS signals for cislunar transfer orbits and lunar surface scenarios\cite{CuiZhiYingJiYuHEOXingZuoZengQiangDeDiYueKongJianBeiDouGNSSDingWeiXingNengFenXi2025}. Such constellations belong to the highly elliptical orbit distinguished in the previous section, not the altitude regime of high Earth orbit.

Adjacent to cislunar space, high Earth orbit is a high-energy departure regime that must be considered in cislunar transfer design. Orbital energy increases with altitude, so higher high Earth orbits have higher transfer energy, but departure conditions, tracking visibility, and the radiation environment must be weighed together.

## Related Concepts

- [Low Earth Orbit (LEO)](/en/glossary/other/leo/)
- [Medium Earth Orbit (MEO)](/en/glossary/other/meo/)
- [Geostationary Orbit (GEO)](/en/glossary/other/geo/)
- [Orbital Perturbations](/en/glossary/fundamentals/orbital-perturbations/)

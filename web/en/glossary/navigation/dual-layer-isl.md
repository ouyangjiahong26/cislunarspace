---
title: Dual-Layer Inter-Satellite Link
description: 'A two-layer inter-satellite network established in a hybrid constellation: the first layer links NRHO and DRO satellites for autonomous navigation in the near-Moon domain, and the second layer links NRHO/DRO satellites with BDS GEO/IGSO satellites to provide an Earth reference frame and enhance system observability.'
keywords: dual-layer inter-satellite link, Dual-Layer Inter-Satellite Link, Dual-layer ISL, navigation, orbit determination, GNSS, Kalman filter
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Dual-Layer Inter-Satellite Link
  desc: A one-stop learning resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Dual-Layer Inter-Satellite Link Explained | Term Definition
  description: 'A two-layer inter-satellite network established in a hybrid constellation: the first layer links NRHO and DRO satellites for autonomous navigation in the near-Moon domain, and the second layer links NRHO/DRO satellites with BDS GEO/IGSO satellites to provide an Earth reference frame and enhance system observability.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Dual-Layer Inter-Satellite Link Explained | Term Definition
  description: 'A two-layer inter-satellite network established in a hybrid constellation: the first layer links NRHO and DRO satellites for autonomous navigation in the near-Moon domain, and the second layer links NRHO/DRO satellites with BDS GEO/IGSO satellites to provide an Earth reference frame and enhance system observability.'
  image: /logo.png
permalink: /en/glossary/navigation/dual-layer-isl/
---

# Dual-Layer Inter-Satellite Link

## Definition

A dual-layer inter-satellite link is a two-layer inter-satellite network in a hybrid navigation constellation: the first layer links navigation satellites on near-rectilinear halo orbits (NRHO) and distant retrograde orbits (DRO) for autonomous navigation in the near-Moon domain, and the second layer connects these cislunar navigation satellites with BDS geostationary and inclined geosynchronous (GEO/IGSO) satellites to provide an Earth reference frame and enhance system observability \cite{chenAutonomousNavigationMethods2026}.

## Physical Mechanism and Engineering Value

With the first layer alone, inter-satellite ranging determines only the relative geometry inside the cislunar navigation constellation. The orientation of the whole constellation with respect to the geocentric frame and its clock offsets have to be estimated slowly through dynamical asymmetry, so observability is weak and convergence is slow. The second layer introduces BDS GEO/IGSO satellites as anchors: their orbits and clock offsets are maintained by the BDS ground segment in the terrestrial reference frame and BDS time, and long-baseline ranging between them and the cislunar navigation satellites ties the cislunar constellation directly to the Earth reference frame, which transfers time and fixes the absolute position of the constellation. The long baselines also complement the lines of sight of the first layer and improve the observation geometry and the dilution of precision. Data from both layers are processed jointly in the onboard filter: the first layer secures short-term autonomous positioning for users near the Moon and autonomous orbit determination of the constellation, while the second layer maintains the long-term reference. Engineering concerns include the following: GEO/IGSO antenna main lobes point at Earth, so signals over the Earth-Moon distance rely on sidelobes or dedicated links and the link budget is tight. Lunar occultation and the Sun-Earth-Moon geometry interrupt links, so scheduling must follow visibility. And measurement noise and clock model errors from each layer interact in the joint filter, so weights must be assigned carefully.

## Related Concepts

- [Autonomous Orbit Determination](/en/glossary/navigation/aod/)
- [Lunar Global Positioning System (LGPS)](/en/glossary/navigation/lgps/)
- [Dilution of Precision (DOP)](/en/glossary/navigation/dilution-of-precision/)
- Direction Cosine Matrix
- [Inter-Satellite Ranging](/en/glossary/navigation/inter-satellite-ranging/)
- [LPO Constellation](/en/glossary/navigation/lpo-constellation/)
- [Near-Rectilinear Halo Orbit (NRHO)](/en/glossary/orbits/nrho/)
- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)

---
title: Libration Point Navigation
description: A navigation architecture that exploits the gravitational asymmetry near the L1 and L2 libration points of the Earth-Moon system to achieve absolute positioning through inter-satellite links.
keywords: libration point navigation, Libration Point Navigation, navigation, orbit determination, GNSS
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Libration Point Navigation
  desc: A one-stop learning resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Libration Point Navigation Explained | Term Definition
  description: A navigation architecture that exploits the gravitational asymmetry near the L1 and L2 libration points of the Earth-Moon system to achieve absolute positioning through inter-satellite links.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Libration Point Navigation Explained | Term Definition
  description: A navigation architecture that exploits the gravitational asymmetry near the L1 and L2 libration points of the Earth-Moon system to achieve absolute positioning through inter-satellite links.
  image: /logo.png
permalink: /en/glossary/navigation/libration-point-navigation/
---

# Libration Point Navigation

## Definition

Libration point navigation is a navigation architecture that exploits the asymmetry of the gravitational field near the L1 and L2 libration points of the Earth-Moon system to determine the absolute position of a spacecraft through inter-satellite link ranging. Unlike inter-satellite ranging, which determines only relative geometry, it delivers absolute orbits in a geocentric frame without ground tracking support \cite{tengAutonomousOrbitDetermination2025}.

## Physical Mechanism and Engineering Value

Inter-satellite ranging alone constrains only the distance between two satellites. The distances stay unchanged if the whole constellation is translated or rotated, so absolute position is unobservable from relative measurements only. The dynamics near the libration points break that symmetry: near L1 and L2 the gravity of Earth and Moon together with the centrifugal force of the rotating frame nearly balance, a small change in position upsets that balance and with it the period, amplitude, and phase of the orbit. When a reference satellite sits on a libration-point orbit and the user is near the Moon or on an Earth-Moon transfer, the variation of their separation corresponds one to one to their absolute positions, and the gravitational asymmetry turns relative measurements into absolute information. Libration point navigation places reference satellites on libration-point orbits, acquires range and range rate over inter-satellite links, and jointly estimates the orbits of the reference satellites and the user with a Kalman-type filter onboard, which yields autonomous orbit determination. The factors that affect accuracy include link noise, dynamics model errors, solar gravity and radiation pressure modeling, and observation geometry, and simulations of these factors show that proper placement of the reference satellites and choice of observation arcs are decisive for accuracy \cite{OuYangJiaYiDiYuePingDongDianDaoHangYingXiangYinSuFangZhenFenXi2019}. The engineering value is reduced reliance on the deep space ground network. The analysis of autonomous orbit determination, timekeeping, and service performance for a navigation system based on special long-period orbits confirms the feasibility of the architecture \cite{tengAutonomousOrbitDetermination2025}. Its limitation is that observability depends on the relative geometry between the user and the libration points, and accuracy degrades when the user is far from them, collinear with the reference satellites, or too distant.

## Related Concepts

- Single-Difference Observation
- Chip Scale Atomic Clock
- Particle Filter
- Orbit Determination Error
- [Gravitational Asymmetry at Libration Points](/en/glossary/fundamentals/gravitational-asymmetry-at-libration-points/)
- [Liaison Navigation](/en/glossary/navigation/liaison-navigation/)
- [Libration Point Navigation Constellation](/en/glossary/navigation/libration-point-navigation-constellation/)
- [Inter-Satellite Ranging](/en/glossary/navigation/inter-satellite-ranging/)
- [Autonomous Orbit Determination (AOD)](/en/glossary/navigation/aod/)

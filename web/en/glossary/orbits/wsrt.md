---
title: Weak Stability Region Transfer (WSRT)
description: A low-energy Earth-Moon transfer orbit designed using the characteristics of the weak stability region, exploiting the fact that a spacecraft in this region can travel long distances with only a very small velocity increment.
keywords: weak stability region transfer, Weak Stability Region Transfer, WSRT, orbit design, transfer orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Weak Stability Region Transfer (WSRT)
  desc: One-stop learning for cislunar space research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Weak Stability Region Transfer (WSRT) Explained | Term Definition
  description: A low-energy Earth-Moon transfer orbit designed using the characteristics of the weak stability region, exploiting the fact that a spacecraft in this region can travel long distances with only a very small velocity increment.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Weak Stability Region Transfer (WSRT) Explained | Term Definition
  description: A low-energy Earth-Moon transfer orbit designed using the characteristics of the weak stability region, exploiting the fact that a spacecraft in this region can travel long distances with only a very small velocity increment.
  image: /logo.png
permalink: /en/glossary/orbits/wsrt/
---

# Weak Stability Region Transfer (WSRT)

## Definition

A weak stability region transfer is a low-energy Earth-Moon transfer designed around the extreme sensitivity of orbits in the weak stability region to small velocity increments. The spacecraft is placed in a region where Earth's gravity nearly balances solar and lunar perturbations, and the perturbations raise the geocentric energy over a long time until the Moon can be reached \cite{LiYanJunLiYongLaGeLangRiDianDeShenKongTanCeJiShu2015}.

## Physical Mechanism and Engineering Value

The weak stability region is the set of geocentric orbits that can no longer be guaranteed to stay bounded under solar and lunar perturbations, yet may still be temporarily captured or escape. Its boundary has a fractal structure and corresponds in energy and geometry to the invariant manifolds of libration point orbits \cite{belbrunoWeakStabilityBoundary2010}. After a modest perigee impulse raises the apoapsis into the region, solar perturbation slowly changes the orbital energy near apoapsis, and after several revolutions the apoapsis reaches the Moon's orbit. The arrival speed is then close to the Moon's orbital speed, so capture or insertion needs a small impulse. Numerical continuation from a known solution yields a transfer family together with its launch windows \cite{zhangWeakStabilityBoundary2022}.

The price is a flight time of several months, windows tied to the Sun-Earth-Moon phase, and sensitivity to initial errors, which calls for more frequent mid-course corrections. In practice such transfers serve cargo, backup transfer options, and fuel-limited small spacecraft, and do not suit time-critical missions.

## Related Concepts

- Earth-Moon L1 Halo Orbit
- [Ballistic Lunar Transfer](/en/glossary/orbits/ballistic-lunar-transfer/)
- [Weak Stability Region](/en/glossary/dynamics/libration-point-orbits/wsb/)
- [Quasi-Periodic Orbit](/en/glossary/orbits/qpo/)
- [Weak Stability Boundary Transfer Trajectory](/en/glossary/orbits/weak-stability-boundary-transfer-trajectory/)
- [LGA+WSB Transfer](/en/glossary/orbits/lgawsb/)

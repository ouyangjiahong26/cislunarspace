---
title: Resonant Orbit (RES)
description: A periodic or quasi-periodic orbit whose period is in an integer ratio to a reference period, in cislunar space the lunar sidereal or synodic period.
keywords: Resonant Orbit, RES, cislunar, cislunar space
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Resonant Orbit (RES)
  desc: A one-stop learning resource for cislunar space research frontiers, terminology definitions, and tools.
  image: /logo.png
og:
  title: Resonant Orbit (RES) Explained | Terminology Definition
  description: A periodic or quasi-periodic orbit whose period is in an integer ratio to a reference period, in cislunar space the lunar sidereal or synodic period.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Resonant Orbit (RES) Explained | Terminology Definition
  description: A periodic or quasi-periodic orbit whose period is in an integer ratio to a reference period, in cislunar space the lunar sidereal or synodic period.
  image: /logo.png
permalink: /en/glossary/orbits/res/
---

## Definition

A resonant orbit is a periodic or quasi-periodic orbit whose period is in a simple integer ratio $p:q$ to a reference period. Two references are common in cislunar space: the sidereal period of the Moon's revolution around Earth, 27.32 days, and the synodic period over which the Sun-Earth-Moon geometry repeats, 29.53 days. The former is used for distant retrograde orbits and resonant libration-point orbits; for example, a 2:1 resonance repeats the geometry every half lunar revolution \cite{vaqueroLeveragingResonantorbitManifolds2014}. The latter is used for near-rectilinear halo orbits; the 9:2 synodic resonance chosen for Gateway repeats the Sun-Earth-Moon geometry every nine revolutions in two synodic months, which simplifies eclipse-avoidance and communications planning.

## Physical Mechanism and Engineering Value

Resonance makes the orbit geometry repeat periodically in the inertial and rotating frames. The repetition brings two benefits: illumination, communications, and eclipse conditions recur on a fixed schedule, so mission planning analyzes one period; and maneuver and station-keeping opportunities also recur on schedule. The price is that resonant terms cannot be removed in the averaged model, so the orbital response to perturbations contains long-period terms and stability analysis must use a resonant averaged model rather than general perturbation theory. Only a few members of the near-rectilinear halo family satisfy the 9:2 resonance, so family selection must meet amplitude and resonance ratio simultaneously \cite{guzzettiRapidTrajectoryDesign2016}.

## Related Concepts

- Libration Point Orbit
- State Transition Matrix
- Six-Degree-of-Freedom
- [Gauss Pseudospectral Method](/en/glossary/dynamics/optimal-control/pseudospectral-method/)
- [Lunar Synodic Resonance (LSR)](/en/glossary/dynamics/libration-point-orbits/lsr/)
- [Near-Rectilinear Halo Orbit (NRHO)](/en/glossary/orbits/nrho/)
- [Orbital Resonance](/en/glossary/dynamics/libration-point-orbits/orbital-resonance/)

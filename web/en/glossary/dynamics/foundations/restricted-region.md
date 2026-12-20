---
title: Restricted Region
description: A distribution of inaccessible space and longitudes in which direct ascent or descent transfer trajectories from the lunar surface cannot be directly connected dynamically.
keywords: restricted region, Restricted Region, dynamics, orbit design, transfer trajectory
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: Restricted Region
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/restricted-region/
---

# Restricted Region

## Definition

In the cislunar multi-body dynamical environment, a restricted region is a blind zone in lunar surface geographic longitude and latitude, constrained by the topology of the gravitational potential well, energy conservation (Hill surface), and boundary conditions on the initial and final orbital states, from which a spacecraft cannot directly ascend from a specific lunar surface location or be injected directly into a specific cislunar transfer orbit (such as a return-to-Earth orbit or a cislunar libration-point orbit) using unpowered or restricted single-impulse maneuvers.

## Physical Mechanism and Engineering Value

In lunar takeoff and cislunar transfer orbit design, direct ascent return trajectories are strongly nonlinearly distorted by the coupled Earth-Moon gravitational gradient and the Coriolis force. As early as 1961, Penzo used two-body and perturbation integration analysis to find a restricted region near lunar longitude 270 degrees where direct ascent transfer is unreachable.

In a more precise framework of three-body dynamics and $n$-body perturbations:

1. The geometric extent and spatial topology of the restricted region drift with changes in the mission Jacobi constant $C_j$ and departure energy level.
2. When the Sun's third-body gravitational perturbation and lunar orbital eccentricity are included, the geometric boundary of the restricted region exhibits chaotic erosion, so that the previously sharp forbidden-zone boundary evolves into a dynamical topological boundary band.
3. If a spacecraft must take off from within the restricted region, it must use a two-step transfer in which it first enters a lunar parking orbit and then applies an escape impulse, or rely on complex weak stability boundary (WSB) trajectories.

This dynamical concept provides a fundamental constraint and guidance for lunar base site selection, polar-region exploration ascent and takeoff window planning, and ascent trajectory design for lunar sample-return landers\cite{parkerSurveyingBallisticTransfers2013}.

## Related Concepts

- [Forbidden Region](/en/glossary/dynamics/foundations/forbidden-region/)
- [Allowed Region](/en/glossary/dynamics/foundations/allowed-region/)
- [Jacobi Integral](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [Approach Phase](/en/glossary/orbits/approach-phase/)

## References

- Penzo, P. A. Direct Lunar Trajectories with Specified Landing Site and Flight Time. NASA CR-132100, 1961, bibliographic details to be added

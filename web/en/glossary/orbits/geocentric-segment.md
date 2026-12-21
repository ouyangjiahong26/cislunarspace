---
title: Geocentric Segment
description: The geocentric dynamical flight segment of an Earth-Moon transfer trajectory, departing from Earth orbit and joining the selenocentric segment at an agreed patching boundary.
keywords: Geocentric Segment, transfer orbit, periodic orbit, halo orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Geocentric Segment
  desc: A one-stop learning resource for cislunar space research frontiers, terminology definitions, and tools.
  image: /logo.png
og:
  title: Geocentric Segment Explained | Term Definition
  description: The geocentric dynamical flight segment of an Earth-Moon transfer trajectory, departing from Earth orbit and joining the selenocentric segment at an agreed patching boundary.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Geocentric Segment Explained | Term Definition
  description: The geocentric dynamical flight segment of an Earth-Moon transfer trajectory, departing from Earth orbit and joining the selenocentric segment at an agreed patching boundary.
  image: /logo.png
permalink: /en/glossary/orbits/geocentric-segment/
related:
  - ref: orbits/earth-moon-transfer-orbit
    relation: related
---

# Geocentric Segment

## Definition

The geocentric segment is the part of an Earth-Moon transfer that departs from Earth orbit under Earth-dominated gravity and joins the selenocentric segment at an agreed patching boundary \cite{yoonMinimumfuelLowthrustTrajectories2023}.

## Physical Mechanism and Engineering Value

Motion within the geocentric segment can be approximated by an Earth-centered two-body or perturbed two-body model with alternating thrust and coast arcs. A low-thrust transfer uses many spiral revolutions in this segment to raise the apoapsis until it approaches L1. An agreed patching boundary, such as the lunar sphere of influence or the neck region near L1, is the dividing point: the terminal state and mass of the geocentric segment are the initial conditions of the selenocentric segment, and the state must be continuous across the patch, and the covariance is carried across as well when covariance analysis is performed \cite{yoonMinimumfuelLowthrustTrajectories2023}.

The value of splitting is that a long-horizon, multi-revolution optimal control problem becomes two shorter ones. The geocentric segment admits analytic or semi-analytic cost estimates under the two-body approximation, the selenocentric segment is solved in a three-body model, and the two are optimized separately and then jointly corrected. The limit is that Earth's and the Moon's gravity are comparable near L1, so the two-body approximation fails there and the patch point must be handled in a three-body or ephemeris model. The choice of dividing point affects the convergence and overall optimality of both segments, so it is usually treated as a design variable.

## Related Concepts

- [Low-Energy Lunar Transfer](/en/glossary/orbits/low-energy-transfer/)
- [Inner and Outer Transfer](/en/glossary/orbits/low-energy-transfer/)
- [Earth-Moon Transfer Orbit](/en/glossary/orbits/earth-moon-transfer-orbit/)
- Phasing Trajectory
- Periapsis Distance
- [Selenocentric Segment](/en/glossary/orbits/selenocentric-segment/)
- [Low-Thrust Trajectory](/en/glossary/orbits/low-thrust-trajectory/)

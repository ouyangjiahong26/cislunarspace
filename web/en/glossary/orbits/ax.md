---
title: Radial Amplitude
description: The maximum excursion of a Halo orbit along the x-axis (the direction from the primary body to the secondary body) in the rotating frame. Unlike the out-of-plane amplitude A_z and the in-plane amplitude A_y, A_x reflects the orbit's extent along the line connecting the two primaries. In Richardson's third-order approximate analytic solution, A_x is uniquely determined by A_z, and the constraint among the three is a fundamental constraint of Halo orbit design.
keywords: radial amplitude, Radial Amplitude, A_x, orbit, Halo orbit, DRO, resonant orbit, libration point
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Radial Amplitude
  desc: A one-stop resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Radial Amplitude Explained | Term Definition
  description: The maximum excursion of a Halo orbit along the x-axis (the direction from the primary body to the secondary body) in the rotating frame. Unlike the out-of-plane amplitude A_z and the in-plane amplitude A_y, A_x reflects the orbit's extent along the line connecting the two primaries. In Richardson's third-order approximate analytic solution, A_x is uniquely determined by A_z, and the constraint among the three is a fundamental constraint of Halo orbit design.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Radial Amplitude Explained | Term Definition
  description: The maximum excursion of a Halo orbit along the x-axis (the direction from the primary body to the secondary body) in the rotating frame. Unlike the out-of-plane amplitude A_z and the in-plane amplitude A_y, A_x reflects the orbit's extent along the line connecting the two primaries. In Richardson's third-order approximate analytic solution, A_x is uniquely determined by A_z, and the constraint among the three is a fundamental constraint of Halo orbit design.
  image: /logo.png
permalink: /en/glossary/orbits/ax/
---

# Radial Amplitude

## Definition

The radial amplitude is the maximum excursion of a halo orbit along the x-axis, the line joining the two primaries, in the rotating frame. Unlike the out-of-plane amplitude A_z and the in-plane amplitude A_y, A_x describes how far the orbit extends along the primary-to-primary line. In Richardson's third-order approximate analytic solution A_x is uniquely determined by A_z, and the constraint among the three amplitudes is a fundamental relation in halo orbit design \cite{howellApplicationDynamicalSystems1997}.

## Physical Mechanism and Engineering Value

In the linearized model near a libration point the in-plane and out-of-plane motions generally have different frequencies, and halo orbits exist only when the two are equal. That frequency condition gives a linear constraint between A_x and A_y. At third order the constraint becomes a polynomial relation of A_x in A_z, and how A_x varies with A_z depends on the energy range of the family, while the ratio of A_y to A_x is fixed by the frequency condition. A halo orbit family therefore has a single free parameter, usually taken as A_z, A_x follows from it, and the family is continued in A_z \cite{gomezDynamicsMissionDesign2001Vol1}.

In engineering, A_x sets how far the halo orbit reaches toward or away from the smaller primary along the primary line, which affects perilune distance, communication geometry with the lunar surface, and visibility from Earth. Designers first use the A_x versus A_z relation to screen family members that meet the geometry, then refine them by differential correction in a three-body or ephemeris model. The third-order A_x deviates more at large amplitudes and serves only as an initial guess.

## Related Concepts

- [Initial Periodic Orbit](/en/glossary/orbits/ipo/)
- Low-Thrust Transfer
- [z-direction Motion Amplitude](/en/glossary/orbits/zm/)
- [Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Halo Orbit Computation](/en/glossary/dynamics/libration-point-orbits/halo-orbit-computation/)

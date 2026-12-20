---
title: x-Axis Crossing Control (XAC)
description: A discrete orbit maintenance control algorithm that exploits the planar-crossing geometric symmetry of libration point periodic orbits.
keywords: x-axis crossing control, XAC, orbit maintenance, shooting method, near-rectilinear halo orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: x-Axis Crossing Control Method
  desc: Orbit maintenance algorithm for libration point and NRHO orbits based on orbital symmetry.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/xac/
---

# x-Axis Crossing Control (XAC)

## Definition

A discrete orbit maintenance control strategy that applies small thrust impulses when the spacecraft crosses the perpendicular symmetry plane of the Earth-Moon rotating frame (such as the xz plane), correcting tangential and normal velocity deviations so that the predicted trajectory satisfies the orthogonal crossing condition at subsequent crossing points.

## Physical Mechanism and Engineering Value

In the circular restricted three-body problem, many typical periodic orbits (such as Halo and NRHO) have mirror symmetry about the plane containing the primaries. The XAC strategy exploits this geometric symmetry constraint to reduce complex long-horizon continuous trajectory optimization to an algebraic shooting problem at the single-revolution or half-revolution crossing point. The method has low computational cost and a robust algorithm, and has been widely used in the onboard autonomous orbit maintenance design of the CAPSTONE lunar microsatellite and the Lunar Gateway space station\cite{shimaneRevolutionspacedOutputfeedbackModel2025}.

## Related Concepts

- [Near-Rectilinear Halo Orbit](/en/glossary/orbits/nrho/)
- [Shooting Method](/en/glossary/navigation/differential-correction/)
- [Station-Keeping](/en/glossary/dynamics/relative-guidance-control/station-keeping/)

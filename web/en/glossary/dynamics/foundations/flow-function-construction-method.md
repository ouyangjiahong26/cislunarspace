---
title: Flow Function Construction Method
description: A new method that constructs a flow function from the symmetries of the circular restricted three-body problem and computes periodic orbits by solving for the intersections of the flow function with the x axis. It yields numerical solutions when approximate analytical solutions fail.
keywords: Flow Function Construction Method, orbital mechanics, optimal control, nonlinear dynamics
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Flow Function Construction Method
  desc: A one-stop resource for cislunar research frontiers, terminology definitions, and tools.
  image: /logo.png
og:
  title: Flow Function Construction Method Explained | Term Definition
  description: A new method that constructs a flow function from the symmetries of the circular restricted three-body problem and computes periodic orbits by solving for the intersections of the flow function with the x axis. It yields numerical solutions when approximate analytical solutions fail.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Flow Function Construction Method Explained | Term Definition
  description: A new method that constructs a flow function from the symmetries of the circular restricted three-body problem and computes periodic orbits by solving for the intersections of the flow function with the x axis. It yields numerical solutions when approximate analytical solutions fail.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/flow-function-construction-method/
---

# Flow Function Construction Method

## Definition

The flow function construction method builds a flow function from the symmetries of the circular restricted three-body problem and computes periodic orbits by solving for the intersections of the flow function with the x axis. It yields numerical solutions when approximate analytical solutions fail \cite{LiYanJunLiYongLaGeLangRiDianDeShenKongTanCeJiShu2015}.

## Physical Mechanism and Engineering Value

The equations of the circular restricted three-body problem are symmetric about the x axis and mirror-symmetric about the xz plane. A symmetric periodic orbit returns to the x axis after half a period and crosses it perpendicularly, so starting from a point on the x axis with a velocity perpendicular to the axis and integrating until the next return, a zero transverse velocity at the return is the periodicity condition. The construction method combines the return state into a scalar function whose zeros correspond to perpendicular crossings, which turns the computation of a periodic orbit into finding zeros of a function on the x axis. Building the function from the symmetries lets the zero search proceed systematically over an interval of the axis, without relying on amplitude estimates from third-order analytical solutions.

In engineering the method is used for systematic search of periodic orbit families near the Earth-Moon libration points, in particular initial guesses for large-amplitude halo and Lyapunov orbits, where approximate analytical solutions are inaccurate and naive differential correction starts outside its convergence region. The resulting orbits then seed continuation and transfer design. The limit is that the construction relies on the symmetries of the model. The elliptic restricted problem and ephemeris models break them, so continuation or differential correction is needed to carry the orbits over.

## Related Concepts

- [Stream Function Method](/en/glossary/dynamics/foundations/stream-function-method/)
- [Differential Correction and Shooting Method](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [Mirror Configuration](/en/glossary/dynamics/foundations/mirror-configuration/)
- [Libration Point Orbit (LPO)](/en/glossary/orbits/libration-point-periodic-orbit/)
- [Richardson Third-Order Analytical Solution](/en/glossary/dynamics/foundations/richardson-third-order-analytical-solution/)
- [Fuel-optimal Control](/en/glossary/dynamics/optimal-control/fuel-optimal/)
- [Bidirectional Inter-Satellite Ranging](/en/glossary/navigation/bidirectional-inter-satellite-ranging/)

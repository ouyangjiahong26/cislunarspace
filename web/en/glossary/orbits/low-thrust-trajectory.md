---
title: Low-Thrust Trajectory
description: A trajectory shaped by continuous small-thrust propulsion such as electric propulsion, designed as an optimal control problem because thrust is small and acts for long durations.
keywords: low-thrust trajectory, Low-Thrust Trajectory, orbit design, transfer orbit, periodic orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Low-Thrust Trajectory
  desc: One-stop learning for cislunar space research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Low-Thrust Trajectory Explained | Term Definition
  description: A trajectory shaped by continuous small-thrust propulsion such as electric propulsion, designed as an optimal control problem because thrust is small and acts for long durations.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Low-Thrust Trajectory Explained | Term Definition
  description: A trajectory shaped by continuous small-thrust propulsion such as electric propulsion, designed as an optimal control problem because thrust is small and acts for long durations.
  image: /logo.png
permalink: /en/glossary/orbits/low-thrust-trajectory/
related:
  - ref: navigation/proximity-operations
    relation: related
  - ref: orbits/missed-thrust-event
    relation: related
---

## Definition

A low-thrust trajectory is flown under a continuous small thrust acceleration, typically $10^{-4}$ to $10^{-2}$ $g$, from electric, solar-electric, or nuclear-electric propulsion. Because the acceleration is far below gravity, the trajectory changes slowly, thrust direction and on-off times become design variables, and the trajectory is obtained by solving an optimal control problem rather than by a few impulses \cite{rossDynamicalSystemsThreebody2022}.

## Physical Mechanism and Engineering Value

The dynamics are $\dot{\mathbf{x}}=\mathbf{f}(\mathbf{x})+\dfrac{T}{m}\mathbf{u}$ with unit thrust direction $\mathbf{u}$; mass decreases as propellant is consumed, so thrust acceleration grows with time. Performance indices are fuel or time, and constraints include thrust limits, power limits, and interior-point conditions. Solution methods divide into indirect (Pontryagin's principle, a two-point boundary value problem) and direct (collocation or multiple shooting, nonlinear programming). Cislunar applications are cargo transfers from low Earth orbit to lunar orbit, transfers between libration-point orbits, and station-keeping. Low-thrust transfers usually take months and use less velocity increment than impulsive transfers but need long-duration thrust and navigation support.

## Related Concepts

- [Proximity Operations](/en/glossary/navigation/proximity-operations/)
- [Lyapunov Periodic Orbit](/en/glossary/orbits/lyapunov-orbit/)
- Deflection Angle
- [Summation Combination of Dual One-Way Ranging](/en/glossary/navigation/bidirectional-inter-satellite-ranging/)
- [Missed Thrust Event (MTE)](/en/glossary/orbits/missed-thrust-event/): events where a low-thrust arc is not executed as planned and recovery margin design
- [Power-Limited Engine](/en/glossary/dynamics/foundations/power-limited-engine/)
- [Optimal Control and Trajectory Optimization](/en/glossary/dynamics/optimal-control/)
- [Phasing Loop Transfer](/en/glossary/orbits/phasing-loop-transfer/)

---
title: Effective Time of Flight (ETOF)
description: In low-energy transfer orbit design based on weak stability boundaries or invariant manifolds, the actual engineering transfer flight time after deducting the spacecraft's asymptotic spiraling phase on periodic orbits.
keywords: effective time of flight, Effective Time of Flight, orbit, libration point, halo orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Effective Time of Flight (ETOF)
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
permalink: /en/glossary/orbits/effective-time-of-flight/
---

# Effective Time of Flight (ETOF)

## Definition

Effective Time of Flight (ETOF) refers to the actual flight time consumed by a spacecraft flying substantially from the departure point to the target region in multi-body low-energy transfer orbit design, after applying tiny orbit truncation or insertion maneuvers to skip the infinite asymptotic spiraling segments of the asymptotically stable or unstable manifolds near the source orbit or target periodic orbit \cite{parker2014low}.

## Physical Mechanism and Engineering Value

In dynamical systems theory, invariant manifolds mathematically approach periodic orbits asymptotically as time tends to positive or negative infinity:

1. Asymptotic spiraling dynamics: Theoretically, a ballistic manifold transfer trajectory, when approaching a target periodic orbit (such as a Lyapunov orbit or halo orbit), experiences long multi-revolution spiral winding within its local neighborhood, making the theoretical total flight time extremely long (potentially months or even years), which is often unacceptable in engineering practice \cite{parker2014low}.
2. Impulsive truncation and time optimization: In engineering design, introducing a tiny orbit insertion maneuver (on the order of several meters per second) between the manifold tube and the target orbit allows earlier insertion into the periodic motion of the target orbit, directly eliminating tens of days of low-speed spiraling arc.
3. Pareto frontier trade-off: Effective time of flight is a core metric for evaluating the combined time cost and propellant consumption (Delta-V) performance of deep-space exploration missions, providing a practically meaningful evaluation benchmark for low-thrust electric propulsion and weak stability boundary orbit schemes.

## Related Concepts

- [Minimum-Energy Cislunar Transfer](/en/glossary/orbits/minimum-energy-cislunar-transfer/)
- [Wait Time](/en/glossary/navigation/wt/)
- [Orbit Maintenance Cost](/en/glossary/orbits/orbit-maintenance-cost/)
- [Transfer Family](/en/glossary/orbits/transfer-family/)

## References

- Fantino E, Castelli R, Alessi E M. Low-energy transfers to the Moon with small insertion maneuvers. *Celestial Mechanics and Dynamical Astronomy*, 2010, 108(4): 347-369.

---
title: Initial Periodic Orbit (IPO)
description: In low-thrust transfer design, the near-Earth periodic orbit on which the spacecraft starts. In this article, the IPO is a nearly circular orbit in the PCR3BP with a period of about one day and a radius close to geosynchronous orbit; the dimensionless time parameter τ uniquely determines the ignition position of the spacecraft on the orbit.
keywords: initial periodic orbit, Initial Periodic Orbit, IPO, orbit, Halo orbit, DRO, resonant orbit, libration point
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Initial Periodic Orbit (IPO)
  desc: A one-stop learning resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Initial Periodic Orbit (IPO) Explained | Term Definition
  description: In low-thrust transfer design, the near-Earth periodic orbit on which the spacecraft starts. In this article, the IPO is a nearly circular orbit in the PCR3BP with a period of about one day and a radius close to geosynchronous orbit; the dimensionless time parameter τ uniquely determines the ignition position of the spacecraft on the orbit.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Initial Periodic Orbit (IPO) Explained | Term Definition
  description: In low-thrust transfer design, the near-Earth periodic orbit on which the spacecraft starts. In this article, the IPO is a nearly circular orbit in the PCR3BP with a period of about one day and a radius close to geosynchronous orbit; the dimensionless time parameter τ uniquely determines the ignition position of the spacecraft on the orbit.
  image: /logo.png
permalink: /en/glossary/orbits/ipo/
---

# Initial Periodic Orbit (IPO)

## Definition

The initial periodic orbit is the near-Earth periodic orbit from which a spacecraft departs in low-thrust transfer design. In the global search within the planar circular restricted three-body problem, the IPO is a nearly circular orbit with a period of about one day and a radius close to geosynchronous orbit, and the dimensionless time parameter τ uniquely determines the ignition position of the spacecraft on the orbit \cite{oshimaGlobalSearchLowthrust2017}.

## Physical Mechanism and Engineering Value

In the planar circular restricted three-body problem, a near-Earth circular orbit perturbed by the Moon is no longer a strict Keplerian circle but a periodic solution found by differential correction. Choosing it as the departure orbit has two advantages. First, a state on a periodic solution is given by the single parameter τ, so the position and velocity at ignition are fixed and the departure boundary condition needs no extra optimization. Second, τ between 0 and 1 covers the whole orbit, so scanning the ignition phase together with quantities such as thrust duration and flight time forms the grid of a global search.

The search integrates the grid in bulk, screens the candidates that reach the lunar vicinity, and refines them with optimal control methods. The radius of the IPO is close to geosynchronous orbit, within the range of parking altitudes common in low-thrust Earth-Moon transfers.

## Related Concepts

- Low-Thrust Transfer
- [Radial Amplitude](/en/glossary/orbits/ax/)
- [z-direction Motion Amplitude](/en/glossary/orbits/zm/)
- [Resonant Orbit](/en/glossary/orbits/ro/)
- [Circular Orbit Boundary Conditions](/en/glossary/orbits/circular-orbit-boundary-conditions/)
- [Periodic Solution](/en/glossary/orbits/periodic-solution/)
- [Low-Thrust Trajectory](/en/glossary/orbits/low-thrust-trajectory/)
- [Orbit Phase](/en/glossary/orbits/tau/)

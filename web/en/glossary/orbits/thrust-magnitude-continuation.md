---
title: Thrust-Magnitude Continuation
description: Starting from a relatively large thrust magnitude, the current solution is used as the initial guess for the next solve while the thrust is gradually reduced to the target value. Large-thrust problems converge easily and have simpler solution structure, so continuation is used to approach low-thrust solutions that are hard to converge directly.
keywords: thrust-magnitude continuation, Thrust-Magnitude Continuation, orbit design, transfer orbit, periodic orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Thrust-Magnitude Continuation
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Thrust-Magnitude Continuation Explained | Term Definition
  description: Starting from a relatively large thrust magnitude, the current solution is used as the initial guess for the next solve while the thrust is gradually reduced to the target value. Large-thrust problems converge easily and have simpler solution structure, so continuation is used to approach low-thrust solutions that are hard to converge directly.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Thrust-Magnitude Continuation Explained | Term Definition
  description: Starting from a relatively large thrust magnitude, the current solution is used as the initial guess for the next solve while the thrust is gradually reduced to the target value. Large-thrust problems converge easily and have simpler solution structure, so continuation is used to approach low-thrust solutions that are hard to converge directly.
  image: /logo.png
permalink: /en/glossary/orbits/thrust-magnitude-continuation/
related:
  - ref: navigation/proximity-operations
    relation: related
---

# Thrust-Magnitude Continuation

## Definition

Thrust-magnitude continuation starts from a relatively large thrust magnitude and uses the current solution as the initial guess for the next solve while the thrust is reduced step by step to the target value. Large-thrust problems converge easily and have a simpler solution structure, and the continuation thereby approaches low-thrust solutions that are hard to converge directly \cite{zhangLowthrustMinimumfuelOptimization2015,caillauMinimumFuelControl2012}.

## Physical Mechanism and Engineering Value

Fuel-optimal low-thrust control has a bang-bang structure. The smaller the thrust and the longer the flight, the more switches there are and the more sensitive the initial costates (the adjoint variables conjugate to the states), so a direct solve often diverges. With a large thrust the problem is close to the impulsive limit, with few switches and a wide convergence radius, so a solution is easy to get. Taking the thrust magnitude as the continuation parameter and reducing it a little each step, the previous solution rescaled becomes the initial guess of the next, the switching sequence grows step by step, and the solver only has to track a small change at each step. Folds or sudden changes in the switching structure may appear along the continuation curve. Pseudo-arclength continuation, which takes the arc length of the continuation curve as its parameter instead of the original one, or switch-function detection carries the solve through them.

In engineering it works with indirect methods as the standard initialization for Earth-Moon low-thrust transfers and insertions into libration point orbits, and it is orthogonal to the energy-to-fuel homotopy, so the two can be stacked into a two-step continuation. It presupposes that a solution exists at the target thrust, which can be checked first with a minimum-thrust trajectory.

## Related Concepts

- [Proximity Operations](/en/glossary/navigation/proximity-operations/)
- [Lyapunov Periodic Orbit](/en/glossary/orbits/lyapunov-orbit/)
- Deflection Angle
- [Summation Combination of Dual One-Way Ranging](/en/glossary/navigation/bidirectional-inter-satellite-ranging/)
- [Energy-to-Fuel Homotopy Continuation](/en/glossary/orbits/energy-to-fuel-homotopy-continuation/)
- [Homotopy Method](/en/glossary/dynamics/numerical-methods/homotopy-method/)
- [Numerical Continuation](/en/glossary/dynamics/numerical-methods/continuation/)
- [Low-thrust Orbit Transfer](/en/glossary/orbits/low-thrust-orbit-transfer/)
- [Minimum-Thrust Trajectory](/en/glossary/orbits/tmin/)

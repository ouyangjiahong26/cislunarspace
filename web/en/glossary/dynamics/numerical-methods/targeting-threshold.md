---
title: Targeting Threshold
description: The tolerance used internally by the controller for convergence judgment. In PC-SCoP it is explicitly given as a constraint, replacing the non-intuitive weight parameters in differential correction, and can be derived directly from mission requirements.
keywords: targeting threshold, Targeting Threshold, dynamics, control, optimization, stability analysis
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Targeting Threshold
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Targeting Threshold Explained | Term Definition
  description: The tolerance used internally by the controller for convergence judgment. In PC-SCoP it is explicitly given as a constraint, replacing the non-intuitive weight parameters in differential correction, and can be derived directly from mission requirements.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Targeting Threshold Explained | Term Definition
  description: The tolerance used internally by the controller for convergence judgment. In PC-SCoP it is explicitly given as a constraint, replacing the non-intuitive weight parameters in differential correction, and can be derived directly from mission requirements.
  image: /logo.png
permalink: /en/glossary/dynamics/numerical-methods/targeting-threshold/
---

# Targeting Threshold

## Definition

The targeting threshold is the tolerance a controller uses internally to judge whether targeting has converged. In the PC-SCoP station-keeping method it is given as an explicit constraint, replacing the non-intuitive weight parameters of differential correction, and it can be derived directly from mission requirements \cite{shimaneOptimizationbasedPhaseconstrainedXaxis2025}.

## Physical Mechanism and Engineering Value

Errors near a libration point orbit grow exponentially along the unstable direction, and the usual station-keeping practice is to apply impulses at events such as x-axis crossings to pull the orbit back toward the reference. PC-SCoP casts the maneuver design at each event as a sequential second-order cone program: the objective measures maneuver cost, the constraints require the state at the next x-axis crossing to lie within the range set by the targeting threshold around the reference state, and a phase constraint on the perilune passage epoch prevents the spacecraft from running ahead of or falling behind the reference \cite{shimaneOptimizationbasedPhaseconstrainedXaxis2025}.

Unlike differential correction, which sums weighted position and velocity errors, the threshold corresponds directly to mission-level quantities such as how far the orbit may deviate from the reference, so the tightness of each constraint has a clear physical meaning and the trade between propellant and tracking accuracy is transparent. A threshold that is too tight enlarges every maneuver and makes the controller sensitive to navigation errors. One that is too loose lets drift accumulate until the phase constraint is violated or the orbit reaches a state from which recovery is difficult. The parameter is treated as a tunable design quantity in Monte Carlo simulations with a high-fidelity ephemeris model.

## Related Concepts

- [Jacobi Integral](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [Coriolis Theorem](/en/glossary/dynamics/foundations/coriolis-theorem/)
- Velocity Function
- [Stationkeeping](/en/glossary/orbits/stationkeeping/)
- [Differential Correction and Shooting Method](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [Single-Revolution xz-Plane Crossing Control](/en/glossary/dynamics/foundations/single-revolution-xz-plane-crossing-control/)

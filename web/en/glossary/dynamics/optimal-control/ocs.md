---
title: Optimal Continuation Strategy (OCS)
description: A station-keeping maneuver algorithm for libration point orbits. It does not rely on a reference trajectory; instead, through differential correction and nonlinear optimization, it applies position or velocity constraints at x-z plane crossing points in the next 1 to 2 orbital periods so that the spacecraft stays near the libration point orbit. The ARTEMIS mission measured an annual station-keeping DV of about 5 to 7 m/s.
keywords: optimal continuation strategy, Optimal Continuation Strategy, OCS, OCS, orbit optimization, particle swarm, genetic algorithm, control theory
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Optimal Continuation Strategy (OCS)
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Optimal Continuation Strategy (OCS) Explained | Term Definition
  description: A station-keeping maneuver algorithm for libration point orbits. It does not rely on a reference trajectory; instead, through differential correction and nonlinear optimization, it applies position or velocity constraints at x-z plane crossing points in the next 1 to 2 orbital periods so that the spacecraft stays near the libration point orbit. The ARTEMIS mission measured an annual station-keeping DV of about 5 to 7 m/s.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Optimal Continuation Strategy (OCS) Explained | Term Definition
  description: A station-keeping maneuver algorithm for libration point orbits. It does not rely on a reference trajectory; instead, through differential correction and nonlinear optimization, it applies position or velocity constraints at x-z plane crossing points in the next 1 to 2 orbital periods so that the spacecraft stays near the libration point orbit. The ARTEMIS mission measured an annual station-keeping DV of about 5 to 7 m/s.
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/ocs/
---

# Optimal Continuation Strategy (OCS)

## Definition

The Optimal Continuation Strategy (OCS) is a station-keeping maneuver algorithm for libration point orbits. It does not rely on a precomputed reference trajectory. Instead, through differential correction and nonlinear optimization, it applies position or velocity constraints at the x-z plane crossing points within the next one or two orbital periods so that the spacecraft stays near the libration point orbit \cite{foltaEarthMoonLibration2014}. The ARTEMIS mission measured an annual station-keeping velocity increment of roughly five to seven meters per second \cite{foltaStationkeepingFirstEarthmoon2012}.

## Physical Mechanism and Engineering Value

The dynamics near a libration point orbit have a strongly unstable direction along which errors grow exponentially, and station keeping is the application of small maneuvers before the error is amplified. The target point method constrains only the next crossing and ignores how the maneuver affects later revolutions, so a large correction may be needed again one revolution later. OCS places constraints on the x-z plane crossings one to two periods ahead: the current estimated state is propagated forward, the current maneuver is the variable, and differential correction adjusts it so that the position or velocity at the first crossing matches a reference value while constraints at later crossings keep the error from growing again. Each maneuver corrects the current deviation and also arranges the state for the next one or two revolutions, the maneuver budget is spread over several periods, and individual impulses are smaller.

The procedure is to obtain the current state from orbit determination, propagate the next two periods with zero maneuver, compare the crossings with the reference orbit, and solve a small optimization problem with the total velocity increment as the objective and the crossing deviations as constraints. Because the constrained points lie one to two periods ahead, the solution is less sensitive to orbit determination errors at the current epoch, and a longer interval between maneuvers is tolerated. The limits are that the reference orbit state at the crossings must be known, the reference itself must be updated with time to match the real ephemeris environment, and the propagation span has to be shortened when perturbations change abruptly.

## Related Concepts

- [Station-Keeping / Orbit Maintenance](/en/glossary/dynamics/relative-guidance-control/station-keeping/)
- [Discrete Linear Quadratic Regulator](/en/glossary/dynamics/optimal-control/dlqr/)
- [Differential Correction and Shooting Method](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [Compound Particle Swarm Optimization](/en/glossary/dynamics/optimal-control/cpso/)
- [Elliptic Restricted Three-Body Problem](/en/glossary/dynamics/libration-point-orbits/er3bp/)
- Mean Motion Resonance (MMR)
- Thrust Acceleration

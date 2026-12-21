---
title: Dual-Actor Network
description: A dual-network structure that outputs weights and efficiency thresholds for Lyapunov controllers in the geocentric inertial frame and the selenocentric inertial frame, respectively, solving the full forward transfer problem from geostationary transfer orbit to lunar polar orbit.
keywords: Dual-Actor Network, Dual-Actor Network, orbital mechanics, optimal control, nonlinear dynamics
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Dual-Actor Network
  desc: A one-stop learning resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Dual-Actor Network Explained | Term Definition
  description: A dual-network structure that outputs weights and efficiency thresholds for Lyapunov controllers in the geocentric inertial frame and the selenocentric inertial frame, respectively, solving the full forward transfer problem from geostationary transfer orbit to lunar polar orbit.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Dual-Actor Network Explained | Term Definition
  description: A dual-network structure that outputs weights and efficiency thresholds for Lyapunov controllers in the geocentric inertial frame and the selenocentric inertial frame, respectively, solving the full forward transfer problem from geostationary transfer orbit to lunar polar orbit.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/dual-actor-network/
---

# Dual-Actor Network

## Definition

A dual-actor network is a two-network structure within a reinforcement learning framework. One actor works in the geocentric inertial frame and the other in the selenocentric inertial frame. Each actor outputs weights for a set of Lyapunov feedback control laws in its own frame, together with an efficiency threshold that decides when the trajectory hands over from the geocentric stage to the selenocentric stage. The setup solves the full forward low-thrust transfer from a geostationary transfer orbit to a lunar polar orbit \cite{holtReinforcedLyapunovControllers2024}.

## Physical Mechanism and Engineering Value

Low-thrust lunar transfers involve near-continuous thrust, limited control authority, and chaotic dynamics, so solving the optimal control problem directly is expensive. A Lyapunov control law uses an energy-like function as feedback and derives the thrust direction from the current state at negligible cost, but a single law is valid only in a limited region. Each actor weights the candidate laws as a function of the current state, producing a combined law that works across the whole frame. The efficiency threshold tests whether the combined law still forces the Lyapunov function to decrease, and the controller switches to the other network when it does not.

The handover relies on an adaptive patch distance rather than a patch point fixed in advance, so the trajectory is propagated forward all the way from the geostationary transfer orbit to the lunar polar orbit. Extensive exploration of the initial geometry during training yields policies for both time-optimal and fuel-optimal transfers, and Monte Carlo analysis shows robustness to disturbances. Such sub-optimal feedback solutions suit feasibility studies, serve as initial guesses for optimization methods, and can underpin onboard guidance.

## Related Concepts

- Deflection Angle
- [Time-Optimal Transfer](/en/glossary/dynamics/optimal-control/fuel-optimal/)
- [Summation Combination of Dual One-Way Ranging](/en/glossary/navigation/bidirectional-inter-satellite-ranging/)
- Map Projection
- [Low-Thrust Trajectory](/en/glossary/orbits/low-thrust-trajectory/)
- [Lyapunov Stability](/en/glossary/dynamics/libration-point-orbits/lyapunov-stability/)

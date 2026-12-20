---
title: Target Phase (TPh)
description: The geometric index of orbital phase angle defined on a Poincaré section in the Target Phase Approach, used as a target reference state for libration point orbit station-keeping control.
keywords: target phase, Target Phase, TPh, dynamics, station-keeping, Poincaré map
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: Target Phase (TPh)
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/tph/
---

# Target Phase (TPh)

## Definition

Target Phase (TPh) is an angular phase parameter explicitly defined on a selected Poincaré section (such as the $x=0$ or $y=0$ section) in the Target Phase Approach (TPhA) for maintaining quasi-periodic and periodic orbits around libration points. It represents the nominal orbital period of the spacecraft and serves as the terminal geometric and phase-aiming reference for planning orbit control maneuvers\cite{fuHighorderTargetPhase2024}.

## Physical Mechanism and Engineering Value

During long-duration residence missions on cislunar libration point orbits (such as Earth-Moon $L_1/L_2$ Halo orbits or NRHOs), spacecraft states rapidly diverge exponentially along the unstable manifold under the influence of high-order gravitational perturbations, solar radiation pressure, and initial orbit injection errors.

The traditional Target Point Strategy (TPS) usually forces the position and velocity deviations to zero after a fixed time step, which easily leads to excessive maneuvers and large longitudinal phase slips. Target Phase (TPh) introduces the phase angle as the mapping independent variable:

1. It correlates the event condition for the spacecraft crossing a specific Poincaré section with the nominal orbital period, decoupling the longitudinal along-track drift from the transverse divergence mode.
2. The maneuver algorithm uses the target phase angle at the section crossing as an equality constraint, eliminating only the divergence component perpendicular to the nominal orbit tangent while retaining the natural drift degree of freedom of the along-track phase.
3. It greatly reduces redundant thrust pulses caused by rigid along-track time alignment, making the total $\Delta v$ of orbit station-keeping control significantly approach the theoretical lower limit of dynamical stable manifold maintenance.

This index plays a core constraining role in high-precision, long-term autonomous orbit maintenance for long-lived cislunar relay satellites, cislunar space stations, and space telescopes.

## Related Concepts

- [High-Order Target Phase Approach (TPhA)](/en/glossary/dynamics/libration-point-orbits/tpha-target-phase-approach/)
- [Target Point Strategy](/en/glossary/dynamics/foundations/target-point-strategy/)
- [Station-Keeping](/en/glossary/dynamics/relative-guidance-control/station-keeping/)
- [Poincaré Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/)

## References

- Folta, D. C., & Pavlak, T. A. Extension of target point stationkeeping methods for libration point orbits. AAS/AIAA Space Flight Mechanics Meeting, 2013, bibliography to be completed

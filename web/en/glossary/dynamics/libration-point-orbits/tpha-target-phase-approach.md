---
title: High-Order Target Phase Approach (TPhA)
description: A high-precision long-term autonomous station-keeping algorithm for periodic orbits that combines high-order differential algebra expansion with section target phase constraints.
keywords: high-order target phase approach, TPhA, Target Phase Approach, dynamics, station-keeping, differential algebra
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: High-Order Target Phase Approach (TPhA)
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/tpha-target-phase-approach/
---

# High-Order Target Phase Approach (TPhA)

## Definition

The High-Order Target Phase Approach (TPhA) is a high-precision control algorithm for the long-term maintenance of periodic and quasi-periodic orbits around libration points. Combining high-order Differential Algebra (DA) expansion techniques, the algorithm establishes phase-angle and state transition mappings that include nonlinear terms on a Poincaré section, and accurately computes orbit correction maneuver epochs and control impulse vectors by solving a constrained optimization problem\cite{fuHighorderTargetPhase2024}.

## Physical Mechanism and Engineering Value

In strongly nonlinear dynamical regions such as Earth-Moon $L_1/L_2$ Halo orbits and Near Rectilinear Halo Orbits (NRHOs), linearized target point methods (such as the classical TPS method based on the first-order state transition matrix) are effective only within a small deviation range\cite{howellStationkeepingMethodLibration1993}. When orbit injection errors or long-term integration perturbations are large, the linear assumption fails, causing correction maneuvers to diverge or fuel consumption to increase sharply.

The High-Order Target Phase Approach achieves the following key breakthroughs:

1. High-order Taylor mapping: Differential algebra techniques automatically expand nonlinear orbital dynamics and control impulse effects into multivariate polynomial mappings of arbitrary order (typically 3rd to 5th order), accurately characterizing nonlinear drift curvature.
2. Section event mapping: By introducing a Poincaré section along the nominal orbit and a target phase angle index, the continuous-time orbit maintenance problem is transformed into a discrete mapping problem on the section.
3. Low-cost global convergence: High-order polynomials are used to directly solve backward for the optimal impulse solution satisfying the target phase and transverse convergence constraints, without time-consuming traditional variational iteration and repeated numerical re-integration.

This method not only significantly reduces the propellant consumption required for orbit maintenance, but also greatly lowers the onboard autonomous computational burden, making it a cutting-edge technical solution for autonomous long-term station-keeping of cislunar orbital facilities.

## Related Concepts

- [Target Phase (TPh)](/en/glossary/dynamics/libration-point-orbits/tph/)
- [Target Point Strategy](/en/glossary/dynamics/foundations/target-point-strategy/)
- [Station-Keeping](/en/glossary/dynamics/relative-guidance-control/station-keeping/)
- [Orbit Maintenance Cost](/en/glossary/orbits/orbit-maintenance-cost/)

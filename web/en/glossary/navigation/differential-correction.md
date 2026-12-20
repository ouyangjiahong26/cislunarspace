---
title: Differential Correction
description: A numerical matching method that seamlessly transitions orbits designed in low-order simplified models such as the circular restricted three-body problem into high-precision ephemeris-based multi-body perturbation models through multi-node shooting continuity constraints.
keywords: differential correction, Differential Correction, multiple shooting, ephemeris model, continuity constraint
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Differential Correction
  desc: A one-stop learning resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
permalink: /en/glossary/navigation/differential-correction/
---

# Differential Correction

## Definition

Differential correction is a technique for solving high-dimensional nonlinear boundary value problems based on first-order variational equations and the multiple shooting method. In complex spacecraft trajectory design, it specifically refers to transforming nominal orbits and transfer trajectories designed in idealized low-fidelity dynamical models (such as the circular restricted three-body problem, CR3BP, or patched two-body models) into real engineering orbits that satisfy continuity and actual boundary constraints and converge stably under a high-precision planetary ephemeris full-force model.

## Physical Mechanism and Engineering Value

In complex cislunar mission design (such as transfers from NRHO to DRO and route planning for Earth-Moon $L_2$ space stations), direct global optimization in a full-force ephemeris model often faces a huge and extremely time-consuming search space. The standard engineering workflow usually first generates topological solutions rapidly in the autonomous CR3BP system, then uses differential correction to transition to the high-fidelity model:

1. Piecewise shooting discretization: divide the continuous initial trajectory into $N$ discrete patch points, recording the epoch time $t_k$ and state $\mathbf{x}_k$ of each node.
2. Build boundary residual equations: for interior nodes without maneuvers, impose both position and velocity continuity constraints $\mathbf{x}(t_{k+1}^-) - \mathbf{x}_{k+1} = \mathbf{0}$. For maneuver nodes with firing control, impose only position continuity, allowing an impulsive jump in the velocity vector.
3. Iterative solution of the Jacobian matrix: combine high-precision ephemeris variational equations to compute state transition matrices for each trajectory arc, build an overdetermined or underdetermined Jacobian residual matrix, and iteratively correct node states and firing epochs using the Moore-Penrose pseudoinverse or Gauss-Newton method.

This method eliminates manifold drift caused by non-autonomous ephemeris perturbations and ensures high-fidelity conversion of theoretical cislunar trajectories into actual flight engineering trajectories\cite{pavlakTrajectoryDesignOrbit2013}.

## Related Concepts

- [Differential Correction Algorithm](/en/glossary/dynamics/optimal-control/an-iterative-method-that-maps-terminal-constraint-residuals-back-to-initial-velocity-corrections-via/)
- [Full Force Model](/en/glossary/dynamics/perturbation-models/full-force-model/)
- [Ephemeris-Based N-Body Model](/en/glossary/dynamics/libration-point-orbits/ephemeris-based-n-body-model/)
- [State Jacobian Matrix](/en/glossary/dynamics/libration-point-orbits/state-jacobian-matrix/)

## References

- Wang, K., Qi, R., & Baoyin, H. Transfers between Earth-Moon libration point orbits in the full ephemeris model. Acta Astronautica, 2021, 180: 318-330.
- Pavlak, T. A. Trajectory Design and Orbit Stationkeeping in the Earth-Moon System. Ph.D. dissertation, Purdue University, 2013.

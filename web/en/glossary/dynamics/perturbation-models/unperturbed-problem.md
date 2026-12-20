---
title: Unperturbed Problem
description: A baseline dynamical model that considers only the ideal primary gravitational action and neglects nonspherical gravity, multi-body perturbations, and non-conservative forces.
keywords: unperturbed problem, Unperturbed Problem, dynamics, two-body problem, restricted three-body problem
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: Unperturbed Problem
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
permalink: /en/glossary/dynamics/perturbation-models/unperturbed-problem/
---

# Unperturbed Problem

## Definition

The unperturbed problem (Unperturbed Problem) refers in celestial mechanics and astrodynamics to a baseline dynamical model that, after idealized assumptions, retains only the core primary gravitational field and neglects all small external perturbation accelerations. In near-Earth or near-Moon orbital dynamics it usually refers to the classical Keplerian two-body problem. In cislunar dynamics it usually refers to the circular restricted three-body problem (CR3BP), in which the two primaries move in strictly circular orbits about their barycenter and the gravity of a third body, nonspherical perturbations, and light pressure are neglected\cite{szebehelyTheoryOrbitRestricted1967}.

## Physical Mechanism and Engineering Value

The unperturbed dynamical model forms the cornerstone of the entire edifice of orbital mechanics:

1. Integrals of motion and conservation laws: the unperturbed two-body problem has six fully determined Keplerian integrals (such as the energy integral, angular momentum integral, and Laplace vector integral). The unperturbed circular restricted three-body problem has a single integral reflecting conservation of the system's energy and angular momentum (the Jacobi integral $C_j$).
2. Phase-space geometric skeleton: the unperturbed model provides explicit mechanical equilibrium points (such as the Lagrange libration points $L_1-L_5$), families of periodic orbits (Halo, Lyapunov, and DRO orbits), and their corresponding invariant manifold tubes.
3. Perturbation expansion baseline: all small disturbances in the real physical environment (such as planetary ephemeris perturbations, lunar higher-order gravity field, solar radiation pressure, and Earth's oblateness $J_2$) are treated as small deviations from the unperturbed baseline state and corrected accurately using Gauss's planetary equations or perturbed quasi-orbit continuation methods.

In overall spacecraft mission design, the unperturbed problem provides a low-cost, global initial-value search space for orbital topology and is an irreplaceable first step in trajectory configuration argumentation for deep-space exploration missions\cite{royOrbitalMotionFourth2004}.

## Related Concepts

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
- [N-Body Dynamics](/en/glossary/dynamics/libration-point-orbits/n-body-dynamics/)
- [Full Force Model](/en/glossary/dynamics/perturbation-models/full-force-model/)
- [Jacobi Integral](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)

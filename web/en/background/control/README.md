---
permalink: /en/background/control/
title: Control Theory
description: Control theory for cislunar space orbit maneuvers, trajectory optimization, state estimation and autonomous orbit maintenance.
keywords: optimal control, Pontryagin maximum principle, model predictive control, MPC, differential correction, pseudospectral methods, trajectory tracking
author: 天疆说
date: 2026-04-26
lastUpdated: 2026-08-20
wechatShare:
  title: Cislunar Space Control and Optimization Theory
  desc: A theoretical system of orbit control and trajectory optimization for the complex dynamical environment of cislunar space.
  image: /logo.png
---

# Control Theory

Cislunar space orbital dynamics is characterized by strong nonlinearity, high sensitivity near chaos, and multiple time scales. In real flight missions, navigation and orbit determination errors, thrust execution deviations, and perturbations from the complex space environment cause spacecraft to deviate from their nominal trajectories. To ensure long-term orbital safety with minimal propellant consumption, a modern control and optimal optimization theoretical framework must be established.

This subsection compiles trajectory optimization, autonomous guidance and robust closed-loop control methods used in cislunar space mission design.

## Core Theory and Engineering Control Methods

### 1. Optimal Control Theory

Subject to the spacecraft dynamics differential equations and various thrust/attitude constraints, solve for the control input history $\mathbf{u}(t)$ that makes a performance index (such as minimum propellant consumption or shortest transfer time) reach an extremum.

- Indirect Methods: based on the calculus of variations and Pontryagin's Maximum Principle, costate variables are introduced to construct the Hamiltonian, transforming the optimal control problem into a two-point boundary value problem (TPBVP). Costate variables are highly sensitive to initial values and require continuation methods for solution.
- Direct Methods: through control parameterization (Collocation) or state parameterization, the infinite-dimensional optimal control problem is discretized into a finite-dimensional nonlinear programming (NLP) problem.
- Featured reading: [Optimal Control Theory and Variational Derivation](/en/background/control/optimal-control/)

### 2. Orbit Maintenance & Differential Correction

Long-term autonomous orbit keeping on cislunar weakly unstable or neutrally stable orbits (such as NRHO and Halo orbits):

- Targeting Methods / Cauchy-Green control: the state transition matrix (STM) is used to predict position deviations over several future periods, and a very small velocity correction $\Delta \mathbf{V}$ is applied at specific key orbital positions (such as perilune or equator crossing points).
- Invariant manifold direction projection control: state deviations are projected onto the stable and unstable eigenspaces of the orbit, and corrective impulses are applied only along the unstable direction, maximizing the use of the natural dynamical manifolds' convergence energy.

### 3. Advanced Closed-Loop Guidance and Robust Control

- Model Predictive Control (MPC): solves optimal maneuvers online in a receding manner within a finite prediction horizon, and can explicitly handle thruster thrust saturation and line-of-sight obstacle avoidance constraints.
- Relative orbit dynamics and autonomous rendezvous and docking: relative motion equations are established in the non-Keplerian three-body rotating coordinate system to achieve autonomous closed-loop guidance for approach, docking and formation flying around a lunar space station (Gateway).

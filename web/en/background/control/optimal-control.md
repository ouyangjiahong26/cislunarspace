---
title: Optimal Control Theory
description: Optimal control theory studies how to choose a control law so that the system performance index reaches an optimum; it is the theoretical foundation for orbit maneuver design and mission trajectory optimization.
keywords: optimal control, Optimal Control, calculus of variations, maximum principle, orbit maneuver, trajectory optimization
author: 天疆说
date: 2026-04-26
lastUpdated: 2026-04-26
permalink: /en/background/control/optimal-control/
wechatShare:
  title: Optimal Control Theory
  desc: Optimal control theory studies how to choose a control law so that the system performance index reaches an optimum; it is the theoretical foundation for orbit maneuver design and mission trajectory optimization.
  image: /logo.png
---

# Optimal Control Theory

> Author of this article: 天疆说
>
> Site address: [https://cislunarspace.cn](https://cislunarspace.cn)

## Definition

Optimal control theory (Optimal Control) is an important branch of modern control theory. It studies how to choose a control law for a given dynamical system so that a prescribed performance index reaches an extremum (minimum or maximum). In space missions, the performance index is usually fuel consumption, time, energy, and so on.

## Basic Elements

An optimal control problem is defined by the following elements:

- State equation: $\dot{\mathbf{x}} = f(\mathbf{x}, \mathbf{u}, t)$, describing the dynamic behavior of the system
- Control variables: $\mathbf{u}(t)$, designed by the controller
- Boundary conditions: initial state $\mathbf{x}(t_0)$ and terminal state $\mathbf{x}(t_f)$
- Performance index: $J = \phi(\mathbf{x}(t_f), t_f) + \int_{t_0}^{t_f} L(\mathbf{x}, \mathbf{u}, t) dt$
- Constraints: control constraint $|\mathbf{u}| \leq u_{\max}$, state constraint $\mathbf{x} \in \mathcal{X}$

## Principles

### Calculus of Variations and the Euler-Lagrange Equation

The necessary conditions for unconstrained optimal control are derived through the calculus of variations. Introducing the Lagrange multiplier $\boldsymbol{\lambda}(t)$, construct the Hamiltonian:

$$H(\mathbf{x}, \mathbf{u}, \boldsymbol{\lambda}, t) = L(\mathbf{x}, \mathbf{u}, t) + \boldsymbol{\lambda}^T f(\mathbf{x}, \mathbf{u}, t)$$

The Euler-Lagrange equations give the evolution equations for the state and costate:

$$\dot{\mathbf{x}} = \frac{\partial H}{\partial \boldsymbol{\lambda}}, \quad \dot{\boldsymbol{\lambda}} = -\frac{\partial H}{\partial \mathbf{x}}$$

### Pontryagin Maximum Principle

For optimal control problems with control constraints, the maximum principle gives the optimality condition for the control variables:

$$\mathbf{u}^*(t) = \arg\max_{\mathbf{u} \in \mathcal{U}} H(\mathbf{x}^*, \mathbf{u}, \boldsymbol{\lambda}^*, t)$$

This principle transforms the continuous optimization problem into the problem of choosing the optimal control at each instant.

## Applications in Cislunar Space

- Minimum-fuel orbit transfer: in cislunar space, the Pontryagin maximum principle is used to derive low-thrust optimal transfer orbits, producing fuel-optimal two-delta-V optimal trajectories
- Low-thrust trajectory optimization: trajectory design for low-thrust thrusters such as ion propulsion and electric propulsion is essentially an optimal control problem, commonly solved by indirect methods (maximum principle) or direct methods (pseudospectral methods)
- Soft landing guidance: design of fuel-optimal descent trajectories for lunar/Mars landing, with constraints including thrust magnitude, thrust direction, terminal altitude and velocity
- Attitude maneuver optimization: time-fuel dual-objective optimization during large-angle spacecraft attitude maneuvers

## Related Concepts

- [Shooting Method](/en/background/math/shooting-method/)

## References

- Bryson A E, Ho Y C. Applied optimal control[M]. Taylor & Francis, 1975.
- Betts J T. Survey of numerical methods for trajectory optimization[J]. Journal of Guidance, Control, and Dynamics, 1998.

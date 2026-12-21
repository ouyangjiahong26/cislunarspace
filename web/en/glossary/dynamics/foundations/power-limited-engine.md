---
title: Power-Limited Engine
description: A propulsion system with an upper bound on output power; at fixed power thrust is inversely proportional to exhaust velocity, giving the power-limited optimal control problem.
keywords: Power-Limited Engine, Power-Limited Engine, orbital dynamics, control theory, optimal control
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Power-Limited Engine
  desc: A one-stop learning resource for cislunar research frontiers, terminology definitions, and tools.
  image: /logo.png
og:
  title: Power-Limited Engine Explained | Term Definition
  description: A propulsion system with an upper bound on output power; at fixed power thrust is inversely proportional to exhaust velocity, giving the power-limited optimal control problem.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Power-Limited Engine Explained | Term Definition
  description: A propulsion system with an upper bound on output power; at fixed power thrust is inversely proportional to exhaust velocity, giving the power-limited optimal control problem.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/power-limited-engine/
---

## Definition

A power-limited engine is a propulsion system with an upper bound on output power, typified by electric propulsion. Thrust $F$, exhaust velocity $v_e$, and power $P$ satisfy $P=\dfrac{1}{2}\dot{m}v_e^2=\dfrac{1}{2}Fv_e$, so at fixed power thrust is inversely proportional to exhaust velocity: a higher specific impulse means lower thrust. The optimal control problem derived from this relation is the power-limited (LES) problem, distinct from the fixed-specific-impulse low-thrust problem \cite{conwaySpacecraftTrajectoryOptimization2010}.

## Physical Mechanism and Engineering Value

In the power-limited problem the state includes mass and the controls are thrust components. The thrust term in the Hamiltonian takes the form $-a_{lt}\cdot\hat{\mathbf{p}}$, where $\hat{\mathbf{p}}$ is the unit primer vector, from which the optimal thrust acceleration equals the primer vector scaled by a coefficient depending on power and mass. The input power of an electric engine is set by the solar arrays and falls off with the inverse square of the Sun distance, so the optimal thrust profile varies along the trajectory. Compared with the fixed-specific-impulse model, the power-limited model better reflects real electric propulsion at the cost of coupling between control and mass, which requires dedicated numerical methods.

## Related Concepts

- [Control Parametrization](/en/glossary/dynamics/foundations/control-parametrization/)
- Thruster Modulator
- Particle Swarm Optimizer
- [Impulse Interval](/en/glossary/dynamics/relative-guidance-control/two-impulse-rendezvous/)
- [Variable-specific-impulse Engine](/en/glossary/fundamentals/vsi/)
- [Low-Thrust Trajectory](/en/glossary/orbits/low-thrust-trajectory/)
- [Optimal Control and Trajectory Optimization](/en/glossary/dynamics/optimal-control/)

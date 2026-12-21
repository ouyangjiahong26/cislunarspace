---
title: Node
description: The discretization points into which multiple shooting divides a trajectory, where continuity constraints are imposed and which serve as free variables of differential correction.
keywords: orbit, dynamics, control, stability
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Node
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Node Explained | Term Definition
  description: The discretization points into which multiple shooting divides a trajectory, where continuity constraints are imposed and which serve as free variables of differential correction.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Node Explained | Term Definition
  description: The discretization points into which multiple shooting divides a trajectory, where continuity constraints are imposed and which serve as free variables of differential correction.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/node/
---

## Definition

A node is one of the discretization points into which multiple shooting divides a trajectory by time or integration step. Each node carries an epoch, a state vector, and a control value. Trajectories between nodes are produced by numerical integration, and continuity constraints on position and velocity are imposed at the nodes so that the segments form one continuous trajectory. Node states and controls are the free variables of differential correction, and constraint residuals are mapped back to them through the state transition matrix, with Newton iteration driving the residuals to zero \cite{haapalaTrajectorySelectionStrategy2013}.

## Physical Mechanism and Engineering Value

Node spacing governs convergence and cost. Long segments increase nonlinearity, the linear correction step loses validity, and iterations diverge; short segments raise the number of free variables and the size of each linear solve. Common practice divides the trajectory at equal time intervals and refines the spacing near rapid changes such as perilune or impulsive maneuvers. Nodes are also where mission constraints are imposed: fixing perilune altitude, thrust direction, or velocity increment at a node is more stable than imposing the constraint only at the end of integration. Low-thrust optimization discretizes the control at nodes with interpolation between them, so node placement also sets the control resolution.

## Related Concepts

- [L4 (L4)](/en/glossary/dynamics/foundations/l4/)
- In-Plane
- Hill's Equations
- [Jacobi Energy](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [Differential Correction and Shooting Method](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [State Transition Matrix](/en/glossary/fundamentals/stm/)
- [Control Curve (U_i)](/en/glossary/dynamics/foundations/control-curve-ui/)

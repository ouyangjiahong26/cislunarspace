---
title: Energy Minimization
description: An optimal control problem that takes the L2 norm of the control (that is, the control energy) as the cost function. Compared with the minimum fuel problem (L1 norm), the Hamiltonian of the energy minimization problem is strictly concave and smooth, the control law is continuous, and the shooting equations are easy to solve. It is therefore often used as the starting point of homotopy continuation, gradually transitioning to the minimum fuel problem.
keywords: energy minimization, Energy Minimization, fundamentals, theory, equations
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Energy Minimization
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Energy Minimization Explained | Term Definition
  description: An optimal control problem that takes the L2 norm of the control (that is, the control energy) as the cost function. Compared with the minimum fuel problem (L1 norm), the Hamiltonian of the energy minimization problem is strictly concave and smooth, the control law is continuous, and the shooting equations are easy to solve. It is therefore often used as the starting point of homotopy continuation, gradually transitioning to the minimum fuel problem.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Energy Minimization Explained | Term Definition
  description: An optimal control problem that takes the L2 norm of the control (that is, the control energy) as the cost function. Compared with the minimum fuel problem (L1 norm), the Hamiltonian of the energy minimization problem is strictly concave and smooth, the control law is continuous, and the shooting equations are easy to solve. It is therefore often used as the starting point of homotopy continuation, gradually transitioning to the minimum fuel problem.
  image: /logo.png
permalink: /en/glossary/fundamentals/energy-minimization/
---

# Energy Minimization

## Definition

An optimal control problem that takes the L2 norm of the control (that is, the control energy) as the cost function. Compared with the minimum fuel problem (L1 norm), the Hamiltonian of the energy minimization problem is strictly concave and smooth, the control law is continuous, and the shooting equations are easy to solve. It is therefore often used as the starting point of homotopy continuation, gradually transitioning to the minimum fuel problem\cite{caillauMinimumFuelControl2012}.

## Application Value

Energy minimization is a theoretical basis for analyzing cislunar dynamics problems and provides mathematical support for spacecraft orbit design, mission planning, and control strategy formulation.
In practical engineering, energy minimization needs to be combined with numerical methods to solve optimal or approximate solutions satisfying the boundary conditions.
In practical missions, energy minimization needs to be analyzed and verified by combining numerical simulation and analytical methods to ensure that the design scheme satisfies mission constraints and performance indices.

## Related Concepts

- [Time-Varying System](/en/glossary/fundamentals/eom/)
- Lipschitz Condition
- [Variable-Time Targeting](/en/glossary/dynamics/numerical-methods/differential-correction/)

---
title: Sparse Optimal Control Trajectory Optimization Software
description: An open three-degree-of-freedom trajectory design and optimization tool developed by Lockheed Martin, built on the commercial optimization engine SOCS, and used for DRO transfer orbit optimization design under high-fidelity full-ephemeris models.
keywords: Sparse Optimal Control Trajectory Optimization Software, Trajectory Optimization with Sparse Optimal Control Software, TOSOCS, orbital optimization, particle swarm, genetic algorithm, control theory
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Sparse Optimal Control Trajectory Optimization Software
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Sparse Optimal Control Trajectory Optimization Software Explained | Term Definition
  description: An open three-degree-of-freedom trajectory design and optimization tool developed by Lockheed Martin, built on the commercial optimization engine SOCS, and used for DRO transfer orbit optimization design under high-fidelity full-ephemeris models.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Sparse Optimal Control Trajectory Optimization Software Explained | Term Definition
  description: An open three-degree-of-freedom trajectory design and optimization tool developed by Lockheed Martin, built on the commercial optimization engine SOCS, and used for DRO transfer orbit optimization design under high-fidelity full-ephemeris models.
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/tosocs/
related:
  - ref: other/otis
    relation: related
---

# Sparse Optimal Control Trajectory Optimization Software

## Definition

TOSOCS is an open three-degree-of-freedom trajectory design and optimization tool developed by Lockheed Martin. It is built on the commercial optimization engine SOCS and used for DRO transfer optimization under high-fidelity full-ephemeris models \cite{welchMissionConsiderationsTransfers2015a}.

## Physical Mechanism and Engineering Value

Direct transcription discretizes the continuous-time states and controls into algebraic variables at a finite set of nodes, turning the equations of motion, boundary conditions, and path constraints into algebraic constraints, so the optimal control problem becomes a large nonlinear program. Its size grows with the number of nodes, but each constraint involves only a few neighboring nodes, so the Jacobian and Hessian are highly sparse. Sparse nonlinear programming engines such as SOCS exploit this structure and solve the linear subproblem of each iteration with sparse linear algebra, which makes trajectory problems with tens of thousands of variables tractable.

In cislunar space TOSOCS optimizes fuel and time for transfers to distant retrograde orbits (DROs). The dynamics are taken directly from the ephemeris model with Earth, Moon, and Sun gravity, so there is no need to solve first in the circular restricted three-body problem and correct afterward, and the solution can serve directly as a mission design baseline. The user supplies the departure parking orbit, the DRO insertion condition, a thrust bound, and a specific impulse, and the optimizer determines the timing and direction of impulsive or finite-thrust maneuvers with the insertion velocity increment or total propellant as the objective. The open architecture lets users replace the dynamics and constraints, but they must provide the initial guess themselves, and convergence speed depends on its quality.

## Related Concepts

- [Direct Collocation](/en/glossary/dynamics/optimal-control/direct-collocation/)
- [Direct Methods](/en/glossary/dynamics/optimal-control/direct-methods/)
- [Constrained Nonlinear Optimization](/en/glossary/dynamics/optimal-control/constrained-nonlinear-optimization/)
- RKF7(8) Integrator
- [Compound Particle Swarm Optimization](/en/glossary/dynamics/optimal-control/cpso/)
- Mean Motion Resonance (MMR)
- Thrust Acceleration

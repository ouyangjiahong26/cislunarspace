---
title: Endpoint Mapping
description: The nonlinear map from control functions to terminal states; its critical points are optimal controls satisfying Pontryagin's principle.
keywords: Endpoint Mapping, Endpoint Mapping, orbital mechanics, dynamical modeling, numerical integration
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Endpoint Mapping
  desc: A one-stop learning resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Endpoint Mapping Explained | Term Definition
  description: The nonlinear map from control functions to terminal states; its critical points are optimal controls satisfying Pontryagin's principle.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Endpoint Mapping Explained | Term Definition
  description: The nonlinear map from control functions to terminal states; its critical points are optimal controls satisfying Pontryagin's principle.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/endpoint-mapping/
---

## Definition

The endpoint mapping sends an admissible control function to the terminal state obtained by integrating the dynamics from a given initial state under that control: $\Theta_{t_f}(u)=x(t_f;u)$. It is an infinite-dimensional nonlinear map from the space of control functions to the state space. The optimal control of a minimum-time problem corresponds to a critical point of the endpoint mapping: at a critical point the differential of the mapping drops rank, and the degeneracy condition yields the adjoint equation and the control minimization condition, that is, Pontryagin's maximum principle \cite{Caillau2012}.

## Physical Mechanism and Engineering Value

The endpoint mapping turns optimal control into nonlinear analysis: time-optimal trajectories are the minimum-time level sets at which the mapping reaches a target set, and singularities of the mapping correspond to conjugate points and foci of the trajectory. This view applies directly to low-thrust transfers near libration points, because the differential of the mapping is the state transition matrix and the critical-point condition is the transversality condition to the target. In practice the same differential is the source of constraint Jacobians in direct methods, and understanding its singularities guides collocation and correction strategies.

## Related Concepts

- [Lyapunov Stability](/en/glossary/dynamics/libration-point-orbits/lyapunov-stability/)
- [Adams-Cowell Integrator](/en/glossary/dynamics/numerical-methods/adams-cowell-integrator/)
- [Control Curve (U_i)](/en/glossary/dynamics/foundations/control-curve-ui/)
- [Optimal Control and Trajectory Optimization](/en/glossary/dynamics/optimal-control/)
- [State Transition Matrix](/en/glossary/fundamentals/stm/)

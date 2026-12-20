---
title: State Transition Tensor
description: A second-order generalization of the state transition matrix (STM), describing the nonlinear sensitivity of how small changes in the initial orbit state propagate through the dynamics to affect the terminal state. The STM is the Jacobian matrix (first order), while the STT contains Hessian matrix (second order) information and is used in the backward sweep of HDDP to construct a second-order optimal control law. Introducing second-order information can accelerate convergence, especially in multi-revolution transfer problems with highly nonlinear dynamics.
keywords: state transition tensor, State Transition Tensor, STT, dynamics
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: State Transition Tensor
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: State Transition Tensor Explained | Term Definition
  description: A second-order generalization of the state transition matrix (STM), describing the nonlinear sensitivity of how small changes in the initial orbit state propagate through the dynamics to affect the terminal state. The STM is the Jacobian matrix (first order), while the STT contains Hessian matrix (second order) information and is used in the backward sweep of HDDP to construct a second-order optimal control law. Introducing second-order information can accelerate convergence, especially in multi-revolution transfer problems with highly nonlinear dynamics.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: State Transition Tensor Explained | Term Definition
  description: A second-order generalization of the state transition matrix (STM), describing the nonlinear sensitivity of how small changes in the initial orbit state propagate through the dynamics to affect the terminal state. The STM is the Jacobian matrix (first order), while the STT contains Hessian matrix (second order) information and is used in the backward sweep of HDDP to construct a second-order optimal control law. Introducing second-order information can accelerate convergence, especially in multi-revolution transfer problems with highly nonlinear dynamics.
  image: /logo.png
permalink: /en/glossary/dynamics/numerical-methods/stt/
---

# State Transition Tensor

## Definition

A second-order generalization of the state transition matrix (STM), describing the nonlinear sensitivity of how small changes in the initial orbit state propagate through the dynamics to affect the terminal state. The STM is the Jacobian matrix (first order), while the STT contains Hessian matrix (second order) information and is used in the backward sweep of HDDP to construct a second-order optimal control law. Introducing second-order information can accelerate convergence, especially in multi-revolution transfer problems with highly nonlinear dynamics\cite{oueLowthrustManyrevolutionTransfer2025}.

## Application Value

The state transition tensor contains second-order sensitivity information and is used in the backward sweep of HDDP to construct a second-order optimal control law, accelerating convergence.

## Related Concepts

- Nonlinear Programming
- [Zero-Velocity Curve](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [Shape-Based Method](/en/glossary/dynamics/optimal-control/shape-based-method/)

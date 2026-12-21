---
title: Newton-Raphson Method
description: The iterative method that linearizes a nonlinear system at each step, the core of differential correction and multi-impulse parameter optimization.
keywords: Newton-Raphson method, Newton-Raphson Method, orbital dynamics, manifolds, transfer orbits, optimization
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Newton-Raphson Method
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Newton-Raphson Method Explained | Term Definition
  description: The iterative method that linearizes a nonlinear system at each step, the core of differential correction and multi-impulse parameter optimization.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Newton-Raphson Method Explained | Term Definition
  description: The iterative method that linearizes a nonlinear system at each step, the core of differential correction and multi-impulse parameter optimization.
  image: /logo.png
permalink: /en/glossary/dynamics/numerical-methods/newton-raphson-method/
---

## Definition

The Newton-Raphson method solves a nonlinear system $\mathbf{F}(\mathbf{x})=\mathbf{0}$ iteratively: at the current approximation $\mathbf{x}_k$ the function is linearized as $\mathbf{F}(\mathbf{x}_k)+\mathbf{J}(\mathbf{x}_k)(\mathbf{x}-\mathbf{x}_k)$, setting it to zero gives $\mathbf{x}_{k+1}=\mathbf{x}_k-\mathbf{J}^{-1}(\mathbf{x}_k)\mathbf{F}(\mathbf{x}_k)$, and the step repeats until the residual falls below tolerance. In trajectory design it optimizes multi-impulse maneuver parameters subject to terminal conditions such as apogee altitude and inclination, repeatedly linearizing and correcting until the transfer meets the constraints \cite{kikuchiComparisonTransferTrajectory2024}.

## Physical Mechanism and Engineering Value

Newton's method converges quadratically near a solution but needs a good initial guess and an invertible Jacobian. The Jacobian is computed from state transition matrices or finite differences; when it is ill-conditioned the pseudo-inverse or a damped Newton method is used. In multi-impulse design the free variables are impulse magnitudes and directions and the constraints are terminal orbital elements; the derivatives of the residuals with respect to the impulses come from the variational equations. Each iteration costs mainly integration and a linear solve, and the dimension is small, so a few dozen iterations converge. It is the common kernel of differential correction, Lambert solvers, and the inner loops of collocation methods.

## Related Concepts

- [Weak Stability Boundary](/en/glossary/dynamics/libration-point-orbits/wsb/)
- [Earth-Moon Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [Differential Correction and Shooting Method](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [Pseudo-inverse Newton Update](/en/glossary/dynamics/numerical-methods/pseudo-inverse-newton-update/)
- [State Transition Matrix](/en/glossary/fundamentals/stm/)

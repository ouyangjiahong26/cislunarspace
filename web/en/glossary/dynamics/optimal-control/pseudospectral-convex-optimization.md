---
title: Pseudospectral Convex Optimization
description: A trajectory optimization technique that discretizes optimal control problems using pseudospectral methods and then solves them with convex optimization methods. It has higher convergence order and solution accuracy than the Euler method and Runge-Kutta methods.
keywords: pseudospectral convex optimization, Pseudospectral Convex Optimization, orbital dynamics, trajectory optimization, nonlinear dynamics
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Pseudospectral Convex Optimization
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Pseudospectral Convex Optimization Explained | Term Definition
  description: A trajectory optimization technique that discretizes optimal control problems using pseudospectral methods and then solves them with convex optimization methods. It has higher convergence order and solution accuracy than the Euler method and Runge-Kutta methods.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Pseudospectral Convex Optimization Explained | Term Definition
  description: A trajectory optimization technique that discretizes optimal control problems using pseudospectral methods and then solves them with convex optimization methods. It has higher convergence order and solution accuracy than the Euler method and Runge-Kutta methods.
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/pseudospectral-convex-optimization/
---

# Pseudospectral Convex Optimization

## Definition

Pseudospectral Convex Optimization is a trajectory optimization technique that combines pseudospectral discretization with convex optimization. Orthogonal collocation first turns the continuous-time optimal control problem into a finite-dimensional one, then a change of variables and constraint relaxation convert the nonconvex parts into convex form, and the result is solved as a second-order cone or semidefinite program. It has higher convergence order and solution accuracy than the Euler and Runge-Kutta methods \cite{Song2021}.

## Physical Mechanism and Engineering Value

Pseudospectral methods approximate the states and controls with global orthogonal polynomials, place the collocation points at the roots or extrema of the polynomials, and impose the equations of motion only at those points, so the accuracy improves exponentially with the polynomial order. The discretized problem is usually nonconvex: the bounds on the thrust magnitude form an annular region, the product of thrust direction and magnitude is bilinear, and constraints such as a glide-slope angle are nonconvex in the state. Convexification introduces a new control variable in place of the thrust vector, writes the magnitude bounds as second-order cone constraints, and relaxes the nonconvex inequality constraints into convex ones. Under mild conditions the relaxation is exact, meaning the convex solution satisfies the original nonconvex constraints, and when it does not the coefficients are corrected iteratively.

Convex problems have mature interior-point solvers, converge in polynomial time, and can reliably certify infeasibility, which makes pseudospectral convex optimization suited to multi-phase problems with many path constraints, such as fuel-optimal landing guidance with obstacle avoidance. In cislunar space it is used for the fast solution of low-energy transfers and finite-thrust guidance, with fast solve times that can serve as the basis for onboard replanning. The limits are that convexification depends on the specific constraint types, each relaxation must be argued separately, and long-duration or multi-revolution problems require segmenting the pseudospectral nodes.

## Related Concepts

- [Pseudospectral Method](/en/glossary/dynamics/optimal-control/pseudospectral-method/)
- [Successive Convex Programming](/en/glossary/dynamics/optimal-control/scp/)
- [Successive Convex Optimization](/en/glossary/dynamics/optimal-control/successive-convex-optimization/)
- Hill Sphere Radius
- [Poincaré Map Representation](/en/glossary/dynamics/libration-point-orbits/poincare-section/)
- [Minimum Norm Targeting](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [Hybrid Differential Dynamic Programming (HDDP)](/en/glossary/dynamics/optimal-control/hddp/)

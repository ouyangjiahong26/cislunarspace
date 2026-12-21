---
title: Loss Function
description: An optimization objective function defined from differential equation residuals, minimized by iterative least squares in the TFC method to obtain an optimal control solution.
keywords: loss function, Loss Function, orbit design, optimal control, dynamical modeling, impulsive maneuver
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Loss Function
  desc: A one-stop resource for cislunar research frontiers, terminology definitions, and tools.
  image: /logo.png
og:
  title: Loss Function Explained | Term Definition
  description: An optimization objective function defined from differential equation residuals, minimized by iterative least squares in the TFC method to obtain an optimal control solution.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Loss Function Explained | Term Definition
  description: An optimization objective function defined from differential equation residuals, minimized by iterative least squares in the TFC method to obtain an optimal control solution.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/loss-function/
---

# Loss Function

## Definition

A loss function is an optimization objective defined from the residuals of differential equations. In the Theory of Functional Connections, constraints are embedded exactly into the free function through a constrained expression, the differential equations are no longer satisfied point by point, and the weighted sum of squared residuals at time nodes serves as the loss function, which is minimized by iterative least squares to obtain a solution that satisfies the dynamics and the boundary conditions \cite{johnstonFuelEfficientPoweredDescent2020}.

## Physical Mechanism and Engineering Value

The Theory of Functional Connections first writes the unknown states and controls as a free function plus a correction term built from the boundary and initial conditions, so the expression satisfies the constraints for any free function. Substituting it into the differential equations gives a residual that depends only on the parameters of the free function, such as polynomial or Chebyshev coefficients. The loss function is the weighted sum of squared residuals at the nodes, and its minimizer is the approximate solution: the smaller the residual, the better the dynamics are met. Because the constraints are already satisfied, every candidate is feasible and the optimization handles only the residual. Linear residuals give a linear least-squares problem, nonlinear ones a Gauss-Newton iteration, and inequality constraints enter through a unified function or penalty terms \cite{johnstonAnalysisTheoryFunctional2020}.

In cislunar space this loss function has been used to solve low-energy Earth-Moon transfers, combined with homotopy to handle nonsmooth optimal control problems \cite{campanaLowenergyEarthMoon2024}. The limit is that the minimizer gives the smallest residual rather than the exact solution, and the choice of weight matrix and basis affects accuracy. Nonconvex constraints such as bounded control and state limits still need external handling, and poor weights unbalance the residual terms and produce pseudo-solutions that meet the boundaries but violate the dynamics.

## Related Concepts

- [Adjoint-Control Transformation](/en/glossary/dynamics/optimal-control/adjoint-control-transformation/)
- [Lyapunov Orbit](/en/glossary/orbits/lyapunov-orbit/)
- [State Transition Matrix](/en/glossary/fundamentals/stm/)
- [Pseudospectral Method](/en/glossary/dynamics/optimal-control/pseudospectral-method/)
- [Indirect Methods](/en/glossary/dynamics/optimal-control/indirect-methods/)
- [Low-Energy Transfer](/en/glossary/orbits/low-energy-transfer/)

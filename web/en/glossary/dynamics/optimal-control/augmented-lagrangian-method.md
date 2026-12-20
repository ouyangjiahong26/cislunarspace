---
title: Augmented Lagrangian Method
description: A constraint handling method that adds both a Lagrange multiplier term and a quadratic penalty term to the objective function. In HDDP, the terminal constraint ψ=0 is appended to the original objective function in the form φ+λᵀψ+ψᵀΣψ through the multiplier λ and the penalty matrix Σ. The multiplier is updated at each iteration, guiding the trajectory toward feasibility. The penalty function provides additional penalty for constraint violation, enhancing convergence stability. Compared with pure penalty methods, the augmented Lagrangian method does not require the penalty weight to tend to
keywords: augmented Lagrangian method, Augmented Lagrangian Method, orbital dynamics, control theory, optimal control
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: Augmented Lagrangian Method
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Augmented Lagrangian Method Explained | Term Definition
  description: A constraint handling method that adds both a Lagrange multiplier term and a quadratic penalty term to the objective function. In HDDP, the terminal constraint ψ=0 is appended to the original objective function in the form φ+λᵀψ+ψᵀΣψ through the multiplier λ and the penalty matrix Σ. The multiplier is updated at each iteration, guiding the trajectory toward feasibility. The penalty function provides additional penalty for constraint violation, enhancing convergence stability. Compared with pure penalty methods, the augmented Lagrangian method does not require the penalty weight to tend to
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Augmented Lagrangian Method Explained | Term Definition
  description: A constraint handling method that adds both a Lagrange multiplier term and a quadratic penalty term to the objective function. In HDDP, the terminal constraint ψ=0 is appended to the original objective function in the form φ+λᵀψ+ψᵀΣψ through the multiplier λ and the penalty matrix Σ. The multiplier is updated at each iteration, guiding the trajectory toward feasibility. The penalty function provides additional penalty for constraint violation, enhancing convergence stability. Compared with pure penalty methods, the augmented Lagrangian method does not require the penalty weight to tend to
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/augmented-lagrangian-method/
---

# Augmented Lagrangian Method

> Author of this article: 天疆说
>
>Site URL: [https://cislunarspace.cn](https://cislunarspace.cn)

## Definition

A constraint handling method that adds both a Lagrange multiplier term and a quadratic penalty term to the objective function. In HDDP, the terminal constraint ψ=0 is appended to the original objective function in the form φ+λᵀψ+ψᵀΣψ through the multiplier λ and the penalty matrix Σ\cite{lantoineHybridDifferentialDynamic2012a,lantoineHybridDifferentialDynamic2012,azizHybridDifferentialDynamic2019}. The multiplier is updated at each iteration, guiding the trajectory toward feasibility. The penalty function provides additional penalty for constraint violation, enhancing convergence stability. Compared with pure penalty methods, the augmented Lagrangian method converges to the exact solution without requiring the penalty weight to tend to infinity.

## Application Value

In numerical simulation of orbital dynamics, this method is used to improve computational accuracy and efficiency. Through a reasonable discretization strategy, the computational cost can be greatly reduced while ensuring numerical stability.

## Related Concepts

- [Hill Model](/glossary/dynamics/libration-point-orbits/hill-region-and-hill-problem/)
- [Formation Fixed Relative to Inertial Frame](/glossary/dynamics/relative-guidance-control/spacecraft-formation-flying/)
- [Perturbed Lambert Problem](/glossary/dynamics/perturbation-models/perturbed-lambert-problem/)
- Probe Targeting

---
title: Constrained Nonlinear Optimization
description: A nonlinear optimization method that seeks the optimal solution of an objective function under given constraints. This article uses MATLAB's fmincon to optimize direct transfer trajectories with the objective of minimizing the DRO insertion velocity increment.
keywords: Constrained Nonlinear Optimization, Constrained Nonlinear Optimization, orbital dynamics, multibody problem, perturbation
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-19
wechatShare:
  title: Constrained Nonlinear Optimization
  desc: A one-stop learning resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Constrained Nonlinear Optimization Explained | Term Definition
  description: A nonlinear optimization method that seeks the optimal solution of an objective function under given constraints. This article uses MATLAB's fmincon to optimize direct transfer trajectories with the objective of minimizing the DRO insertion velocity increment.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Constrained Nonlinear Optimization Explained | Term Definition
  description: A nonlinear optimization method that seeks the optimal solution of an objective function under given constraints. This article uses MATLAB's fmincon to optimize direct transfer trajectories with the objective of minimizing the DRO insertion velocity increment.
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/constrained-nonlinear-optimization/
related:
  - ref: dynamics/optimal-control/distributionally-robust-optimization
    relation: related
---

# Constrained Nonlinear Optimization

## Definition

A nonlinear optimization method that seeks the optimal solution of an objective function under given constraints. This article uses MATLAB's fmincon to optimize direct transfer trajectories with the objective of minimizing the DRO insertion velocity increment\cite{welchMissionConsiderationsTransfers2015a}.

## Application Value

In the design of orbit control laws, this method minimizes fuel consumption by optimizing thrust direction and magnitude, and is a core technology for deep-space missions.

## Related Concepts

- Lunar Fly-by Method
- Reachability Set
- Maximum-Energy Escape Trajectory
- [Laplace Method](/en/glossary/dynamics/foundations/laplace-method/)
- [Karush-Kuhn-Tucker Conditions](/en/glossary/dynamics/optimal-control/kkt-system/)
- [Distributionally Robust Optimization](/en/glossary/dynamics/optimal-control/distributionally-robust-optimization/)

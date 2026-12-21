---
title: Lagrange Relaxation
description: A method that merges complicated constraints into the objective with Lagrange multipliers, decomposes the problem into easy subproblems, and updates multipliers dually, used in integer programming and constrained Markov decision processes.
keywords: Lagrange Relaxation, Lagrange relaxation, dynamics, orbital mechanics, control theory, optimization
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Lagrange Relaxation
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Lagrange Relaxation Explained | Term Definition
  description: A method that merges complicated constraints into the objective with Lagrange multipliers, decomposes the problem into easy subproblems, and updates multipliers dually, used in integer programming and constrained Markov decision processes.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Lagrange Relaxation Explained | Term Definition
  description: A method that merges complicated constraints into the objective with Lagrange multipliers, decomposes the problem into easy subproblems, and updates multipliers dually, used in integer programming and constrained Markov decision processes.
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/lagrange-relaxation/
aliases:
  - Lagrangian Relaxation Method
  - 拉格朗日松弛法
---

## Definition

Lagrangian relaxation absorbs complicated constraints of a constrained optimization problem into the objective through Lagrange multipliers, yielding a dual problem. For a given set of multipliers the original problem reduces to an easy subproblem, and the outer loop adjusts the multipliers to minimize the duality gap. It has two common uses. In integer programming, coupling constraints multiplied by multipliers are added to the objective so that the subproblem decomposes by variable, and the dual value provides a lower bound, often combined with branch and bound. In constrained Markov decision processes, the expected constraint on accumulated costs is multiplied by a multiplier and merged into the objective, turning the CMDP into an unconstrained MDP, with multipliers updated by a dual gradient method.

## Physical Mechanism and Engineering Value

The price of relaxation is the duality gap: for non-convex problems the dual optimum generally differs from the primal optimum, and integer-programming gaps are closed by branch and bound or valid inequalities in the subproblem. Multipliers are updated by subgradient or alternating direction methods, and the step size and initialization affect convergence speed. In cislunar trajectory optimization and on-orbit servicing planning it handles coupled fuel, time, and observation-window constraints: once the fuel constraint is relaxed, the subproblem decomposes into per-step optimal control or resource allocation, far cheaper than a joint solve.

## Related Concepts

- [Libration Point](/en/glossary/dynamics/libration-point-orbits/libration-point/)
- [Karush-Kuhn-Tucker Conditions](/en/glossary/dynamics/optimal-control/kkt-system/)

## References

- Yuan et al. - 2024, bibliographic details to be added

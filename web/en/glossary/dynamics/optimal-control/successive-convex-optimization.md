---
title: Successive Convex Optimization
description: A method that iteratively updates a reference trajectory and transforms a nonlinear optimal control problem into a sequence of convex optimization problems. In each iteration, the current optimal trajectory is used as the reference trajectory for linearization, a convex optimization subproblem is constructed and solved, and the process repeats until convergence.
keywords: orbit, dynamics, control, stability
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: Successive Convex Optimization
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Successive Convex Optimization Explained | Term Definition
  description: A method that iteratively updates a reference trajectory and transforms a nonlinear optimal control problem into a sequence of convex optimization problems. In each iteration, the current optimal trajectory is used as the reference trajectory for linearization, a convex optimization subproblem is constructed and solved, and the process repeats until convergence.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Successive Convex Optimization Explained | Term Definition
  description: A method that iteratively updates a reference trajectory and transforms a nonlinear optimal control problem into a sequence of convex optimization problems. In each iteration, the current optimal trajectory is used as the reference trajectory for linearization, a convex optimization subproblem is constructed and solved, and the process repeats until convergence.
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/successive-convex-optimization/
---

# Successive Convex Optimization

## Definition

A method that iteratively updates a reference trajectory and transforms a nonlinear optimal control problem into a sequence of convex optimization problems. In each iteration, the current optimal trajectory is used as the reference trajectory for linearization, a convex optimization subproblem is constructed and solved, and the process repeats until convergence\cite{yukikayamaLowthrustTrajectoryDesign2022}.

## Application Value

This method plays a key role in spacecraft orbit control and state estimation. Through proper control strategy design or filter algorithm selection, disturbances can be effectively suppressed, improving spacecraft orbit-keeping accuracy and orbit determination convergence speed.

## Related Concepts

- [L4 (L4)](/en/glossary/dynamics/foundations/l4/)
- In-Plane
- Hill's Equations
- [Jacobi Energy](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)

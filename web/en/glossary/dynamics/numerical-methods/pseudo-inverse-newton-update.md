---
title: Pseudo-inverse Newton Update
description: A Newton iteration that replaces the inverse Jacobian with the Moore-Penrose pseudo-inverse when the Jacobian is singular or non-square in multiple shooting.
keywords: pseudo-inverse Newton update, Pseudo-inverse Newton Update, orbital mechanics, optimal control, trajectory optimization
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Pseudo-inverse Newton Update
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Pseudo-inverse Newton Update Explained | Term Definition
  description: A Newton iteration that replaces the inverse Jacobian with the Moore-Penrose pseudo-inverse when the Jacobian is singular or non-square in multiple shooting.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Pseudo-inverse Newton Update Explained | Term Definition
  description: A Newton iteration that replaces the inverse Jacobian with the Moore-Penrose pseudo-inverse when the Jacobian is singular or non-square in multiple shooting.
  image: /logo.png
permalink: /en/glossary/dynamics/numerical-methods/pseudo-inverse-newton-update/
---

## Definition

The pseudo-inverse Newton update computes the correction step in multiple shooting when the standard Newton step is unavailable. Newton's method solves $\delta\mathbf{x}=-\mathbf{J}^{-1}\mathbf{F}$, but the inverse does not exist when the numbers of free variables and constraints differ or the Jacobian is singular. The Moore-Penrose pseudo-inverse $\mathbf{J}^{+}$ replaces it, and $\delta\mathbf{x}=-\mathbf{J}^{+}\mathbf{F}$ gives the minimum-norm solution that minimizes the residual \cite{kakoiAccessMarsEarth2014}.

## Physical Mechanism and Engineering Value

The pseudo-inverse is computed from a singular value decomposition with singular values below a threshold zeroed, which is equivalent to stepping along the steepest descent of the residual while avoiding amplification of ill-conditioned directions. In multi-impulse transfer design the constraints often outnumber the free variables, and the pseudo-inverse gives the least-squares optimum correction; with excess free variables it selects the minimum-norm correction, avoiding needless spread across all variables. Compared with damped Newton methods such as Levenberg-Marquardt it needs no damping parameter, though the threshold still affects convergence. It is a standard fallback in differential correction toolboxes for ill-conditioned and over-determined problems.

## Related Concepts

- [Hybrid Differential Dynamic Programming](/en/glossary/dynamics/optimal-control/hddp/)
- [Shape Method](/en/glossary/dynamics/optimal-control/shape-based-method/)
- Differential Dynamic Programming (DDP)
- Second-Order Cone Programming (SOCP)
- [Differential Correction and Shooting Method](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [Newton-Raphson Method](/en/glossary/dynamics/numerical-methods/newton-raphson-method/)
- [State Transition Matrix](/en/glossary/fundamentals/stm/)

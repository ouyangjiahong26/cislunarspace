---
title: Minimum Euclidean Norm
description: A mathematical method for determining the iteration step size in differential correction. When there are more free variables than constraint variables (an underconstrained system), the pseudo-inverse matrix is used to find the correction with the minimum norm, minimizing the correction magnitude at each step and ensuring the stability of iterative convergence.
keywords: Minimum Euclidean Norm, orbital mechanics, optimal control, nonlinear dynamics
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Minimum Euclidean Norm
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Minimum Euclidean Norm Explained | Term Definition
  description: A mathematical method for determining the iteration step size in differential correction. When there are more free variables than constraint variables (an underconstrained system), the pseudo-inverse matrix is used to find the correction with the minimum norm, minimizing the correction magnitude at each step and ensuring the stability of iterative convergence.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Minimum Euclidean Norm Explained | Term Definition
  description: A mathematical method for determining the iteration step size in differential correction. When there are more free variables than constraint variables (an underconstrained system), the pseudo-inverse matrix is used to find the correction with the minimum norm, minimizing the correction magnitude at each step and ensuring the stability of iterative convergence.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/minimum-euclidean-norm/
---

# Minimum Euclidean Norm

## Definition

Minimum Euclidean norm is the principle that fixes the iteration step in differential correction. When there are more free variables than constraint variables, the linearized system is underdetermined and has many solutions. The pseudo-inverse matrix returns the correction with the smallest Euclidean norm among all corrections that satisfy the linearized constraints, which keeps every step small and helps the iteration converge stably \cite{LiXingMingDiYueZhouQiGuiDaoDuiDiYueL1YuL2FuJinHaloGuiDaoDeKeJianXingFenXi2024}.

## Physical Mechanism and Engineering Value

Linearizing the nonlinear constraints at the current point gives a Jacobian matrix times a correction equal to the negative residual. With fewer constraints than variables the null space of the matrix is nonempty, and the general solution is one particular solution plus any vector in the null space. The particular solution from the Moore-Penrose pseudo-inverse is orthogonal to the null space and therefore has the smallest norm. Geometrically the residual is spread over all free variables through the smallest change in each, so no single variable absorbs the whole correction.

In cislunar orbit design differential correction converges manifold patchings, halo orbit initial states, and transfer targets onto the constraint surface. Free variables often outnumber constraints, for instance when the initial velocities and flight times of all segments vary together. The minimum-norm solution spreads the correction and preserves the structure of the designer's initial guess. This choice only arises in correction steps with more free variables than constraints. Square-form two-level differential correction and multiple shooting do not involve it. The limit is that the Euclidean norm ignores physical units, so mixing position, velocity, and time requires nondimensionalization or weighting first. When the null space has many dimensions the corrected solution depends on the starting point and may converge to a different orbit branch.

## Related Concepts

- [Differential Correction and Shooting Method](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [Two-Level Differential Correction](/en/glossary/dynamics/numerical-methods/two-level-differential-correction/)
- [Null Vector](/en/glossary/dynamics/foundations/null-vector/)
- [Null Space Vector](/en/glossary/dynamics/foundations/null-space-vector/)
- [State Transition Matrix](/en/glossary/fundamentals/stm/)
- [Fuel-optimal Control](/en/glossary/dynamics/optimal-control/fuel-optimal/)
- [Bidirectional Inter-Satellite Ranging](/en/glossary/navigation/bidirectional-inter-satellite-ranging/)

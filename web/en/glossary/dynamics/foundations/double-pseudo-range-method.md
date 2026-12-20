---
title: Double Pseudo-Range Method
description: An initial orbit determination method. Assuming the pseudo-ranges from the target to the station at the first and last observation epochs are known, the position vectors of the target at these two epochs can be determined from angle measurements. The first and last position vectors are then used to solve the transfer arc (Lambert problem) and compute the theoretical observation angles at intermediate epochs. With the residual between theoretical and measured values minimized as the objective, the pseudo-ranges are iteratively corrected to complete orbit determination.
keywords: Double Pseudo-Range Method, Double Pseudo-Range Method, , dynamics, nonlinear, stability, manifold, control
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: Double Pseudo-Range Method
  desc: A one-stop learning resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Double Pseudo-Range Method Explained | Term Definition
  description: An initial orbit determination method. Assuming the pseudo-ranges from the target to the station at the first and last observation epochs are known, the position vectors of the target at these two epochs can be determined from angle measurements. The first and last position vectors are then used to solve the transfer arc (Lambert problem) and compute the theoretical observation angles at intermediate epochs. With the residual between theoretical and measured values minimized as the objective, the pseudo-ranges are iteratively corrected to complete orbit determination.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Double Pseudo-Range Method Explained | Term Definition
  description: An initial orbit determination method. Assuming the pseudo-ranges from the target to the station at the first and last observation epochs are known, the position vectors of the target at these two epochs can be determined from angle measurements. The first and last position vectors are then used to solve the transfer arc (Lambert problem) and compute the theoretical observation angles at intermediate epochs. With the residual between theoretical and measured values minimized as the objective, the pseudo-ranges are iteratively corrected to complete orbit determination.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/double-pseudo-range-method/
related:
  - ref: dynamics/foundations/laplace-method
    relation: related
---

# Double Pseudo-Range Method

## Definition

An initial orbit determination method. Assuming the pseudo-ranges from the target to the station at the first and last observation epochs are known, the position vectors of the target at these two epochs can be determined from angle measurements. The first and last position vectors are then used to solve the transfer arc (Lambert problem) and compute the theoretical observation angles at intermediate epochs. With the residual between theoretical and measured values minimized as the objective, the pseudo-ranges are iteratively corrected to complete orbit determination\cite{HouXiYunDiYueKongJianMuBiaoDeShuangWeiJuFaDingChuGuiYanJiu2025}.

## Application Value

This term is widely used in cislunar transfer orbit design to optimize transfer trajectories and reduce velocity increment consumption. When designing cislunar space missions, engineers can use this concept to evaluate the performance differences among different orbits and select the optimal scheme satisfying mission constraints. In addition, it can be used to analyze the feasibility of orbital maneuver schemes and support mission planning and decision-making.

## Related Concepts

- [Elliptic Restricted Three-Body Problem (ER3BP)](/en/glossary/dynamics/libration-point-orbits/er3bp/)
- Dynamical Consistency
- Combined Covariance
- [Nekhorosev Estimates](/en/glossary/dynamics/numerical-methods/nekhorosev-estimates/)
- [Laplace Method](/en/glossary/dynamics/foundations/laplace-method/)

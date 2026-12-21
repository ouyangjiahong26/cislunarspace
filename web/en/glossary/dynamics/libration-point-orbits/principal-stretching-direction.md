---
title: Principal Stretching Direction
description: Eigenvalue decomposition of the Cauchy-Green tensor yields the principal stretching direction as the eigenvector corresponding to the largest eigenvalue, which equals the square of the largest singular value of the state transition matrix. Applying an impulse along this direction changes the terminal state most significantly, and it can be used instead of the unstable manifold to design cislunar low-energy transfer trajectories.
keywords: principal stretching direction, Principal Stretching Direction, orbital dynamics, three-body problem, libration points
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Principal Stretching Direction
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Principal Stretching Direction Explained | Term Definition
  description: Eigenvalue decomposition of the Cauchy-Green tensor yields the principal stretching direction as the eigenvector corresponding to the largest eigenvalue, which equals the square of the largest singular value of the state transition matrix. Applying an impulse along this direction changes the terminal state most significantly, and it can be used instead of the unstable manifold to design cislunar low-energy transfer trajectories.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Principal Stretching Direction Explained | Term Definition
  description: Eigenvalue decomposition of the Cauchy-Green tensor yields the principal stretching direction as the eigenvector corresponding to the largest eigenvalue, which equals the square of the largest singular value of the state transition matrix. Applying an impulse along this direction changes the terminal state most significantly, and it can be used instead of the unstable manifold to design cislunar low-energy transfer trajectories.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/principal-stretching-direction/
---

# Principal Stretching Direction

## Definition

The principal stretching direction is the eigenvector corresponding to the largest eigenvalue of the Cauchy-Green tensor obtained by eigenvalue decomposition, an eigenvalue equal to the square of the largest singular value of the state transition matrix and aligned with its right singular vector. Applying an impulse along this direction changes the terminal state most significantly, and it can be used instead of the unstable manifold to design cislunar low-energy transfer trajectories \cite{PengLeiJiYuSanTiWenTiDeDiYueKongJianZhongZhuanZhanGuiDaoSheJi2024}.

## Physical Mechanism and Engineering Value

The Cauchy-Green tensor is built from the state transition matrix over a time interval. It maps a small initial perturbation to its size at the final time, its eigenvalues give the stretching rate in each direction, and its eigenvectors give the corresponding initial directions. Taking the eigenvector of the largest eigenvalue yields the direction in which a unit impulse produces the largest terminal displacement, the same analysis that underlies Lagrangian coherent structures \cite{shaddenDefinitionPropertiesLagrangian2005}. Unstable manifolds exist only near hyperbolic invariant sets, whereas stable or nearly stable orbits such as near-rectilinear halo orbits and distant retrograde orbits have no clear manifold structure and no natural channel for departure or arrival. The principal stretching direction does not rely on hyperbolicity and can be computed for any reference trajectory, so it replaces manifolds in departure and arrival design for such orbits \cite{muralidharanStretchingDirectionsCislunar2023}.

The cited work splices Lambert arcs with trajectories integrated backward along the principal stretching direction to find the most effective direction for the transfer impulse and obtains a low-energy transfer onto a near-rectilinear halo orbit \cite{PengLeiJiYuSanTiWenTiDeDiYueKongJianZhongZhuanZhanGuiDaoSheJi2024}. Stretching directions are also used for station-keeping, where a small impulse along the stretching direction at the right time counters error growth at low cost. The result depends on the chosen time window: too short and the stretching is insufficient, too long and nonlinearity invalidates the linear estimate.

## Related Concepts

- Asymptotic Solution
- [Perilune Database](/en/glossary/dynamics/foundations/perilune-database/)
- [Libration Point Orbit Cataloging](/en/glossary/orbits/libration-point-periodic-orbit/)
- [Floquet Modal Method](/en/glossary/dynamics/libration-point-orbits/floquet-modal-method/)
- [Cauchy-Green Tensor Method](/en/glossary/dynamics/foundations/cauchy-green-tensor-method/)
- [Finite-Time Lyapunov Exponent](/en/glossary/dynamics/libration-point-orbits/finite-time-lyapunov-exponent/)
- [Near-Rectilinear Halo Orbit (NRHO)](/en/glossary/orbits/nrho/)
- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)

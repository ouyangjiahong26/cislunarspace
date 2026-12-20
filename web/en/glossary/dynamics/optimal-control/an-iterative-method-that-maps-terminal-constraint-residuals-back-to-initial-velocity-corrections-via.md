---
title: Differential Correction Algorithm
description: A numerical iterative method that uses the state transition matrix to linearly map terminal constraint residuals back to corrections of the initial state.
keywords: differential correction algorithm, Differential Correction Algorithm, dynamics, orbit design, state transition matrix
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: Differential Correction Algorithm
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/an-iterative-method-that-maps-terminal-constraint-residuals-back-to-initial-velocity-corrections-via/
---

# Differential Correction Algorithm

> Author of this article: 天疆说
>
> Site URL: [https://cislunarspace.cn](https://cislunarspace.cn)

## Definition

The differential correction algorithm is a numerical iterative solution algorithm based on first-order Taylor expansion and the state transition matrix (STM) that linearly maps residuals of terminal target states or geometric constraints into corrections of the initial free variables (such as initial velocity, initial position, or epoch time).

## Physical Mechanism and Engineering Value

In the cislunar circular restricted three-body problem (CR3BP) and high-precision ephemeris models, orbital dynamics are strongly nonlinear and highly sensitive to initial conditions. The direct two-point boundary value problem is difficult to solve analytically. The differential correction algorithm numerically integrates the orbit dynamics equations together with the variational equations to obtain the state transition matrix $\Phi(t, t_0)$ from the trajectory start to its end.

Taking the design of a transfer to an Earth-Moon libration point halo orbit as an example, designers typically define the perilune radius and the perilune velocity flight-path angle as terminal constraint functions $\mathbf{F}(\mathbf{x}_0)=\mathbf{0}$. The algorithm iteratively corrects the initial velocity increment $\Delta \mathbf{v}_0$ using the Jacobian matrix:

$$\Delta \mathbf{v}_0^{(k+1)} = \Delta \mathbf{v}_0^{(k)} - \left[ \frac{\partial \mathbf{F}}{\partial \mathbf{v}_0} \right]^{-1} \mathbf{F}(\mathbf{x}_0^{(k)})$$

The method has second-order local convergence and high computational efficiency, but its convergence domain depends on the accuracy of the initial guess. In engineering practice, it is usually combined with invariant manifold tube cross-sections or global grid searches to provide high-quality initial values, and is widely used in Earth-Moon transfer orbit design, continuation of periodic orbit families, and mid-course correction maneuver planning\cite{parker2014low,PengKunJiYuBuBianLiuXingDeDiYueL2DianHaloGuiDaoZhuanYiGuiDaoSheJi2016}.

## Related Concepts

- [Differential Correction](/glossary/dynamics/numerical-methods/differential-correction/)
- [State Transition Matrix](/glossary/dynamics/libration-point-orbits/state-jacobian-matrix/)
- [Invariant Manifold](/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [Halo Orbit](/glossary/orbits/halo-orbit/)

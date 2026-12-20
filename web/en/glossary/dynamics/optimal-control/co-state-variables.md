---
title: Costate Variables and Adjoint Equations
description: 'The dual Lagrange multipliers paired with state variables in optimal control. Covers the definition of costate/adjoint/conjugate variables, adjoint equations, costate normalization, costate-control transformation, and initial costate sensitivity: core objects of indirect methods for low-thrust trajectory optimization in cislunar space.'
keywords: costate variables, adjoint variables, conjugate variables, Costate Variables, Adjoint Equations, Lagrange multipliers, Pontryagin's maximum principle, costate normalization, costate-control transformation, indirect methods, two-point boundary value problem
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-08-09
wechatShare:
  title: Costate Variables and Adjoint Equations
  desc: 'Hidden variables dual to the state in optimal control: definition, adjoint equations, normalization, and the costate-control transformation.'
  image: /logo.png
og:
  title: Costate Variables and Adjoint Equations Explained | Optimal Control Theory
  description: The dual Lagrange multipliers paired with state variables in optimal control. Covers costate/adjoint/conjugate variables, adjoint equations, costate normalization, costate-control transformation, and their application to low-thrust trajectory optimization in cislunar space (indirect methods).
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Costate Variables and Adjoint Equations Explained | Optimal Control Theory
  description: The dual Lagrange multipliers paired with state variables in optimal control. Covers costate/adjoint/conjugate variables, adjoint equations, costate normalization, costate-control transformation, and their application to low-thrust trajectory optimization in cislunar space (indirect methods).
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/co-state-variables/
---

# Costate Variables and Adjoint Equations

> Author: 天疆说
>
> Site: [https://cislunarspace.cn](https://cislunarspace.cn)

## Definition

Costate variables (also called adjoint variables, conjugate variables, or Lagrange multipliers paired with the state variables) are dual variables introduced to enforce dynamic constraints in optimal control problems\cite{bettsPracticalMethodsOptimal2010,brysonAppliedOptimalControl1975,beolchiMultiplearcOptimizationLowthrust2024}. They do not correspond to any directly measurable physical quantity. Their geometric meaning is the sensitivity of the performance index to the state, i.e. $\lambda_i(t)=\partial J^*/\partial x_i(t)$, see Bryson and Ho 1975 and Betts 2010. Pontryagin's maximum principle (PMP) couples the costate and the state into canonical equations through the Hamiltonian, turning the optimal control problem into a two-point boundary value problem (TPBVP) with $(\mathbf{x},\boldsymbol{\lambda})$ as variables. Adjoint equations, conjugate momenta, conjugate variables, costate normalization, and the costate-control transformation are all concrete realizations of this dual framework under different problem structures.

## Hamiltonian Form and Adjoint Equations

Let the system be $\dot{\mathbf{x}}=\mathbf{f}(\mathbf{x},\mathbf{u},t)$ and the performance index be $J=\Phi(\mathbf{x}(t_f),t_f)+\int_{t_0}^{t_f} L\,dt$. Introduce the costate $\boldsymbol{\lambda}\in\mathbb{R}^n$ to construct the control Hamiltonian $H=L+\boldsymbol{\lambda}^{\!\top}\mathbf{f}$. The two necessary conditions related to the costate in PMP are given by Conway\cite{conwaySpacecraftTrajectoryOptimization2010} Chapter 1 and Betts 2010:

1. Adjoint equation $\dot{\boldsymbol{\lambda}}=-\partial H/\partial\mathbf{x}$.
2. Transversality condition $\boldsymbol{\lambda}(t_f)=\partial \Phi/\partial\mathbf{x}|_{t_f}+(\partial\boldsymbol{\Psi}/\partial\mathbf{x})^{\!\top}\boldsymbol{\nu}$, where $\boldsymbol{\Psi}(\mathbf{x}(t_f),t_f)=0$ is the terminal equality constraint and $\boldsymbol{\nu}$ is the corresponding Lagrange multiplier. When the terminal time $t_f$ is free, $H(t_f)=0$ (the parameter condition) must also be added.

The state equation $\dot{\mathbf{x}}=\partial H/\partial\boldsymbol{\lambda}$ and the adjoint equation together form the $2n$-dimensional Hamiltonian canonical system, which together with the minimization condition and the transversality conditions defines the optimal trajectory.

## Costate Components in Spacecraft Trajectory Optimization

Taking a continuous-thrust spacecraft as an example, the state is $\mathbf{x}=(\mathbf{r},\mathbf{v},m)$ and the control is $\mathbf{u}=(\hat{\mathbf{T}},T)$:

$$H=L+\boldsymbol{\lambda}_r^{\!\top}\mathbf{v}+\boldsymbol{\lambda}_v^{\!\top}(\mathbf{g}(\mathbf{r})+T\hat{\mathbf{T}}/m)-\lambda_m T/(I_{sp}g_0).$$

- Position costate $\boldsymbol{\lambda}_r$: $\dot{\boldsymbol{\lambda}}_r=-\partial H/\partial\mathbf{r}$, driven by the gravity gradient.
- Velocity costate $\boldsymbol{\lambda}_v$: when $H$ does not explicitly depend on $\mathbf{v}$, $\dot{\boldsymbol{\lambda}}_v=-\boldsymbol{\lambda}_r$. The optimal thrust direction is $-\boldsymbol{\lambda}_v/\|\boldsymbol{\lambda}_v\|$, so $-\boldsymbol{\lambda}_v$ is the [primer vector](/glossary/dynamics/foundations/primer-vector/), see Lawden 1963 and Conway 2010 Chapter 2\cite{lawdenOptimalTrajectoriesSpace1963}.
- Mass costate $\lambda_m$: $\dot{\lambda}_m=\|\boldsymbol{\lambda}_v\|T/m^2\geq 0$, monotonically increasing. The sign of the switching function $\rho=1-\lambda_m I_{sp}g_0/m-\|\boldsymbol{\lambda}_v\|$ determines whether $T$ takes its upper bound or zero, yielding the bang-bang / bang-off-bang control law (see [Bang-bang control](/en/glossary/dynamics/optimal-control/bang-bang-control/)).

## Costate Normalization

For free-terminal-state problems, $(\boldsymbol{\lambda}(t_0),\lambda_0)$ can be multiplied by any positive constant without changing the optimal trajectory, i.e. the homogeneity of PMP. Using this redundant degree of freedom to constrain $\boldsymbol{\lambda}(t_0)$ to the unit sphere $\|\boldsymbol{\lambda}(t_0)\|=1$ (or setting one component to 1) is costate normalization\cite{thorneOptimalContinuousthrustOrbit1996,oshimaGlobalSearchLowthrust2017}. Normalization reduces the search dimension from $n$ to $n-1$ and avoids ill-conditioning caused by the dimensional differences between components. For the minimum-time problem $\Phi=t_f$, the homogeneity of the Hamiltonian disappears, and the normalization condition is replaced by $H\equiv -1$. For the minimum-fuel problem $L=T/(I_{sp}g_0)$, homogeneity is preserved.

## Costate-Control Transformation

The initial costate guess in indirect methods has no physical meaning, and its initial-value domain is hard to estimate. The adjoint-control transformation\cite{klueverOptimalLowthrustThreedimensional1995} changes the design variables from $\boldsymbol{\lambda}(t_0)$ to the initial values of the thrust direction angles $(\alpha,\beta)$ and their rates $(\dot\alpha,\dot\beta)$, plus a few scalars such as $\lambda_v$, $\dot\lambda_v$, and $\lambda_m$. These adjoint control variables have direct physical meaning, making it easy for engineers to provide reasonable guesses. The implicit costate transformation\cite{pozziOptimalLowthrustOrbit2025} is the corresponding technique for multi-arc problems: closed-form relations map the costate at the end of one arc to the start of the next, avoiding the independent solution of corner conditions for each arc.

## Initial Costate Sensitivity

The core difficulty of indirect methods is that $\boldsymbol{\lambda}(t_0)$ is numerically extremely unstable, and a tiny perturbation causes the trajectory to diverge at $t_f$. The optimal initial costate locus characterizes the family of curves of $\boldsymbol{\lambda}(t_0)$ as problem parameters (thrust acceleration, target radius) vary, showing different characteristics in parabolic, elliptic, spiral, and other motion regimes. In practice, a [homotopy method](/glossary/dynamics/numerical-methods/homotopy-method/) is usually used, starting from the easily solvable energy-optimal problem and gradually transitioning to the fuel-optimal problem\cite{kluever1997nuclear}.

## Key Application Points

- The fundamental bottleneck of indirect methods lies in guessing initial costates and planning the homotopy path, which is an order of magnitude harder than guessing initial states.
- In large-scale transfers, $\lambda_m$ spans a wide numerical range, and log scaling or independent normalization is often used to avoid ill-conditioning.
- The control Hamiltonian of CR3BP-LT, $H_{lt}=H_{nat}-\boldsymbol{\lambda}^{\!\top}\mathbf{a}_{lt}$ (where $\mathbf{a}_{lt}$ is the low-thrust acceleration), is a new conserved quantity when $\mathbf{a}_{lt}$ is fixed in the rotating frame\cite{coxTransitCapturePlanar2021}.

## Related Concepts

- [Pontryagin's Maximum Principle (PMP)](/glossary/dynamics/optimal-control/pontryagins-maximum-principle/)
- [Hamiltonian](/glossary/dynamics/foundations/hamiltonian/)
- [Two-Point Boundary Value Problem (TPBVP)](/glossary/dynamics/numerical-methods/tpbvp/)
- [Primer Vector](/glossary/dynamics/foundations/primer-vector/)
- [Bang-bang Control](/en/glossary/dynamics/optimal-control/bang-bang-control/)
- [Homotopy Method](/glossary/dynamics/numerical-methods/homotopy-method/)
- [Indirect Methods](/glossary/dynamics/optimal-control/indirect-methods/)

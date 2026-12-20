---
title: Pontryagin's Maximum Principle
description: "The fundamental necessary conditions of optimal control: coupling state, costate, and control through the Hamiltonian. Covers the equivalence of the maximum/minimum conventions, the full set of first-order necessary conditions, transversality conditions, switching functions, the primer vector connection, and the foundation of the calculus of variations (Euler-Lagrange, discrete E-L)."
keywords: Pontryagin maximum principle, Pontryagin minimum principle, Pontryagin Maximum Principle, PMP, Hamiltonian, calculus of variations, transversality condition, switching function, Euler-Lagrange equations, primer vector
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-12
wechatShare:
  title: Pontryagin's Maximum Principle
  desc: 'Core necessary conditions of optimal control: Hamiltonian, costate equations, transversality conditions, and switching functions.'
  image: /logo.png
og:
  title: Pontryagin's Maximum Principle Explained | Optimal Control Theory
  description: Fundamental necessary conditions of optimal control. Covers the maximum/minimum convention, the full set of first-order necessary conditions, transversality conditions, switching functions, the primer vector connection, and the foundation of the calculus of variations (Euler-Lagrange, discrete E-L).
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Pontryagin's Maximum Principle Explained | Optimal Control Theory
  description: Fundamental necessary conditions of optimal control. Covers the maximum/minimum convention, the full set of first-order necessary conditions, transversality conditions, switching functions, the primer vector connection, and the foundation of the calculus of variations (Euler-Lagrange, discrete E-L).
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/pontryagins-maximum-principle/
---

# Pontryagin's Maximum Principle

## Definition

Pontryagin's maximum principle (PMP), proposed by Pontryagin et al. in 1962, gives a set of necessary conditions that an optimal control must satisfy. It replaces classical calculus of variations and can handle control sets with inequality constraints (such as bounded thrust). Given the system $\dot{\mathbf{x}}=\mathbf{f}(\mathbf{x},\mathbf{u},t)$ and an augmented performance index, PMP introduces the costate $\boldsymbol{\lambda}$ and the *Hamiltonian* $H=L+\boldsymbol{\lambda}^{\!\top}\mathbf{f}$, and asserts that the optimal control maximizes (the original Russian-school convention) or minimizes (in engineering, commonly used for fuel/time problems) $H$ over the admissible control set at every instant; the two differ only by an overall sign of $H$ and $\lambda_0$, and the optimal trajectory is the same; see Pontryagin et al. 1962, Bryson and Ho 1975, and Betts 2010\cite{pontryaginMathematicalTheoryOptimal2018,brysonAppliedOptimalControl1975,bettsPracticalMethodsOptimal2010}.

## Complete Set of First-Order Necessary Conditions

For the Bolza problem $J=\Phi(\mathbf{x}(t_f),t_f)+\int_{t_0}^{t_f}L\,dt$ with terminal constraint $\boldsymbol{\Psi}=0$, PMP gives five conditions; see Ch. 1\cite{conwaySpacecraftTrajectoryOptimization2010,You2022}:

1. State equations $\dot{\mathbf{x}}=\partial H/\partial\boldsymbol{\lambda}=\mathbf{f}(\mathbf{x},\mathbf{u}^*,t)$.
2. Costate equations $\dot{\boldsymbol{\lambda}}=-\partial H/\partial\mathbf{x}$ (see [Costate Variables and Adjoint Equations](/en/glossary/dynamics/optimal-control/co-state-variables/) for details).
3. Extremality condition (optimality): $\mathbf{u}^*$ pointwise minimizes $H$ over the admissible set $U$. Unbounded control corresponds to $\partial H/\partial\mathbf{u}=0$. For bounded control the extremum is attained at the boundary of $U$.
4. Transversality condition $\boldsymbol{\lambda}(t_f)=\partial \Phi/\partial\mathbf{x}|_{t_f}+(\partial\boldsymbol{\Psi}/\partial\mathbf{x})^{\!\top}\boldsymbol{\nu}$, where $\boldsymbol{\nu}$ is the terminal constraint multiplier.
5. Parameter condition: when terminal time $t_f$ is free, $H(t_f)+\partial\Phi/\partial t+\boldsymbol{\nu}^{\!\top}\partial\boldsymbol{\Psi}/\partial t=0$. For time-independent problems this reduces to $H(t_f)=0$, and if $H$ is autonomous then $H\equiv 0$.

These five conditions together form the first-order necessary conditions. Solving them simultaneously is the indirect method, yielding a TPBVP in variables $(\mathbf{x},\boldsymbol{\lambda})$.

## Switching Function and Bang-Bang Structure

When the control enters $H$ linearly (for example thrust magnitude $T\in[0,T_{max}]$), minimizing $H$ requires $T$ to take boundary values. Define the scalar switching function $\rho(t)$ as the coefficient of $T$ in $H$: when $\rho<0$, $T=T_{max}$; when $\rho>0$, $T=0$, yielding the bang-bang / bang-off-bang structure; see Lawden 1963 and [Bang-bang Control](/en/glossary/dynamics/optimal-control/bang-bang-control/)\cite{lawdenOptimalTrajectoriesSpace1963}. If $\rho\equiv 0$ persists over a finite interval, it is a singular arc, and $T$ is determined by higher-order conditions.

The optimal thrust direction is $-\boldsymbol{\lambda}_v/\|\boldsymbol{\lambda}_v\|$, leading to the primer vector $\mathbf{p}=-\boldsymbol{\lambda}_v$, used to evaluate and improve impulsive transfers; see Lawden 1963 and [Primer Vector](/en/glossary/dynamics/foundations/primer-vector/).

## Connection with the Calculus of Variations

PMP is the modern form of the calculus of variations (CoV). For smooth unconstrained problems, the classical Euler-Lagrange equation

$$\frac{d}{dt}\frac{\partial L}{\partial\dot{\mathbf{q}}}-\frac{\partial L}{\partial\mathbf{q}}=0$$

is the necessary condition for the action $\int L\,dt$ to be stationary. The Legendre transformation gives the Hamiltonian form $\dot{\mathbf{q}}=\partial H/\partial\mathbf{p},\;\dot{\mathbf{p}}=-\partial H/\partial\mathbf{q}$. PMP generalizes the calculus of variations to bounded controls, inequality constraints, and nonsmooth dynamics; the Euler-Lagrange equation is the special case when $\mathbf{u}=\dot{\mathbf{q}}$ is unconstrained.

The discrete Euler-Lagrange equation is the discrete counterpart of DMOC (discrete mechanics and optimal control): replace the action with a discrete sum and impose a discrete Lagrange-d'Alembert principle to derive discrete necessary conditions that preserve the symplectic structure of the continuous problem; see Marsden and West 2001\cite{marsdenDiscreteMechanicsVariational2001}.

## Key Application Points

- PMP gives necessary, not sufficient, conditions. Sufficiency requires convexity or additional second-order criteria (Legendre-Clebsch, conjugate points; see [Conjugate Points and Second-Order Optimality](/en/glossary/fundamentals/conjugate-point/)).
- For minimum-fuel problems where $L$ is linear in $\mathbf{u}$, the smooth extremality condition degenerates, and PMP's boundary rule is what decides the control.
- An autonomous Hamiltonian is constant along the optimal trajectory, a common criterion for checking the numerical accuracy of a TPBVP.

## Related Concepts

- [Costate Variables and Adjoint Equations](/en/glossary/dynamics/optimal-control/co-state-variables/)
- [Hamiltonian](/en/glossary/dynamics/foundations/hamiltonian/)
- [Two-Point Boundary Value Problem (TPBVP)](/en/glossary/dynamics/numerical-methods/tpbvp/)
- [Primer Vector](/en/glossary/dynamics/foundations/primer-vector/)
- [Bang-bang Control](/en/glossary/dynamics/optimal-control/bang-bang-control/)
- [Conjugate Points and Second-Order Optimality](/en/glossary/fundamentals/conjugate-point/)
- [Karush-Kuhn-Tucker Conditions](/en/glossary/dynamics/optimal-control/kkt-system/)

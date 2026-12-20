---
title: Conjugate Points, Extremal Curves, and Optimality Conditions
description: 'The second-order necessary and sufficient conditions of optimal control: normal and abnormal extremals, extremal flow, the Jacobi field and conjugate points, the Legendre-Clebsch and strengthened Legendre-Clebsch conditions, the geometric optimal control perspective, and the sub-Riemannian structure of the CR3BP.'
keywords: conjugate point, Jacobi field, abnormal extremal, normal extremal, extremal flow, Legendre-Clebsch condition, strengthened Legendre-Clebsch condition, geometric optimal control, sub-Riemannian structure, second-order optimality
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Conjugate Points, Extremal Curves, and Second-Order Optimality Conditions
  desc: 'Second-order criteria for verifying the local optimality of optimal trajectories: Jacobi field, conjugate points, Legendre-Clebsch, geometric optimal control.'
  image: /logo.png
og:
  title: Conjugate Points and Second-Order Optimality Conditions Explained | Optimal Control
  description: 'Second-order necessary and sufficient conditions of optimal control: classification of extremals, Jacobi field and conjugate points, Legendre-Clebsch conditions, geometric optimal control, sub-Riemannian structure of the CR3BP.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Conjugate Points and Second-Order Optimality Conditions Explained | Optimal Control
  description: 'Second-order necessary and sufficient conditions of optimal control: classification of extremals, Jacobi field and conjugate points, Legendre-Clebsch conditions, geometric optimal control, sub-Riemannian structure of the CR3BP.'
  image: /logo.png
permalink: /en/glossary/fundamentals/conjugate-point/
---

# Conjugate Points, Extremal Curves, and Second-Order Optimality Conditions

## Definition

Pontryagin's extremum principle yields first-order necessary conditions. Whether a candidate extremal is truly locally optimal must be decided by second-order conditions centered on conjugate points. Along a reference extremal, the *Jacobi field* $\mathbf{z}(t)$ satisfies the variational equation

$$\dot{\mathbf{z}}=A(t)\mathbf{z},\quad A(t)=\frac{\partial \mathbf{F}}{\partial (\mathbf{x},\boldsymbol{\lambda})}\bigg|_{\text{extremal curve}},$$

If there exists $t_c>t_0$ such that a nontrivial Jacobi field with $\mathbf{z}(t_0)=0$ again reaches $\mathbf{z}(t_c)=0$, then $t_c$ is called the conjugate time and the corresponding state point is a conjugate point. If there is no conjugate point before $t_f$, then the extremal is weakly locally optimal in the $C^0$ topology\cite{Caillau2012}.

## Classification of Extremals

A $(\mathbf{x}(t),\boldsymbol{\lambda}(t),\mathbf{u}^*(t))$ satisfying the PMP is called an extremal. Classified by the cost multiplier $\lambda_0$:

- Normal extremal ($\lambda_0\neq 0$): can be normalized to $\lambda_0=-1$; the cost has nonzero weight in $H$; this is the generic case.
- Abnormal extremal ($\lambda_0=0$): the cost term disappears from $H$, and the optimal control is determined entirely by the dynamics constraints. Existing research has proved that in minimum-fuel problems, when the transfer time is strictly greater than the minimum time, no abnormal extremal exists, so only the normal case needs to be considered\cite{caillauMinimumFuelControl2012}.

The collection of all extremals with a fixed starting point forms the extremal flow, which is divided by the switching function into the *bang extremal flow* (nonzero switching function, control at the boundary) and the *singular extremal flow* (switching function identically zero on a finite arc, control determined by higher-order conditions).

## Legendre-Clebsch Condition

The Legendre-Clebsch condition is a second-order necessary condition: along an extremal

$$\frac{\partial^2 H}{\partial \mathbf{u}^2}\succeq 0$$

(for minimization problems). The strengthened Legendre-Clebsch condition (strong Legendre condition) requires strict positive definiteness $\partial^2 H/\partial\mathbf{u}^2\succ 0$; together with the absence of conjugate points it guarantees local optimality and ensures that the extremal can be embedded in an extremal field\cite{caillauMinimumFuelControl2012}. It is also used to determine the signs of quantities such as the thrust direction cosines. The original $L^1$ minimum-fuel problem does not satisfy the strengthened condition; the logarithmic barrier homotopy method restores this condition, which is one of the reasons why indirect low-thrust optimization adopts smoothing techniques.

## Geometric Optimal Control Perspective

Geometric optimal control views the optimal control problem as a geometric object on the state manifold: extremals, extremal flow, the conjugate locus, and the cut locus. Differential-geometric tools (distributions, Lie brackets of vector fields, sub-Riemannian structures) yield global structural conclusions beyond pointwise PMP. For the CR3BP problem with thrust direction constraints, the rank of the control distribution is less than the state dimension; together with a Riemannian metric it defines a sub-Riemannian structure, and the normal/abnormal distinction becomes a Chow theorem problem about distribution reachability\cite{Caillau2012}.

## Conjugate-Point Mapping and Applications

In libration point mission design, conjugate-point mapping identifies connecting arc segments of transfer phases using Poincaré sections (such as $x=K$ or $y=0$ in the synodic frame) (Vaquero & Howell 2014). Conjugate-point tests are also used to verify the local optimality of continuous-thrust arcs (Prussing & Sandrik 2005).

## Key Application Points

- A PMP solution that has not passed the conjugate-point and Legendre-Clebsch tests is only a candidate optimum and does not constitute a proof.
- Numerically, computing conjugate points means integrating the variational equations simultaneously with the state/costate equations and detecting sign changes in the determinant of the Jacobi field matrix.
- The smoothed minimum-fuel problem satisfies the strengthened Legendre-Clebsch condition by construction, thereby excluding abnormal extremals.

## Related Concepts

- [Pontryagin Maximum Principle (PMP)](/en/glossary/dynamics/optimal-control/pontryagins-maximum-principle/)
- [Costate Variables and Conjugate Equations](/en/glossary/dynamics/optimal-control/co-state-variables/)
- [Hamiltonian](/en/glossary/dynamics/foundations/hamiltonian/)
- [Primer Vector](/en/glossary/dynamics/foundations/primer-vector/)

## References

- Bryson, A. E., & Ho, Y.-C. (1975). *Applied Optimal Control*.
- Prussing, J. E., & Sandrik, S. L. (2005). Second-order necessary conditions and sufficient conditions applied to continuous-thrust trajectories. *JGCD*.
- Vaquero, M., & Howell, K. C. (2014). Conjugate-point mapping in the restricted problem.
- Agrachev, A. A., & Sachkov, Y. L. (2004). *Control Theory from the Geometric Viewpoint*.

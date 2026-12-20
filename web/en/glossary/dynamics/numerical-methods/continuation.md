---
title: Numerical Continuation
description: 'A tracking method for the solution curve of the parameterized nonlinear equation system F(x,λ)=0: starting from a known solution, gradually vary the parameter and solve for adjacent solutions using the previous solution as the initial guess, thereby sweeping out the entire solution branch. In cislunar dynamics it is the standard tool for systematic computation of periodic orbit families (Halo, Lyapunov, DRO, NRHO, etc.) and can pass around turning points and capture bifurcation branches.'
keywords: numerical continuation, numerical continuation, arclength continuation, pseudo-arclength, predictor-corrector, natural parameter continuation, Newton continuation, orbit family, CR3BP, bifurcation
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-12
wechatShare:
  title: Numerical Continuation
  desc: 'The standard method for tracking the solution curve of F(x,λ)=0. The core tool for systematic computation of periodic orbit families.'
  image: /logo.png
og:
  title: Numerical Continuation Explained | Term Definition
  description: 'A tracking method for the solution curve of the parameterized nonlinear equation system F(x,λ)=0: starting from a known solution, gradually vary the parameter and solve for adjacent solutions using the previous solution as the initial guess, thereby sweeping out the entire solution branch. In cislunar dynamics it is the standard tool for systematic computation of periodic orbit families.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Numerical Continuation Explained | Term Definition
  description: 'A tracking method for the solution curve of the parameterized nonlinear equation system F(x,λ)=0: starting from a known solution, gradually vary the parameter and solve for adjacent solutions using the previous solution as the initial guess, thereby sweeping out the entire solution branch. In cislunar dynamics it is the standard tool for systematic computation of periodic orbit families.'
  image: /logo.png
permalink: /en/glossary/dynamics/numerical-methods/continuation/
related:
  - ref: dynamics/foundations/gmos-algorithm
    relation: related
  - ref: dynamics/libration-point-orbits/multiple-poincare-sections
    relation: related
---

# Numerical Continuation

## Definition

Numerical continuation is a class of numerical methods for tracking the solution curve of the parameterized nonlinear equation system\cite{allgowerNumericalContinuationMethods1990,kellerNumericalSolutionBifurcation1977}

$$\mathbf{F}(\mathbf{x},\lambda)=\mathbf{0},\qquad \mathbf{x}\in\mathbb{R}^n,\ \lambda\in\mathbb{R}$$

Its basic idea is: given a known solution $(\mathbf{x}_0,\lambda_0)$, use it as the starting point, advance step by step along the solution curve to adjacent values of the parameter $\lambda$, and use the solution at each step as the initial guess for the next step, thereby sweeping out the entire solution branch, see Seydel 2010 and Allgower and Georg 1990.

In the [circular restricted three-body problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/), $\mathbf{F}$ is usually the periodicity condition (the shooting equation for the state vector returning to its initial value) plus one constraint, $\mathbf{x}$ contains free variables such as the initial state and period, and $\lambda$ is the parameter advanced along the family (Jacobi constant $C$, amplitude $A_z$, perilune altitude, etc.). Continuation is the standard tool for systematic computation and bifurcation analysis of [periodic orbit families](/en/glossary/orbits/periodic-orbit-family/) (Halo, Lyapunov, [DRO](/en/glossary/orbits/distant-retrograde-orbit-dro/), [NRHO](/en/glossary/orbits/nrho/), butterfly, etc.). It was first proposed by Poincaré and matured in the 1960s and 1970s as digital computing became widespread\cite{gomezDynamicsCollinearEquilibrium2001,zhangNumericalContinuationFamilies2019}.

## General Form

Suppose the system has $n$ equations and $n+1$ unknowns ($\mathbf{x}$ has $n$ components, plus the parameter $\lambda$). Then the solution set in $(\mathbf{x},\lambda)\in\mathbb{R}^{n+1}$ space is usually a one-dimensional curve (branch). Continuation is tracking along this curve parameterized by arclength $s$:

$$\mathbf{F}(\mathbf{x}(s),\lambda(s))=\mathbf{0}.$$

Differentiating with respect to $s$ gives the tangent $(\dot{\mathbf{x}},\dot{\lambda})$ satisfying

$$\mathbf{F}_\mathbf{x}\,\dot{\mathbf{x}}+\mathbf{F}_\lambda\,\dot{\lambda}=\mathbf{0},$$

that is, at nondegenerate (full-rank) points the Jacobian $\mathbf{F}_\mathbf{x}$ uniquely determines the tangent direction up to normalization. Continuation algorithms differ mainly in how they choose the stepping direction, how they correct, and how they handle turning points.

## Main Variants

### 1. Natural Parameter Continuation

The simplest form: directly use the parameter $\lambda$ as the advancing variable, take a sequence $\lambda_0<\lambda_1<\cdots$, and for each $\lambda_k$ compute $\mathbf{x}_k$ by [differential correction](/en/glossary/dynamics/numerical-methods/differential-correction/) / shooting, with the initial guess taken as $\mathbf{x}_{k-1}$.

$$\mathbf{F}(\mathbf{x}_k,\lambda_k)=\mathbf{0},\quad \text{initial guess}\ \mathbf{x}_k^{(0)}=\mathbf{x}_{k-1}.$$

It is simple to implement and effective for smooth, monotone branches. Fatal limitation: when the solution curve has a turning point (fold / turning point, i.e. $d\lambda/ds=0$) with respect to $\lambda$, $\lambda$ is no longer monotone and the method fails. Period-energy relations in the CR3BP generally have turning points, so natural parameter continuation is used only for fast prescanning; formal computation requires pseudo-arclength.

### 2. Newton Continuation

An initial-value iterative version of natural parameter continuation: each step solves $\mathbf{F}(\mathbf{x}_k,\lambda_k)=\mathbf{0}$ by Newton's method, factoring the Jacobian $\mathbf{F}_\mathbf{x}$ at $\mathbf{x}_{k-1}$ and iterating

$$\mathbf{x}_k^{(j+1)}=\mathbf{x}_k^{(j)}-\mathbf{F}_\mathbf{x}^{-1}\mathbf{F}(\mathbf{x}_k^{(j)},\lambda_k).$$

The term Newton refers to using Newton iteration in the correction step; the essence is still natural parameter continuation. It likewise cannot pass turning points. The literature sometimes confuses it with Newton homotopy (a specific way of constructing a homotopy function, see [homotopy method](/en/glossary/dynamics/numerical-methods/homotopy-method/)); the two are not the same thing.

### 3. Pseudo-arclength Continuation

Designed to bypass turning points, systematized by Keller in 1977, and the current mainstream algorithm (the core of continuation software such as AUTO and MATCONT). The idea is to treat $\lambda$ as an unknown as well and add an arclength constraint to restore the underdetermined one-dimensional freedom:

$$\begin{cases}\mathbf{F}(\mathbf{x},\lambda)=\mathbf{0},\\[2pt] \dot{\mathbf{x}}_{k-1}^{\,T}(\mathbf{x}-\mathbf{x}_{k-1})+\dot{\lambda}_{k-1}(\lambda-\lambda_{k-1})=\Delta s.\end{cases}$$

The second equation states that the inner product of the previous tangent $(\dot{\mathbf{x}}_{k-1},\dot{\lambda}_{k-1})$ with the displacement vector equals the given arclength step $\Delta s$. This adds one row to the Jacobian, and the new Jacobian

$$\begin{bmatrix}\mathbf{F}_\mathbf{x} & \mathbf{F}_\lambda \\ \dot{\mathbf{x}}_{k-1}^{\,T} & \dot{\lambda}_{k-1}\end{bmatrix}$$

remains nonsingular at turning points where the standard Jacobian $\mathbf{F}_\mathbf{x}$ is singular, allowing the method to pass smoothly around folds, see Allgower and Georg 1990 and Seydel 2010.

Predictor-corrector implementation: each step first predicts along the tangent $\tilde{\mathbf{x}}=\mathbf{x}_{k-1}+\Delta s\,\dot{\mathbf{x}}_{k-1}$, $\tilde{\lambda}=\lambda_{k-1}+\Delta s\,\dot{\lambda}_{k-1}$, then corrects back to the solution curve using Newton's method on the two equations together. In CR3BP periodic orbit family computation this is the standard approach for full-branch scanning and bifurcation tracking of families such as Halo, Lyapunov, and DRO, see Doedel et al. 2007, Galan-Vioque et al.\cite{galan-vioqueContinuationPeriodicOrbits2014}, and Zhang 2019.

### 4. Piecewise-Linear / Simplicial Continuation

A robust implementation that does not rely on derivatives and requires only continuity of $\mathbf{F}$: lay a simplicial subdivision over $(\mathbf{x},\lambda)$ space and track completely labeled simplices to approximate the solution curve. The advantages are that no Jacobian is needed and it works for nondifferentiable problems; the disadvantages are low stepping accuracy and high computational cost, far slower than predictor-corrector methods, see Allgower and Georg 1990 and Haberkorn et al.\cite{haberkornLowThrustMinimumfuel2004}. It is rarely used in orbital mechanics, serving only as a fallback when the Jacobian cannot be computed or the homotopy curve is highly irregular.

## Turning Points and Bifurcations

The truly valuable discoveries during continuation usually occur at singular points of the solution curve:

- Turning point (fold / saddle-node): $\lambda$ has a local extremum along the curve, meaning the same $\lambda$ value corresponds to multiple solutions or solutions disappear. It appears frequently on CR3BP period-energy diagrams and marks the boundary of family existence.

- Bifurcation point (branching / bifurcation): two or more solution branches intersect\cite{seydelPracticalBifurcationStability2010}. The Halo orbit family arises from the planar Lyapunov family through a pitchfork bifurcation (the latter breaks symmetry with respect to $z\to -z$). Connection points among DRO, NRHO, butterfly, and other families are also identified by detecting the Jacobian null space or Floquet multiplier crossing $+1$ during continuation, see Galan-Vioque et al. 2014 and Zhang 2019.

After continuation sweeps out the entire bifurcation diagram, switching to a new branch at each branch point and continuing further yields the complete family tree.

## Continuation Parameters in the CR3BP

Common parameters for continuing cislunar periodic orbit families include:

| Parameter | Typical family | Description |
| :--- | :--- | :--- |
| Jacobi constant $C$ | All families | Conserved quantity of the CR3BP. Continuation along $C$ corresponds directly to scanning the energy level |
| $z$-direction amplitude $A_z$ | Halo family | Classic Halo family parameter (Richardson's third-order approximation also uses $A_z$) |
| $x$-direction amplitude $A_x$ | Lyapunov family | Planar amplitude, naturally extended to Lissajous |
| Period $T$ | DRO family | The DRO family exists over a wide range of periods |
| Perilune altitude $h_p$ | Lunar orbit families | Intuitive in engineering, but the family existence interval is narrow |
| Initial $\dot{y}_0$ | Single-valued family | Reduces the degrees of freedom by fixing one component |

If the fixed step $\Delta\lambda$ (or $\Delta s$) is too large, the predicted point deviates from the true solution curve and [differential correction](/en/glossary/dynamics/numerical-methods/differential-correction/) fails to converge. If too small, the computational cost is large. Common adaptive strategies adjust the step according to the number of Newton iterations in the previous step (few iterations increase the step, many decrease it) or the curvature of the solution curve (decrease the step where curvature is high).

## Application Points

1. Systematic scanning of families. Given a seed periodic orbit (usually found by [differential correction](/en/glossary/dynamics/numerical-methods/differential-correction/)), continuation can generate thousands of orbits in an entire family at once, avoiding isolated initial guesses one by one. This is the industrial-grade way to generate Halo/Lyapunov/DRO/NRHO family catalogs, see Zhang 2019.
2. Model continuation. Take the parameter as model fidelity (for example from CR3BP to bicircular four-body to ephemeris N-body), solve for the libration point or periodic orbit of the current model at each step, and obtain a sequence of solutions with increasing fidelity. This idea was systematized by Ren et al. 2012 and Dei Tos and Topputo\cite{deitosTrajectoryRefinementThreebody2017}, and is the standard procedure for porting CR3BP-designed orbits to the real ephemeris environment.
3. Continuation of quasi-periodic invariant torus families. Build a state grid near the center manifold of a reference periodic orbit, impose constraints and corrections such as fixing the stroboscopic map, no drift along the torus, and period matching, and then continue along the tangent perturbations of the family. This is the standard method for generating quasi-periodic Lissajous / quasi-Halo families in the CR3BP, see Capannolo et al.\cite{capannoloModelPredictiveControl2023} and Gómez et al. 2001.
4. Launch windows and robustness analysis. Use engineering parameters such as departure time and lunar surface stay duration as continuation variables, scan the feasible interval from the optimal solution, and evaluate window width and backup capability\cite{DingBaiHuiZaiRenYueQiuTanCeRenWuZhuanYiGuiDaoJiYueMianZhaoLuQuPingGuFenXi2023}.

## Related Concepts

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Periodic Orbit Family](/en/glossary/orbits/periodic-orbit-family/)

- [Differential Correction](/en/glossary/dynamics/numerical-methods/differential-correction/)

- [Poincaré Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/)

- [Multiple Poincaré Sections](/en/glossary/dynamics/libration-point-orbits/multiple-poincare-sections/)

- [Jacobi Integral](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)

- [Homotopy Method](/en/glossary/dynamics/numerical-methods/homotopy-method/)

- [Synodic Frame](/en/glossary/fundamentals/synodic-frame/)

- [Mirror Configuration](/en/glossary/dynamics/foundations/mirror-configuration/)

- [GMOS Algorithm](/en/glossary/dynamics/foundations/gmos-algorithm/)

## References

- Doedel et al., 2007, *AUTO-07P: Continuation and Bifurcation Software for Ordinary Differential Equations*, User's Guide, Concordia University, Montreal. Implementation and documentation of mainstream continuation software

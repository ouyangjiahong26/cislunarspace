---
title: Differential Dynamic Programming and Sensitivity Matrix Methods
description: 'Differential Dynamic Programming (DDP) / iterative LQR (iLQR) performs a local quadratic approximation around a nominal trajectory through a forward pass and a backward sweep, decomposing the optimal control problem into stagewise subproblems. Hybrid Differential Dynamic Programming (HDDP) adds an augmented Lagrangian and a trust region to DDP to handle constraints. Augmented Lagrangian iLQR (AL-iLQR) combines the same idea with the first-order iLQR framework. This entry presents the algorithmic structure of DDP/iLQR, the augmented Lagrangian and trust-region subproblem of HDDP, and systematically introduces the sensitivity tools they rely on: first-order/higher-order sensitivity matrices, minimum-norm updates, dual subgradient updates, surrogate models (PCE/APCE), and engineering points for low-thrust optimization in the CR3BP.'
keywords: differential dynamic programming, DDP, iterative LQR, iLQR, hybrid differential dynamic programming, HDDP, augmented Lagrangian iLQR, AL-iLQR, sensitivity matrix, minimum-norm update, subgradient method, surrogate model, polynomial chaos expansion
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-08-09
wechatShare:
  title: Differential Dynamic Programming and Sensitivity Matrix Methods (DDP/iLQR/HDDP)
  desc: 'Forward and backward sweeps for DDP/iLQR, augmented Lagrangian and trust region for HDDP, plus the sensitivity matrices, minimum-norm updates, and surrogate models they rely on.'
  image: /logo.png
og:
  title: Differential Dynamic Programming and Sensitivity Matrix Methods Explained | Term Definition
  description: 'Differential Dynamic Programming (DDP) / iterative LQR (iLQR) solves optimal control through a forward pass and a backward sweep. Hybrid Differential Dynamic Programming (HDDP) introduces an augmented Lagrangian and a trust region. This entry covers the algorithmic structure of DDP/iLQR/HDDP/AL-iLQR and the sensitivity matrices, minimum-norm updates, subgradient method, and surrogate models they rely on.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Differential Dynamic Programming and Sensitivity Matrix Methods Explained | Term Definition
  description: 'Differential Dynamic Programming (DDP) / iterative LQR (iLQR) solves optimal control through a forward pass and a backward sweep. Hybrid Differential Dynamic Programming (HDDP) introduces an augmented Lagrangian and a trust region. This entry covers the algorithmic structure of DDP/iLQR/HDDP/AL-iLQR and the sensitivity matrices, minimum-norm updates, subgradient method, and surrogate models they rely on.'
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/hddp/
---

# Differential Dynamic Programming and Sensitivity Matrix Methods

## Definition

Differential Dynamic Programming (DDP) and iterative linear quadratic regulator (iLQR) are a class of trajectory optimization algorithms: around a nominal trajectory $\bar{\boldsymbol{x}}(t), \bar{\boldsymbol{u}}(t)$ they perform Taylor expansions of the dynamics and value function, evaluate the trajectory through a forward pass, solve local quadratic subproblems stagewise through a backward sweep, and iteratively correct the control sequence $\delta\boldsymbol{u}$ until convergence. They reduce Bellman dynamic programming from a high-dimensional state space to a one-dimensional recursion along the trajectory, and are a mainstream approach to continuous low-thrust optimal control problems besides direct collocation. Related methods trace back to Mayne 1966, Jacobson and Mayne 1970, and Todorov and Li 2005\cite{mayneSecondorderGradientMethod1966,jacobsonDifferentialDynamicProgramming1970,todorovGeneralizedIterativeLQG2005}.

Representative implementations in cislunar missions include HDDP (Hybrid DDP, Lantoine & Russell 2012, Aziz et al.\cite{azizHybridDifferentialDynamic2019}), AL-iLQR (Augmented Lagrangian iLQR, Cuevas del Valle et al. 2022), and MDDP (multiple-shooting DDP, Pellegrini & Russell)\cite{pellegriniMultipleshootingDifferentialDynamic2020}. These algorithms solve low-thrust transfers in the CR3BP between DRO and DRO, Lyapunov and Lyapunov, and $L_1$ Halo and $L_2$ Halo orbits.

## Algorithm Structure: Forward + Backward

Discretize the trajectory into $M$ stages, with state transition $\boldsymbol{x}_{k+1}=\boldsymbol{f}(\boldsymbol{x}_k,\boldsymbol{u}_k)$ at each stage, and objective

$$
J = \sum_{k=0}^{N-1} L(\boldsymbol{x}_k,\boldsymbol{u}_k) + \varphi(\boldsymbol{x}_N).
$$

Forward pass: numerically integrate the dynamics with the current control guess $\bar{\boldsymbol{u}}$ to obtain $\bar{\boldsymbol{x}}_{k}$ and accumulate the cost.

Backward sweep: recursively propagate the Taylor coefficients of the value function $V$ backward from the terminal time. DDP uses second order (including $V_{xx}$), while iLQR uses only first order (replacing $V_{xx}$ with $\boldsymbol{Q}_{xx}$ and neglecting the second-order contribution of $V_{ux}$). At each stage, solve the local quadratic subproblem

$$
\delta\boldsymbol{u}_k^* = \arg\min_{\delta\boldsymbol{u}}\big[J_{u,k}^T\delta\boldsymbol{u} + \tfrac{1}{2}\delta\boldsymbol{u}^T J_{uu,k}\delta\boldsymbol{u}\big],
$$

yielding $\delta\boldsymbol{u}_k = -J_{uu,k}^{-1}J_{u,k} + \boldsymbol{K}_k\,\delta\boldsymbol{x}_k$ (the first term is the open-loop correction and the second is the time-varying feedback gain). The difference between iLQR and DDP lies in the specific expression for $\boldsymbol{K}_k$; iLQR does not compute second-order dynamics derivatives such as $\boldsymbol{f}_{xx}$, so its engineering implementation is lighter.

Convergence criteria: feasibility (constraint residual $\|\boldsymbol{\psi}\|<\varepsilon_f$) plus optimality (gradient norm $<\varepsilon_o$), with typical values $\varepsilon_f\sim 10^{-7}$ and $\varepsilon_o\sim 10^{-8}$.

## HDDP: Augmented Lagrangian + Trust Region

Standard DDP handles only unconstrained fixed-endpoint problems. HDDP (Lantoine & Russell) applies both a Lagrange multiplier term and a quadratic penalty term to the terminal constraint $\boldsymbol{\psi}(\boldsymbol{x}_N)=\boldsymbol{0}$, constructing the augmented Lagrangian

$$
\tilde\varphi = \varphi + \boldsymbol{\lambda}^T\boldsymbol{\psi} + \boldsymbol{\psi}^T\boldsymbol{\Sigma}\boldsymbol{\psi},
$$

where $\boldsymbol{\Sigma}$ is the penalty matrix\cite{lantoineHybridDifferentialDynamic2012a}. The multiplier is updated in the outer loop as $\boldsymbol{\lambda}\leftarrow\boldsymbol{\lambda}+\delta\boldsymbol{\lambda}$, while $\boldsymbol{\Sigma}$ remains constant (unlike the traditional practice of continuously increasing the penalty coefficient) and is manually tuned by the designer while observing iteration progress.

To prevent an overly large subproblem update $\delta\boldsymbol{u}$ from causing divergence, HDDP introduces the trust-region constraint $\|\boldsymbol{D}\,\delta\boldsymbol{u}_k\|\le\Delta$ at each stage, reducing the subproblem to a trust-region quadratic program (TRQP). $\boldsymbol{D}$ is a scaling matrix that determines the shape of the trust region. When control-variable components differ greatly in magnitude (such as thrust magnitude versus angle), a non-identity $\boldsymbol{D}$ is required; Lantoine and Russell gave several scaling strategies in 2012.

## AL-iLQR: Handling Constraints in a First-Order Framework

AL-iLQR, proposed by Cuevas del Valle et al. in 2022, grafts an augmented Lagrangian outer loop onto the first-order iLQR framework. It handles equality and inequality constraints and supports hybrid impulsive and continuous-thrust missions. It requires less computation than HDDP, but convergence is somewhat weaker.

## Sensitivity Tools: The Foundation of DDP/iLQR

The backward sweep of DDP/iLQR is essentially propagating the sensitivities of the objective with respect to the controls (gradient and Hessian). Several related concepts are catalogued separately within the family and are merged into this entry:

Sensitivity Matrix. The matrix of partial derivatives of the state with respect to design variables (initial conditions, controls, parameters). For two-point boundary value problems such as the Lambert problem, the high-order sensitivity matrix of the output $\boldsymbol{y}$ with respect to the input $\boldsymbol{x}$ can be numerically estimated from a few samples using non-product quadrature methods such as the Conjugate Unscented Transform (CUT)\cite{hallHigherorderSensitivityMatrix2020}. It is used for uncertainty propagation and reachable-set computation, and forms a surrogate model of the original problem.

Minimum-Norm Update. In differential correction, when the number of target state components is smaller than the number of control degrees of freedom (an underdetermined system), the pseudoinverse $\delta\boldsymbol{u}=\boldsymbol{J}^T(\boldsymbol{J}\boldsymbol{J}^T)^{-1}\delta\boldsymbol{y}$ selects the correction that minimizes $\|\delta\boldsymbol{u}\|$, equivalent to the instantaneous LQR solution with $Q=0$ and $R=I$. This is a low-energy correction strategy commonly used in libration-point orbit keeping and maneuver targeting; Shimane et al. 2025 applied it to low-energy orbit correction.

Subgradient Method. Used to update dual variables (Lagrange multipliers) in constrained optimization; when the dual function is nondifferentiable, it takes the subgradient direction to gradually narrow the duality gap. It is alternated with the augmented Lagrangian in HDDP/AL-iLQR, and is also used in sequential convex optimization and dual decomposition.

Surrogate Model. Low-cost polynomials (such as polynomial chaos expansion, PCE, and APCE), Gaussian processes, or neural networks are used to approximate expensive high-fidelity models. Hall & Singla (2020) used a polynomial-coefficient surrogate of HOSM for the Lambert solver to rapidly compute the output PDF of an uncertain Lambert problem. Duan et al. (2025) used APCE as a surrogate for the Lambert solver to handle multi-revolution uncertain Lambert problems\cite{duanAdaptivePolynomialChaos2025}.

## Engineering Points (Low-Thrust Optimization in CR3BP)

- Spherical control variables + trust-region scaling. Aziz et al. (2019) decomposed thrust into magnitude $T$ and direction angles $\alpha,\beta$ (see [Control Parametrization](/en/glossary/dynamics/foundations/control-parametrization/)) and normalized the trust region: magnitude is normalized by $T_{\max}$, while angles allow larger steps\cite{azizHybridDifferentialDynamic2019}. When $\boldsymbol{r}_2$ and velocity become collinear and the RSW coordinates degenerate, switch to Cartesian components.
- Multi-stage decomposition isolates flybys. Single-phase HDDP fails after a close lunar flyby because of sensitivity explosion. Using multiple stages (one per flyby) to localize the flyby effect is a key technique for CR3BP transfers.
- Mass leak prevents singularity. On coast arcs $T=0$ gives $\dot m=0$, making the partial derivative with respect to $T$ singular; introducing a mass leak $\epsilon_T$ (a small constant added to the thrust magnitude norm) resolves this.
- Combine with manifold patching when initial guesses are unreliable. HDDP has weak global search capability; in engineering, [invariant manifolds](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/) patching or the [shape-based method](/en/glossary/dynamics/optimal-control/shape-based-method/) is commonly used to generate initial guesses.
- Second-order versus first-order tradeoff. DDP/HDDP retains second-order dynamics derivatives (more accurate, more expensive, narrower convergence region). iLQR/AL-iLQR uses only first order (cheaper, needs more iterations). Under strong CR3BP nonlinearity, HDDP is usually more robust.

## Related Concepts

- [Control Parametrization](/en/glossary/dynamics/foundations/control-parametrization/)
- [Shape-Based Method](/en/glossary/dynamics/optimal-control/shape-based-method/)
- [Gooding's Method and Lambert Solvers](/en/glossary/dynamics/foundations/goodings-method/)
- [Costate Variables](/en/glossary/dynamics/optimal-control/co-state-variables/)
- [Pontryagin's Minimum Principle (PMP)](/en/glossary/dynamics/optimal-control/pontryagins-maximum-principle/)
- [Multiple-Shooting Differential Dynamic Programming (MDDP)](/en/glossary/dynamics/optimal-control/mddp/)
- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)

## References

- Cuevas del Valle, A. A., et al., 2022, AL-iLQR algorithm, augmented Lagrangian + iLQR handling impulsive and continuous thrust, bibliographic details to be added
- Shimane, D., et al., 2025, application of minimum-norm updates in low-energy orbit correction, bibliographic details to be added

---
title: Direct Methods
description: A major class of numerical methods for trajectory optimization. It discretizes the states and controls of an infinite-dimensional optimal control problem simultaneously and transcribes it into a finite-dimensional nonlinear program (NLP), in contrast to indirect methods. Covers branches such as direct shooting, multiple shooting, direct collocation, pseudospectral methods, sequential convex programming, and DMOC, their engineering trade-offs, and the correspondence between NLP KKT multipliers and continuous costates.
keywords: direct methods, Direct Method, direct transcription, Direct Transcription, nonlinear programming, NLP, trajectory optimization, optimal control, SQP, interior-point method, Ipopt, SNOPT, Karush-Kuhn-Tucker, KKT, costate mapping
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-19
wechatShare:
  title: Direct Methods
  desc: 'Transcribing optimal control problems into nonlinear programs for solution: branches, mathematical details, and engineering trade-offs.'
  image: /logo.png
og:
  title: Direct Methods Explained | Trajectory Optimization
  description: 'A major class of numerical methods for trajectory optimization. It discretizes the states and controls of an infinite-dimensional optimal control problem simultaneously and transcribes it into a finite-dimensional NLP for solution. Covers branches such as direct shooting, collocation, pseudospectral methods, sequential convex programming, and DMOC.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Direct Methods Explained | Trajectory Optimization
  description: 'A major class of numerical methods for trajectory optimization. It discretizes the states and controls of an infinite-dimensional optimal control problem simultaneously and transcribes it into a finite-dimensional NLP for solution. Covers branches such as direct shooting, collocation, pseudospectral methods, sequential convex programming, and DMOC.'
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/direct-methods/
related:
  - ref: dynamics/optimal-control/costate-mapping
    relation: related
---

# Direct Methods

## Definition

Direct methods are a major class of numerical methods for trajectory optimization: they parameterize both the state $\mathbf{x}(t)$ and control $\mathbf{u}(t)$ of an infinite-dimensional optimal control problem on a discrete grid, replace the dynamics equation $\dot{\mathbf{x}}=\mathbf{f}(\mathbf{x},\mathbf{u},t)$ with a set of algebraic constraints, and together with boundary conditions, path constraints, and the performance index form a finite-dimensional nonlinear program (NLP), which is then solved with general NLP algorithms such as SQP and interior-point methods\cite{bettsSurveyNumericalMethods1998,conwaySpacecraftTrajectoryOptimization2010,hagerRitzTrefftzMethod1975,bettsPracticalMethodsOptimal2010,wachterImplementationInteriorpointFilter2005,bensonGaussPseudospectralTranscription2005}.

In contrast to [indirect methods](/en/glossary/dynamics/optimal-control/indirect-methods/): indirect methods first derive the Pontryagin maximum principle analytically to obtain a two-point boundary value problem ([TPBVP](/en/glossary/dynamics/numerical-methods/tpbvp/)) containing costate variables, and then solve it numerically. Direct methods skip the costate equations and optimize the states and controls directly. Both routes eventually converge to KKT conditions, so as the discrete grid becomes finer there is a clear correspondence between the NLP Lagrange multipliers of direct methods and the costate variables of indirect methods; see Hager 1976 and Benson 2005.

## General Mathematical Form

Consider the continuous optimal control problem in Bolza form

$$\min_{\mathbf{x},\mathbf{u},t_f} J = \underbrace{E(\mathbf{x}(t_0),\mathbf{x}(t_f),t_f)}_{\text{Mayer term}} + \int_{t_0}^{t_f} L(\mathbf{x}(t),\mathbf{u}(t),t)\,\mathrm{d}t$$

s.t. $\dot{\mathbf{x}}=\mathbf{f}(\mathbf{x},\mathbf{u},t)$ (dynamics), boundary conditions $\boldsymbol{\psi}_0\leq\boldsymbol{\psi}(\mathbf{x}(t_0),\mathbf{x}(t_f))\leq\boldsymbol{\psi}_f$, path constraints $\mathbf{g}_l\leq\mathbf{g}(\mathbf{x},\mathbf{u},t)\leq\mathbf{g}_u$, and box bounds.

Direct methods discretize this infinite-dimensional problem as

$$\mathbf{X}=\{(\mathbf{x}_0,\mathbf{u}_0),(\mathbf{x}_1,\mathbf{u}_1),\dots,(\mathbf{x}_M,\mathbf{u}_M)\},\quad \mathbf{c}(\mathbf{X})=\begin{bmatrix}\boldsymbol{\zeta}_0\\\boldsymbol{\zeta}_1\\\vdots\\\boldsymbol{\zeta}_{M-1}\\\boldsymbol{\psi}\end{bmatrix}\approx\mathbf{0},$$

where $\boldsymbol{\zeta}_j$ is called the defect constraint, used to approximately satisfy the dynamics equation. The NLP finally solved is

$$\min_{\mathbf{X}} F(\mathbf{X})\quad \text{s.t.}\quad \mathbf{c}_l\leq\mathbf{c}(\mathbf{X})\leq\mathbf{c}_u,\ \ \mathbf{X}_l\leq\mathbf{X}\leq\mathbf{X}_u.$$

The difference among direct method branches is mainly what discretization strategy is used to construct $\boldsymbol{\zeta}_j$.

## Main Branches

By discretization strategy, direct methods can be divided into:

- [Direct shooting](/en/glossary/dynamics/optimal-control/direct-shooting/): parameterizes only a finite number of control parameters (such as polynomial coefficients of the pitch angle), integrates the dynamics forward with an explicit ODE integrator, and passes terminal constraints as nonlinear constraints to the NLP. Few variables, but errors accumulate rapidly along the trajectory, and it is sensitive to initial parameter values. Early launch trajectory optimization programs such as POST and GTS belong to this class.
- Multiple shooting: splits the interval into segments, integrates each segment independently, and imposes state continuity constraints at segment boundaries. Improves error accumulation but enlarges the variable scale.
- Direct collocation: interpolates the state on each subinterval with low-order piecewise polynomials (such as cubic Hermite-Simpson or quintic Gauss-Lobatto), enforces the dynamics at collocation points, and obtains sparse defect constraints. See [Direct Collocation](/en/glossary/dynamics/optimal-control/direct-collocation/).
- Pseudospectral method: interpolates over the entire interval with a single high-order global Lagrange polynomial, with collocation points at Legendre-Gauss / Legendre-Gauss-Radau / Legendre-Gauss-Lobatto quadrature nodes. Has spectral convergence; see [Pseudospectral Method](/en/glossary/dynamics/optimal-control/pseudospectral-method/).
- Sequential convex programming (SCP): linearizes the nonconvex dynamics at each reference solution, uses a trust region, and sequentially solves second-order cone programming (SOCP) subproblems. Converges in real time; see [Sequential Convex Programming](/en/glossary/dynamics/optimal-control/scp/).
- Discrete mechanics and optimal control (DMOC): does not discretize the ODE but discretizes the variational principle (Lagrange-d'Alembert) directly; the constraints are discrete Euler-Lagrange equations. Symplectic and momentum-preserving; see [Discrete Mechanics and Optimal Control](/en/glossary/dynamics/optimal-control/discrete-mechanics-and-optimal-control/).

## NLP Solvers

Direct methods ultimately all solve a large-scale NLP. Commonly used solvers in the aerospace field include:

- SNOPT: sparse SQP, suitable for problems with sparse constraints and gradients and thousands to millions of variables\cite{gillSNOPTSQPAlgorithm2002}.
- Ipopt: primal-dual interior-point method, open source, robust for large-scale nonconvex NLPs; see Wächter and Biegler 2006.
- CasADi: symbolic computation + automatic differentiation framework, can call the above solvers. Widely used in pseudospectral collocation\cite{bensonDirectTrajectoryOptimization2006}.

Pseudospectral collocation commonly uses dedicated trajectory optimization software as a front end, such as GPOPS-II by Patterson and Rao 2014, DIDO (Ross), SOCS (Betts), and [OTIS](/en/glossary/other/otis/) (Hargraves and Paris), which internally call the above solvers\cite{pattersonGPOPSIIMATLABSoftware2014}.

## KKT and Costate Correspondence

The greatest theoretical appeal of direct methods is that as the collocation mesh becomes finer, the NLP KKT multipliers $\boldsymbol{\lambda}$ converge to the costate variables of the continuous OCP under a known linear transformation; see Hager 1976, Benson 2005, and Elnagar et al. 1995. This means:

- One can recover the costate time history from a direct method solution and thereby check whether the Hamiltonian is conserved as an accuracy check of the solution.
- One can use a direct method solution to provide an initial guess for an [indirect method](/en/glossary/dynamics/optimal-control/indirect-methods/) and do a combined direct-indirect solution.

Because pseudospectral collocation points are orthogonal, this mapping is cleanest and is called the covector mapping theorem; see Benson et al. 2006. This is also one of the key reasons why [pseudospectral methods](/en/glossary/dynamics/optimal-control/pseudospectral-method/) are popular in engineering.

## Application Points

The engineering advantages of direct methods over indirect methods lie mainly in three points:

1. No analytical derivation of costate equations is needed. For complex nonlinear spacecraft dynamics (such as CR3BP, ephemeris models + various perturbations), analytically deriving the maximum principle is extremely laborious. Direct methods delegate this to finite differences or automatic differentiation inside the NLP solver.
2. Wider convergence domain. Indirect methods are extremely sensitive to initial costates, whereas direct methods are much more tolerant of initial states and controls.
3. Simple handling of path constraints. Box bounds, obstacle avoidance, safety cones, etc. enter directly as NLP constraints without guessing the constrained/unconstrained arc structure in advance.

Cost: the NLP is large (number of variables $\sim(n_x+n_u)\cdot M$, typically $M=50\sim 500$ for collocation and $M=20\sim 100$ per segment for pseudospectral), and it converges only to local minima with no global optimality guarantee. For low-thrust, long-duration, multi-revolution missions, a good initial guess (such as [homotopy methods](/en/glossary/dynamics/numerical-methods/homotopy-method/), [invariant manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/) stitching, or reinforcement learning) is needed to converge to a meaningful local optimum.

## Related Concepts

- [Indirect Methods](/en/glossary/dynamics/optimal-control/indirect-methods/)
- [Pontryagin's Maximum Principle](/en/glossary/dynamics/optimal-control/pontryagins-maximum-principle/)
- [Two-Point Boundary Value Problem (TPBVP)](/en/glossary/dynamics/numerical-methods/tpbvp/)
- [Direct Collocation](/en/glossary/dynamics/optimal-control/direct-collocation/)
- [Pseudospectral Method](/en/glossary/dynamics/optimal-control/pseudospectral-method/)
- [Sequential Convex Programming (SCP)](/en/glossary/dynamics/optimal-control/scp/)
- [Discrete Mechanics and Optimal Control (DMOC)](/en/glossary/dynamics/optimal-control/discrete-mechanics-and-optimal-control/)
- [Costate Variable](/en/glossary/dynamics/optimal-control/co-state-variables/)
- [Homotopy Method](/en/glossary/dynamics/numerical-methods/homotopy-method/)
- [Karush-Kuhn-Tucker Conditions](/en/glossary/dynamics/optimal-control/kkt-system/)
- [Costate Mapping](/en/glossary/dynamics/optimal-control/costate-mapping/)

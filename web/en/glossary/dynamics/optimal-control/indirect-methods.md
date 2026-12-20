---
title: Indirect Methods
description: 'A unified framework for indirect trajectory optimization: derive state-costate Hamilton canonical equations and transversality conditions from Pontryagin''s Maximum Principle, construct a two-point boundary value problem, and solve it with shooting/collocation/heuristic/hybrid strategies. Covers costate normalization, free-variable and constraint method, switching point detection, jump conditions, singular arcs, and multi-stage formulations, with comparison and distinction from direct methods.'
keywords: indirect methods, Indirect Methods, Pontryagin's Maximum Principle, two-point boundary value problem, shooting method, indirect collocation, indirect heuristic, hybrid direct-indirect, multi-stage formulation, IMF, free-variable and constraint method, costate normalization, switching point detection, jump conditions
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-19
wechatShare:
  title: Indirect Methods
  desc: 'From PMP to TPBVP to shooting solution: the complete framework and variants of indirect trajectory optimization.'
  image: /logo.png
og:
  title: Indirect Methods Explained | Trajectory Optimization
  description: 'A unified framework for indirect trajectory optimization: Pontryagin''s Maximum Principle derives the state-costate Hamilton canonical equations, constructs a two-point boundary value problem, and solves it with shooting/collocation/heuristic/hybrid strategies. Covers costate normalization, free-variable and constraint method, switching point detection, jump conditions, and multi-stage formulations.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Indirect Methods Explained | Trajectory Optimization
  description: 'A unified framework for indirect trajectory optimization: Pontryagin''s Maximum Principle derives the state-costate Hamilton canonical equations, constructs a two-point boundary value problem, and solves it with shooting/collocation/heuristic/hybrid strategies.'
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/indirect-methods/
related:
  - ref: dynamics/optimal-control/costate-mapping
    relation: related
---

# Indirect Methods

## Definition

An indirect method is a class of trajectory optimization methods: first use [Pontryagin's Maximum Principle](/en/glossary/dynamics/optimal-control/pontryagins-maximum-principle/) to turn the optimal control problem into a set of equations containing necessary conditions, namely the state-costate Hamilton canonical equations plus transversality conditions, yielding a two-point boundary value problem (TPBVP); then solve that BVP by shooting, collocation, or other numerical methods\cite{bettsSurveyNumericalMethods1998,conwaySpacecraftTrajectoryOptimization2010}; see also Bryson and Ho 1975\cite{brysonAppliedOptimalControl1975}.

In contrast to direct methods (which directly discretize state-control time histories into NLP parameters), the core feature of indirect methods is that optimality conditions are solved first and then numerically solved. Their advantages are that the solution strictly satisfies first-order necessary conditions, the parameter dimension is low, and the accuracy is high (numerically up to machine precision). Their disadvantages are a narrow convergence domain, extreme sensitivity to initial costates, and difficulty computing Jacobians at discontinuous controls (Bang-bang).

## Mathematical Framework

### Optimal Control Problem

General Bolza form:

$$
\min_{u}\;J=\Phi(\mathbf{x}(t_f),t_f)+\int_{t_0}^{t_f}L(\mathbf{x},\mathbf{u},t)\,dt,
$$

subject to dynamics $\dot{\mathbf{x}}=\mathbf{f}(\mathbf{x},\mathbf{u},t)$, endpoint constraints, and path constraints.

### Hamilton Canonical Equations

Introduce costates $\boldsymbol{\lambda}(t)$ and construct the Hamiltonian $H=L+\boldsymbol{\lambda}^{\mathrm{T}}\mathbf{f}$. [Pontryagin's Maximum Principle](/en/glossary/dynamics/optimal-control/pontryagins-maximum-principle/) gives:

$$
\dot{\mathbf{x}}=\frac{\partial H}{\partial\boldsymbol{\lambda}},\qquad
\dot{\boldsymbol{\lambda}}=-\frac{\partial H}{\partial\mathbf{x}},\qquad
\mathbf{u}^{*}=\arg\min_{\mathbf{u}\in\mathcal{U}}H.
$$

The first equation is the state equation, the second is the [costate equation](/en/glossary/dynamics/optimal-control/co-state-variables/), and the third is the extremum condition (after analytically eliminating $\mathbf{u}$, the control becomes a function of state and costate). Add the transversality condition at the endpoint:

$$
\boldsymbol{\lambda}(t_f)=\frac{\partial\Phi}{\partial\mathbf{x}}\bigg|_{t_f}+\boldsymbol{\nu}^{\mathrm{T}}\frac{\partial\boldsymbol{\psi}}{\partial\mathbf{x}}\bigg|_{t_f},
$$

where $\boldsymbol{\psi}(\mathbf{x}(t_f),t_f)=\mathbf{0}$ is the terminal equality constraint and $\boldsymbol{\nu}$ is the corresponding multiplier. If the terminal time is free, one also needs $H(t_f)+\partial\Phi/\partial t+\boldsymbol{\nu}^{\mathrm{T}}\partial\boldsymbol{\psi}/\partial t=0$.

### TPBVP and Shooting Function

Combine the state-costate equations as $\dot{\mathbf{y}}=\mathbf{F}(\mathbf{y})$, $\mathbf{y}=[\mathbf{x};\boldsymbol{\lambda}]$. The initial state $\mathbf{x}(t_0)$ is known, the initial costate $\boldsymbol{\lambda}(t_0)=\mathbf{z}$ is unknown; integrate numerically to $t_f$ to obtain the residual $\mathbf{s}(\mathbf{z})=\boldsymbol{\psi}(\mathbf{x}(t_f;\mathbf{z}))$. The shooting function $\mathbf{s}(\mathbf{z})=\mathbf{0}$ is the nonlinear system to be solved.

## Numerical Solution Strategies

### Single Shooting vs. Multiple Shooting

- [Single shooting](/en/glossary/dynamics/optimal-control/indirect-shooting/): treat the whole trajectory as one initial value problem and apply Newton's method to $\mathbf{z}$. Simple to implement, but the Jacobian condition number is large and it is not robust for long transfers.
- Multiple shooting: segment $[t_0,t_f]$, integrate each segment independently, and connect segments with matching conditions. The free-variable and constraint method is the engineering form of multiple shooting: stack the states, costates, and parameters at all nodes into a free-variable vector $\mathbf{V}$, stack inter-segment continuity and endpoint conditions into a constraint vector $\mathbf{C}(\mathbf{V})=\mathbf{0}$, and solve the linear system with Newton's method; see Spreen 2021 and [differential correction](/en/glossary/dynamics/numerical-methods/differential-correction/).

### Indirect Collocation

Indirect collocation discretizes the state-costate equations simultaneously with collocation (typically Hermite-Simpson collocation of Dickmanns and Wells), converting the TPBVP into a set of algebraic equations. It eliminates the ill-conditioning of forward-integration error amplification in shooting, and is more robust for long transfers and multiple-switch problems. The cost is a substantial increase in parameter dimension.

Note: Hargraves and Paris 1987 observed that eliminating costates and directly collocating state-control (i.e., direct collocation) is instead more robust; this was the starting point of the rise of direct methods\cite{hargravesDirectTrajectoryOptimization1987}. Modern indirect collocation is mostly used where PMP must be strictly satisfied (such as inside differentiable NLP solvers).

### Indirect Heuristic Methods

Indirect heuristic methods combine PMP with metaheuristic algorithms: use genetic algorithms, particle swarm optimization, or differential evolution to search for the initial costate $\mathbf{z}$ (possibly also discrete variables such as impulse count and stage structure), while each candidate evaluation analytically gives the control law from PMP and integrates the trajectory\cite{pontaniNumericalSolutionThreedimensional2009}. It bypasses the sensitivity of Newton's method to initial guesses, at the cost of many evaluations and lower accuracy than pure shooting. It is suitable for problems with discrete decisions or many local optima.

### Hybrid Direct-Indirect Methods

Hybrid direct/indirect methods use the extremum conditions of the indirect method to reduce the control parameter dimension, then use a direct-method NLP solver for the remaining parameters\cite{kluever1997nuclear}. For example: give the thrust direction on each segment in closed form as $\boldsymbol{\alpha}^{*}=\mathbf{p}/\|\mathbf{p}\|$, and use only impulse times, throttle switches, and stage endpoint times as NLP variables. This approach combines the control dimension reduction of indirect methods with the insensitivity to costates of direct methods, and is a common engineering compromise.

### Indirect Multi-Stage Formulation (IMF)

The Indirect Multi-Stage Formulation (IMF) divides the complete trajectory into several stages, writes the state-costate equations and control law independently for each stage, and connects stages with equality constraints (continuity of position, velocity, mass, and costates)\cite{bowerfindRapidApproximationLowthrust2024}. This formulation is particularly suitable for missions with mode switching (such as thrust-arc/aerodynamic-arc/coast-arc combinations, multi-impulse point-to-point cruising). The number of stages can be fixed or treated as an integer variable.

## Key Numerical Tools

### Costate Normalization

Because the Hamiltonian system is invariant under overall scaling of the costates ($H$ and $\boldsymbol{\lambda}$ multiplied simultaneously by a positive constant still satisfy the necessary conditions), one can fix $\|\boldsymbol{\lambda}(t_0)\|=1$, reducing the search space from $\mathbb{R}^n$ to the unit sphere $S^{n-1}$, lowering the dimension by one and improving numerical conditioning\cite{taheriEnhancedSmoothingTechnique2016}; see also [costate variables](/en/glossary/dynamics/optimal-control/co-state-variables/).

### Switching Point Detection

Switching times of bang-bang control are roots of $\rho(t)=0$ and must be precisely located to avoid Jacobian discontinuities. Newton-bisection hybrid switching detection first uses Newton's method for fast location (typically reaching machine precision in 4–5 iterations), and falls back to bisection when it fails or goes out of bounds; see also Zhang et al. 2015, Martinon and Gergaud 2010\cite{zhangLowthrustMinimumfuelOptimization2015}. This is a standard component of indirect methods for solving [Bang-bang control](/en/glossary/dynamics/optimal-control/bang-bang-control/) problems.

### Jump Conditions

When the optimal control problem contains state constraints (such as maximum overload, minimum lunar altitude), the costate and Hamiltonian may jump at the entry/exit times of the active constraint interval; the jump magnitude is determined by the constraint gradient and the non-negative multiplier $\eta$:

$$
\boldsymbol{\lambda}(t_c^{+})=\boldsymbol{\lambda}(t_c^{-})-\eta\,\nabla_{\mathbf{x}}g(\mathbf{x}(t_c),t_c).
$$

When the constraint does not depend explicitly on time, $H$ remains continuous at the jump point. The switching surface is a codimension-one submanifold $\rho=0$ in costate-state space; the optimal trajectory may switch control or enter a singular arc at this surface\cite{Caillau2012,hartlSurveyMaximumPrinciples1995}; see also Hartl et al. 1995.

### Smoothing Techniques and Homotopy

To bypass bang-bang discontinuity and sensitivity to initial costates, the mainstream approach is to use the homotopy method to gradually deform a smooth, easily solvable sister problem (such as energy-optimal) into the target problem (such as fuel-optimal bang-off-bang). Three techniques—cost homotopy, thrust magnitude homotopy, and smooth sigmoid—have become standardized in the literature\cite{bertrandNewSmoothingTechniques2002a,zhangSmoothingTechniqueIndirect2025}; see [homotopy method](/en/glossary/dynamics/numerical-methods/homotopy-method/) for details.

### Inner-Outer Loops

Parameterized optimal control (such as shape-function approximation based on the Theory of Functional Connections) commonly uses an inner-outer loop structure: the inner loop minimizes residuals to obtain state and cost vectors, while the outer loop optimizes switching times and terminal time; see also Johnston et al. 2020\cite{johnstonFuelEfficientPoweredDescent2020}. This structure is conceptually cognate with multiple shooting, solving fast and slow variables in layers.

## Distinction from Direct Methods

| Dimension | Indirect method | Direct method |
| :--- | :--- | :--- |
| Decision variables | Initial costates $\boldsymbol{\lambda}(t_0)$, parameters | Discrete state and control time histories |
| Necessary conditions | Strictly satisfy PMP | Numerical approximation, checked afterward |
| Convergence initial guess | Costate guess hard to find, small convergence radius | Any feasible guess, large convergence radius |
| Solution accuracy | High (up to $10^{-12}$) | Limited by the grid |
| Control structure | Naturally produces bang-bang | Requires afterward checking impulse count |
| Parameter dimension | Small (tens) | Large (hundreds to thousands) |

A common engineering practice is to find a rough solution with a direct or heuristic method, then refine it with an indirect method to machine precision, and use the primer vector and switching function for afterward optimality verification.

## Application Points

- Cislunar low-thrust transfers: fuel-optimal transfers between $L_1$/$L_2$ Halos and from LEO to NRHO are the main arena for indirect methods plus homotopy.
- Multi-impulse transfer optimization: use the primer vector gradient method to determine impulse count and times, then upgrade the impulse model to finite thrust and refine with an indirect method.
- Station-keeping and collision avoidance: small fixed-duration TPBVPs can be solved in real time for continuous-thrust station-keeping and collision avoidance of orbits such as NRHO.
- Relative motion optimal control: control the relative state of a companion satellite with respect to a reference satellite under three-body dynamics; through variational equations and a precomputed state transition matrix, arbitrary boundary conditions can be approximately solved in $O(mn^3)$; see also Kulik et al. 2023\cite{jacksonkulikStateTransitionTensors2023}.

## Related Concepts

- [Pontryagin's Minimum Principle (PMP)](/en/glossary/dynamics/optimal-control/pontryagins-maximum-principle/): the mathematical starting point of indirect methods
- [Co-state Variables](/en/glossary/dynamics/optimal-control/co-state-variables/): the core unknowns of the TPBVP
- [Indirect Shooting](/en/glossary/dynamics/optimal-control/indirect-shooting/): the single-shooting route using initial costates as shooting variables
- [Direct Shooting](/en/glossary/dynamics/optimal-control/direct-shooting/): the dual direct-method route using control parameters as decision variables
- [Primer Vector](/en/glossary/dynamics/foundations/primer-vector/): the physical avatar of the velocity costate, determining optimal thrust direction
- [Homotopy Method](/en/glossary/dynamics/numerical-methods/homotopy-method/): the mainstream numerical means for indirect methods to solve bang-bang control
- [Bang-bang Control](/en/glossary/dynamics/optimal-control/bang-bang-control/): the typical control structure derived by indirect methods
- [Fuel-optimal Control](/en/glossary/dynamics/optimal-control/fuel-optimal/): the main problem type for indirect method applications
- [Adjoint-Control Transformation](/en/glossary/dynamics/optimal-control/adjoint-control-transformation/): replacing costates with the primer vector to reduce shooting dimension
- [Differential Correction](/en/glossary/dynamics/numerical-methods/differential-correction/): the Newton iteration behind the free-variable and constraint method
- [Collocation](/en/glossary/dynamics/optimal-control/collocation/): indirect collocation converts state-costate equations into algebraic systems
- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/): the dynamical background of cislunar indirect optimization
- [Costate Mapping](/en/glossary/dynamics/optimal-control/costate-mapping/): conversion between direct-method multipliers and continuous costates

## References

- Dickmanns, E. D., and Wells, K. H. 1974. Approximate Solution of Optimal Control Problems Using Hermite-Simpson Collocation, bibliographic entry to be completed
- Spreen, J. S. 2021. *Robust Spacecraft Trajectory Optimization via Convex and Least-Squares Approaches*. PhD Thesis, Univ. of Colorado, bibliographic entry to be completed
- Martinon, P., and Gergaud, J. 2010. Switching Time Detection for Optimal Control Problems. INRIA TR-7380, bibliographic entry to be completed

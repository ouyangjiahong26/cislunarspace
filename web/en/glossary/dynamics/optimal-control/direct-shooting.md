---
title: Direct Shooting
description: 'The simplest class of transcription methods in direct trajectory optimization: only controls are parameterized, states are obtained by forward integration of the initial value problem, and terminal conditions are imposed as nonlinear programming constraints. Covers control parameterization, sensitivity and gradients, convergence difficulties and engineering remedies, and distinguishes the method item by item from direct transcription, direct collocation, multiple shooting, indirect shooting, and single shooting for boundary value problems.'
keywords: direct shooting, Direct Shooting, Direct Single Shooting, direct shooting method, direct methods, trajectory optimization, control parameterization, nonlinear programming, NLP, initial value problem, terminal constraint, sensitivity, two-point direct shooting
author: 天疆说
date: 2026-10-28
lastUpdated: 2026-11-03
wechatShare:
  title: Direct Shooting
  desc: 'Parameterized controls, forward dynamics integration, and terminal conditions passed to an NLP: the simplest and most sensitive transcription route among direct methods.'
  image: /logo.png
og:
  title: Direct Shooting Explained | Direct Methods for Trajectory Optimization
  description: 'A branch of direct methods that parameterizes only controls, obtains states by forward integration of the initial value problem, and imposes terminal conditions as NLP constraints. Covers control parameterization, sensitivity, convergence difficulties, and cislunar applications.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Direct Shooting Explained | Direct Methods for Trajectory Optimization
  description: 'Parameterized controls, forward dynamics integration, and terminal conditions passed to an NLP: the simplest and most sensitive transcription route among direct methods.'
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/direct-shooting/
aliases:
  - Direct Shooting
  - Direct Single Shooting
  - Direct Shooting Method
  - 直接打靶法
related:
  - ref: dynamics/optimal-control/direct-methods
    relation: broader
  - ref: dynamics/optimal-control/indirect-methods
    relation: related
  - ref: dynamics/optimal-control/indirect-shooting
    relation: related
  - ref: dynamics/optimal-control/direct-collocation
    relation: related
  - ref: orbits/multiple-shooting
    relation: related
  - ref: dynamics/optimal-control/sims-flanagan-transcription
    relation: related
  - ref: orbits/ssdc
    relation: related
  - ref: dynamics/numerical-methods/differential-correction
    relation: related
  - ref: dynamics/foundations/parameter-vector
    relation: related
  - ref: fundamentals/stm
    relation: related
---

# Direct Shooting

## Definition

Direct shooting is the simplest class of transcription methods in direct trajectory optimization. It parameterizes the control history $\mathbf{u}(t)$ as a finite-dimensional vector $\mathbf{p}$; given an initial state $\mathbf{x}(t_0)$ and terminal time $t_f$, it integrates the original dynamics forward from $t_0$ with an initial value problem integrator to obtain the entire state trajectory and the terminal state $\mathbf{x}(t_f;\mathbf{p})$, then passes the terminal constraints and performance index to a nonlinear programming (NLP) solver, which adjusts $\mathbf{p}$ and, when necessary, also adjusts the free initial states and terminal time\cite{bettsSurveyNumericalMethods1998,bettsPracticalMethodsOptimal2010,conwaySpacecraftTrajectoryOptimization2010}.

Direct shooting discretizes only the control; the state is always produced by the integrator and is not treated as an optimization variable. The terminal state is the result of integration, not a decision variable. This is the most fundamental difference between it and methods such as direct collocation and direct multiple shooting that elevate states to variables, and it is also the place most easily miswritten in terminology definitions.

By default, direct shooting refers to single shooting, that is, integrating the entire trajectory as one initial value problem in one pass. Versions that split the trajectory into segments and impose state continuity constraints at segment boundaries are called direct multiple shooting; see the distinction from adjacent methods below.

## Transcription Form

### Control Parameterization

A continuous control $\mathbf{u}(t)\in\mathbb{R}^{m}$ is represented by a finite number of parameters:

$$
\mathbf{u}(t)=\mathbf{U}(t;\mathbf{p}),\qquad \mathbf{p}\in\mathbb{R}^{n_p}.
$$

There are three common parameterizations. Piecewise constant divides $[t_0,t_f]$ into several segments and takes a constant vector on each segment, suitable for on-off thrust or bang-bang control. Piecewise linear interpolates linearly between adjacent nodes; the control is continuous but its derivative is discontinuous. Polynomial or orthogonal basis writes the control as a linear combination of Chebyshev, Legendre, or Fourier coefficients, suitable for smooth controls. The choice of parameterization determines the number of NLP variables and the approximation accuracy of the solution; more segments or higher basis order gives better approximation but more variables\cite{bettsPracticalMethodsOptimal2010,conwaySpacecraftTrajectoryOptimization2010}.

A [parameter vector](/en/glossary/dynamics/foundations/parameter-vector/) is a concrete example of control parameterization. A two-impulse transfer takes the terminal polar angle, terminal impulse, and transfer time as parameters; a three-impulse transfer adds an intermediate impulse and intermediate time. An impulse sequence is itself a piecewise parameterization, where the control on each segment degenerates to an instantaneous velocity increment.

### Initial Value Problem and Terminal Constraints

Given $\mathbf{p}$, $\mathbf{x}(t_0)$, and $t_f$, the state is obtained by integrating the initial value problem

$$
\dot{\mathbf{x}}=\mathbf{f}(\mathbf{x},\mathbf{U}(t;\mathbf{p}),t),\qquad \mathbf{x}(t_0)=\mathbf{x}_0
$$

Terminal equality constraints are written as

$$
\boldsymbol{\psi}(\mathbf{x}(t_f;\mathbf{p}),t_f)=\mathbf{0},
$$

inequality constraints as $\boldsymbol{\psi}_l\le\boldsymbol{\psi}(\mathbf{x}(t_f;\mathbf{p}),t_f)\le\boldsymbol{\psi}_u$. The performance index takes the Bolza form

$$
J=\Phi(\mathbf{x}(t_f),t_f)+\int_{t_0}^{t_f}L(\mathbf{x},\mathbf{U}(t;\mathbf{p}),t)\,\mathrm{d}t.
$$

The integral term can be integrated together with the trajectory as an augmented state $\dot J=L$, or accumulated by numerical quadrature at the parameterization nodes.

Path constraints $\mathbf{g}(\mathbf{x},\mathbf{u},t)\le\mathbf{0}$ are the hardest to handle in direct shooting. The state is not a decision variable, so constraints can only be checked point by point during integration, or the integral of the violation can be used as a constraint or penalty term. Violations between integration nodes are invisible to the NLP. After direct collocation elevates states to variables, path constraints can be written as algebraic constraints at each collocation point, which is one reason collocation is more commonly used for problems with path constraints\cite{bettsSurveyNumericalMethods1998,bettsPracticalMethodsOptimal2010}.

### Nonlinear Programming

Stack all unknowns into the decision vector

$$
\mathbf{z}=\begin{bmatrix}\mathbf{p}\\ \mathbf{x}_0^{f}\\ t_f^{f}\end{bmatrix},
$$

where $\mathbf{x}_0^{f}$ and $t_f^{f}$ include only the free initial state components and the terminal time. The NLP is

$$
\min_{\mathbf{z}} J(\mathbf{z})\quad \text{s.t.}\quad \boldsymbol{\psi}_l\le\boldsymbol{\psi}(\mathbf{z})\le\boldsymbol{\psi}_u,\qquad \mathbf{z}_l\le\mathbf{z}\le\mathbf{z}_u.
$$

The number of variables is usually only tens to hundreds, far smaller than the tens of thousands in collocation. The cost is that evaluating the dependence of the objective and constraints on $\mathbf{z}$ requires a full trajectory integration, so the NLP must re-integrate at every iteration step, and the Jacobian is generally dense\cite{bettsPracticalMethodsOptimal2010}.

## Sensitivity and Gradients

Gradient-based NLPs need partial derivatives of the terminal constraints and objective with respect to the parameters. The most direct approach is finite differencing: perturb each parameter slightly, re-integrate once, and approximate the derivative with a difference quotient. With $n_p$ parameters, each iteration requires at least $n_p+1$ integrations; the cost is high when there are many parameters, and the choice of step size also affects accuracy\cite{bettsSurveyNumericalMethods1998}.

A more accurate approach integrates the variational equations. Define the sensitivity matrix $\mathbf{S}(t)=\partial\mathbf{x}(t)/\partial\mathbf{p}$; differentiating the dynamics gives

$$
\dot{\mathbf{S}}=\frac{\partial\mathbf{f}}{\partial\mathbf{x}}\mathbf{S}+\frac{\partial\mathbf{f}}{\partial\mathbf{u}}\frac{\partial\mathbf{U}}{\partial\mathbf{p}},\qquad \mathbf{S}(t_0)=\frac{\partial\mathbf{x}_0}{\partial\mathbf{p}}.
$$

$\mathbf{S}(t_f)$ gives the derivative of the terminal state with respect to the parameters, which is then multiplied by $\partial\boldsymbol{\psi}/\partial\mathbf{x}$ to obtain the constraint Jacobian. $\mathbf{x}_0$ and $\mathbf{p}$ are mutually independent decision components, so $\partial\mathbf{x}_0/\partial\mathbf{p}=\mathbf{0}$, and whether the initial state is fixed or free we have $\mathbf{S}(t_0)=\mathbf{0}$; the sensitivity of the initial state itself is given separately by the state transition matrix $\boldsymbol{\Phi}(t_f,t_0)$. Only when free initial states are merged into the parameter vector and treated as extended components of $\mathbf{p}$ is an identity block placed in the corresponding columns of $\mathbf{S}(t_0)$. When the terminal time is free, the partial derivative of the constraints with respect to $t_f$ also adds $\partial\boldsymbol{\psi}/\partial t_f+\partial\boldsymbol{\psi}/\partial\mathbf{x}\cdot\mathbf{f}(\mathbf{x}(t_f),t_f)$\cite{bettsSurveyNumericalMethods1998,bettsPracticalMethodsOptimal2010}.

The variational equations share their origin with the [state transition matrix](/en/glossary/fundamentals/stm/). [Differential correction](/en/glossary/dynamics/numerical-methods/differential-correction/) in astrodynamics uses the same matrix to map terminal residuals back to initial corrections; the only difference is the meaning of the unknowns and residuals, see the distinction section below. Modern implementations can also apply automatic differentiation to the integrator to obtain gradients directly, saving the work of hand-writing variational equations\cite{bettsPracticalMethodsOptimal2010}.

## Convergence Characteristics and Cost

The advantages of direct shooting are few variables, simple implementation, and dynamics satisfied by the integrator within integration tolerance. It requires only an initial value problem integrator and can directly reuse existing orbit propagators in engineering, with low implementation cost. The disadvantage is that the sensitivity of the terminal state to control parameters accumulates along the trajectory, the Jacobian condition number deteriorates rapidly for long-duration problems, and the convergence domain of gradient-based NLP narrows. There are four concrete manifestations.

Error amplifies along the trajectory. Perturbations of the initial state in the initial value problem propagate according to the state transition matrix; near perilune in CR3BP, on long-duration low-thrust transfers, or on multi-revolution orbits, the terminal residual is extremely sensitive to small changes in parameters. If the initial parameter guess is slightly off, the terminal constraint falls on a very distant residual, and the NLP either diverges or converges to another local solution\cite{bettsSurveyNumericalMethods1998,bettsPracticalMethodsOptimal2010}.

Path constraints are hard to satisfy accurately. Constraints can only be sampled at integration nodes, and violations between nodes are invisible. Converting constraints to penalty functions introduces weight tuning: too large a weight causes ill-conditioning, and too small a weight makes constraints ineffective\cite{bettsPracticalMethodsOptimal2010}.

Discontinuous controls are hard to handle. When bang-bang switching times are decision variables, the derivative of the terminal state with respect to the switching time is discontinuous near the switching point, and the finite-difference Jacobian exhibits jumps. Piecewise constant parameterization can make switching times explicit parameters, but additional handling is needed when the number of segments is unknown\cite{bettsSurveyNumericalMethods1998}.

Integrator error couples with optimization error. If the integration tolerance is too loose, the dynamics seen by the NLP differ from the true dynamics and the gradient is noisy. If the tolerance is too tight, the integration cost per iteration rises. In engineering, the integration tolerance and the NLP convergence tolerance are often calibrated together\cite{bettsPracticalMethodsOptimal2010}.

Engineering remedies mainly fall into four categories. First, shorten the arc length of single shooting by splitting the trajectory into segments and introducing state variables and continuity constraints at the nodes; this is direct multiple shooting. Second, switch to direct collocation, elevating states to variables and replacing forward integration with defect constraints. Third, improve parameterization and scaling: normalize time to $[0,1]$, nondimensionalize controls, and use orthogonal polynomial bases instead of high-degree monomials. Fourth, use homotopy continuation or global search to provide initial guesses: solve a simple problem first, then gradually transition to the target problem\cite{bettsPracticalMethodsOptimal2010,bockMultipleShootingAlgorithm1984}.

## Distinction from Adjacent Methods

### Direct Methods and Direct Transcription

[Direct methods](/en/glossary/dynamics/optimal-control/direct-methods/) is the general term for methods that transcribe optimal control problems into NLPs. Direct shooting is one transcription route among them, alongside direct collocation, direct multiple shooting, and pseudospectral methods. Direct transcription has broad and narrow meanings in the literature: broadly it refers to the entire process of transcribing a continuous optimal control problem into an NLP, and narrowly it is often used interchangeably with [direct collocation](/en/glossary/dynamics/optimal-control/direct-collocation/). Under either meaning, direct shooting is only one concrete route and cannot be equated with direct transcription\cite{bettsSurveyNumericalMethods1998,enrightDiscreteApproximationsOptimal1992}.

### Direct Multiple Shooting

Direct multiple shooting splits $[t_0,t_f]$ into several segments, introduces state variables at segment boundaries, integrates each segment independently, and then imposes inter-segment state continuity conditions as equality constraints. It has more variables than single shooting, but the sensitivity accumulation time of each segment is shorter, the Jacobian condition number improves, and long-arc problems are more stable. The algorithm of Bock and Plitt 1984 is a classic implementation of this route\cite{bockMultipleShootingAlgorithm1984,bettsPracticalMethodsOptimal2010}. The site's [multiple shooting](/en/glossary/orbits/multiple-shooting/) entry discusses multiple shooting for orbit boundary value problems; it shares the idea of segmentation and continuity constraints with direct multiple shooting in optimal control transcription, but the former corrects initial states or patch point states, while the latter corrects control parameters and segment-boundary states. They are different problem types and should not be conflated when reading.

### Direct Collocation

[Direct collocation](/en/glossary/dynamics/optimal-control/direct-collocation/) discretizes states and controls simultaneously on a mesh, interpolates states with piecewise polynomials, and enforces dynamics at collocation points to obtain defect constraints. States become NLP variables, path constraints can be imposed at each collocation point, and the Jacobian is sparse. The variable count is usually one to three orders of magnitude larger than direct shooting, but it is more robust for long-duration, strongly nonlinear, and multi-constraint problems. From the perspective of elimination, direct shooting is equivalent to eliminating all state variables in collocation by integration, leaving only control parameters\cite{hargravesDirectTrajectoryOptimization1987,enrightDiscreteApproximationsOptimal1992,bettsSurveyNumericalMethods1998}.

### Indirect Shooting

[Indirect shooting](/en/glossary/dynamics/optimal-control/indirect-shooting/) is a route for [indirect methods](/en/glossary/dynamics/optimal-control/indirect-methods/) to solve two-point boundary value problems: first derive the state-costate equations and transversality conditions from the Pontryagin extremum principle, then guess initial costates and hit the terminal conditions with Newton's method. Its unknowns are initial costates and its residuals are optimality conditions. Direct shooting introduces no costates; its unknowns are control parameters, its residuals are terminal constraints, and it is finally solved by an NLP. Both are called shooting and both integrate forward, but the shooting object and problem type differ\cite{bettsSurveyNumericalMethods1998}.

### Single-Shooting Differential Corrector

The [single-shooting differential corrector](/en/glossary/orbits/ssdc/) is single shooting in orbit boundary value problems: guess initial velocity, integrate the original dynamics, and use the state transition matrix to map terminal position residuals back to initial velocity corrections, iterating until a periodic or transfer orbit closes. It has no performance index and does not solve an optimal control problem. Direct shooting also integrates from one end, but its unknowns are control parameters, and its goal is to minimize cost while satisfying terminal constraints, finally passed to an NLP. Both share the numerical structure of single shooting but address different problem types. Single shooting in orbit boundary value problems means something else and is not the same as direct shooting here.

### Sims-Flanagan Transcription

[Sims-Flanagan transcription](/en/glossary/dynamics/optimal-control/sims-flanagan-transcription/) is a direct-shooting transcription in low-thrust trajectory optimization: it divides a transfer into segments by flight time, approximates continuous thrust by one instantaneous impulse at the midpoint of each segment, propagates from both ends toward the middle, and matches at the split points. It is a concrete implementation of direct shooting, characterized by impulse approximation and two-point matching, and is not a general name for direct shooting. Two-point direct shooting splits the trajectory into forward and backward halves, propagates from both ends toward the middle, and matches states; it shares the forward-backward matching idea with Sims-Flanagan. Interplanetary trajectory optimization for the Lucy mission adopted this approach\cite{simsPreliminaryDesignLowThrust1999,englanderOptimizationLucyInterplanetary2020}.

## Applications in Cislunar Space

Direct shooting's few variables and simple implementation make it suitable for problems with naturally few control parameters, and it is often used to generate initial guesses for more robust methods.

Early launch trajectory optimization parameterized the angle of attack or pitch angle as polynomial coefficients and adjusted the coefficients with sequential quadratic programming, a typical use of direct shooting. Programs such as POST and GTS follow this route\cite{bettsSurveyNumericalMethods1998,gillSNOPTSQPAlgorithm2002}. The dynamics of such problems are dominated by two-body or simple perturbations, the arc lengths are not long, and the sensitivity issue of direct shooting remains manageable.

Preliminary design of low-thrust transfers commonly uses Sims-Flanagan or two-point direct shooting. They compress continuous thrust into piecewise impulses, keeping the variable count and integration cost low, and are suitable for embedding in global searches such as genetic algorithms and differential evolution to provide initial guesses for subsequent collocation or indirect methods\cite{simsPreliminaryDesignLowThrust1999,englanderOptimizationLucyInterplanetary2020}.

High-fidelity cislunar transfers rarely use direct shooting alone. Under CR3BP or ephemeris models, the state transition matrix near perilune has a large condition number, and the terminal sensitivity of long low-thrust arcs is even higher; engineering practice mostly uses direct collocation or direct multiple shooting. Direct shooting appears more often in scheme screening and initial guess generation\cite{liuNoteComputationMultirevolution2025,bettsPracticalMethodsOptimal2010,conwaySpacecraftTrajectoryOptimization2010}.

In orbit design, direct shooting is also used for impulsive transfer optimization with few parameters. Two- or three-impulse transfers take impulse magnitudes, directions, and epochs as parameters and terminal position/velocity as constraints, with only a few to a dozen NLP variables; see [parameter vector](/en/glossary/dynamics/foundations/parameter-vector/). The convergence of such problems depends mainly on the number of impulses and the initial guess, and the sensitivity issue of direct shooting is not prominent.

## Related Concepts

- [Direct Methods](/en/glossary/dynamics/optimal-control/direct-methods/)
- [Indirect Methods](/en/glossary/dynamics/optimal-control/indirect-methods/)
- [Indirect Shooting](/en/glossary/dynamics/optimal-control/indirect-shooting/)
- [Direct Collocation](/en/glossary/dynamics/optimal-control/direct-collocation/)
- [Multiple Shooting Method](/en/glossary/orbits/multiple-shooting/)
- [Sims-Flanagan Transcription](/en/glossary/dynamics/optimal-control/sims-flanagan-transcription/)
- [Single-shooting Differential Corrector](/en/glossary/orbits/ssdc/)
- [Differential Correction](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [Parameter Vector](/en/glossary/dynamics/foundations/parameter-vector/)
- [State Transition Matrix (STM)](/en/glossary/fundamentals/stm/)

---
title: Indirect Shooting
description: A TPBVP solution method that uses initial costates as free variables, jointly solves for terminal time when it is free, integrates the Hamilton canonical equations, and satisfies terminal conditions with Newton's method. Covers shooting functions and variational-equation Jacobians, initial-value sensitivity and switching-point discontinuity, costate normalization and homotopy continuation, and boundaries with indirect multiple shooting, indirect collocation, and direct shooting.
keywords: indirect shooting, Indirect Shooting, indirect single shooting, shooting method, initial costate, two-point boundary value problem, TPBVP, Newton's method, homotopy continuation, costate normalization, switching point detection
aliases:
  - Indirect Shooting
  - indirect single shooting
author: 天疆说
date: 2026-10-28
lastUpdated: 2026-10-28
wechatShare:
  title: Indirect Shooting
  desc: 'Guess initial costates, integrate canonical equations, and hit terminal conditions with Newton''s method: the basic numerical route of the indirect method for solving TPBVPs.'
  image: /logo.png
og:
  title: Indirect Shooting Explained | Indirect Trajectory Optimization
  description: A TPBVP solution method that uses initial costates as free variables, jointly solves for terminal time when it is free, integrates the Hamilton canonical equations, and satisfies terminal conditions with Newton's method. Covers shooting functions, variational-equation Jacobians, convergence difficulties, and homotopy continuation.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Indirect Shooting Explained | Indirect Trajectory Optimization
  description: 'Guess initial costates, integrate canonical equations, and hit terminal conditions with Newton''s method: the basic numerical route of the indirect method for solving TPBVPs.'
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/indirect-shooting/
related:
  - ref: dynamics/optimal-control/indirect-methods
    relation: broader
  - ref: dynamics/numerical-methods/tpbvp
    relation: related
  - ref: dynamics/optimal-control/co-state-variables
    relation: related
  - ref: dynamics/optimal-control/pontryagins-maximum-principle
    relation: related
  - ref: dynamics/numerical-methods/differential-correction
    relation: related
  - ref: orbits/multiple-shooting
    relation: related
  - ref: dynamics/numerical-methods/homotopy-method
    relation: related
  - ref: dynamics/optimal-control/adjoint-control-transformation
    relation: related
  - ref: dynamics/optimal-control/direct-shooting
    relation: related
---

# Indirect Shooting

## Definition

Indirect shooting is a class of numerical methods for solving optimal control two-point boundary value problems. It first uses Pontryagin's Maximum Principle (PMP) to turn the optimal control problem into the state-costate [Hamilton canonical equations](/en/glossary/dynamics/optimal-control/co-state-variables/) and transversality conditions, and then takes the unknown initial costate $\boldsymbol{\lambda}(t_0)$ as the shooting variable. When terminal time is free, $t_f$ is also taken as an unknown. Given a set of shooting variables, integrate the state-costate equations forward, compute the residuals of boundary conditions and transversality conditions at the terminal point, and iteratively correct the shooting variables with Newton's method until the residuals converge to zero\cite{bettsSurveyNumericalMethods1998,brysonAppliedOptimalControl1975}.

Indirect shooting by default refers to single shooting, i.e., integrating the entire trajectory as one initial value problem. Indirect multiple shooting segments the trajectory and sets states and costates simultaneously at nodes; it is another route, see the numerical solution strategies section of [indirect methods](/en/glossary/dynamics/optimal-control/indirect-methods/) and [multiple shooting method](/en/glossary/orbits/multiple-shooting/).

The difference from direct shooting lies in the shooting object. Indirect shooting guesses initial costates, integrates optimality conditions, and its residual is the terminal boundary condition and transversality condition. Direct shooting parameterizes control or state-control sequences, integrates the original dynamics, and its residual is the terminal constraint; it is finally handed to a nonlinear programming solver\cite{bettsSurveyNumericalMethods1998}; see [direct methods](/en/glossary/dynamics/optimal-control/direct-methods/).

Compared with [differential correction](/en/glossary/dynamics/numerical-methods/differential-correction/) in orbital boundary value problems, the two share Newton iteration and the [state transition matrix](/en/glossary/fundamentals/stm/). The difference lies in the meaning of the unknowns and residuals. Differential correction corrects initial velocity or patch-point state to make position and velocity continuous. Indirect shooting corrects initial costates to satisfy optimality conditions. The former does not involve performance indices; the latter solves an optimal control problem\cite{valladoFundamentalsAstrodynamicsApplications2022}.

## Shooting Function

### Shooting Variables and Residuals

Let state $\mathbf{x}\in\mathbb{R}^n$, costate $\boldsymbol{\lambda}\in\mathbb{R}^n$, and eliminate control pointwise via the extremum condition:

$$\mathbf{u}^{*}=\arg\min_{\mathbf{u}\in\mathcal{U}}H(\mathbf{x},\boldsymbol{\lambda},\mathbf{u},t).$$

The shooting variables are $\mathbf{z}=[\boldsymbol{\lambda}(t_0);t_f]$; remove $t_f$ when terminal time is fixed. The shooting function is the residual of the terminal boundary conditions. The terminal equality constraint $\boldsymbol{\psi}(\mathbf{x}(t_f),t_f)=\mathbf{0}$ directly gives the residual, and transversality conditions give the relation between terminal costate and terminal state. If transversality conditions have already determined all terminal costates, the residual reduces to only the terminal constraint. When terminal time is free, add the PMP parameter condition; when the terminal constraint does not explicitly contain time, it simplifies to $H(t_f)+\partial\Phi/\partial t\big|_{t_f}=0$. The dimension of the shooting function must be balanced with the shooting variables; if underdetermined take the minimum-norm solution, if overdetermined take the least-squares solution\cite{bettsSurveyNumericalMethods1998}.

### Integration and Jacobian

One evaluation of the shooting function integrates the $2n$-dimensional state-costate equations. There are two sources for the Jacobian. The first is to simultaneously integrate the variational equations of the augmented system to obtain the sensitivity matrix of the state-costate with respect to initial values, i.e., the augmented state transition matrix. The second is finite differences with respect to the shooting variables. The former has high accuracy and large computational cost; the latter is simple to implement but the step size is hard to choose\cite{bettsSurveyNumericalMethods1998,valladoFundamentalsAstrodynamicsApplications2022}.

The Newton update is

$$\mathbf{z}_{k+1}=\mathbf{z}_k-\mathbf{J}^{-1}\mathbf{s}(\mathbf{z}_k).$$

When the Jacobian is singular or has a large condition number, use damped Newton, Levenberg-Marquardt, or a least-squares update. The convergence criterion is that both the residual norm and the shooting-variable increment enter tolerance.

### Correspondence with Single-Step Shooting

Single-step shooting in orbital mechanics corrects initial velocity so that the terminal position hits the target. Indirect shooting moves the same Newton iteration into costate space. The difference is that indirect shooting must also satisfy optimality conditions; beyond terminal residuals there are transversality and parameter conditions. The locality of the shooting function, sensitivity to initial values, and Jacobian ill-conditioning have the same origin in both scenarios\cite{valladoFundamentalsAstrodynamicsApplications2022}.

## Convergence Characteristics

### Initial-Value Sensitivity and Convergence Radius

Costates have no physical intuition, their range is unbounded, and initial guesses can only rely on experience or auxiliary methods. The shooting function is highly nonlinear in costate space, and its convergence radius is usually very small. If the initial guess deviates slightly too far from the true solution, Newton iteration diverges or converges to another extremal trajectory satisfying necessary conditions\cite{bettsSurveyNumericalMethods1998}.

### Long-Arc Error Amplification

Single shooting integrates the entire trajectory as one initial value problem. Near perilune in the CR3BP or in long transfers, initial perturbations amplify along the nonlinear flow, and the terminal residual is extremely sensitive to initial costates. The condition number of the augmented state transition matrix grows with arc length, distorting the Newton direction. This is the fundamental reason why indirect single shooting has difficulty handling multi-revolution transfers and long time-domain problems\cite{bettsSurveyNumericalMethods1998}.

### Switching-Point Discontinuity

The control of fuel-optimal problems has a bang-bang structure, and the control jumps when the switching function crosses zero. The derivative of the shooting function with respect to shooting variables is discontinuous at switching times; the Jacobian does not exist or jumps near switching points, and Newton iteration tends to oscillate near switching points. The switching time itself also depends on shooting variables, further aggravating nonsmoothness\cite{zhangLowthrustMinimumfuelOptimization2015}; see [Bang-bang Control](/en/glossary/dynamics/optimal-control/bang-bang-control/).

### Necessary Conditions, Not Sufficient Conditions

PMP gives first-order necessary conditions. Convergence of the shooting function only shows that an extremal trajectory satisfying necessary conditions has been found; it does not guarantee global optimality. Multimodal problems may have multiple extremal solutions; one needs to compare objective values and, if necessary, screen with second-order conditions or global search\cite{brysonAppliedOptimalControl1975,conwaySpacecraftTrajectoryOptimization2010}.

## Engineering Countermeasures

### Costate Normalization

For free-terminal-state problems, the necessary conditions of PMP are invariant under multiplying $(\boldsymbol{\lambda}(t_0),\lambda_0)$ overall by a positive constant, and the optimal trajectory is unchanged. Using this redundant degree of freedom, normalize $\boldsymbol{\lambda}(t_0)$ to the unit sphere $\|\boldsymbol{\lambda}(t_0)\|=1$; the search space drops by one dimension, and the initial guess only needs to give a direction\cite{thorneOptimalContinuousthrustOrbit1996,jiangPracticalTechniquesLowThrust2012a,taheriEnhancedSmoothingTechnique2016}.

For minimum-time problems, homogeneity disappears, and the normalization condition is replaced by $H\equiv-1$. For minimum-fuel problems, homogeneity is preserved and normalization can be used directly\cite{jiangPracticalTechniquesLowThrust2012a}.

### Homotopy Continuation

The [homotopy method](/en/glossary/dynamics/numerical-methods/homotopy-method/) embeds a difficult problem into a family of easily solvable problems, gradually transitioning from the easy end to the target problem, using each step's solution as the next step's initial guess. Three paths commonly used in indirect shooting are cost homotopy from energy-optimal to fuel-optimal, thrust magnitude homotopy, and smoothing techniques. Cost homotopy gradually deforms the $L^2$ norm into the $L^1$ norm, and smoothing techniques approximate bang-bang control with smooth perturbation terms\cite{bertrandNewSmoothingTechniques2002a,gergaudHomotopyMethodMinimum2006,haberkornLowThrustMinimumfuel2004,zhangSmoothingTechniqueIndirect2025}.

Homotopy is the main means by which indirect shooting moves from theory to engineering solvability. The convergence domain of a single jump from the easy problem to the target problem is too small; gradual advancement replaces a large jump with hundreds of small steps, each requiring only local convergence\cite{jiangPracticalTechniquesLowThrust2012a}.

### Switching-Point Detection

Switching times of bang-bang control are zeros of the switching function. Treat switching times as events, precisely locate zeros during integration, and then split the trajectory into several smooth segments. The shooting function is differentiable within each smooth segment, and the Jacobian is assembled segment by segment. Switching times themselves are part of the shooting variables, corrected together with initial costates. Zero location commonly uses a Newton-bisection hybrid: Newton's method converges quickly, and bisection provides a fallback on failure\cite{zhangLowthrustMinimumfuelOptimization2015}.

### Sources of Initial Guesses

Initial guesses can come from direct methods, heuristic search, or physical approximation. A direct method first solves a nonlinear program to obtain a rough solution, then constructs an initial guess for indirect shooting from the rough solution; see [direct methods](/en/glossary/dynamics/optimal-control/direct-methods/)\cite{bettsSurveyNumericalMethods1998}. Heuristic methods use genetic algorithms, particle swarm optimization, or differential evolution to search directly for initial costates, with each candidate evaluated by integration according to extremum conditions\cite{pontaniNumericalSolutionThreedimensional2009}. [Adjoint-control transformation](/en/glossary/dynamics/optimal-control/adjoint-control-transformation/) replaces design variables from costates with physically meaningful quantities such as thrust direction angles, reducing initial-guess difficulty\cite{klueverOptimalLowthrustThreedimensional1995,jawaharlalayyanathanMappedAdjointControl2022}.

## Boundaries with Adjacent Methods

| Method | Shooting or discretization object | Free variables | Applicability and cost |
| :--- | :--- | :--- | :--- |
| Indirect single shooting | One forward integration of the entire trajectory | Initial costates, plus $t_f$ when terminal time is free | Simple to implement, few variables, small convergence radius; suitable for short arcs and problems with good initial guesses |
| Indirect multiple shooting | Segmented integration, node states and costates | Node states, costates, segment times | Many variables, good conditioning; suitable for long arcs and highly sensitive segments |
| Indirect collocation | State-costate equations discretized at collocation points | States and costates at collocation points | Does not rely on forward shooting; suitable for long arcs and multiple switches, large variable scale |
| Indirect heuristic | Metaheuristic search for initial costates, inner integration evaluation | Initial costates, possibly discrete variables | Does not rely on Newton initial values; many evaluations, lower accuracy |
| Direct shooting | Parameterized control, forward integration of original dynamics | Control parameters | No initial costate guess needed, more tolerant of initial values than indirect shooting; convergence domain still narrows with arc length, does not explicitly satisfy PMP, accuracy limited by discretization and integration |

The choice depends on arc length, number of switches, and initial-guess quality. For short arcs, single burns, and reliable initial guesses, indirect single shooting is the simplest. For long arcs, multiple revolutions, and perilune-sensitive segments, multiple shooting or collocation is more robust. When strict PMP satisfaction and small variable scale are required, indirect shooting remains the first choice\cite{bettsSurveyNumericalMethods1998,bockMultipleShootingAlgorithm1984}.

## Applications in Cislunar Space

- Cislunar low-thrust fuel-optimal transfers: Earth-to-Moon transfers and minimum-fuel transfers within the CR3BP commonly use indirect shooting plus homotopy. Costate normalization gives the initial-guess direction, cost homotopy transitions the energy-optimal solution to the fuel-optimal solution, and switching-point detection ensures bang-bang segment accuracy\cite{klueverOptimalLowthrustThreedimensional1995,zhangLowthrustMinimumfuelOptimization2015,zhangSmoothingTechniqueIndirect2025}.
- CR3BP low-thrust transfers and capture: for planar three-body low-thrust invariant-manifold transfers and capture, indirect shooting is used to solve fuel-optimal control; sensitivity of initial costates and switching structure are the main difficulties\cite{coxTransitCapturePlanar2021}.
- Multi-arc transfers: multi-segment low-thrust Earth-to-Moon transfers use an implicit costate transformation to map the costate at the end of one arc to the start of the next, reducing independent shooting variables\cite{beolchiMultiplearcOptimizationLowthrust2024}.
- Global search and initial guesses: planar CR3BP low-thrust lunar transfers can first use global search to locate feasible regions, then perform local refinement near candidate solutions\cite{oshimaGlobalSearchLowthrust2017}.
- Smoothing techniques for low-thrust trajectory optimization: cislunar low-thrust indirect optimization uses smoothing techniques to handle bang-bang discontinuity and reduce shooting sensitivity to initial values\cite{zhangSmoothingTechniqueIndirect2025}.

## Related Concepts

- [Indirect Methods](/en/glossary/dynamics/optimal-control/indirect-methods/)
- [Two-Point Boundary Value Problem (TPBVP)](/en/glossary/dynamics/numerical-methods/tpbvp/)
- [Costate Variables and Adjoint Equations](/en/glossary/dynamics/optimal-control/co-state-variables/)
- [Pontryagin's Maximum Principle](/en/glossary/dynamics/optimal-control/pontryagins-maximum-principle/)
- [Differential Correction and Shooting Method](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [Multiple Shooting Method](/en/glossary/orbits/multiple-shooting/)
- [Homotopy Method](/en/glossary/dynamics/numerical-methods/homotopy-method/)
- [Adjoint-Control Transformation](/en/glossary/dynamics/optimal-control/adjoint-control-transformation/)
- [Bang-bang Control](/en/glossary/dynamics/optimal-control/bang-bang-control/)
- [Direct Methods](/en/glossary/dynamics/optimal-control/direct-methods/)
- [Direct Shooting](/en/glossary/dynamics/optimal-control/direct-shooting/)

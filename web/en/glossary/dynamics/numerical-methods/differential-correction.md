---
title: Differential Correction and Shooting Method
description: 'Core numerical method for solving boundary value problems in astrodynamics: using the state transition matrix as the linearization operator, iteratively correcting free variables via Newton-Raphson so that terminal constraints converge to zero. Covers free variables and constraint equations, fixed-time and variable-time shooting, multiple shooting and Howell-Pernicka two-level correction, direct and indirect formulations, and engineering points for CR3BP periodic orbits and ephemeris-model transfer orbit design.'
keywords: differential correction, shooting method, state transition matrix, multiple shooting, two-level differential correction, Newton-Raphson, boundary value problem, patch point
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-12
wechatShare:
  title: Differential Correction and Shooting Method
  desc: 'Linearize the orbit boundary value problem with the state transition matrix, then iterate with Newton to hit the target: the core algorithm for periodic orbit and transfer orbit design.'
  image: /logo.png
og:
  title: Differential Correction and Shooting Method Explained | Core Numerical Method in Astrodynamics
  description: 'Core numerical method for solving boundary value problems in astrodynamics: using the state transition matrix as the linearization operator, iteratively correcting free variables via Newton-Raphson so that terminal constraints converge to zero. Covers free variables and constraint equations, fixed-time and variable-time shooting, multiple shooting and Howell-Pernicka two-level correction, direct and indirect formulations, and engineering points for CR3BP periodic orbits and ephemeris-model transfer orbit design.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Differential Correction and Shooting Method Explained | Core Numerical Method in Astrodynamics
  description: 'Core numerical method for solving boundary value problems in astrodynamics: using the state transition matrix as the linearization operator, iteratively correcting free variables via Newton-Raphson so that terminal constraints converge to zero.'
  image: /logo.png
permalink: /en/glossary/dynamics/numerical-methods/differential-correction/
related:
  - ref: orbits/tcm
    relation: related
  - ref: navigation/orbit-improvement
    relation: related
---

# Differential Correction and Shooting Method

## Definition

Differential correction is the core iterative algorithm for solving boundary value problems (BVP) in astrodynamics. It performs a first-order Taylor expansion of the dynamics equations near a reference trajectory, uses the [state transition matrix](/en/glossary/fundamentals/stm/) (STM) $\boldsymbol{\Phi}(t,t_0)=\partial\mathbf{x}(t)/\partial\mathbf{x}_0$ as the linearization operator to turn the question of how to adjust the initial free variables to eliminate terminal constraint residuals into a linear algebra problem, and then repeatedly linearizes and solves with [Newton-Raphson iteration](/en/glossary/dynamics/numerical-methods/newton-raphson-method/) until the residual norm $\|\mathbf{F}\|$ falls within tolerance\cite{muralidharanStretchingDirectionsCislunar2021,valladoFundamentalsAstrodynamicsApplications2022}.

The shooting method is the standard use case of differential correction on boundary value problems: it converts a BVP into an initial value problem (IVP), guesses the missing initial conditions, integrates forward, checks the terminal residual, and corrects backward with the STM to hit the terminal target. The two terms are often used interchangeably in the CR3BP literature; strictly speaking, differential correction refers to the correction algorithm itself, while the shooting method refers to the solution strategy that applies it to a BVP. Differential correction also appears independently in the least-squares estimation of orbit determination (OD); Vallado 2022 names Algorithm 67 Differential Correction in this sense.

## Mathematical Formulation

### Free Variables and Constraint Equations

Let $\bar{X}\in\mathbb{R}^n$ be the free variables to be corrected (initial velocity components, orbital period, [patch point](/en/glossary/dynamics/foundations/patch-point/) states, etc.), and $\bar{F}(\bar{X})\in\mathbb{R}^m$ the constraint residual vector (position/velocity mismatch, periodicity conditions, perilune altitude, etc.). Perform a first-order Taylor expansion at the current iterate $\bar{X}_j$ and set $\bar{F}(\bar{X}_{j+1})\approx\bar{0}$:

$$\bar{F}(\bar{X}_j)+D\bar{F}(\bar{X}_j)\,(\bar{X}_{j+1}-\bar{X}_j)=\bar{0}$$

where $D\bar{F}=\partial\bar{F}/\partial\bar{X}\in\mathbb{R}^{m\times n}$ is the Jacobian matrix of the constraints with respect to the free variables. Since the constraints are functions of the terminal state and the terminal state is obtained by mapping the initial state through the dynamical flow, each entry of $D\bar{F}$ is given by the STM of the corresponding arc.

### Three Solution Forms

| Case | Number of free variables vs. constraints | Update formula |
| :--- | :--- | :--- |
| Well-determined | $n=m$ | $\bar{X}_{j+1}=\bar{X}_j-[D\bar{F}]^{-1}\bar{F}$ |
| Underdetermined (minimum-norm solution) | $n>m$ | $\bar{X}_{j+1}=\bar{X}_j-D\bar{F}^{T}[D\bar{F}\,D\bar{F}^{T}]^{-1}\bar{F}$ |
| Overdetermined (least-squares solution) | $n<m$ | $\bar{X}_{j+1}=\bar{X}_j-[D\bar{F}^{T}D\bar{F}]^{-1}D\bar{F}^{T}\bar{F}$ |

The underdetermined case is common in orbit maintenance and minimum-$\Delta v$ targeting: when multiple free variables satisfy the same set of constraints, the minimum-norm solution gives the most propellant-efficient correction. Vallado 2022 uses the same least-squares structure for overdetermined problems in orbit determination (where the number of observations far exceeds the state dimension).

### Coupling of the STM and the Jacobian

The state transition matrix satisfies the variational differential equation (integrated simultaneously with the equations of motion along the reference trajectory):

$$\dot{\boldsymbol{\Phi}}(t,t_0)=A(t)\,\boldsymbol{\Phi}(t,t_0),\quad \boldsymbol{\Phi}(t_0,t_0)=I_6,\quad A(t)=\left.\frac{\partial\mathbf{f}}{\partial\mathbf{x}}\right|_{\mathbf{x}(t)}$$

In CR3BP, $\mathbf{x}\in\mathbb{R}^6$ (position + velocity), and the STM is $6\times 6$. Together with the 6 state equations, a total of 42 ordinary differential equations are integrated simultaneously.

## Two Shooting Configurations

### Single Shooting

Treats the entire trajectory as one arc, adjusting the initial velocity $\mathbf{v}_0$ (and possibly the flight time $T$) so that the terminal state hits the target.

Fixed-time position target: free variables $\bar{X}=[\dot{x}_0,\dot{y}_0,\dot{z}_0]^T$, constraint $\bar{F}=\mathbf{r}(T)-\mathbf{r}_d$, Jacobian $D\bar{F}=\boldsymbol{\Phi}_{vr}(T,t_0)$ (the upper-right $3\times3$ block of the STM, describing the sensitivity of terminal position to initial velocity). 3 equations and 3 unknowns, solved as a well-determined system.

Variable-time position target: the flight time $T$ is also a free variable, $\bar{X}=[\dot{x}_0,\dot{y}_0,\dot{z}_0,T]^T\in\mathbb{R}^4$, the constraint is still the 3-dimensional terminal position residual, and the resulting underdetermined system is solved with the minimum-norm solution\cite{wilsonGenerationAccurateBaseline2003}. The extra column of the Jacobian, $\partial\mathbf{r}(T)/\partial T=\dot{\mathbf{r}}(T)$, is the terminal velocity. The variable-time configuration is standard in periodic orbit search, where the period $T$ itself is an unknown.

### Multiple Shooting

Single shooting suffers from severe STM ill-conditioning and amplified sensitivity to initial conditions on long arcs or when crossing highly sensitive regions (such as perilune), so iterations easily diverge. Multiple shooting divides the entire trajectory into $n$ sub-arcs and sets an unknown state $\bar{x}_i$ at each of the $n-1$ internal [patch points](/en/glossary/dynamics/foundations/patch-point/) (fixed-time version: free-variable dimension $6n$; variable-time version: add the $n$ segment flight times, dimension $7n-1$), imposing position and velocity continuity constraints at each patch point; see Pavlak and Howell 2012:

$$\bar{F}_i(\bar{X})=\bar{x}_{i+1}-\boldsymbol{\Phi}_{i+1,i}\,\bar{x}_i=\mathbf{0},\quad i=1,\dots,n-1$$

Each segment uses its own STM $\boldsymbol{\Phi}_{i+1,i}$. After stacking all constraints, one Newton iteration updates all patch point states simultaneously. The cost is that the design variable dimension grows from 6/7 to $6n$/$7n-1$, but the convergence domain expands and sensitivity to the initial guess drops greatly; this is the standard tool for transitioning CR3BP periodic orbits to high-fidelity ephemeris models, see Pavlak\cite{pavlakTrajectoryDesignOrbit2013}; Muralidharan 2021 stitched 40–50 NRHO revolutions to generate a virtual reference trajectory of about 1 year.

## Howell-Pernicka Two-Level Correction

Quasi-periodic orbits (Lissajous, quasi-halo, and quasi-periodic DRO) do not close strictly in CR3BP, and single-level differential correction struggles to eliminate both position and velocity residuals simultaneously\cite{howell1987numerical}. The two-level correction proposed by Howell and Pernicka in 1987 splits the iteration into two levels: the first level fixes the patch point positions and corrects the initial velocity and arrival time of each segment to eliminate position discontinuities while allowing velocity jumps. The second level adjusts the patch point positions and the flight times of each segment to eliminate velocity discontinuities. The two levels alternate until the trajectory closes. This method is also called the two-level targeter (TLT) in the literature; for the complete procedure, convergence thresholds, patch point selection, and adaptive variants, see [Two-Level Differential Correction](/en/glossary/dynamics/numerical-methods/two-level-differential-correction/).

## Convergence Behavior and Pitfalls

- Quadratic convergence: near the solution it exhibits the quadratic convergence characteristic of Newton's method; with a sufficiently good initial guess, 3–5 iterations reach the $10^{-12}$ level.

- Initial guess quality determines success: far from the true solution, linearization fails and the iteration may diverge or fall into a local minimum. Common remedies are [continuation](/en/glossary/dynamics/numerical-methods/continuation/) (gradually advancing along an orbit family) and the [homotopy method](/en/glossary/dynamics/numerical-methods/homotopy-method/) (continuously transitioning from an easy problem to a hard one).

- Validity range of the STM: the STM is a first-order approximation and its error is significant over long propagations or when crossing highly sensitive regions such as perilune. Muralidharan 2021 pointed out that when targeting the downstream crossing at 6.5 revolutions on a 9:2 NRHO, a perturbation of order 1 cm/s already exhibits a multimodal non-Gaussian distribution after propagation through the nonlinear flow, so the maneuver direction estimated by the linear STM is biased; this is the root cause of single shooting failing over long time spans and the direct motivation for introducing multiple shooting.

- Balancing free variables and constraints: take the minimum-norm solution when the number of variables exceeds the number of constraints (underdetermined), and the least-squares solution when the number of variables is less than the number of constraints (overdetermined). The physical meaning differs when the two numbers do not match, and misconfiguration makes the correction direction meaningless.

## Direct vs. Indirect Methods (Relationship to Optimal Control)

In trajectory optimization in the sense of [optimal control](/en/glossary/dynamics/optimal-control/pontryagins-maximum-principle/), shooting has a more specific meaning:

- [Indirect shooting](/en/glossary/dynamics/optimal-control/indirect-shooting/): uses the initial costate $\boldsymbol{\lambda}(t_0)$ and terminal time $t_f$ as free variables, integrates the Hamilton canonical equations, and satisfies the terminal state and transversality conditions. Costates lack physical intuition and are extremely sensitive to initial guesses; for typical difficulties see [two-point boundary value problem](/en/glossary/dynamics/numerical-methods/tpbvp/).

- [Direct shooting](/en/glossary/dynamics/optimal-control/direct-shooting/): discretizes the continuous control $\mathbf{u}(t)$ into a parameter sequence; the entire optimal control problem becomes a nonlinear program (NLP) without explicitly introducing costates. Few variables and simple implementation; the dynamics are satisfied by the integrator within integration tolerance, but terminal sensitivity accumulates along the trajectory, so the convergence domain is narrow and sensitive to the initial guess.

- Direct multiple shooting: sets both state and control variables at each segment node and uses explicit integration within segments; it is one of the standard underlying algorithms of aerospace NLP solvers, see Bock and Plitt 1984\cite{bockMultipleShootingAlgorithm1984}.

Indirect shooting has lower dimension and high accuracy (satisfies the Pontryagin necessary conditions), but guessing initial costates is harder. In practice, a common strategy is to generate an initial guess with direct methods and refine it with indirect methods.

## Applications in Cislunar Space

- Periodic orbit generation: the exact initial conditions of all CR3BP periodic orbit families such as halo, Lyapunov, DRO, NRHO, axial, and vertical are solved by variable-time single shooting after symmetry reduction (integrate for half a period to the $x$-axis crossing, with constraints $y=\dot{x}=\dot{z}=0$ and free variables $\dot{y}_0$ and half-period $T/2$).

- Transfer orbit design: cislunar LEO to DRO, cislunar LEO to NRHO, and interplanetary transfers use single or multiple shooting to match terminal states. Low-energy transfers commonly use differential correction at the [patch point](/en/glossary/dynamics/foundations/patch-point/) to eliminate inter-segment velocity jumps.

- Ephemeris model transition: the transition from CR3BP solutions to high-fidelity ephemeris model solutions almost always uses multiple shooting (typically 40–50 patch points covering a one-year mission).

- Orbit maintenance: the [Target Point strategy](/en/glossary/dynamics/foundations/target-point-strategy/), x-axis crossing control, $\dot{x}$-control, and other [station-keeping](/en/glossary/dynamics/relative-guidance-control/station-keeping/) algorithms are essentially single shooting, targeting the next crossing on some future revolution and back-solving for the current maneuver $\Delta\mathbf{v}$.

- Orbit determination: least-squares estimation of spacecraft orbits from ground observations; Vallado 2022 calls it differential correction, using the same mathematical framework as targeting, except that observation residuals replace terminal constraints.

## Related Concepts

- [State Transition Matrix (STM)](/en/glossary/fundamentals/stm/)

- [Patch Point](/en/glossary/dynamics/foundations/patch-point/)

- [Two-Level Differential Correction](/en/glossary/dynamics/numerical-methods/two-level-differential-correction/)

- [Two-Point Boundary Value Problem (TPBVP)](/en/glossary/dynamics/numerical-methods/tpbvp/)

- [Indirect Shooting](/en/glossary/dynamics/optimal-control/indirect-shooting/)

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Continuation](/en/glossary/dynamics/numerical-methods/continuation/)

- [Poincaré Map](/en/glossary/dynamics/libration-point-orbits/poincare-map/)

- [Monodromy Matrix](/en/glossary/dynamics/libration-point-orbits/monodromy-matrix/)

- [Newton-Raphson Iteration](/en/glossary/dynamics/numerical-methods/newton-raphson-method/)

- [Mirror Configuration](/en/glossary/dynamics/foundations/mirror-configuration/)

- [Trajectory Correction Maneuver](/en/glossary/orbits/tcm/)

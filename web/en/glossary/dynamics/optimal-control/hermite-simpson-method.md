---
permalink: /en/glossary/dynamics/optimal-control/hermite-simpson-method/
title: Direct Collocation (Hermite-Simpson / Direct Transcription)
description: 'A family of numerical methods that transcribes a continuous optimal control problem into a finite-dimensional nonlinear program (NLP) through time discretization, polynomial interpolation of the state and control variables at grid points, and defect constraints at collocation points. Covers Hermite-Simpson defects, trapezoidal collocation, pseudospectral methods, piecewise polynomial control parametrization, the role of differential-algebraic equations (DAEs) and automatic differentiation (AD), adaptive mesh refinement, and production software.'
keywords: direct collocation, direct transcription, Hermite-Simpson, optimal control, nonlinear programming, NLP, collocation method, piecewise polynomial control, differential-algebraic equation, DAE, automatic differentiation, AD, trajectory optimization, astrodynamics, cislunar space
---

# Direct Collocation (Hermite-Simpson / Direct Transcription)

## Definition

Direct collocation, also called direct transcription, transforms a continuous optimal control problem into a finite-dimensional nonlinear program (NLP). The time domain is divided into $M$ intervals, with grid points $t_0 < t_1 < \dots < t_M = t_f$. The NLP decision variables are the state values $\mathbf{y}_j$ and control values $\mathbf{u}_j$ at each grid point (plus parameters $\mathbf{p}$ and optional times $t_0$, $t_f$). On each interval, an interpolation polynomial approximates the state, and a defect constraint forces its derivative to match the dynamics equation $\mathbf{f}(\mathbf{y}, \mathbf{u}, \mathbf{p}, t)$ at several collocation points within the interval, replacing the ODE system with algebraic equality constraints $\boldsymbol{\zeta}_j = 0$\cite{bettsSurveyNumericalMethods1998}.

## Why Direct Collocation

- No need to derive adjoint equations. Unlike [indirect methods](/en/glossary/dynamics/optimal-control/indirect-methods/), direct methods do not require costate equations, transversality conditions, or the maximum principle; the user only supplies the dynamics, constraints, and objective function.

- No need to pre-specify the sequence of constrained subarcs. Path inequality constraints are handled by the NLP active-set strategy, so the user need not guess which subarcs are constrained and which are free.

- Sparse NLP structure. Defect constraints couple only adjacent grid points, so the Jacobian and Hessian matrices are sparse and can be exploited efficiently by sparse NLP solvers\cite{gillSNOPTSQPAlgorithm2002}.

The main cost is NLP size: a problem with 7 states, 2 controls, 100 grid points per segment, and 5 segments produces about 4500 NLP variables. Efficient use of sparsity is key.

## Hermite-Simpson Defects

The Hermite-Simpson method is one of the most common choices for defect constraints\cite{hargravesDirectTrajectoryOptimization1987}. On the interval $[t_j, t_{j+1}]$ of length $h_j = t_{j+1} - t_j$, a cubic Hermite interpolation polynomial is constructed from the endpoint states and dynamics:

$$
\bar{\mathbf{y}}_{j+\frac12} = \frac{1}{2}(\mathbf{y}_j + \mathbf{y}_{j+1}) + \frac{h_j}{8}\left[\mathbf{f}_j - \mathbf{f}_{j+1}\right]
$$

The defect is then imposed through Simpson's integration rule:

$$
\boldsymbol{\zeta}_j = \mathbf{y}_{j+1} - \mathbf{y}_j - \frac{h_j}{6}\left[\mathbf{f}_j + 4\bar{\mathbf{f}}_{j+\frac12} + \mathbf{f}_{j+1}\right] = 0
$$

where $\bar{\mathbf{f}}_{j+\frac12} = \mathbf{f}(\bar{\mathbf{y}}_{j+\frac12}, \bar{\mathbf{u}}_{j+\frac12})$, and $\bar{\mathbf{u}}_{j+\frac12}$ is either obtained by interpolation or introduced as an extra NLP variable at the midpoint. This method is a third-order implicit Runge-Kutta scheme.

## Control Parametrization

The continuous control function $\mathbf{u}(t)$ must be expressed with finite parameters. Common schemes, from simple to complex, are:

- Linear interpolation parametrization: control values are defined at grid points and interpolated linearly between them. This is the simplest scheme and corresponds to piecewise linear control, sufficient for many problems such as low-thrust transfers\cite{kluever1997optimal}.

- Piecewise polynomial control: the control function is represented as a polynomial on each grid interval, with the polynomial coefficients as NLP variables. Higher-degree polynomials achieve equivalent accuracy with fewer grid intervals; this generalizes linear interpolation.

- Pseudospectral methods (such as Gauss, Radau, and Legendre pseudospectral methods): global polynomials are used, with collocation points at the roots of orthogonal polynomials. They converge exponentially for smooth problems, but performance degrades in the presence of discontinuities.

## Differential-Algebraic Equations (DAEs) in Optimal Control

The necessary conditions of optimal control are themselves a DAE system: the state equation $\dot{\mathbf{y}} = \mathbf{f}$ (differential part), the optimality condition $\mathbf{H}_{\mathbf{u}}^{\top} = 0$ (algebraic part), and the costate equation. The DAE index measures the number of differentiations needed to convert the algebraic equations into explicit ODEs, see Betts 1998 Section V.A. Index-1 DAEs (path constraint matrix $\partial\mathbf{g}/\partial\mathbf{u}$ full rank) can be solved by standard methods such as DASSL, see Petzold 1982\cite{petzoldDescriptionDASSLDifferential1982}. Indices $\ge 2$ require index reduction (differentiating the algebraic constraints), which introduces numerical drift and requires specialized collocation schemes.

In direct transcription, the NLP itself is a large algebraic constraint system (defect constraints). For index-1 problems, as long as the grid is sufficiently dense, the implicit function theorem guarantees that the NLP is well-posed.

## Automatic Differentiation (AD)

NLP solvers need first derivatives (Jacobian $\mathbf{G}$) and even second derivatives (Hessian $\mathbf{H}_L$) of the constraints and objective. Manual derivation cannot cover all model combinations, and finite differences introduce truncation error and scale poorly. Automatic differentiation (AD) operates at the source-code level, propagating derivatives of elementary operations through the chain rule to provide machine-precision gradients and Hessians without truncation error, see Betts 1998 Section VI.F.2. For large sparse DAE systems, its computational cost depends on the coupling width rather than the total number of variables.

Early trajectory optimization tools relied on sparse finite differences. ADIFOR, proposed by Bischof et al. in 1992, and later frameworks such as CasADi made AD a mainstream approach\cite{bischofADIFORGeneratingDerivative1992}.

## Mesh Refinement: h-Method and p-Method

- h-refinement: increase the number of grid intervals in regions where the local error exceeds the tolerance (reduce $h$).

- p-refinement: keep the number of intervals fixed and increase the polynomial order on each interval.
Most production software uses h-refinement with a fixed low-order polynomial (trapezoidal or Hermite-Simpson, $k=2$ and $k=3$ methods respectively), which is simple to automate.

## Representative Software

- [OTIS](/en/glossary/other/otis/) (Optimal Trajectories by Implicit Simulation): originally developed by Hargraves and Paris (1987), using Hermite-Simpson defects + NPSOL. Later integrated with SOCS (Sparse Optimal Control Software).

- GPOPS-II: hp-adaptive pseudospectral method on the MATLAB platform (Rao et al.)\cite{pattersonGPOPSIIMATLABSoftware2014}.

- DIDO: pseudospectral optimal control solver (Ross).

- CasADi + IPOPT: open-source combination widely used in academic and industrial astrodynamics trajectory optimization.

## Application to Cislunar Trajectories

Direct collocation is widely used in cislunar trajectory optimization: low-thrust cislunar transfers, halo-orbit station-keeping law design, and multi-body gravity-assist sequence planning\cite{serbanHaloOrbitMission2002}. The Hermite-Simpson method has been applied to Space Shuttle reentry, low-thrust orbit transfers, and interplanetary trajectories. Because CR3BP equations of motion are smooth, pseudospectral methods can achieve high accuracy with very few collocation nodes.

## Related Concepts

- [Indirect Methods](/en/glossary/dynamics/optimal-control/indirect-methods/)

- [Runge-Kutta Methods](/en/glossary/fundamentals/rk/)

- [Multistep Integrators (Adams-Cowell, Gauss-Jackson)](/en/glossary/dynamics/numerical-methods/adams-cowell-integrator/)

- [State Transition Matrix (STM)](/en/glossary/fundamentals/stm/)

- [Gauss Pseudospectral Method (GPM)](/en/glossary/dynamics/optimal-control/pseudospectral-method/)

- [Shape-Based Method](/en/glossary/dynamics/optimal-control/shape-based-method/)

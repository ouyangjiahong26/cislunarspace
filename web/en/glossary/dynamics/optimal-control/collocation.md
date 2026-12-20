---
title: Collocation
description: 'A family of principles for discretizing differential equations and optimal control problems into algebraic equations: choose collocation points in each interval, approximate the state with an interpolating polynomial, and require the interpolated solution to satisfy the original equations at the collocation points, yielding defect constraints. Covers the general form of defect constraints, the accuracy and sparsity structure of trapezoidal, Hermite-Simpson, Gauss-Lobatto, and Gauss collocation, the division of labor among direct collocation, indirect collocation, orthogonal collocation, and pseudospectral methods, and the distinction from shooting methods and use in cislunar low-thrust transfers.'
keywords: collocation method, Collocation, collocation method, Collocation Point, collocation, collocation node, defect constraint, Defect Constraint, orthogonal collocation, spectral collocation, direct collocation, indirect collocation, trapezoidal scheme, Hermite-Simpson, Gauss-Lobatto, nonlinear programming, NLP
author: 天疆说
date: 2026-10-28
lastUpdated: 2026-12-19
wechatShare:
  title: Collocation
  desc: 'Turning continuous problems into algebraic equations with collocation points and interpolating polynomials: schemes, accuracy, sparsity structure, and engineering usage.'
  image: /logo.png
og:
  title: Collocation Explained | Trajectory Optimization and Numerical Methods
  description: 'Collocation is a discretization principle, not a single algorithm: defect constraints, trapezoidal and Hermite-Simpson schemes, Gauss and spectral collocation, direct and indirect collocation, and the distinction from shooting methods.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Collocation Explained | Trajectory Optimization and Numerical Methods
  description: 'Collocation is a discretization principle, not a single algorithm: defect constraints, trapezoidal and Hermite-Simpson schemes, Gauss and spectral collocation, direct and indirect collocation, and the distinction from shooting methods.'
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/collocation/
aliases:
  - Collocation
  - collocation method
  - Collocation Method
  - collocation point
  - collocation points
related:
  - ref: dynamics/optimal-control/direct-methods
    relation: related
  - ref: dynamics/optimal-control/direct-collocation
    relation: related
  - ref: dynamics/optimal-control/pseudospectral-method
    relation: related
  - ref: fundamentals/gauss-legendre-collocation-method
    relation: related
  - ref: dynamics/optimal-control/indirect-methods
    relation: related
  - ref: dynamics/numerical-methods/differential-correction
    relation: related
  - ref: dynamics/optimal-control/hermite-simpson-method
    relation: related
---

# Collocation

## Definition

The collocation method is a class of numerical discretization methods whose common principle is to turn continuous differential equations into algebraic equations. Select several collocation points in the time interval, approximate the solution with an interpolating polynomial, and require the derivative of the interpolating polynomial to equal the right-hand-side function at those collocation points. For an initial value problem $\dot{\mathbf{x}}=\mathbf{f}(\mathbf{x},t)$, the collocation conditions are

$$\dot{\mathbf{p}}(t_i)=\mathbf{f}(\mathbf{p}(t_i),t_i),\quad i=1,\dots,N,$$

where $\mathbf{p}(t)$ is the interpolating polynomial. Together with the initial condition, the continuous problem becomes a finite-dimensional system of algebraic equations for the polynomial coefficients or nodal values\cite{bettsSurveyNumericalMethods1998,conwaySpacecraftTrajectoryOptimization2010}.

Collocation is not a single algorithm but a family of discretization strategies. The placement of collocation points and the polynomial scope determine the specific scheme: piecewise low-order polynomial collocation is used for direct and indirect collocation, global high-order polynomial collocation is the pseudospectral method, and orthogonal collocation at Gauss points is used for high-precision integration of ordinary differential equations and differential-algebraic equations. [Direct collocation](/en/glossary/dynamics/optimal-control/direct-collocation/), [pseudospectral methods](/en/glossary/dynamics/optimal-control/pseudospectral-method/), and indirect collocation are all instances of this principle applied to different problem structures\cite{hargravesDirectTrajectoryOptimization1987,bettsPracticalMethodsOptimal2010}. The collocation principle is not exclusive to direct methods; indirect methods also use it to discretize the state-costate equations.

## Mathematical Form

Divide the time interval into $M$ segments with nodes $t_0<t_1<\dots<t_M=t_f$, and let the $j$-th segment have length $h_j=t_{j+1}-t_j$. On segment $j$, approximate the state with an $m$-th degree polynomial $P_j(t)$, and take collocation points $t_{j,k}=t_j+h_j\tau_k$, $\tau_k\in[0,1]$. The defect constraints are defined as

$$\boldsymbol{\zeta}_{j,k}=\dot{P}_j(t_{j,k})-\mathbf{f}\big(P_j(t_{j,k}),\mathbf{u}_{j,k},t_{j,k}\big)=\mathbf{0},\quad k=1,\dots,n_c.$$

When the polynomial is expressed in terms of nodal values $\mathbf{x}_{j,l}$, the derivative is given by the differentiation matrix $D^{(j)}$:

$$\dot{P}_j(t_{j,k})=\frac{1}{h_j}\sum_{l=0}^{m}D^{(j)}_{kl}\mathbf{x}_{j,l},$$

so each collocation point yields one algebraic equation. When adjacent segments share nodal states, the defect constraints couple only with the variables of their own segment, and the Jacobian has a block-diagonal or block-tridiagonal structure. This is why piecewise collocation can handle nonlinear programs with tens of thousands of variables\cite{enrightDiscreteApproximationsOptimal1992,bettsPracticalMethodsOptimal2010}.

The optimal control problem also requires path constraints at the collocation points and approximation of the integral term in the performance index by quadrature:

$$\int_{t_j}^{t_{j+1}}L(\mathbf{x},\mathbf{u},t)\,\mathrm{d}t\approx h_j\sum_{k=1}^{n_c}w_k\,L(\mathbf{x}_{j,k},\mathbf{u}_{j,k},t_{j,k}),$$

where $w_k$ are quadrature weights consistent with the collocation scheme. Assembling the defects of each segment, boundary conditions, path constraints, and performance index yields a nonlinear program. Direct methods use it to transcribe optimal control problems, while indirect methods use it to discretize the state-costate two-point boundary value problem.

## Common Schemes

| Scheme | Segment polynomial | Collocation locations | Order of accuracy | Typical use |
| :--- | :--- | :--- | :--- | :--- |
| Trapezoidal | Linear | Both endpoints | 2 | Initial assessment, fewest variables |
| Hermite-Simpson | Cubic Hermite | Both endpoints and midpoint | 3 | Default scheme for direct collocation |
| 5th-order Gauss-Lobatto | Quintic | Three LGL points per segment | 5 | Rapidly varying dynamics |
| Orthogonal collocation (Gauss) | Degree $m$ | Gauss points (no endpoints) | $2m$ | High-precision integration of ODEs and DAEs |
| Global spectral collocation | Global high-order Lagrange | LG, LGR, or LGL points | Spectral convergence | Smooth solutions, costates required |

### Trapezoidal and Hermite-Simpson

The trapezoidal scheme uses linear interpolation within a segment, with the defect constraint

$$\boldsymbol{\zeta}_j=\mathbf{x}_{j+1}-\mathbf{x}_j-\frac{h_j}{2}\big[\mathbf{f}_j+\mathbf{f}_{j+1}\big]=\mathbf{0},$$

where $\mathbf{f}_j=\mathbf{f}(\mathbf{x}_j,\mathbf{u}_j,t_j)$. It is second-order accurate, has the fewest variables, and has the sparsest Jacobian; it is commonly used as a starting point for preliminary solutions and mesh refinement.

The Hermite-Simpson scheme introduces a midpoint state $\mathbf{x}_{j+1/2}$ in each segment, interpolates with a cubic Hermite polynomial, and imposes the Simpson defect constraint at the midpoint:

$$\boldsymbol{\zeta}_j=\mathbf{x}_{j+1}-\mathbf{x}_j-\frac{h_j}{6}\big[\mathbf{f}_j+4\mathbf{f}_{j+1/2}+\mathbf{f}_{j+1}\big]=\mathbf{0},$$

where $\mathbf{f}_{j+1/2}=\mathbf{f}(\mathbf{x}_{j+1/2},\mathbf{u}_{j+1/2},t_{j+1/2})$. It is third-order accurate and is the default scheme of the original Hargraves and Paris formulation and of tools such as [OTIS](/en/glossary/other/otis/)\cite{hargravesDirectTrajectoryOptimization1987}. The [Hermite-Simpson entry](/en/glossary/dynamics/optimal-control/hermite-simpson-method/) gives details on the midpoint state and the explicit and implicit formulations.

### 5th-Order Gauss-Lobatto

The scheme of Herman and Conway takes three Gauss-Lobatto points per segment, including both endpoints and one interior point, uses a quintic polynomial for interpolation, and is fifth-order accurate. It has more variables per segment than Hermite-Simpson, but is more effective for rapidly varying states such as six-degree-of-freedom dynamics with rotation-translation coupling\cite{Herman1996}.

### Orthogonal Collocation and Spectral Collocation

Orthogonal collocation uses Gauss points as collocation points, excluding interval endpoints. An $m$-point Gauss collocation scheme has order $2m$ at the nodes and is a branch of implicit Runge-Kutta methods, suited to high-precision integration of ordinary differential equations and index-1 differential-algebraic equations. When used piecewise it is called finite-element orthogonal collocation: Gauss points are taken within each segment and continuity conditions are imposed between segments.

Setting the number of segments to 1 and raising the polynomial degree to global yields spectral collocation, namely the [pseudospectral method](/en/glossary/dynamics/optimal-control/pseudospectral-method/). The collocation points are Legendre-Gauss, Legendre-Gauss-Radau, or Legendre-Gauss-Lobatto points, and the error converges exponentially for smooth solutions. The cost is a dense differentiation matrix: the defect constraint at each collocation point depends on all nodal variables\cite{canutoSpectralMethodsFluid1988,fornbergPracticalGuidePseudospectral1996,bensonGaussPseudospectralTranscription2005}.

## Distinguishing the Branches

| Method | Discretized objects | Polynomial scope | Collocation locations | Jacobian structure | Suitable cases |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [Direct collocation](/en/glossary/dynamics/optimal-control/direct-collocation/) | State and control | Piecewise low-order | Trapezoidal, Hermite-Simpson, LGL | Sparse, block-tridiagonal | General transfers, 6-DOF |
| [Pseudospectral method](/en/glossary/dynamics/optimal-control/pseudospectral-method/) | State and control | Global high-order | LG, LGR, LGL | Dense | Smooth solutions, costates required |
| [Indirect collocation](/en/glossary/dynamics/optimal-control/indirect-methods/) | State and costate | Piecewise low-order | Hermite-Simpson and others | Sparse | Strict satisfaction of the maximum principle, long arcs and multiple switches required |
| Orthogonal collocation | State or state-costate | Piecewise or global high-order | Gauss points | Block or dense | High-precision integration of ODEs and DAEs |
| [Shooting method](/en/glossary/dynamics/numerical-methods/differential-correction/) | Initial values and parameters | Not explicitly parameterized | None | Small-scale dense | Good initial guess available, few parameters |

Direct collocation treats both state and control as nonlinear programming variables, and defect constraints replace the dynamic equations. Its convergence region is wider than that of indirect methods, and path constraints enter the nonlinear program directly; the cost is a large number of variables\cite{bettsSurveyNumericalMethods1998}.

Indirect collocation collocates the state-costate equations together, so the unknowns include the costates and the boundary conditions include transversality conditions. It eliminates the amplification of error by forward integration in single shooting and is more robust for long transfers and multiple-switch problems, at the cost of more variables and a harder initial guess problem. The indirect collocation subsection of the [indirect methods](/en/glossary/dynamics/optimal-control/indirect-methods/) entry gives the specific formulation.

Orthogonal collocation focuses on integration accuracy and can be used in the inner layer of either direct or indirect methods. Its difference from direct collocation is not the problem type but the use of Gauss points and construction according to the order conditions of high-order implicit Runge-Kutta methods.

Shooting methods do not explicitly parameterize the state; they treat only initial values or a few parameters as unknowns, and every evaluation requires integrating the entire trajectory. Collocation discretizes the entire trajectory at once and satisfies the equations only at collocation points, so all constraint residuals are obtained in one evaluation. Multiple shooting sits between the two, integrating segment by segment and imposing continuity constraints between segments.

## Engineering Points

### Collocation Order and Mesh

Low-order collocation with mesh refinement (h-refinement) is the engineering mainstream: each segment uses fixed trapezoidal or Hermite-Simpson, and intervals are refined according to local error estimates. High-order collocation with order elevation (p-refinement) uses fewer variables for smooth solutions, but degrades at control switches. Combining the two gives hp-adaptation. At locations where the state is discontinuous, such as sphere-of-influence boundaries, gravity assists, and stage separations, the trajectory is cut with zero-width segments or knots, and the collocation constraints are replaced by left-right state equalities\cite{bettsPracticalMethodsOptimal2010}.

### Variable Scaling

The scales of state, control, and time can differ by more than ten orders of magnitude: cislunar distances are on the order of $10^5$ km, and thrust accelerations are on the order of $10^{-4}$ m/s². Without scaling, the condition number of the nonlinear programming Jacobian deteriorates. A common practice is to normalize state and control by nominal magnitudes and map time to a dimensionless interval\cite{bettsPracticalMethodsOptimal2010}.

### Nonsmooth Solutions

Switching times of bang-bang control give the solution only limited smoothness; global high-order polynomials exhibit Gibbs oscillations near switches, and spectral convergence fails. Piecewise low-order collocation is more robust for such solutions, but switching times must be treated as variables or phase boundaries. Engineering practice commonly uses multiphase partitioning, switch-time extraction, and hp-adaptation; the [pseudospectral method](/en/glossary/dynamics/optimal-control/pseudospectral-method/) entry gives details on this topic.

### Sparsity and Solvers

The Jacobian of piecewise collocation is block-tridiagonal or block-banded, which sparse nonlinear programming solvers can exploit directly. SNOPT is suited to problems with sparse constraints and gradients, Ipopt's primal-dual interior-point method is suited to large-scale nonconvex problems, and CasADi provides symbolic modeling and automatic differentiation; these three form a common combination in current trajectory optimization\cite{gillSNOPTSQPAlgorithm2002,wachterImplementationInteriorpointFilter2005,anderssonCasADiSoftwareFramework2019}.

### Cislunar Low-Thrust Transfers

Parrish et al. use Legendre pseudospectral and Hermite-Simpson collocation to optimize low-thrust transfers from DRO to L2 Halo in the Earth-Moon system. Both methods belong to collocation and represent the global high-order and piecewise low-order branches, respectively. The paper parameterizes transfer families by the number of revolutions in the synodic frame and gives a method to reliably generate solution families from poor initial guesses\cite{parrishLowthrustTransfersDistant2016}. Engineering practice also commonly uses shape-based methods or invariant-manifold patching to generate initial guesses, which are then refined by collocation\cite{vellutiniShapebasedDesignLowthrust2014}.

## Related Concepts

- [Direct Methods](/en/glossary/dynamics/optimal-control/direct-methods/)
- [Direct Collocation](/en/glossary/dynamics/optimal-control/direct-collocation/)
- [Pseudospectral Method](/en/glossary/dynamics/optimal-control/pseudospectral-method/)
- [Gauss-Legendre Collocation Method](/en/glossary/fundamentals/gauss-legendre-collocation-method/)
- [Indirect Methods](/en/glossary/dynamics/optimal-control/indirect-methods/)
- [Shooting Method and Differential Correction](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [Hermite-Simpson Collocation Scheme](/en/glossary/dynamics/optimal-control/hermite-simpson-method/)

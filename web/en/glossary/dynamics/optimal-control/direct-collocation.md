---
title: Direct Collocation
description: 'The most widely used class of direct methods: state is interpolated on a mesh with piecewise low-order polynomials (trapezoidal, Hermite-Simpson, 5th-order Gauss-Lobatto), and dynamics are enforced at collocation points, yielding sparse defect constraints that form a large-scale NLP. Covers the mathematical form of defect constraints, collocation scheme selection, mesh refinement, knot stitching, variable scaling, and application points in cislunar transfers.'
keywords: Direct Collocation, direct collocation, Direct Transcription, direct transcription, DCNLP, defect constraint, Defect Constraint, Hermite-Simpson, Trapezoidal, Gauss-Lobatto, nonlinear programming, SQP, Ipopt
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-19
wechatShare:
  title: Direct Collocation
  desc: 'Transcribe OCP into sparse NLP with piecewise polynomials + defect constraints: collocation schemes, mesh refinement, and cislunar transfer applications.'
  image: /logo.png
og:
  title: Direct Collocation Explained | Trajectory Optimization
  description: 'The most widely used class of direct methods: state is interpolated with piecewise low-order polynomials and dynamics are satisfied at collocation points, yielding sparse defect constraints. Covers trapezoidal, Hermite-Simpson, and 5th-order Gauss-Lobatto schemes, the mathematical form of defect constraints, mesh refinement, and cislunar transfer applications.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Direct Collocation Explained | Trajectory Optimization
  description: 'The most widely used class of direct methods: state is interpolated with piecewise low-order polynomials and dynamics are satisfied at collocation points, yielding sparse defect constraints. Covers trapezoidal, Hermite-Simpson, and 5th-order Gauss-Lobatto schemes, the mathematical form of defect constraints, mesh refinement, and cislunar transfer applications.'
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/direct-collocation/
aliases:
  - 直接转录
  - Direct Transcription
  - DCNLP
related:
  - ref: dynamics/optimal-control/isoperimetric-reformulation
    relation: related
---

# Direct Collocation

## Definition

Direct collocation (also called direct transcription, DCNLP) is the most widely used class of [direct methods](/en/glossary/dynamics/optimal-control/direct-methods/). It divides the time interval $[t_0,t_f]$ into $N$ segments, interpolates the state on each segment with a low-order piecewise polynomial (controls are discretized at the nodes), and enforces the dynamics equation $\dot{\mathbf{x}}=\mathbf{f}(\mathbf{x},\mathbf{u},t)$ at the collocation points of each segment. These conditions at the collocation points are a set of nonlinear algebraic constraints called defect constraints. Passing the defect constraints, boundary conditions, path constraints, and performance index together to an NLP solver completes the transcription from a continuous OCP to a finite-dimensional NLP\cite{hargravesDirectTrajectoryOptimization1987,bettsSurveyNumericalMethods1998,conwaySpacecraftTrajectoryOptimization2010,enrightDiscreteApproximationsOptimal1992}.

## Mathematical Form of Defect Constraints

Denote the $j$-th segment $[t_j,t_{j+1}]$ with length $h_j=t_{j+1}-t_j$. Three most common collocation schemes:

- Trapezoidal: the state is interpolated linearly within the segment, and the defect constraint is
$$\boldsymbol{\zeta}_j = \mathbf{x}_{j+1}-\mathbf{x}_j - \frac{h_j}{2}\big[\mathbf{f}(\mathbf{x}_j,\mathbf{u}_j,t_j)+\mathbf{f}(\mathbf{x}_{j+1},\mathbf{u}_{j+1},t_{j+1})\big] = \mathbf{0}.$$
Accuracy is 2nd order. It has the fewest NLP variables and the sparsest Jacobian, and is often used for a first assessment.

- Hermite-Simpson (separated form, HSS): a midpoint state $\mathbf{x}_{j+1/2}$ is introduced within the segment and interpolated with a cubic Hermite polynomial. A Simpson defect constraint is imposed at the midpoint:
$$\boldsymbol{\zeta}_j = \mathbf{x}_{j+1}-\mathbf{x}_j - \frac{h_j}{6}\big[\mathbf{f}_j+4\mathbf{f}_{j+1/2}+\mathbf{f}_{j+1}\big] = \mathbf{0},$$
where $\mathbf{f}_{j+1/2}=\mathbf{f}(\mathbf{x}_{j+1/2},\mathbf{u}_{j+1/2},t_{j+1/2})$, and the midpoint state is given by Hermite interpolation. Accuracy is 3rd order. It is the default scheme in the original Hargraves-Paris paper and in tools such as [OTIS](/en/glossary/other/otis/).

- 5th-order Gauss-Lobatto (Herman-Conway): three collocation points per segment (including both ends), interpolated with a 5th-degree polynomial. Accuracy is 5th order, especially useful for rapidly varying dynamics (such as 6DOF with rotation-translation coupling), but with more variables per segment\cite{Herman1996}.

Regardless of the scheme, the defect constraint $\boldsymbol{\zeta}_j=\mathbf{0}$ in segment $j$ couples only with the $O(n_x+n_u)$ variables at the two ends of that segment, so the full Jacobian is a block-tridiagonal sparse matrix. This is the key to solving problems with tens of thousands of variables by direct collocation.

## Explicit vs. Implicit Collocation

Depending on whether additional state variables are introduced at collocation points, there are two forms:

- Explicit collocation (HSS, Hermite-Simpson separated): the midpoint state is an added NLP variable and the defect constraint is an equality. The problem size is large but the Jacobian is sparser, making it easier for NLP solvers to exploit sparsity; most engineering implementations use this form.
- Implicit collocation (HSC, Hermite-Simpson compressed): the midpoint state is explicitly eliminated by interpolation from the two endpoints, and the defect constraint is written directly as a function of the two endpoint variables. Fewer variables, but a slightly denser Jacobian.

## Engineering Implementation Points

- Variable scaling: the dimensional differences among state, control, and time can span dozens of orders of magnitude (such as the Earth-Moon distance vs. thrust acceleration). Without scaling, the condition number deteriorates. A common practice is normalization by nominal magnitudes; see Betts 2010.
- Coordinate choice: Cartesian coordinates perform poorly in NLP: states change sign rapidly and span many orders of magnitude. Switching to [orbital elements](/en/glossary/dynamics/libration-point-orbits/orbital-coordinate-frames/) or equinoctial variables often significantly improves robustness; see Chapter 3 of Conway 2010.
- Mesh refinement: first obtain an approximate solution on a coarse mesh (for example, $N=20$), then refine according to the local error estimate of each segment, either by raising the collocation order within a fixed segment (from trapezoidal to H-S to 5th-order G-L) or by inserting new nodes. Betts 2010 gives an empirical upper limit of 5 added nodes per segment.
- knots: boundaries where the state is discontinuous (such as sphere-of-influence boundaries, gravity assists, and stage separation) are inserted as zero-width segments; the collocation constraints on that segment are replaced by nonlinear equalities between the left and right states\cite{bettsPracticalMethodsOptimal2010}.

## Direct Collocation vs. Pseudospectral Methods vs. Shooting Methods

| Feature | Direct Collocation | [Pseudospectral Method](/en/glossary/dynamics/optimal-control/pseudospectral-method/) | [Shooting Method](/en/glossary/dynamics/numerical-methods/differential-correction/) |
| :--- | :--- | :--- | :--- |
| Polynomial | Piecewise low-order | Global high-order | No explicit parameterization |
| Number of nodes | Tens to hundreds per phase | Tens to hundreds per phase | Only a few per phase |
| Jacobian sparsity | Strong (block tridiagonal) | Weak (dense) | Medium (block structure) |
| Spectral convergence | No | Yes | None |
| Costate accuracy | Relatively coarse | Exact (covector mapping) | Natively exact for indirect methods |
| Suitable for | General transfers, 6DOF | Smooth solutions requiring costates | Boundary value problems with a good initial guess |

## Application Points

- Low-thrust transfers: direct collocation is most commonly used for low-energy cislunar transfers and transfers between libration points, with the shape-based method or [invariant manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/) stitching as initial guesses\cite{vellutiniShapebasedDesignLowthrust2014}.
- Multibody problems and high-fidelity ephemeris: the Cartesian CR3BP formulation can be directly collocated. When switching to the ephemeris model, use equinoctial variables plus knots to stitch gravitating-body sphere-of-influence boundaries.
- NLP solvers: CasADi + Ipopt is currently the default combination in academia. Industrial codes mostly use SNOPT.
- As a refiner for reinforcement learning solutions: the RL + direct collocation two-stage method that has become popular in recent years uses RL to provide an initial guess and direct collocation to converge to a local optimum satisfying the KKT conditions\cite{ulhaqAutonomousLowthrustTrajectory2026}.

## Related Concepts

- [Direct Methods](/en/glossary/dynamics/optimal-control/direct-methods/)
- [Direct Shooting](/en/glossary/dynamics/optimal-control/direct-shooting/)
- [Collocation](/en/glossary/dynamics/optimal-control/collocation/)
- [Pseudospectral Method](/en/glossary/dynamics/optimal-control/pseudospectral-method/)
- [Shooting Method / Differential Correction](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [Costate Variable](/en/glossary/dynamics/optimal-control/co-state-variables/)
- [Homotopy Method](/en/glossary/dynamics/numerical-methods/homotopy-method/)
- [Orbital Coordinate Frames](/en/glossary/dynamics/libration-point-orbits/orbital-coordinate-frames/)
- [CR3BP](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
- [Isoperimetric Reformulation](/en/glossary/dynamics/optimal-control/isoperimetric-reformulation/)

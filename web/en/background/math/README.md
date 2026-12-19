---
permalink: /en/background/math/
title: Mathematical Foundations
description: Numerical computation methods and mathematical tools required for cislunar space orbital dynamics and trajectory optimization.
keywords: mathematical tools, shooting method, arc-length continuation, symplectic integrator, two-point boundary value problem, pseudospectral methods, numerical optimization
author: 天疆说
date: 2026-04-26
lastUpdated: 2026-08-20
wechatShare:
  title: Cislunar Space Mathematical Tools
  desc: The numerical analysis and mathematical algorithm framework supporting three-body dynamics and orbit computation.
  image: /logo.png
---

# Mathematical Foundations

In the nonlinear Earth-Moon three-body dynamical system, because there are no global analytic integrals of motion, orbit searching, extraction of manifold structures, design of orbit transfers, and formulation of orbit maintenance strategies must rely heavily on modern numerical analysis and computational mathematics methods.

This subsection compiles the essential mathematical tools and core algorithms in cislunar space mission design and orbital mechanics research.

## Core Algorithm Framework

### 1. Two-Point Boundary Value Problems & Shooting Methods

Solve for the initial state vector in a system of nonlinear differential equations that satisfies specific initial/terminal states or periodicity constraints.

- Single Shooting: uses the state transition matrix (STM) to compute the Jacobian matrix, and progressively corrects the initial state by Newton iteration; suitable for short-period or weakly nonlinear orbits.
- Multiple Shooting: divides the whole trajectory into several subsegments and imposes continuity constraints between segments. This method effectively reduces sensitivity to nonlinear divergence and is the industry-standard method for long-period three-body orbit searching and splicing of complex transfer trajectories.
- Featured reading: [Shooting Method Principles and Implementation](/en/background/math/shooting-method/)

### 2. Numerical Continuation

Used to trace the branch evolution of solutions of nonlinear algebraic equations within parameter space.

- Natural parameter continuation: progressively recurses using the Jacobi constant, energy or period as a fixed-step parameter.
- Pseudo-Arc-Length Continuation: introduces an arc-length parameter along the tangent direction of the solution curve, overcoming the singularity of the Jacobian matrix at maxima, minima or bifurcation points, thereby fully characterizing the geometric evolution of the entire family from the L1/L2 Halo family to the NRHO family.
- Featured reading: [Arc-length Continuation and Bifurcation Analysis](/en/background/math/continuation/)

### 3. Structure-Preserving and Symplectic Geometric Integration (Symplectic Integrators)

Celestial dynamics is intrinsically a Hamiltonian phase-volume-preserving system.

- General-purpose numerical algorithms such as traditional explicit Runge-Kutta methods cause systematic artificial drift of energy (such as the Jacobi constant) in long-time integration.
- Symplectic integrators strictly preserve the symplectic geometric structure and phase space volume of the system, which is crucial for verifying the long-term orbital stability of distant retrograde orbits (DROs) over timescales of decades.
- Featured reading: [Symplectic Integrator Principles and Construction](/en/background/math/symplectic-integrator/)

### 4. Trajectory Parameterization and Nonlinear Programming (NLP & Collocation)

Discretize continuous-time dynamical systems into algebraic constraints, and use nonlinear programming (such as SQP or interior point methods) for large-scale trajectory optimization.

- Orthogonal Collocation and Pseudospectral Methods: use Gaussian quadrature nodes (Legendre-Gauss-Lobatto) to achieve high-precision polynomial approximation of trajectories, widely used in global optimization of electric-propulsion low-thrust transfer orbits.

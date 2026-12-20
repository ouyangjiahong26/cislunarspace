---
title: Costate Mapping
description: A mapping method and correspondence in optimal control and trajectory optimization that linearly transforms costate variables between two sets of coordinates or orbital elements, or converts Lagrange multipliers of a discrete nonlinear program into costates of the continuous problem. Covers the Jacobian transpose transformation given by variational calculus, the costate mapping theorem for Gauss and Radau pseudospectral methods, and the minimum-energy auxiliary problem and homotopy application in the zero-initial-guess algorithm.
keywords: costate mapping, costate map, costate mapping principle, covector mapping, costate mapping theorem, costate variables, Lagrange multipliers, KKT multipliers, pseudospectral method, Radau pseudospectral method, direct methods, indirect methods, initial costate, trajectory optimization
author: 天疆说
date: 2026-12-19
lastUpdated: 2026-12-19
wechatShare:
  title: Costate Mapping
  desc: Mapping methods for costates between coordinate transformations and from discrete NLP multipliers to continuous costates, including the pseudospectral costate mapping theorem and zero-initial-guess algorithm applications.
  image: /logo.png
og:
  title: Costate Mapping Explained | Term Definition
  description: Methods and theorems for transforming costates between two sets of coordinates or orbital elements, or converting discrete nonlinear programming multipliers into continuous costates, covering the pseudospectral costate mapping theorem and the zero-initial-guess algorithm for low-thrust trajectory optimization.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Costate Mapping Explained | Term Definition
  description: The mapping between coordinate transformations and from discrete NLP multipliers to continuous costates, covering the pseudospectral costate mapping theorem and low-thrust trajectory optimization applications.
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/costate-mapping/
aliases:
  - costate mapping
  - costate maps
  - costate map
  - costate mapping principle
  - covector mapping
  - covector mapping theorem
related:
  - ref: dynamics/optimal-control/co-state-variables
    relation: related
  - ref: dynamics/optimal-control/kkt-system
    relation: related
  - ref: dynamics/optimal-control/pseudospectral-method
    relation: related
  - ref: dynamics/optimal-control/direct-methods
    relation: related
  - ref: dynamics/optimal-control/indirect-methods
    relation: related
  - ref: dynamics/optimal-control/adjoint-control-transformation
    relation: related
  - ref: fundamentals/mact
    relation: related
---

# Costate Mapping

> Term sources: Costate mapping for indirect trajectory optimization (Taheri, Arya, and Junkins, 2021), The Zero Initial Guess Algorithm for Low-Thrust Trajectory Optimization with Its Application in Cislunar Space (Zhang, Zhang, and Zhang, 2025)

## Definition

Costate mapping in optimal control and trajectory optimization refers to two related but distinct transformations. The first transforms costate variables between two sets of coordinates or orbital elements. Suppose the state coordinates are mapped nonlinearly from $\mathbf{x}$ to $\mathbf{z}=\boldsymbol{\varphi}(\mathbf{x})$, and its Jacobian matrix $\mathbf{J}=\partial\boldsymbol{\varphi}/\partial\mathbf{x}$ is nonsingular where the mapping is smooth and invertible. Then from $\boldsymbol{\lambda}_x^{\top}\mathrm{d}\mathbf{x}=\boldsymbol{\lambda}_z^{\top}\mathrm{d}\mathbf{z}$ one obtains the linear transformation of the costates

$$
\boldsymbol{\lambda}_x=\mathbf{J}^{\top}\boldsymbol{\lambda}_z,\qquad
\boldsymbol{\lambda}_z=\mathbf{J}^{-\top}\boldsymbol{\lambda}_x.
$$

This transformation preserves the Hamiltonian form and the first-order necessary conditions, allowing the designer to solve in coordinates and orbital elements with better numerical conditioning or clearer physical meaning, and then map the solution back to the target coordinates. The Jacobian matrix given by variational calculus is the core of the mapping relation\cite{taheriCostateMappingIndirect2021}. The second transforms the Lagrange multipliers of a discrete nonlinear program obtained by direct transcription into the costates of the continuous optimal control problem. Under pseudospectral discretization, the KKT conditions of the discrete problem approximate the first-order necessary conditions of the continuous problem, and the multipliers and costates are related by a known linear transformation. Pseudospectral methods with Gauss and Radau collocation satisfy the costate mapping theorem (covector mapping theorem), also called the costate mapping principle, and thus the costate time history can be reconstructed directly from the multipliers output by the solver\cite{bensonGaussPseudospectralTranscription2005,bensonDirectTrajectoryOptimization2006,gargUnifiedFrameworkNumerical2010,huntingtonAdvancementAnalysisGauss2007}. The two usages form a solution chain in the zero-initial-guess algorithm: first map the initial costates of the auxiliary problem from the pseudospectral discrete multipliers, and then transition along a homotopy path to the target problem\cite{zhangZeroInitialGuessAlgorithm2025}.

## Costate Mapping Between Coordinates and Orbital Elements

The first kind of mapping starts from variational calculus. Given a nonlinear transformation between two sets of state coordinates or two sets of orbital elements, substituting coordinates into the variational equations yields the linear transformation between the corresponding costates; the transformation matrix is the transpose of the Jacobian matrix of the state mapping, and the inverse mapping only requires taking the inverse of the Jacobian matrix and then transposing it. This relation holds pointwise along the entire reference trajectory, so one can either transform the costate time history to the other set of variables at each integration node, or map only the initial costates or boundary conditions and then solve the indirect two-point boundary value problem. It holds under the premise that the state mapping is smooth and locally invertible on the interval used; it cannot be applied directly when the mapping is singular or crosses domain boundaries.

Taheri, Arya, and Junkins applied this idea to indirect trajectory optimization, proposing a costate mapping framework based on variational methods. They explain that the Jacobian of a nonlinear mapping is a key part of costate vector mapping theory, use it to map costates between different coordinates and orbital elements, verify mapping accuracy, and then solve minimum-time and minimum-fuel spacecraft trajectory optimization problems. They also give new solutions to a class of problems such as planar, free-final-time, minimum-time orbital rendezvous maneuvers\cite{taheriCostateMappingIndirect2021}. In engineering, this amounts to allowing modeling and solving in coordinates that are physically intuitive or numerically well-conditioned, and returning to physical coordinates when boundary conditions must be imposed or optimality must be checked, avoiding giving up a more suitable coordinate description just to accommodate the numerical sensitivity of indirect methods.

## Costate Mapping from Discrete Multipliers to Continuous Costates

The second kind of mapping connects direct and indirect methods. Direct transcription converts the optimal control problem into a finite-dimensional nonlinear program, and upon convergence the solver provides node states, controls, and KKT multipliers simultaneously. The costate mapping theorem for pseudospectral methods states that under Gauss and Radau collocation, the KKT multipliers of the discrete nonlinear program converge to the costates of the continuous optimal control problem at the nodes through a known linear transformation. The transformation depends on the collocation nodes, the differentiation matrix, and the terminal time scaling; it is not simply treating the multipliers as costates unchanged\cite{bensonGaussPseudospectralTranscription2005,bensonDirectTrajectoryOptimization2006,huntingtonAdvancementAnalysisGauss2007,gargUnifiedFrameworkNumerical2010}. The Legendre-Gauss-Lobatto collocation case also requires handling endpoint weighting, while the mapping forms for Gauss and Radau collocation are more direct\cite{bensonDirectTrajectoryOptimization2006,gargUnifiedFrameworkNumerical2010}. Among several commonly used pseudospectral collocation schemes, Radau pseudospectral method satisfies the costate mapping principle\cite{zhangZeroInitialGuessAlgorithm2025}, so the multipliers given by the direct method can reconstruct costates on the same set of nodes.

This mapping has four direct engineering uses. First, it reconstructs the costate time history, obtaining node costates without analytically deriving Pontryagin's maximum principle. Second, it constructs switching functions and checks first-order optimality conditions, used to judge whether the direct solution satisfies the necessary conditions for the objective functional. Third, it uses whether the Hamiltonian is conserved along the trajectory for numerical accuracy verification. Fourth, it uses costates obtained by the pseudospectral method as initial values for indirect shooting or homotopy processes, forming a hybrid solution route connecting direct and indirect methods\cite{gargUnifiedFrameworkNumerical2010}. For details of pseudospectral discretization and the costate mapping theorem see [Pseudospectral Method](/en/glossary/dynamics/optimal-control/pseudospectral-method/), and for the discrete optimality conditions themselves see [Karush-Kuhn-Tucker Conditions](/en/glossary/dynamics/optimal-control/kkt-system/).

## Application in Cislunar Low-Thrust Trajectory Optimization

The zero-initial-guess algorithm proposed by Zhang, Zhang, and Zhang in 2025 uses the second kind of costate mapping as an initial-value source for indirect methods. The method first uses Radau pseudospectral method to transcribe a minimum-energy auxiliary problem into a nonlinear program and solve it, obtaining the optimal control law and process variables. Because Radau pseudospectral method satisfies the costate mapping principle, the Lagrange multipliers of the first-stage nonlinear program can map out the initial costates of the minimum-energy problem. Then a homotopy parameter with decreasing step size is constructed, and sequential quadratic programming gradually adjusts the cost function during shooting, transitioning the minimum-energy problem to a minimum-fuel problem, and finally the optimal fuel trajectory and optimal control law are obtained by forward integration\cite{zhangZeroInitialGuessAlgorithm2025}. The whole process does not require initial guesses for states, controls, or costates, while preserving the property that the indirect method satisfies Pontryagin's minimum principle along the path, and avoids the problem that pure direct methods may give suboptimal solutions.

The paper applies the method to cislunar low-thrust rendezvous problems, solving minimum-time and minimum-fuel rendezvous trajectories for three scenarios: the L1 neighborhood, the L2 neighborhood, and the near-rectilinear halo orbit (NRHO) south of L2. It reports that in the minimum-fuel scenario the fuel consumption can be reduced by 42.36% to 84.62% compared with traditional two-impulse maneuvers\cite{zhangZeroInitialGuessAlgorithm2025}. Compared with existing routes, the costate mapping method of Taheri et al. relies on high-quality initial solutions of the nonlinear program, and homotopy methods lack a stable intermediate auxiliary problem for iteration; the zero-initial-guess algorithm uses the minimum-energy problem to connect NLP-based costate mapping with the homotopy process\cite{zhangZeroInitialGuessAlgorithm2025}. For numerical details of homotopy and shooting see [Homotopy Method](/en/glossary/dynamics/numerical-methods/homotopy-method/) and [Indirect Methods](/en/glossary/dynamics/optimal-control/indirect-methods/).

## Distinction from Adjacent Concepts

- [Costate Variables](/en/glossary/dynamics/optimal-control/co-state-variables/) are the objects processed by the mapping itself. Costate mapping describes the transformation relation between two sets of costates, or between multipliers and costates, and does not change the meaning of costates as dual variables representing the sensitivity of the objective functional to the state.
- [Adjoint-Control Transformation](/en/glossary/dynamics/optimal-control/adjoint-control-transformation/) and [Mapped Adjoint Control Transformation](/en/glossary/fundamentals/mact/) parameterize initial costates into physically meaningful control parameters such as thrust direction angles, or regularize costates in control parameter space, with the goal of widening the initial-value convergence domain of indirect methods\cite{jawaharlalayyanathanMappedAdjointControl2022}. The design variables they transform are initial costate guesses; they do not perform costate conversion between two sets of coordinates, nor do they map discrete nonlinear program multipliers to continuous costates.
- [Karush-Kuhn-Tucker Conditions](/en/glossary/dynamics/optimal-control/kkt-system/) are optimality conditions for finite-dimensional nonlinear programs. The costate mapping theorem states the correspondence between their multipliers under pseudospectral discretization and the costates of the continuous optimal control problem; the two are objects at different levels.
- [Direct Method](/en/glossary/dynamics/optimal-control/direct-methods/) solves discrete nonlinear programs, while [Indirect Methods](/en/glossary/dynamics/optimal-control/indirect-methods/) solve two-point boundary value problems derived from the maximum principle. Costate mapping sits at the interface of the two classes of methods; it can convert the output of direct methods into costates usable by indirect methods, and can also transform indirect method problems into coordinates more suitable for numerical solution.

## Related Concepts

- [Costate Variables and Adjoint Equations](/en/glossary/dynamics/optimal-control/co-state-variables/)
- [Karush-Kuhn-Tucker Conditions](/en/glossary/dynamics/optimal-control/kkt-system/)
- [Pseudospectral Method](/en/glossary/dynamics/optimal-control/pseudospectral-method/)
- [Direct Method](/en/glossary/dynamics/optimal-control/direct-methods/)
- [Indirect Methods](/en/glossary/dynamics/optimal-control/indirect-methods/)
- [Adjoint-Control Transformation](/en/glossary/dynamics/optimal-control/adjoint-control-transformation/)
- [Mapped Adjoint Control Transformation](/en/glossary/fundamentals/mact/)

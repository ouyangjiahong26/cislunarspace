---
title: Karush-Kuhn-Tucker Conditions
description: First-order necessary conditions for constrained nonlinear programming. The four sets of conditions—stationarity, primal feasibility, dual feasibility, and complementary slackness—form a system of equations solved together with the decision variables and multipliers; the nonlinear program transcribed by direct trajectory optimization is ultimately solved as this system of equations by the solver.
keywords: Karush-Kuhn-Tucker conditions, Karush-Kuhn-Tucker Conditions, KKT conditions, KKT system, KKT multiplier, first-order necessary conditions, constrained nonlinear programming, complementary slackness, dual feasibility, stationarity, constraint qualification, direct method, nonlinear programming, NLP, costate mapping
aliases:
  - Karush-Kuhn-Tucker Conditions
  - Karush-Kuhn-Tucker conditions
  - KKT Conditions
  - KKT conditions
  - KKT system
  - KKT System
author: 天疆说
date: 2026-12-12
lastUpdated: 2026-12-19
wechatShare:
  title: Karush-Kuhn-Tucker Conditions
  desc: First-order necessary conditions for constrained nonlinear programming, the object solved by direct trajectory optimization.
  image: /logo.png
og:
  title: Karush-Kuhn-Tucker Conditions Explained | Term Definition
  description: First-order necessary conditions for constrained nonlinear programming; after the four sets of conditions are combined into a system of equations, the decision variables and multipliers are solved together, which is exactly the system solved by the nonlinear program transcribed by direct trajectory optimization.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Karush-Kuhn-Tucker Conditions Explained | Term Definition
  description: First-order necessary conditions for constrained nonlinear programming, the object solved by direct trajectory optimization.
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/kkt-system/
related:
  - ref: dynamics/optimal-control/constrained-nonlinear-optimization
    relation: broader
  - ref: dynamics/foundations/stationarity-condition
    relation: related
  - ref: dynamics/optimal-control/direct-methods
    relation: related
  - ref: dynamics/optimal-control/pseudospectral-method
    relation: related
  - ref: dynamics/optimal-control/pontryagins-maximum-principle
    relation: related
  - ref: dynamics/optimal-control/lagrange-relaxation
    relation: related
  - ref: dynamics/optimal-control/costate-mapping
    relation: related
---

# Karush-Kuhn-Tucker Conditions

## Definition

The Karush-Kuhn-Tucker conditions (Karush-Kuhn-Tucker Conditions, hereinafter KKT conditions) are first-order necessary conditions for constrained nonlinear programming, named after Karush, Kuhn, and Tucker. Consider the problem

$$
\min_{\boldsymbol{x}} f(\boldsymbol{x}) \quad \text{s.t.} \quad g_i(\boldsymbol{x}) \le 0,\ i=1,\dots,m, \qquad h_j(\boldsymbol{x}) = 0,\ j=1,\dots,p,
$$

Construct the Lagrangian $L(\boldsymbol{x},\boldsymbol{\mu},\boldsymbol{\lambda}) = f(\boldsymbol{x}) + \sum_{i=1}^{m}\mu_i g_i(\boldsymbol{x}) + \sum_{j=1}^{p}\lambda_j h_j(\boldsymbol{x})$. If $\boldsymbol{x}^{*}$ is a local optimal solution and some constraint qualification holds at that point, then there exist multipliers $\boldsymbol{\mu}^{*}$ and $\boldsymbol{\lambda}^{*}$ such that the four sets of conditions hold simultaneously: stationarity $\nabla_{\boldsymbol{x}} L = \boldsymbol{0}$, primal feasibility $g_i(\boldsymbol{x}^{*}) \le 0$ and $h_j(\boldsymbol{x}^{*}) = 0$, dual feasibility $\mu_i^{*} \ge 0$, and complementary slackness $\mu_i^{*} g_i(\boldsymbol{x}^{*}) = 0$\cite{bettsPracticalMethodsOptimal2010}.

Writing these four sets of conditions together with the multipliers as unknowns into a system of simultaneous equations is what the literature calls the KKT system (KKT system). Its unknowns are the decision variables and multipliers; the equations consist of the gradient equations from stationarity, the multiplier nonnegativity conditions, and the complementary slackness conditions, and the size grows with the number of variables and constraints. Solving a constrained optimization problem numerically means finding the solution of this nonlinear system of equations and then checking whether the resulting point is a local optimum\cite{bettsPracticalMethodsOptimal2010,gillSNOPTSQPAlgorithm2002}.

## Meaning of the Four Sets of Conditions

Stationarity requires the partial derivative of the Lagrangian with respect to each decision variable to be zero; it cancels the gradient of the objective function against the weighted sum of constraint gradients. Primal feasibility only requires the candidate point to satisfy the original equality and inequality constraints. Dual feasibility requires multipliers of inequality constraints to be nonnegative, while multipliers of equality constraints are unrestricted in sign. Complementary slackness requires that in each pair of an inequality multiplier and its constraint value, at least one is zero; only active constraints ($g_i = 0$) may have a positive multiplier, and inactive constraints must have zero multiplier.

Necessity depends on constraint qualification. The commonly used one is the linear independence constraint qualification, meaning the gradients of the active constraints at the optimum are linearly independent, in which case the multipliers are unique. When the constraint qualification fails, multipliers may not exist and KKT conditions fail at the optimum, so weaker alternative qualifications appear in the literature. Conversely, if the objective function and inequality constraints are convex and equality constraints are affine, KKT conditions also become sufficient conditions for global optimality. On general nonconvex problems KKT conditions are only first-order necessary; determining a local minimum also requires the second-order sufficient conditions.

## Relation to First-Order Necessary Conditions of Optimal Control

Direct methods discretely transcribe the optimal control problem into a finite-dimensional nonlinear program, whose decision variables are the states and controls at nodes and whose constraints are dynamics equalities and boundary conditions; the solver solves exactly the KKT system of this nonlinear program\cite{hullConversionOptimalControl1997,bettsSurveyNumericalMethods1998}. Equality constraint multipliers correspond to the costates of the continuous problem, inequality constraint multipliers correspond to path constraints and thrust upper and lower bounds, and complementary slackness describes whether the thrust lies on a bound.

Pseudospectral methods turn this correspondence into a theorem. The costate mapping theorem for Gauss and Radau collocation states that the KKT multipliers of the discrete nonlinear program converge to the costates of the continuous optimal control problem under a known linear transformation, so the multipliers returned by the solver can be used directly to construct switching functions and verify optimality\cite{bensonGaussPseudospectralTranscription2005,bensonDirectTrajectoryOptimization2006,gargUnifiedFrameworkNumerical2010,huntingtonAdvancementAnalysisGauss2007}. The existing entries discussing this correspondence are [Pseudospectral Method](/en/glossary/dynamics/optimal-control/pseudospectral-method/) and [Direct Methods](/en/glossary/dynamics/optimal-control/direct-methods/).

Indirect methods start from the [Pontryagin Maximum Principle](/en/glossary/dynamics/optimal-control/pontryagins-maximum-principle/) and are structurally parallel to KKT conditions. The stationarity condition corresponds to the stationarity requirement with respect to controls in the maximum principle, and complementary slackness corresponds to the rule for switching functions on thrust bounds; the difference is that the former is written in a finite-dimensional parameter space and the latter in a continuous-time function space.

## Use in Numerical Solution

Sequential quadratic programming approximates the objective function quadratically and the constraints linearly at each step, solving a quadratic programming subproblem; its KKT matrix is assembled from the Hessian of the Lagrangian and the constraint Jacobian, and solving this matrix equation gives the search direction and multiplier estimates for the next step\cite{gillSNOPTSQPAlgorithm2002}. Interior-point methods convert inequality constraints into equalities through slack variables, add barrier terms to the complementary slackness term, and solve a perturbed KKT system at each iteration; as the perturbation parameter tends to zero, the solution converges to that of the original problem\cite{wrightInteriorpointRevolutionOptimization2004}.

The Jacobian matrix of the KKT system transcribed by direct collocation is highly sparse, and sparse linear algebra and sparse finite differences are key to handling thousands of nodes. Multipliers are provided together after convergence and can be used for sensitivity analysis, improving initial guesses, or identifying which constraints are active at the optimal solution.

## Terminology Clarification

- KKT conditions and KKT system: "conditions" refers to the four sets of criteria themselves, while "system" refers to the form in which the four sets of criteria and multipliers are written as simultaneous equations. The two are often mixed in the literature; when discussing solution algorithms, the latter is usually meant.
- [Stationarity Condition](/en/glossary/dynamics/foundations/stationarity-condition/): one of the four sets of conditions, in the optimal control context specifically the partial derivative of the Hamiltonian with respect to the control being zero. It is not a synonym for KKT conditions.
- Second-order conditions: KKT conditions only consider first-order information; determining a local minimum also requires the Hessian of the Lagrangian to be positive definite on the constraint tangent space.

## Related Concepts

- [Constrained Nonlinear Optimization](/en/glossary/dynamics/optimal-control/constrained-nonlinear-optimization/)
- [Direct Methods](/en/glossary/dynamics/optimal-control/direct-methods/)
- [Pseudospectral Method](/en/glossary/dynamics/optimal-control/pseudospectral-method/)
- [Stationarity Condition](/en/glossary/dynamics/foundations/stationarity-condition/)
- [Pontryagin's Maximum Principle](/en/glossary/dynamics/optimal-control/pontryagins-maximum-principle/)
- [Lagrange Relaxation](/en/glossary/dynamics/optimal-control/lagrange-relaxation/)
- [Costate Mapping](/en/glossary/dynamics/optimal-control/costate-mapping/)

---
title: Gravity Gradient Matrix
description: The partial derivative matrix of gravitational acceleration with respect to position, also called the gravity gradient tensor, is a basic tool in orbit perturbation linearization, state transition matrices, the primer vector equation, and relative motion analysis.
keywords: gravity gradient matrix, Gravity Gradient Matrix, gravity gradient tensor, Jacobian matrix, state transition matrix, orbit perturbation, linearization, primer vector
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-06
wechatShare:
  title: Gravity Gradient Matrix
  desc: The partial derivative matrix of gravitational acceleration with respect to position, a basic tool for orbit linearization analysis.
  image: /logo.png
og:
  title: Gravity Gradient Matrix Explained | Term Definition
  description: The partial derivative matrix of gravitational acceleration with respect to position, also called the gravity gradient tensor, is a basic tool in orbit perturbation linearization, state transition matrices, the primer vector equation, and relative motion analysis.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Gravity Gradient Matrix Explained | Term Definition
  description: The partial derivative matrix of gravitational acceleration with respect to position, also called the gravity gradient tensor, is a basic tool in orbit perturbation linearization, state transition matrices, the primer vector equation, and relative motion analysis.
  image: /logo.png
permalink: /en/glossary/fundamentals/gravity-gradient-matrix/
related:
  - ref: dynamics/relative-guidance-control/coupled-attitude-orbit-dynamics
    relation: related
---

# Gravity Gradient Matrix

## Definition

The gravity gradient matrix $\mathbf{G}(\mathbf{r})$ is the Jacobian matrix of gravitational acceleration $\mathbf{g}(\mathbf{r})$ with respect to the position vector $\mathbf{r}$:

$$\mathbf{G}(\mathbf{r}) = \frac{\partial \mathbf{g}}{\partial \mathbf{r}} = \nabla \otimes \nabla U(\mathbf{r})$$

where $U(\mathbf{r})$ is the gravitational potential. Because the gravitational potential is a scalar potential function, its Hessian matrix $\nabla^2 U$ is symmetric, so $\mathbf{G}$ is a $3 \times 3$ symmetric matrix\cite{canutoSpacecraftDynamicsControl2018}.

The gravity gradient matrix describes the spatial rate of change of the gravitational field: for the central gravitational field $\mathbf{g} = -\mu \, \mathbf{r}/r^3$, direct differentiation gives

$$\mathbf{G}_{\text{point}} = \frac{\mu}{r^3} \left( 3\,\hat{\mathbf{r}}\,\hat{\mathbf{r}}^{\!T} - \mathbf{I} \right)$$

where $\hat{\mathbf{r}} = \mathbf{r}/r$ and $\mathbf{I}$ is the identity matrix. Its trace is zero, i.e., $\text{tr}(\mathbf{G}) = 0$, which reflects $\nabla \cdot \mathbf{g} = 0$ (no mass sources outside) at the linearized level.

## Role in Linearized Dynamics

The state equation of orbital motion is generally written as

$$\dot{\mathbf{x}} = \begin{bmatrix} \mathbf{v} \\ \mathbf{g}(\mathbf{r}) + \mathbf{a}_{p}(\mathbf{r}, \mathbf{v}, t) \end{bmatrix}$$

Linearizing it about small perturbations with $\delta\mathbf{x} = \mathbf{x} - \mathbf{x}_0$ yields the variational equation

$$\delta\dot{\mathbf{x}} = \mathbf{A}(t)\,\delta\mathbf{x}, \qquad \mathbf{A}(t) = \begin{bmatrix} \mathbf{0} & \mathbf{I} \\ \mathbf{G}(\mathbf{r}_0(t)) + \displaystyle\frac{\partial \mathbf{a}_p}{\partial \mathbf{r}} & \displaystyle\frac{\partial \mathbf{a}_p}{\partial \mathbf{v}} \end{bmatrix}$$

The gravity gradient matrix $\mathbf{G}$ is the source of the position-position sub-block in the state transition matrix differential equation $\dot{\boldsymbol{\Phi}} = \mathbf{A}\,\boldsymbol{\Phi}$\cite{prussingPrimerVectorTheory2010}.

## Main Applications

### 1. State Transition Matrix and Error Propagation

The sensitivity of the orbital state to initial conditions is characterized by the state transition matrix $\boldsymbol{\Phi}(t, t_0)$, whose differential equation for $\mathbf{A}(t)$ contains $\mathbf{G}$. In high-fidelity orbit prediction, $\mathbf{G}$ must be computed accurately according to the current gravity potential model (including high-degree spherical harmonic terms); otherwise covariance propagation will exhibit systematic bias.

### 2. Primer Vector Equation

In optimal control and minimum-fuel transfers, the costate equation of the primer vector can be written as

$$\ddot{\boldsymbol{\lambda}} = -\mathbf{G}(\mathbf{r})\,\boldsymbol{\lambda}$$

where $\mathbf{G}$ is the gravity gradient matrix. The sign and value of this matrix directly determine the oscillatory/growth behavior of the costate solution\cite{prussingPrimerVectorTheory2010}.

### 3. Relative Motion and Orbit Maintenance

In close formation flying, rendezvous and docking, or orbit maintenance in cislunar space, the linearization coefficients of the relative motion equations depend on $\mathbf{G}$. For example, the $n^2$ term in the Hill/Clohessy-Wiltshire equations is contributed by the gravity gradient of a near-circular central gravitational field.

## Computation in Non-Spherical Gravity Fields

When the gravitational field contains high-degree spherical harmonic terms, each element of $\mathbf{G}$ is a second partial derivative of $U$:

$$G_{ij} = \frac{\partial^2 U}{\partial r_i \partial r_j}$$

In engineering implementations, the partial derivatives of $U$ with respect to spherical coordinates $(r, \phi, \lambda)$ are usually computed first, then transformed to Cartesian coordinates via the chain rule\cite{valladoFundamentalsAstrodynamicsApplications2022}. Since $U$ satisfies Laplace's equation $\nabla^2 U = 0$ (no mass sources outside), we have

$$\text{tr}(\mathbf{G}) = G_{xx} + G_{yy} + G_{zz} = 0$$

This invariance is often used as a self-check for the correctness of numerical differentiation.

## Related Concepts

- [Gravitational Potential](/en/glossary/fundamentals/gravitational-potential/)

- [Gravity Field Model](/en/glossary/fundamentals/gravity-field-model/)

- [State Transition Matrix](/en/glossary/fundamentals/stm/)

- [Primer Vector](/en/glossary/dynamics/foundations/primer-vector/)

- [J2 Perturbation](/en/glossary/dynamics/perturbation-models/non-spherical-gravity-perturbation/)

- [Coupled Attitude-Orbit Dynamics](/en/glossary/dynamics/relative-guidance-control/coupled-attitude-orbit-dynamics/)

## References

- Prussing, J. E. & Conway, B. A., 1993, *Orbital Mechanics*, Oxford University Press. Ch. 2: Application of the gravity gradient matrix to the state transition and primer vector equations.

- Battin, R. H., 1999, *An Introduction to the Mathematics and Methods of Astrodynamics*, AIAA. Ch. 10: Linearization derivation of the state transition matrix.

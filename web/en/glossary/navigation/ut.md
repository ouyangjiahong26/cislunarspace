---
title: Unscented Transformation (UT)
description: A deterministic sampling numerical transformation method for propagating the mean and covariance of a random variable through a nonlinear function, serving as the core theoretical basis of the unscented Kalman filter.
keywords: Unscented Transformation, UT, navigation, nonlinear estimation
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Unscented Transformation (UT)
  desc: A one-stop learning resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
permalink: /en/glossary/navigation/ut/
---

# Unscented Transformation (UT)

## Definition

The Unscented Transformation (UT) is a numerical calculation method that propagates the moment characteristics of a random variable's probability distribution through a deterministic sampling strategy. By carefully selecting a set of symmetrically distributed sigma sample points around the prior mean of the state and assigning them corresponding weights, it maps the sample points through the true nonlinear dynamics or measurement equations, then statistically reconstructs the mean and covariance matrix of the posterior probability distribution through weighted summation.

## Physical Mechanism and Engineering Value

In cislunar deep space exploration and nonlinear orbit estimation, system dynamics exhibit strong nonlinearity and strong gravitational perturbation coupling, and the unscented transformation offers significant theoretical and computational advantages:

1. High-order accuracy approximation: The traditional extended Kalman filter (EKF) truncates nonlinear terms using a first-order Taylor expansion, which is prone to filter divergence caused by truncation error in the strongly nonlinear cislunar multi-body gravitational field. The unscented transformation needs no neglect of higher-order terms; the posterior mean and covariance it computes are accurate to at least third order under Taylor series expansion (for Gaussian prior inputs).
2. Jacobian-free: The unscented transformation is based directly on the true nonlinear function mapping of deterministic sample points, completely eliminating the need for analytical or numerical partial derivatives (Jacobian matrices) of dynamical terms such as complex multi-body gravity models, high-order spherical harmonic coefficients, and solar radiation pressure, greatly reducing algorithm derivation difficulty and the risk of computational singularity.
3. Broad engineering applications: As the core operator of the unscented Kalman filter (UKF) and the Gaussian mixture filter (GMF), the unscented transformation is widely used in key engineering fields such as cislunar non-cooperative target search and tracking, autonomous navigation for lunar soft landing, relative state estimation for multi-spacecraft rendezvous and docking, and reachable domain uncertainty propagation \cite{liEfficientReachableDomain2025}.

## Related Concepts

- [Reference Orbit](/en/glossary/navigation/reference-orbit/)
- [Orbital Rendezvous](/en/glossary/navigation/orbital-rendezvous/)
- [GRAIL Gravity Field Model (GRGM660PRIM)](/en/glossary/observation/grgm660prim/)
- [General Mission Analysis Tool (GMAT)](/en/glossary/other/gmat/)

## References

- Julier S J, Uhlmann J K. Unscented filtering and nonlinear estimation. *Proceedings of the IEEE*, 2004, 92(3): 401-422.

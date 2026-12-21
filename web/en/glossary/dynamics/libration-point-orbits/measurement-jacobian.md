---
title: Measurement Jacobian
description: "A matrix describing the local sensitivity of measurements to system states, namely the partial derivative of the measurement function with respect to the state vector. In the observability Gramian P(x₀) = ∫₀ᵀ Φ'(t)H'(t)H(t)Φ(t)dt, H is the measurement Jacobian, which together with the fundamental matrix solution Φ determines each element of the Gramian."
keywords: Measurement Jacobian, orbital dynamics, orbit optimization, nonlinear dynamics
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Measurement Jacobian
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Measurement Jacobian Explained | Term Definition
  description: "A matrix describing the local sensitivity of measurements to system states, namely the partial derivative of the measurement function with respect to the state vector. In the observability Gramian P(x₀) = ∫₀ᵀ Φ'(t)H'(t)H(t)Φ(t)dt, H is the measurement Jacobian, which together with the fundamental matrix solution Φ determines each element of the Gramian."
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Measurement Jacobian Explained | Term Definition
  description: "A matrix describing the local sensitivity of measurements to system states, namely the partial derivative of the measurement function with respect to the state vector. In the observability Gramian P(x₀) = ∫₀ᵀ Φ'(t)H'(t)H(t)Φ(t)dt, H is the measurement Jacobian, which together with the fundamental matrix solution Φ determines each element of the Gramian."
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/measurement-jacobian/
---

# Measurement Jacobian

## Definition

The measurement Jacobian is the matrix of partial derivatives of the measurement function with respect to the state vector, describing the local sensitivity of the measurements to the system state. In the observability Gramian P(x₀) = ∫₀ᵀ Φ'(t)H'(t)H(t)Φ(t)dt, H is the measurement Jacobian, which together with the fundamental matrix solution Φ determines each element of the Gramian \cite{fowlerObservabilityMetricsSpacebased2023}.

## Physical Mechanism and Engineering Value

The Gramian accumulates measurement information over an interval onto the initial state: Φ maps a state perturbation at time t back to the initial epoch, and H'H gives the sensitivity of the measurement to that perturbation, so the eigenvalues of the Gramian show which initial state directions are observable and which are invisible. The form of H depends on the measurement type: angles-only measurements are sensitive to the direction of the state only, range and range-rate to the radial component only, and combining them is what makes the Gramian full rank. In an extended Kalman filter the same H projects the state covariance into measurement space and sets the gain and the update.

In space-based cislunar surveillance and cataloguing the observer-target geometry changes slowly, the rank and condition number of H vary greatly along a trajectory, and the Gramian singular values computed from H serve as metrics for sensor placement, constellation design, and track-arc selection, as well as for deciding whether a maneuver is detectable \cite{friedmanObservabilityEstimabilityAnalysis2020}. Numerically, H is obtained from analytic partials of the measurement model or by finite differences and is propagated with the state through the variational equations.

## Related Concepts

- Hill Sphere Radius
- [Pseudospectral Convex Optimization](/en/glossary/dynamics/optimal-control/pseudospectral-convex-optimization/)
- [Poincaré Map Representation](/en/glossary/dynamics/libration-point-orbits/poincare-section/)
- [Minimum Norm Targeting](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [State Jacobian Matrix](/en/glossary/dynamics/libration-point-orbits/state-jacobian-matrix/)
- [Variational Equations](/en/glossary/dynamics/numerical-methods/variational-equations/)

---
title: Measurement Jacobian
description: "A matrix describing the local sensitivity of measurements to system states, namely the partial derivative of the measurement function with respect to the state vector. In the observability Gramian P(x₀) = ∫₀ᵀ Φ'(t)H'(t)H(t)Φ(t)dt, H is the measurement Jacobian, which together with the fundamental matrix solution Φ determines each element of the Gramian."
keywords: Measurement Jacobian, orbital dynamics, orbit optimization, nonlinear dynamics
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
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

A matrix describing the local sensitivity of measurements to system states, namely the partial derivative of the measurement function with respect to the state vector. In the observability Gramian P(x₀) = ∫₀ᵀ Φ'(t)H'(t)H(t)Φ(t)dt, H is the measurement Jacobian, which together with the fundamental matrix solution Φ determines each element of the Gramian.

## Application Value

This matrix plays a key role in observability analysis and filter design\cite{fowlerObservabilityMetricsSpacebased2023}. In cataloging systems, this technique can improve the detection, tracking, and cataloging capability for space objects.

## Related Concepts

- Hill Sphere Radius
- [Pseudospectral Convex Optimization](/en/glossary/dynamics/optimal-control/pseudospectral-convex-optimization/)
- [Poincaré Map Representation](/en/glossary/dynamics/libration-point-orbits/poincare-section/)
- [Minimum Norm Targeting](/en/glossary/dynamics/numerical-methods/differential-correction/)

---
title: Unmodelled Acceleration
description: Acceleration perturbations not explicitly modelled in the dynamics model, such as the combined effect of solar radiation pressure and solar gravity. Treated as process noise in orbit determination to absorb the effects of model errors and unmodelled perturbations.
keywords: orbit, dynamics, control, stability
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Unmodelled Acceleration
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Unmodelled Acceleration Explained | Term Definition
  description: Acceleration perturbations not explicitly modelled in the dynamics model, such as the combined effect of solar radiation pressure and solar gravity. Treated as process noise in orbit determination to absorb the effects of model errors and unmodelled perturbations.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Unmodelled Acceleration Explained | Term Definition
  description: Acceleration perturbations not explicitly modelled in the dynamics model, such as the combined effect of solar radiation pressure and solar gravity. Treated as process noise in orbit determination to absorb the effects of model errors and unmodelled perturbations.
  image: /logo.png
permalink: /en/glossary/dynamics/perturbation-models/unmodelled-acceleration/
---

# Unmodelled Acceleration

## Definition

An unmodelled acceleration is an acceleration perturbation that the dynamics model does not represent explicitly, or the residue left when a perturbation such as solar radiation pressure or solar gravity is simplified or truncated. In orbit determination it is not estimated as a deterministic quantity but treated as process noise that absorbs model errors and unmodelled perturbations \cite{qiAnalysisAutonomousOrbit2023}.

## Physical Mechanism and Engineering Value

In orbit determination the state is propagated with the dynamics model, and any acceleration the model leaves out shows up as a growing bias between predicted and measured range or Doppler. Treating it as process noise adds a spectral density term to the predicted covariance at every filter cycle, which tells the filter not to trust the propagation fully and to lean on new observations. In batch least squares the equivalent is estimating empirical acceleration parameters. Too small a spectral density makes the filter overconfident and divergent, too large makes it follow noise and lose prediction accuracy, so adaptive process noise estimation has become a method in its own right \cite{staceyAdaptiveDynamicallyConstrained2020}.

Autonomous orbit determination in cislunar space relies on this treatment. With inter-satellite ranging as the only observation in near-Moon periodic orbits, uncertainty in area-to-mass ratio and attitude makes solar radiation pressure the main unmodelled source, followed by lunar gravity errors and truncated third-body gravity. They enter range residuals directly and distort long-arc solutions unless process noise is included \cite{qiAnalysisAutonomousOrbit2023}. The ratio of unmodelled acceleration to measurement accuracy sets how long a spacecraft can navigate on its own before an external measurement or maneuver must reset the error.

## Related Concepts

- [L4](/en/glossary/dynamics/foundations/l4/)
- In-Plane Component
- Hill's Equations
- [Jacobi Integral](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [Solar Radiation Pressure (SRP)](/en/glossary/dynamics/perturbation-models/srp/)
- [Reduced-Dynamic Orbit Determination](/en/glossary/navigation/reduced-dynamic-orbit-determination/)

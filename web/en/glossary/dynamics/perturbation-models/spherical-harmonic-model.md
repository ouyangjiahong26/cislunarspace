---
title: Spherical Harmonic Model
description: A gravity-field model expressed as a spherical-harmonic series, whose degree sets the spatial resolution, with high-degree lunar models used for low orbits and landing.
keywords: spherical harmonic model, Spherical Harmonic Model
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Spherical Harmonic Model
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Spherical Harmonic Model Explained | Term Definition
  description: A gravity-field model expressed as a spherical-harmonic series, whose degree sets the spatial resolution, with high-degree lunar models used for low orbits and landing.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Spherical Harmonic Model Explained | Term Definition
  description: A gravity-field model expressed as a spherical-harmonic series, whose degree sets the spatial resolution, with high-degree lunar models used for low orbits and landing.
  image: /logo.png
permalink: /en/glossary/dynamics/perturbation-models/spherical-harmonic-model/
---

## Definition

A spherical-harmonic model expands a body's gravitational potential as $U=\dfrac{GM}{r}\sum_{n=0}^{\infty}\sum_{m=0}^{n}\left(\dfrac{R}{r}\right)^n P_{nm}(\sin\phi)\left[C_{nm}\cos m\lambda+S_{nm}\sin m\lambda\right]$, where $R$ is the reference radius, $C_{nm}$ and $S_{nm}$ are normalized coefficients, and $P_{nm}$ are associated Legendre functions. The coefficients are inverted from satellite tracking data; lunar gravity models such as GL0660B and GRGM1200A are expanded to degree 660 and 1200 respectively \cite{valladoFundamentalsAstrodynamicsApplications2022}.

## Physical Mechanism and Engineering Value

Degree $n$ corresponds to a spatial half-wavelength $\pi R/n$, so higher degree means finer resolution and requires more tracking data. Lunar mascons produce significant gravity anomalies at low degrees, and low lunar orbits drift in eccentricity and perilune within days, so orbit design must assess lifetime with a high-degree model. Descent and ascent guidance also compute gravitational acceleration from such models. High-degree evaluation is expensive, and onboard implementations use truncated models or lookup tables. Coefficient uncertainty is a leading orbit-determination error source, especially in sparsely tracked regions such as the South Pole-Aitken Basin.

## Related Concepts

- [Flight-Path Angle γ](/en/glossary/dynamics/foundations/flight-path-angle/)
- Ephemeris Model
- [Artificial Libration Point](/en/glossary/dynamics/libration-point-orbits/artificial-libration-point/)
- Recursive Forgetting Factor Estimation
- [Perturbation and Force Models](/en/glossary/dynamics/perturbation-models/)
- [Gravity Field Model](/en/glossary/fundamentals/gravity-field-model/)
- [Astronomical Observation](/en/glossary/observation/)

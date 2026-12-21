---
title: Spherical Harmonic Gravity
description: A model representing the true Earth gravitational potential by spherical harmonic expansion, accounting for Earth's nonspherical gravitational effects. The expansion coefficients include zonal harmonic coefficients (Jl) and sectoral harmonic coefficients (Clm, Slm), used for high-accuracy orbit computation.
keywords: spherical harmonic gravity, Spherical Harmonic Gravity, orbital mechanics, attitude control, relative motion
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Spherical Harmonic Gravity
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Spherical Harmonic Gravity Explained | Term Definition
  description: A model representing the true Earth gravitational potential by spherical harmonic expansion, accounting for Earth's nonspherical gravitational effects. The expansion coefficients include zonal harmonic coefficients (Jl) and sectoral harmonic coefficients (Clm, Slm), used for high-accuracy orbit computation.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Spherical Harmonic Gravity Explained | Term Definition
  description: A model representing the true Earth gravitational potential by spherical harmonic expansion, accounting for Earth's nonspherical gravitational effects. The expansion coefficients include zonal harmonic coefficients (Jl) and sectoral harmonic coefficients (Clm, Slm), used for high-accuracy orbit computation.
  image: /logo.png
permalink: /en/glossary/dynamics/perturbation-models/spherical-harmonic-gravity/
---

# Spherical Harmonic Gravity

## Definition

Spherical harmonic gravity is a model that represents the true gravitational potential of a body as a spherical harmonic expansion, accounting for the body's nonspherical gravity. The coefficients are ordered by degree and order: zonal coefficients that are independent of longitude (such as J2 and J3), and tesseral and sectoral coefficients that vary with longitude (Clm and Slm). It is used for high-accuracy orbit computation \cite{valladoFundamentalsAstrodynamicsApplications2022}.

## Physical Mechanism and Engineering Value

The expansion writes the potential as a central term plus a series of degree and order terms, each made of a normalized coefficient, an associated Legendre function, and a negative power of the distance from the body's center. The higher the degree, the faster the term decays. The gravity acceleration is the gradient of the potential, computed numerically by recurrences such as Pines' recurrence, which avoids the overflow and truncation error of evaluating high-degree Legendre functions directly \cite{martinGpgpuImplementationPines2021}. The truncation degree follows orbit altitude: low orbits need a high-degree field, while far from the body the low-degree terms suffice. Truncating too low introduces model error, keeping too many terms wastes computation.

In cislunar space spherical harmonic gravity is used in three places. Earth's nonspherical potential is one of the main perturbations on high-altitude spacecraft and Earth-Moon transfers, and its J2 term drives the long-term evolution of low Earth orbits. Lunar gravity is given by high-degree models from missions such as Gravity Recovery and Interior Laboratory (GRAIL), on which low lunar orbit stability, landing navigation, and lunar satellite orbit determination depend. In the force model for orbit determination the truncation degree must match the observation accuracy, or high-degree errors leak into the solved state. The potentials of Earth and Moon are often written in the same spherical harmonic form while the Sun is treated as a point mass so that one numerical integration can handle them together \cite{valladoFundamentalsAstrodynamicsApplications2022}.

## Related Concepts

- Retrograde Motion
- [Absolute Phase Bias](/en/glossary/dynamics/libration-point-orbits/phase-deviation/)
- Relative Attitude Quaternion
- Radial-Tangential-Normal Coordinate System (RTN)
- [Zonal Harmonic](/en/glossary/dynamics/perturbation-models/zonal-harmonic/)
- [Spherical Harmonics](/en/glossary/dynamics/perturbation-models/spherical-harmonics/)
- [Non-Spherical Gravity Perturbation](/en/glossary/dynamics/perturbation-models/non-spherical-gravity-perturbation/)
- [GRGM1200A Lunar Gravity Field Model](/en/glossary/observation/grgm1200a/)

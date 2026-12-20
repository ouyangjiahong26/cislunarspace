---
title: Augmented State Vector
description: Combines the state, costate, and performance index into a single vector z = [x^T, lambda^T, J]^T, reducing the dynamics of an optimal control problem to a single system of equations. Establishing variational equations for this augmented system allows the STM and STT to simultaneously describe the sensitivities of the state, costate, and energy cost to initial perturbations. Physical parameters such as eccentricity can further be added to the augmented vector as state variables with zero time derivative.
keywords: augmented state vector, Augmented State Vector, orbital mechanics, numerical methods, fundamentals
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Augmented State Vector
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Augmented State Vector Explained | Term Definition
  description: Combines the state, costate, and performance index into a single vector z = [x^T, lambda^T, J]^T, reducing the dynamics of an optimal control problem to a single system of equations. Establishing variational equations for this augmented system allows the STM and STT to simultaneously describe the sensitivities of the state, costate, and energy cost to initial perturbations. Physical parameters such as eccentricity can further be added to the augmented vector as state variables with zero time derivative.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Augmented State Vector Explained | Term Definition
  description: Combines the state, costate, and performance index into a single vector z = [x^T, lambda^T, J]^T, reducing the dynamics of an optimal control problem to a single system of equations. Establishing variational equations for this augmented system allows the STM and STT to simultaneously describe the sensitivities of the state, costate, and energy cost to initial perturbations. Physical parameters such as eccentricity can further be added to the augmented vector as state variables with zero time derivative.
  image: /logo.png
permalink: /en/glossary/fundamentals/augmented-state-vector/
---

# Augmented State Vector

## Definition

Combines the state, costate, and performance index into a single vector z = [x^T, lambda^T, J]^T, reducing the dynamics of an optimal control problem to a single system of equations. Establishing variational equations for this augmented system allows the STM and STT to simultaneously describe the sensitivities of the state, costate, and energy cost to initial perturbations\cite{jacksonkulikStateTransitionTensors2023}. Physical parameters such as eccentricity can further be added to the augmented vector as state variables with zero time derivative.

## Application Value

The augmented state vector is a fundamental theory and method in cislunar space research. In practical applications, this concept provides theoretical support for orbit design, navigation computation, and dynamical analysis, and is a prerequisite for understanding more complex space mission problems.

## Related Concepts

- Newton's Law of Gravitation
- Trigonometric Series
- Three Launch Elements
- [Pseudo-Potential](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)

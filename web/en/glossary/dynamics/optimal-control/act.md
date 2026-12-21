---
title: Adjoint Control Transformation (ACT)
description: A transformation method that maps sensitive condition variables to physically realizable parameters, used to reduce the difficulty of initial guesses when solving two-point boundary value problems with indirect methods.
keywords: adjoint control transformation, Adjoint Control Transformation, ACT, ACT, cislunar space, cislunar
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Adjoint Control Transformation (ACT)
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Adjoint Control Transformation (ACT) Explained | Term Definition
  description: A transformation method that maps sensitive condition variables to physically realizable parameters, used to reduce the difficulty of initial guesses when solving two-point boundary value problems with indirect methods.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Adjoint Control Transformation (ACT) Explained | Term Definition
  description: A transformation method that maps sensitive condition variables to physically realizable parameters, used to reduce the difficulty of initial guesses when solving two-point boundary value problems with indirect methods.
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/act/
---

# Adjoint Control Transformation (ACT)

## Definition

The Adjoint Control Transformation (ACT) is a variable transformation commonly used in indirect methods. It replaces the initial costate vector with quantities that have physical meaning, such as the propellant fraction, the thrust pointing angle, or the thrust direction vector, so that the unknowns of the optimal control problem become parameters that can be estimated directly. This reduces the difficulty of initial guesses when solving the two-point boundary value problem \cite{ozimekLowthrustTransfersEarthmoon2010}.

## Physical Mechanism and Engineering Value

An indirect method writes the optimal thrust direction as a function of the costate through Pontryagin's maximum principle, integrates the coupled state and costate equations, and uses shooting to adjust the unknown initial costate until the terminal conditions are met. The difficulty is that the costate has no physical units, its range changes drastically with the problem and the normalization, and a random guess almost always leads to integration blow-up. ACT reverses the question: which initial costate corresponds to a given initial mass, initial thrust angle, or initial thrust direction. These physical quantities become the iteration variables and the costate is computed analytically from them. Their feasible ranges are known, and the iteration can be checked for physical plausibility as it proceeds.

Low-thrust transfers in the Earth-Moon system last for months and the switching times are extremely sensitive to the initial guess, so ACT is combined with homotopy: an easier energy-optimal problem is solved first, then the problem is moved gradually toward the fuel-optimal one, with each step initialized from the previous solution. The limitation is that the transformation has a closed form only when the thrust magnitude is constant or of a specific form along optimal arcs. Time-varying thrust bounds or multiple constraint types require a mapped form or a numerical solution.

## Related Concepts

- [Indirect Methods](/en/glossary/dynamics/optimal-control/indirect-methods/)
- [Indirect Shooting](/en/glossary/dynamics/optimal-control/indirect-shooting/)
- [Costate Variables and Adjoint Equations](/en/glossary/dynamics/optimal-control/co-state-variables/)
- [Adjoint-Control Transformation](/en/glossary/dynamics/optimal-control/adjoint-control-transformation/)
- Libration Point Orbit
- State Transition Matrix
- [Gauss Pseudospectral Method](/en/glossary/dynamics/optimal-control/pseudospectral-method/)

---
title: Parabolic Region
description: 'The region of the initial costate trajectory where S≤1, corresponding to low-thrust transfers of less than about a quarter revolution, which can be approximately solved analytically under zero-gravity conditions.'
keywords: parabolic region, Parabolic Region, orbital dynamics, orbital optimization, nonlinear dynamics
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Parabolic Region
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Parabolic Region Explained | Term Definition
  description: 'The region of the initial costate trajectory where S≤1, corresponding to low-thrust transfers of less than about a quarter revolution, which can be approximately solved analytically under zero-gravity conditions.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Parabolic Region Explained | Term Definition
  description: 'The region of the initial costate trajectory where S≤1, corresponding to low-thrust transfers of less than about a quarter revolution, which can be approximately solved analytically under zero-gravity conditions.'
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/parabolic-region/
---

# Parabolic Region

## Definition

The parabolic region is the region of the initial costate trajectory where the parameter S is at most 1, corresponding to low-thrust transfers shorter than about a quarter revolution. The thrust arc is short and gravity changes the direction little, so the motion can be solved analytically under the zero-gravity approximation as uniformly accelerated motion \cite{thorneOptimalContinuousthrustOrbit1996}.

## Physical Mechanism and Engineering Value

Indirect low-thrust methods need an initial costate vector with no intuitive physical meaning, and convergence is very sensitive to the guess. Thorne's approximation neglects the gravity terms on the premise of a short thrust arc, reduces the state and costate equations to a linear system with constant coefficients, integrates it analytically, writes the terminal constraints as functions of the initial costates, and solves for the approximate initial values. By the size of the parameter S the solutions fall into three classes. With S at most 1 the arc is shorter than about a quarter revolution and the path is close to a parabola under zero gravity, S between 1 and 12 gives elliptical arcs of one to several revolutions, and S above 12 gives multi-revolution spiral transfers.

In engineering the analytical initial values in the parabolic region serve directly as starting points for numerical optimization, for short arcs departing low Earth orbit in cislunar transfers, for midcourse corrections near the Moon, and for first assessments of low-thrust orbit insertion. Being closed form, they let early design sweep thrust acceleration and flight time quickly and seed direct or indirect methods. The zero-gravity approximation holds only for short arcs and large thrust acceleration, the error grows rapidly beyond a quarter revolution, and the elliptic or spiral region approximations take over. The approximate solution generally meets only part of the terminal conditions, and the remaining deviations are corrected numerically \cite{yangFastHomotopyMethod2019}.

## Related Concepts

- [Elliptic Region](/en/glossary/dynamics/foundations/elliptic-region/)
- [Spiral Region](/en/glossary/dynamics/foundations/spiral-region/)
- [Initial Guess](/en/glossary/dynamics/foundations/initial-guess/)
- [Primer Vector](/en/glossary/dynamics/foundations/primer-vector/)
- [Indirect Methods](/en/glossary/dynamics/optimal-control/indirect-methods/)
- [Flight-Path Angle γ](/en/glossary/dynamics/foundations/flight-path-angle/)
- Hill Sphere Radius
- [Pseudospectral Convex Optimization](/en/glossary/dynamics/optimal-control/pseudospectral-convex-optimization/)
- [Poincaré Section / Surface of Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/)
- [Differential Correction and Shooting Method](/en/glossary/dynamics/numerical-methods/differential-correction/)

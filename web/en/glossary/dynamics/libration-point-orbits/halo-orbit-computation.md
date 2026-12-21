---
title: Halo Orbit Computation
description: The three-step procedure for computing halo orbits, with a Richardson third-order analytical initial guess, differential correction in the circular restricted three-body problem, and correction to the ephemeris model.
keywords: Halo Orbit Computation, halo orbit computation, three-body problem, dynamical bifurcation, orbital mechanics
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Halo Orbit Computation
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Halo Orbit Computation Explained | Term Definition
  description: The three-step procedure for computing halo orbits, with a Richardson third-order analytical initial guess, differential correction in the circular restricted three-body problem, and correction to the ephemeris model.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Halo Orbit Computation Explained | Term Definition
  description: The three-step procedure for computing halo orbits, with a Richardson third-order analytical initial guess, differential correction in the circular restricted three-body problem, and correction to the ephemeris model.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/halo-orbit-computation/
---

## Definition

Halo orbit computation is the process of obtaining three-dimensional periodic orbits near a libration point in three steps: an analytical initial guess, numerical correction, and ephemeris correction. The analytical guess is the Richardson third-order expansion, which expands the equations of motion about the libration point to third order and removes secular terms, yielding a periodic solution parameterized by in-plane amplitude, out-of-plane amplitude, and frequency \cite{richardsonAnalyticConstructionPeriodic1980a}. Numerical correction uses differential correction or multiple shooting to converge the guess to a strictly periodic orbit in the circular restricted three-body problem \cite{howell1987numerical}. Ephemeris correction then transitions the periodic orbit to a model with Earth, Moon, and Sun gravity and non-spherical potentials, giving a quasi-periodic orbit \cite{rossDynamicalSystemsThreebody2022}.

## Physical Mechanism and Engineering Value

The analytical solution is accurate only for small amplitudes; once the out-of-plane amplitude grows, numerical correction is mandatory. Correction constraints usually impose position continuity over one period and zero normal-plane velocity, with three initial-state components as free variables and partial derivatives from the monodromy matrix. In the ephemeris model periodicity is broken, and the corrected orbit still drifts slightly over one period, which station-keeping removes. The output is a parameter table for the orbit family: given an out-of-plane amplitude one looks up an initial state for manifold computation in transfer design and for station-keeping references.

## Related Concepts

- Minimum Norm Solution
- Rigid Body Dynamics
- [Variable-Size Design Space (VSDS)](/en/glossary/fundamentals/variable-size-design-space/)
- Analytical Gradient
- [Richardson Third-Order Analytical Solution](/en/glossary/dynamics/foundations/richardson-third-order-analytical-solution/)
- [Differential Correction and Shooting Method](/en/glossary/dynamics/numerical-methods/differential-correction/)
- [Halo Orbit](/en/glossary/orbits/halo-orbit/)

---
title: Lie Transformation
description: A canonical transformation method in Hamiltonian systems that transforms the original Hamiltonian into a simpler form by constructing a generating function G. The paper uses this method to decouple the hyperbolic and center directions.
keywords: Lie transformation, Lie Transformation, orbit design, optimal control, dynamical modeling, impulsive maneuver
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Lie Transformation
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Lie Transformation Explained | Term Definition
  description: A canonical transformation method in Hamiltonian systems that transforms the original Hamiltonian into a simpler form by constructing a generating function G. The paper uses this method to decouple the hyperbolic and center directions.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Lie Transformation Explained | Term Definition
  description: A canonical transformation method in Hamiltonian systems that transforms the original Hamiltonian into a simpler form by constructing a generating function G. The paper uses this method to decouple the hyperbolic and center directions.
  image: /logo.png
permalink: /en/glossary/dynamics/relative-guidance-control/lie-transformation/
---

# Lie Transformation

## Definition

The Lie Transformation is a canonical transformation method in Hamiltonian systems. It is built around a generating function G and reduces the original Hamiltonian to a simpler normal form by solving the homological equation order by order, while giving explicit relations between the old and new coordinates \cite{gomezDynamicsMissionDesign2001f}. In Earth-Moon libration point studies the method has been used to decouple the hyperbolic and center directions of the Hamiltonian \cite{qiaoOrbitalParameterCharacterization2025}.

## Physical Mechanism and Engineering Value

When the Hamiltonian near a libration point is expanded in the deviation, the quadratic terms describe the linearized hyperbolic and center modes and the higher-order terms couple all directions. A Lie transformation writes the coordinates as an identity plus higher-order corrections derived from the generating function and requires the transformed Hamiltonian to take a prescribed simplified form at each order. This yields, order by order, a linear partial differential equation for the generating function, the homological equation. Once the generating functions are known, the hyperbolic and center parts separate in the transformed Hamiltonian, and the center part becomes a function of the actions alone, from which families of periodic and quasi-periodic orbits can be integrated in closed form.

There are two uses in cislunar space: the analytic construction of periodic, Lissajous, and halo orbit families near the libration points, giving semi-analytic expressions parameterized by amplitude that describe the geometry, period, and stability of the orbits as functions of amplitude without differential correction of each orbit. The analytic asymptotic expansion of the invariant manifolds, which supplies initial guesses for manifold patching in low-energy transfer design. The price is that the expansion converges only for small amplitudes near the libration point, higher orders converge slowly at large amplitudes, and in a real ephemeris there is no strict libration point, so the transformed result only serves as an initial guess for numerical correction.

## Related Concepts

- [Adjoint-Control Transformation](/en/glossary/dynamics/optimal-control/adjoint-control-transformation/)
- [Lyapunov Orbit](/en/glossary/orbits/lyapunov-orbit/)
- [Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- State Transition Matrix

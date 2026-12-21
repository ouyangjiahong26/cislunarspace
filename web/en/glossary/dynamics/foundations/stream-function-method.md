---
title: Stream Function Method
description: A numerical method that continuously traces a periodic orbit family by adjusting the Jacobi constant. Taking the Jacobi constant as a continuation parameter, it computes the family of periodic orbits point by point to obtain distant retrograde orbits corresponding to different orbital parameters (such as resonance ratio).
keywords: stream function method, Stream Function Method, orbital dynamics, many-body problem, perturbation
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Stream Function Method
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Stream Function Method Explained | Term Definition
  description: A numerical method that continuously traces a periodic orbit family by adjusting the Jacobi constant. Taking the Jacobi constant as a continuation parameter, it computes the family of periodic orbits point by point to obtain distant retrograde orbits corresponding to different orbital parameters (such as resonance ratio).
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Stream Function Method Explained | Term Definition
  description: A numerical method that continuously traces a periodic orbit family by adjusting the Jacobi constant. Taking the Jacobi constant as a continuation parameter, it computes the family of periodic orbits point by point to obtain distant retrograde orbits corresponding to different orbital parameters (such as resonance ratio).
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/stream-function-method/
---

# Stream Function Method

## Definition

The stream function method is a numerical method that traces a periodic orbit family continuously by adjusting the Jacobi constant. Taking the Jacobi constant as the continuation parameter, it starts from a known periodic orbit and computes orbits of the same family at different energies point by point, yielding distant retrograde orbits for different orbital parameters such as the resonance ratio.

## Physical Mechanism and Engineering Value

In the circular restricted three-body problem the Jacobi constant is conserved, and once it is fixed the periodic orbit constraints reduce to finding an initial state on a section that satisfies the perpendicular-crossing condition. The stream function method writes this condition as the zero of a scalar function on the x axis, finds the periodic orbit at that Jacobi constant by one-dimensional root finding, and then changes the constant and repeats, so the family is generated point by point in order of energy. Using the Jacobi constant keeps the energy under direct control, fixes the energy step between neighboring orbits, and makes the changes of bifurcations and stability with energy easy to read.

The distant retrograde orbit family spans a wide energy range in the Earth-Moon system. Its low-energy end lies close to the Moon, its high-energy end reaches beyond the lunar sphere of influence, and orbits at different positions correspond to different Earth-Moon resonance ratios, which makes them candidates for low-energy capture, lunar navigation constellations, and long-term parking orbits \cite{chenDistantRetrogradeOrbits2022}. The stream function method delivers the picture of the whole family and locates period-multiplying bifurcations and bifurcations with Lyapunov orbits. The limits are that near a bifurcation the zeros are nonunique or degenerate and the parameter or constraints must change, and that ephemeris models have no Jacobi constant and need another energy index.

## Related Concepts

- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)
- [Flow Function Construction Method](/en/glossary/dynamics/foundations/flow-function-construction-method/)
- [Null Vector](/en/glossary/dynamics/foundations/null-vector/)
- [Characteristic Multiplier](/en/glossary/dynamics/foundations/characteristic-multiplier/)
- [Resonant Orbit Family](/en/glossary/orbits/resonant-orbit-family/)
- [Jacobi Integral / Jacobi Constant](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- Stable Eigenvector

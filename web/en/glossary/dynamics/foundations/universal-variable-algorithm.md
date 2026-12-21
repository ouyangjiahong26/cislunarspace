---
title: Universal Variable Algorithm
description: An algorithm that uses universal variables and Stumpff functions to propagate and solve Lambert's problem for all three conic types with one set of formulas.
keywords: Universal Variable Algorithm, three-body problem, dynamical bifurcation, orbital mechanics, universal variable algorithm
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Universal Variable Algorithm
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Universal Variable Algorithm Explained | Term Definition
  description: An algorithm that uses universal variables and Stumpff functions to propagate and solve Lambert's problem for all three conic types with one set of formulas.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Universal Variable Algorithm Explained | Term Definition
  description: An algorithm that uses universal variables and Stumpff functions to propagate and solve Lambert's problem for all three conic types with one set of formulas.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/universal-variable-algorithm/
---

## Definition

The universal-variable algorithm describes Keplerian motion with a set of variables independent of eccentricity, so that elliptic, parabolic, and hyperbolic orbits are propagated and solved with the same formulas. The core variable is the universal anomaly $\chi$, and the time equation is $\sqrt{\mu}\,\Delta t = \dfrac{\mathbf{r}_0\cdot\mathbf{v}_0}{\sqrt{\mu}}\chi^2 C(z) + (1-\alpha r_0)\chi^3 S(z) + r_0\chi$, where $z=\alpha\chi^2$, $\alpha=1/a$, and $C$ and $S$ are Stumpff functions. Positive and negative $z$ correspond to ellipse and hyperbola, and $z=0$ to the parabola \cite{valladoFundamentalsAstrodynamicsApplications2022}.

## Physical Mechanism and Engineering Value

Classical Kepler solvers branch on eccentricity to choose series; the universal-variable form avoids branching and converges on all three orbit types, which suits near-parabolic transfers such as Earth-Moon transfer orbits with eccentricity close to one. The universal-variable Lambert method writes the flight time as a function of $\chi$, solves it by Newton iteration, and recovers the two velocities from $\chi$. In Earth-Moon transfer design the impulsive solution is obtained first, then the Lambert arc seeds differential correction, which adds lunar gravity and solar perturbations. Numerical stability depends on the series expansion of the Stumpff functions near $z\approx0$ and on step-size control.

## Related Concepts

- Minimum Norm Solution
- Rigid Body Dynamics
- [Variable-Size Design Space (VSDS)](/en/glossary/fundamentals/variable-size-design-space/)
- Analytical Gradient
- [Lambert Problem](/en/glossary/orbits/lambert-problem/)
- [Osculating Orbital Elements](/en/glossary/fundamentals/osculating-orbital-elements/)
- [Numerical Methods and Orbit Determination](/en/glossary/dynamics/numerical-methods/)

---
title: Reparameterized Bounded Solution
description: Expresses the bounded solution of linearized relative motion on a DRO as a function of three amplitudes and two initial phase angles, enabling parametric design and rapid formation orbit design.
keywords: orbit, dynamics, control, stability
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Reparameterized Bounded Solution
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Reparameterized Bounded Solution Explained | Term Definition
  description: Expresses the bounded solution of linearized relative motion on a DRO as a function of three amplitudes and two initial phase angles, enabling parametric design and rapid formation orbit design.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Reparameterized Bounded Solution Explained | Term Definition
  description: Expresses the bounded solution of linearized relative motion on a DRO as a function of three amplitudes and two initial phase angles, enabling parametric design and rapid formation orbit design.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/reparameterized-bounded-solution/
---

# Reparameterized Bounded Solution

## Definition

A reparameterized bounded solution expresses the bounded solution of the linearized relative motion on a DRO as a function of three amplitudes and two initial phase angles. This parametric form enables rapid design of formation orbits \cite{yangCloseRelativeMotion2023}.

## Physical Mechanism and Engineering Value

DROs are obtained numerically, and close relative motion along them has no ready analytical solution, which limits relative trajectory design. Once the linearized relative dynamics are established along a DRO, Floquet theory yields general solutions that can be sorted into modes according to their periodic components. Each mode is reparameterized, replacing the original integration constants with three amplitudes and two initial phase angles. The amplitudes set the scale of the relative path in each direction, and the phase angles set its timing relative to the DRO. The solution of every mode is written in a uniform expression with the periodic components expanded as truncated Fourier series, giving an analytical description of bounded relative motion on the DRO.

With the analytical solution, formation geometry can be swept with a few parameters instead of numerical integration case by case. Analysis shows that the natural periodic mode always lies on one side of the target spacecraft, which suits it as a parking orbit for rendezvous and docking, while quasi-periodic modes provide a variety of surrounding configurations. The parametric form is also a convenient initial guess for differential correction in the nonlinear model, carrying the linear solution over to the real relative trajectory on the DRO. In relative orbit determination and formation keeping of DRO formations it supplies predictable relative geometry for planning inter-satellite measurements and maneuvers.

## Related Concepts

- [L4 (L4)](/en/glossary/dynamics/foundations/l4/)
- In-Plane Component
- Hill's Equations
- [Jacobi Energy](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [Natural Surrounding Fly](/en/glossary/dynamics/foundations/natural-surrounding-fly/)
- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)
- [Monodromy Matrix and Floquet Stability Analysis](/en/glossary/dynamics/libration-point-orbits/monodromy-matrix/)

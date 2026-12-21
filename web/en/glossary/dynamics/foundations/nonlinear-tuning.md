---
title: Nonlinear Tuning
description: Adjusting parameters in the Lindstedt-Poincaré expansion so that the in-plane and vertical frequencies are equal, thereby obtaining a true periodic orbit.
keywords: nonlinear tuning, Nonlinear Tuning, orbital dynamics, control theory, numerical simulation
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Nonlinear Tuning
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Nonlinear Tuning Explained | Term Definition
  description: Adjusting parameters in the Lindstedt-Poincaré expansion so that the in-plane and vertical frequencies are equal, thereby obtaining a true periodic orbit.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Nonlinear Tuning Explained | Term Definition
  description: Adjusting parameters in the Lindstedt-Poincaré expansion so that the in-plane and vertical frequencies are equal, thereby obtaining a true periodic orbit.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/nonlinear-tuning/
---

# Nonlinear Tuning

## Definition

Nonlinear tuning is the adjustment of the frequency perturbations and amplitudes in a Lindstedt-Poincaré expansion so that the in-plane frequency equals the vertical frequency, turning a generic quasi-periodic solution into a genuinely periodic orbit \cite{gomezDynamicsMissionDesign2001f}.

## Physical Mechanism and Engineering Value

The Lindstedt-Poincaré technique expands the solution in a small amplitude. To remove secular terms the frequencies themselves are expanded as series with unknown coefficients, which are fixed at each order by eliminating resonant terms. In the linearized problem near a collinear libration point the in-plane and vertical frequencies differ, so the general solution is a Lissajous orbit built from two incommensurate frequencies and is not a closed curve. A periodic orbit requires the two frequencies to be equal at some order, and that equality has a solution only when the amplitude exceeds a lower bound and the nonlinear terms shift the frequencies into place. Halo orbits arise in exactly this way, and every step of the tuning relies on the nonlinear coupling between amplitude and frequency.

As the order rises, the gap between consecutive solutions shrinks, and the gap between the fourth- and fifth-order solutions is already smaller than that between the third and fourth \cite{shethFifthOrderSolution2021}. Halo orbits near the Earth-Moon L1 and L2 can therefore be started from the analytical expansion and then converged by differential correction. In engineering practice the analytical amplitude-period relation is used to pick orbits that satisfy communication and observation geometry and to estimate phasing and rendezvous windows, while the untuned Lissajous solutions describe the quasi-periodic motion, and together they form the initial model of the libration point orbit families.

## Related Concepts

- [Relativistic Correction](/en/glossary/fundamentals/orbital-perturbations/)
- [Direct Fly-By Transfer (DFBT)](/en/glossary/dynamics/foundations/cislunar-transfer-design-elements/)
- [Safe Transfer Formation](/en/glossary/dynamics/relative-guidance-control/spacecraft-formation-flying/)
- [Lindstedt-Poincaré Method](/en/glossary/fundamentals/lindstedt-poincare-method/)
- [Halo Orbit Computation](/en/glossary/dynamics/libration-point-orbits/halo-orbit-computation/)
- [Lissajous Orbit](/en/glossary/orbits/lissajous-orbit/)

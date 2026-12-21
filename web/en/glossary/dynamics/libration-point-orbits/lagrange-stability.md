---
title: Lagrange Stability
description: The property that an orbit remains bounded for all future time; it requires boundedness only, not that neighboring orbits stay close, and is distinct from Lyapunov stability.
keywords: Lagrange Stability, Lagrange stability, orbit, dynamics, control
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Lagrange Stability
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Lagrange Stability Explained | Term Definition
  description: The property that an orbit remains bounded for all future time; it requires boundedness only, not that neighboring orbits stay close, and is distinct from Lyapunov stability.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Lagrange Stability Explained | Term Definition
  description: The property that an orbit remains bounded for all future time; it requires boundedness only, not that neighboring orbits stay close, and is distinct from Lyapunov stability.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/lagrange-stability/
---

## Definition

Lagrange stability means that an orbit remains bounded for all future time: there is a constant $R$ such that the position and velocity norms never exceed $R$ on the orbit. It requires boundedness only, not that neighboring orbits stay close, which distinguishes it from Lyapunov stability. In the three-body problem Lagrange stability is a basic concept of qualitative analysis; for example, the triangular libration points are Lyapunov-stable when the mass-ratio condition holds, and some periodic orbits near the collinear points are bounded although the points themselves are unstable \cite{marchalThreebodyProblem1990}.

## Physical Mechanism and Engineering Value

Boundedness means the orbit is confined to a region of phase space. For periodic and quasi-periodic orbits, Lagrange stability follows from the invariant tori guaranteed by KAM theory; chaotic orbits, though unstable, may stay inside the chaotic region for long times without escaping, called sticky regions. Lagrange stability is used to judge the long-term usability of libration-point orbits: bounded orbits need only small station-keeping against drift, whereas unbounded orbits leave along unstable manifolds. Lyapunov stability measures the error growth rate, and together they describe orbital stability.

## Related Concepts

- [Conservative System](/en/glossary/dynamics/foundations/conservative-system/)
- [Space Manifold Dynamics (SMD)](/en/glossary/dynamics/libration-point-orbits/space-manifold-dynamics/)
- [RSW Frame (Radial-Transverse-Normal Frame, RSW Frame)](/en/glossary/dynamics/libration-point-orbits/orbital-coordinate-frames/)
- [Lyapunov Stability](/en/glossary/dynamics/libration-point-orbits/lyapunov-stability/)
- [Arnold Tori](/en/glossary/dynamics/libration-point-orbits/arnold-tori/)
- [Sticky Region](/en/glossary/dynamics/libration-point-orbits/sticky-region/)

---
title: Insertion Maneuver (IM)
description: The impulse applied when a spacecraft reaches the junction of unstable and stable manifolds, so that it enters the stable manifold and is captured by the target orbit.
keywords: Insertion Maneuver, IM, cislunar
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Insertion Maneuver (IM)
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Insertion Maneuver Explained | Term Definition
  description: The impulse applied when a spacecraft reaches the junction of unstable and stable manifolds, so that it enters the stable manifold and is captured by the target orbit.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Insertion Maneuver Explained | Term Definition
  description: The impulse applied when a spacecraft reaches the junction of unstable and stable manifolds, so that it enters the stable manifold and is captured by the target orbit.
  image: /logo.png
permalink: /en/glossary/dynamics/relative-guidance-control/im/
---

## Definition

The insertion maneuver is the impulse applied when a spacecraft arrives along a transfer trajectory or unstable manifold at the junction with the target's stable manifold. Its purpose is to remove the velocity mismatch with the stable manifold so that the spacecraft enters the manifold and is captured by a halo orbit near L1 or L2. The junction is usually chosen on a Poincare section where the two manifolds intersect or come closest, and the insertion impulse equals the velocity difference between them at that point \cite{tengAutonomousOrbitDetermination2025}.

## Physical Mechanism and Engineering Value

The size of the insertion impulse depends on the energy mismatch and phase at the junction. Connections at equal Jacobi constant are in principle impulse-free, but the Sun-Earth-Moon phase and model differences leave a real mismatch of meters per second to tens of meters per second, one to two orders of magnitude below direct insertion into the halo orbit. The timing and direction of the maneuver are set by onboard autonomous navigation or ground tracking, and navigation errors translate directly into extra impulse, so the relative velocity near the junction must be estimated accurately. In autonomous orbit determination experiments the insertion maneuver is a key node for demonstrating onboard guidance.

## Related Concepts

- Libration Point Orbit
- State Transition Matrix
- Six-Degree-of-Freedom
- [Gauss Pseudospectral Method](/en/glossary/dynamics/optimal-control/pseudospectral-method/)
- [Manifold Connection](/en/glossary/orbits/manifold-connection/)
- [Halo Orbit Insertion (HOI)](/en/glossary/orbits/hoi/)
- [Low-Energy Transfer](/en/glossary/orbits/low-energy-transfer/)

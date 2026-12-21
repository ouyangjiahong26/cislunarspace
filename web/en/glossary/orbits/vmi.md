---
title: Manifold Insertion
description: The second impulsive maneuver in a direct halo orbit transfer. A tangential impulse is applied at some point on the manifold segment so that the spacecraft enters the manifold segment and flies asymptotically toward the target halo orbit along the stable manifold.
keywords: manifold insertion, Manifold Insertion, ΔV_MI, orbit, transfer, periodic orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Manifold Insertion
  desc: One-stop learning for cislunar space research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Manifold Insertion Explained | Term Definition
  description: The second impulsive maneuver in a direct halo orbit transfer. A tangential impulse is applied at some point on the manifold segment so that the spacecraft enters the manifold segment and flies asymptotically toward the target halo orbit along the stable manifold.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Manifold Insertion Explained | Term Definition
  description: The second impulsive maneuver in a direct halo orbit transfer. A tangential impulse is applied at some point on the manifold segment so that the spacecraft enters the manifold segment and flies asymptotically toward the target halo orbit along the stable manifold.
  image: /logo.png
permalink: /en/glossary/orbits/vmi/
---

# Manifold Insertion

## Definition

Manifold insertion is the second impulsive maneuver of a direct halo orbit transfer. When the spacecraft reaches the hand-over between the transfer arc and the manifold arc, a tangential impulse places its post-burn state on the stable manifold of the target halo orbit. From then on no further maneuver is needed and the spacecraft approaches the halo orbit asymptotically along the manifold \cite{parkerDirectLunarHalo2008,gordon2008transfers}.

## Physical Mechanism and Engineering Value

The stable manifold is the set of trajectories that approach the halo orbit asymptotically. In the rotating frame it forms a tube that narrows toward the orbit and widens farther away. The insertion burn must produce a state with the Jacobi constant of the target halo orbit that lies inside the manifold tube. Where the insertion point sits along the manifold sets the velocity change needed to reach the manifold and the demands on arrival time and position, and thinner parts of the tube require tighter state accuracy. An insertion point far from the orbit offers many more choices and a longer flight time. This trade-off makes the insertion point one of the most fuel-sensitive variables in a direct transfer.

In practice the transfer arc and the manifold arc are solved in one differential-correction problem. The departure conditions, the phase of the insertion point on the manifold, and the integration time are varied until the velocity mismatch across the impulse is minimized, and the solution is then moved to an ephemeris model. Transfers that use a close lunar flyby to change energy end in the same way on the stable manifold of an L2 halo orbit \cite{gordon2008transfers}.

## Related Concepts

- Lunar Free-Return Orbit (LFO)
- [Weak Stability Boundary-like Ballistic Transfer (WSB-like)](/en/glossary/orbits/weak-stability-boundary-transfer-trajectory/)
- [Planar Lunar Orbit](/en/glossary/orbits/moon-centered-orbit/)
- [Low-thrust Orbit Transfer](/en/glossary/orbits/low-thrust-orbit-transfer/)
- [Halo Orbit Insertion (HOI)](/en/glossary/orbits/hoi/)
- [Stable Manifold Insertion (MOI)](/en/glossary/orbits/moi/)
- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)

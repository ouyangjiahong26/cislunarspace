---
title: EL1 Orbit
description: A periodic orbit near the Sun-Earth L1 point. In the four-body problem framework, the invariant manifolds of the EL1 orbit and the LL2 orbit intersect, providing a dynamical channel for constructing weak stability boundary transfers.
keywords: EL1 orbit, EL1 Orbit, orbit design, transfer orbit, periodic orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: EL1 Orbit
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: EL1 Orbit Explained | Term Definition
  description: A periodic orbit near the Sun-Earth L1 point. In the four-body problem framework, the invariant manifolds of the EL1 orbit and the LL2 orbit intersect, providing a dynamical channel for constructing weak stability boundary transfers.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: EL1 Orbit Explained | Term Definition
  description: A periodic orbit near the Sun-Earth L1 point. In the four-body problem framework, the invariant manifolds of the EL1 orbit and the LL2 orbit intersect, providing a dynamical channel for constructing weak stability boundary transfers.
  image: /logo.png
permalink: /en/glossary/orbits/el1-orbit/
---

# EL1 Orbit

## Definition

The EL1 orbit denotes a periodic orbit near the L1 point of the Sun-Earth system, usually a Lyapunov orbit or a halo orbit. In the Sun-Earth-Moon four-body framework, the invariant manifolds of the EL1 orbit intersect those of the orbit about the Earth-Moon L2 point (LL2), opening a dynamical channel from the Sun-Earth L1 region into the interior of the Earth-Moon system. This intersection is the geometric basis of weak stability boundary transfers \cite{XuMingDiYueDiNengZhuanYiDeFaShengTiaoJianJiGuiJiGouZao2010}.

## Physical Mechanism and Engineering Value

Sun-Earth L1 is the gate between the two sides of the Sun-Earth system, and Earth-Moon L2 is the gate to the exterior of the Earth-Moon system. In the patched pair of three-body problems, each system has its own manifold web. Where an EL1 stable or unstable manifold intersects an LL2 manifold in position space, the spacecraft can switch from one web to the other at nearly zero cost, pass through LL2 into the Earth-Moon interior, and be captured by the Moon. Whether the intersection exists depends on the energy and phase of both webs, which in the four-body model means the time-varying Sun-Earth-Moon geometry, so the channel opens only for particular phases.

In design, the two sets of manifolds are computed in their own three-body models, intersections are searched by phase, and the patching point is converged by differential correction before the solution is checked in an ephemeris model. Such channels support low-energy Earth-Moon transfers that arrive from the exterior and explain why weak stability boundary transfers are so sensitive to departure phase.

## Related Concepts

- [Heteroclinic Orbit Transfer](/en/glossary/dynamics/libration-point-orbits/heteroclinic-orbit-transfer/)
- Lunar Flyby
- Geosynchronous Orbit (GSO)
- [Sun-Earth System](/en/glossary/orbits/sun-earth-system/)
- [Heterospace-system Manifold Connection](/en/glossary/orbits/heterospace-system-manifold-connection/)
- [Lyapunov Orbit](/en/glossary/orbits/lyapunov-orbit/)
- [Weak Stability Boundary Transfer Trajectory](/en/glossary/orbits/weak-stability-boundary-transfer-trajectory/)

---
title: Manifold Connection
description: The zero-fuel transfer path formed where the unstable manifold of one periodic orbit intersects the stable manifold of another, including heteroclinic and homoclinic connections.
keywords: manifold connection, Manifold Connection, orbit design, transfer orbit, halo orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Manifold Connection
  desc: One-stop learning for cislunar space research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Manifold Connection Explained | Term Definition
  description: The zero-fuel transfer path formed where the unstable manifold of one periodic orbit intersects the stable manifold of another, including heteroclinic and homoclinic connections.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Manifold Connection Explained | Term Definition
  description: The zero-fuel transfer path formed where the unstable manifold of one periodic orbit intersects the stable manifold of another, including heteroclinic and homoclinic connections.
  image: /logo.png
permalink: /en/glossary/orbits/manifold-connection/
aliases:
  - Connection
  - 轨道连接
---

## Definition

A manifold connection arises when the unstable manifold of one periodic orbit intersects the stable manifold of another in state space. The spacecraft leaves the departure orbit along the unstable manifold and enters the target orbit along the stable manifold with no maneuver in between. A connection between two different orbits is heteroclinic; one that leaves and returns to the same orbit is homoclinic. A connection exists only if the two manifolds overlap on a chosen Poincare section and the Jacobi constants at the two ends are compatible \cite{koonHeteroclinicConnectionsPeriodic2000}.

The term connection refers to the same object: in Earth-Moon transfer design it denotes the zero-velocity-increment channel between two orbits joined through invariant manifolds \cite{haapalaTrajectorySelectionStrategy2013}.

The term connection refers to the same object: in Earth-Moon transfer design it denotes the zero-velocity-increment channel between two orbits joined through invariant manifolds \cite{haapalaTrajectorySelectionStrategy2013}.

## Physical Mechanism and Engineering Value

Connection availability depends on energy and phase. In the circular restricted three-body problem the Jacobi constant is conserved along manifolds, so the two orbits must share the same value. In four-body or ephemeris models solar perturbations change the energy slowly, and the connection is closed with a small impulse or a small time offset by differential correction. Typical cislunar connections run from Sun-Earth L1 or L2 halo orbits to the Earth-Moon system, between Earth-Moon L2 halo orbits, and between near-rectilinear halo orbits and distant retrograde orbits. Transfer times are usually tens of days to more than a hundred days, and velocity increments can fall to the meter-per-second level, which makes manifold connections the backbone of low-energy transfer design \cite{spreenTrajectoryDesignTargeting2021}.

## Related Concepts

- [Ballistic Lunar Transfer](/en/glossary/orbits/ballistic-lunar-transfer/)
- [Transfer Window](/en/glossary/orbits/transfer-family/)
- [Near Rectilinear Halo Orbit](/en/glossary/orbits/nrho/)
- [Nominal Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [Low-Energy Transfer](/en/glossary/orbits/low-energy-transfer/)
- [Heteroclinic Orbit Transfer](/en/glossary/dynamics/libration-point-orbits/heteroclinic-orbit-transfer/)

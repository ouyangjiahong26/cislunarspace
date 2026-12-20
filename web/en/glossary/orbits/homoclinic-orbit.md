---
title: Homoclinic Orbit
description: A connecting orbit that departs from the unstable manifold of a periodic orbit and returns to the stable manifold of the same periodic orbit; together with heteroclinic orbits, it forms the dynamical basis of low-energy transfers in the restricted three-body problem.
keywords: homoclinic orbit, Homoclinic Orbit, invariant manifold, periodic orbit, connecting orbit, three-body problem
author: 天疆说
date: 2026-10-01
lastUpdated: 2026-10-01
wechatShare:
  title: Homoclinic Orbit
  desc: A one-stop learning resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Homoclinic Orbit Explained | Term Definition
  description: A connecting orbit that departs from the unstable manifold of a periodic orbit and returns to the stable manifold of the same periodic orbit; together with heteroclinic orbits, it forms the dynamical basis of low-energy transfers in the restricted three-body problem.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Homoclinic Orbit Explained | Term Definition
  description: A connecting orbit that departs from the unstable manifold of a periodic orbit and returns to the stable manifold of the same periodic orbit; together with heteroclinic orbits, it forms the dynamical basis of low-energy transfers in the restricted three-body problem.
  image: /logo.png
permalink: /en/glossary/orbits/homoclinic-orbit/
aliases:
  - Homoclinic Orbit
  - 同宿轨道
  - 同宿连接
  - Homoclinic Connection
related:
  - ref: dynamics/libration-point-orbits/heteroclinic-orbit-transfer
    relation: related
  - ref: orbits/distant-retrograde-orbit-dro
    relation: related
  - ref: orbits/lyapunov-orbit
    relation: related
---

# Homoclinic Orbit

## Definition

A homoclinic orbit is a connecting orbit that departs from a given periodic orbit, loops around, and returns to the same periodic orbit. In dynamical-systems language, it is formed by joining an asymptotically departing segment on the unstable manifold of that periodic orbit with an asymptotically returning segment on the stable manifold; the intersection of the two manifolds in phase space produces a homoclinic connection \cite{mcgeheeSorrceHomoclinicOrbits1969,gideaGeometryHomoclinicConnections2007}. In contrast, an orbit connecting two different periodic orbits is called a heteroclinic orbit; see [Heteroclinic Orbit Transfer](/en/glossary/dynamics/libration-point-orbits/heteroclinic-orbit-transfer/).

## Lineage and Research Context

In his 1969 dissertation, McGehee studied homoclinic orbits of the restricted three-body problem and pointed out that such orbits are closely related to the hyperbolic structure in the neighborhood of equilibrium points \cite{mcgeheeSorrceHomoclinicOrbits1969}. Gidea and Masdemont gave a geometric characterization of homoclinic connections in the planar circular restricted three-body problem, linking the existence of connections to transverse intersections of manifolds \cite{gideaGeometryHomoclinicConnections2007}. On the numerical side, high-dimensional Poincaré map methods can be used to systematically search for connecting orbits between periodic orbits \cite{callejaComputingInvariantManifolds2012}.

## Applications

In cislunar orbit design, homoclinic connections are used to construct capture and transfer paths. Giancotti et al. studied lunar capture trajectories and homoclinic connections realized through the manifolds of L1 Lyapunov orbits, using cylindrical isomorphism maps \cite{giancottiLunarCaptureTrajectories2012}. In their work on chaining Earth-Moon three-body periodic orbits, Parker and Anderson treated homoclinic and heteroclinic connections as basic building blocks for constructing large-scale itineraries \cite{parkerChainingPeriodicThreebody2010}. Homoclinic connection structures are also available within the distant retrograde orbit family; see [Distant Retrograde Orbit](/en/glossary/orbits/distant-retrograde-orbit-dro/).

## Related Concepts

- [Heteroclinic Orbit Transfer](/en/glossary/dynamics/libration-point-orbits/heteroclinic-orbit-transfer/)
- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)
- [Lyapunov Orbit](/en/glossary/orbits/lyapunov-orbit/)

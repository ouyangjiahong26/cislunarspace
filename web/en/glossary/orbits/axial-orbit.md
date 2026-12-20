---
title: Axial Orbit
description: 'A class of three-dimensional periodic orbit families around libration points: at collinear points they bifurcate from the planar Lyapunov family (at a different location from the Halo family), are symmetric about the x-axis, and split into axial-1 and axial-2 branches. L4/L5 axial orbits are linearly stable and can be used for Earth-Moon dual coverage and situational awareness.'
keywords: axial orbit, Axial Orbit, libration point orbit, resonant orbit, system translation, periodic orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Axial Orbit
  desc: A one-stop resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Axial Orbit Explained | Term Definition
  description: 'A class of three-dimensional periodic orbit families around libration points: at collinear points they bifurcate from the planar Lyapunov family (at a different location from the Halo family), are symmetric about the x-axis, and split into axial-1 and axial-2 branches. L4/L5 axial orbits are linearly stable and can be used for Earth-Moon dual coverage and situational awareness.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Axial Orbit Explained | Term Definition
  description: 'A class of three-dimensional periodic orbit families around libration points: at collinear points they bifurcate from the planar Lyapunov family (at a different location from the Halo family), are symmetric about the x-axis, and split into axial-1 and axial-2 branches. L4/L5 axial orbits are linearly stable and can be used for Earth-Moon dual coverage and situational awareness.'
  image: /logo.png
permalink: /en/glossary/orbits/axial-orbit/
---

# Axial Orbit

## Definition

An axial orbit is a class of three-dimensional periodic orbit families among libration point orbits (LPOs). At collinear points, the axial family and the Halo family bifurcate from the planar Lyapunov family at different locations. The axial family is symmetric about the x-axis and is therefore split into axial-1 and axial-2 branches \cite{heReviewCislunarConstellation2026}. At triangular points, the L4/L5 axial family bifurcates from the vertical Lyapunov family and no longer possesses symmetry \cite{heReviewCislunarConstellation2026}. In periodic orbit catalog systems, the axial family is listed alongside the Lyapunov, vertical, and Halo families as a standard LPO family \cite{foltaEarthMoonSystem2015,guzzettiRapidTrajectoryDesign2016}.

## Stability

The entire L1/L2 axial orbit family is strongly unstable and has no center subspace (so it cannot be used for torus formation flying) \cite{guzzettiRapidTrajectoryDesign2016}. L4 axial orbits are linearly stable and remain bounded over a 120-year propagation \cite{vaqueroLeveragingResonantorbitManifolds2014}. Stability indices in the hundreds (strongly unstable) given by early catalogs for the L1/L2 axial family are consistent with the above qualitative conclusion.

## Axial Resonant Orbits

Three-dimensional asymmetric resonant orbits are called axial resonant orbits, computed from bifurcating orbits perturbed slightly in the z direction \cite{vaqueroLeveragingResonantorbitManifolds2014}. Their 3:1 members can be migrated directly from the Earth-Moon system to other three-body systems (such as the Saturn-Titan system) via system translation (i.e., continuation in the mass parameter μ), without redoing the initial guess-bifurcation-continuation procedure in the new system \cite{vaqueroLeveragingResonantorbitManifolds2014}. Two notes:

- There are two conventions for the resonance ratio: Vaquero & Howell's 3:1 means 3 spacecraft revolutions per 1 lunar revolution, whereas the p:q convention of Parker & Anderson 2014 and Guzzetti 2016 means p lunar revolutions to q spacecraft revolutions. The same orbit has opposite notation under the two conventions, so citations must state which one is used.
- System translation does not preserve stability: the Earth-Moon 4:3 resonant family is entirely unstable, whereas the same family in the Saturn-Titan system is mostly linearly stable \cite{vaqueroLeveragingResonantorbitManifolds2014}.

## Applications

- L4 axial orbit transfer: a three-dimensional transfer from LEO to an L4 axial orbit, stitching the stable manifold of an L2 axial orbit (which naturally passes near Earth) with the unstable manifold of a 3:2 axial resonant orbit, with ΔV 3.27 km/s and 22.54 days. The L4 axial orbit is linearly stable, provides continuous Earth-Moon dual coverage and uninterrupted communication \cite{vaqueroLeveragingResonantorbitManifolds2014}.
- Situational awareness: L4/L5 axial orbits traverse large volumes of cislunar space and are frequently selected in space situational awareness architecture optimization, facilitating continuous detection of in-plane maneuvering targets \cite{klonowskiCislunarSpaceDomain2024}.

## Terminology Variants

| Term | Meaning | Source |
|------|---------|--------|
| axial-1 / axial-2 branches | the two branches into which the collinear axial family splits by symmetry about the x-axis | \cite{heReviewCislunarConstellation2026} |
| axial resonant orbit | three-dimensional asymmetric resonant orbit obtained by perturbing bifurcating orbits in the z direction | \cite{vaqueroLeveragingResonantorbitManifolds2014} |
| 3:1 axial resonant orbit | resonant member that can be system-translated to other three-body systems | \cite{vaqueroLeveragingResonantorbitManifolds2014} |

## Related Concepts

- [Lyapunov Orbit](/en/glossary/orbits/lyapunov-orbit/)
- [Vertical Orbit](/en/glossary/orbits/vertical-orbit/)
- [Halo Orbit](/en/glossary/orbits/halo-orbit/)

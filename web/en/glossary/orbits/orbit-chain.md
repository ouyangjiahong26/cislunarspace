---
title: Orbit Chain
description: A large-scale, multi-target continuous orbit topology sequence constructed in the restricted three-body gravitational field by sequentially joining the invariant manifold tubes of multiple periodic orbits.
keywords: Orbit Chain, dynamical system, invariant manifold, orbit patching
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-13
wechatShare:
  title: Orbit Chain
  desc: A one-stop learning resource for cislunar space research frontiers, terminology definitions, and tools.
  image: /logo.png
permalink: /en/glossary/orbits/orbit-chain/
---

# Orbit Chain

## Definition

An orbit chain (Orbit Chain) refers to a global continuous multi-segment transfer path topology sequence constructed in the many-body dynamical phase space by using the stable and unstable invariant manifolds of unstable periodic orbits (such as Lyapunov orbits, Halo orbits, and vertical periodic orbits) to find geometric intersections or small velocity jump points on a common Poincaré section, thereby connecting multiple heterogeneous periodic orbits end-to-end in a cascading manner \cite{parkerChainingPeriodicThreebody2010}.

## Physical Mechanism and Engineering Value

Orbit chains convert the manifold geometry of nonlinear dynamical systems into a natural channel network for macroscopic space navigation:

1. Heteroclinic and homoclinic manifold connections: When the unstable manifold of one periodic orbit and the stable manifold of another periodic orbit at the same energy level intersect transversely in phase space, a spacecraft can perform a zero-energy heteroclinic transfer. In cases of incomplete intersection, differential correction or a small impulse on the Poincaré section can accomplish a smooth switch between manifold tubes \cite{rossDynamicalSystemsThreebody2022}.
2. Cross-region cruising dynamics: Orbit chains can span the Earth–Moon L1 and L2 points, lunar flyby orbits, and the Sun–Earth gravitational region, allowing a single spacecraft to visit multiple libration-point orbits within the Earth–Moon system sequentially at extremely low fuel cost and to conduct multi-target deep-space cruising and multi-point scientific observation.
3. Modular trajectory search and planning: The orbit chain concept decouples the otherwise extremely complex nonlinear full-orbit optimization problem into segmented manifold-tube patching and local impulse optimization, greatly reducing the dimensionality and computational complexity of global multi-impulse trajectory search.

## Related Concepts

- [Geocentric Segment](/en/glossary/orbits/geocentric-segment/)
- [Minimum-Energy Cislunar Transfer](/en/glossary/orbits/minimum-energy-cislunar-transfer/)
- [Approach Phase](/en/glossary/orbits/approach-phase/)
- [Transfer Family](/en/glossary/orbits/transfer-family/)

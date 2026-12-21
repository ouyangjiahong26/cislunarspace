---
title: PS Section
description: The Poincaré section x=1-μs in the Sun-Earth-Moon synodic coordinate system, used to patch invariant manifolds of LL2 Lyapunov orbits and EL1 (or EL2) Lyapunov orbits; it is a key tool for constructing weak stability boundary transfers.
keywords: PS section, PS Section, orbital mechanics, three-body problem, nonlinear dynamics, orbital stability
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: PS Section
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: PS Section Explained | Term Definition
  description: The Poincaré section x=1-μs in the Sun-Earth-Moon synodic coordinate system, used to patch invariant manifolds of LL2 Lyapunov orbits and EL1 (or EL2) Lyapunov orbits; it is a key tool for constructing weak stability boundary transfers.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: PS Section Explained | Term Definition
  description: The Poincaré section x=1-μs in the Sun-Earth-Moon synodic coordinate system, used to patch invariant manifolds of LL2 Lyapunov orbits and EL1 (or EL2) Lyapunov orbits; it is a key tool for constructing weak stability boundary transfers.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/ps-section/
---

# PS Section

## Definition

The PS section is the Poincaré section at x equal to 1 minus μ_s in the Sun-Earth plus Moon synodic frame. It is used to patch the invariant manifolds of the Lyapunov orbit around the Earth-Moon L2 point with those of the Lyapunov orbits around the Sun-Earth L1 or L2 point, and is a key tool for constructing weak stability boundary transfers \cite{XuMingDiYueDiNengZhuanYiDeFaShengTiaoJianJiGuiJiGouZao2010}.

## Physical Mechanism and Engineering Value

In the normalized synodic frame with origin at the system barycenter, the Sun lies at x equal to minus μ_s and the Earth-Moon barycenter lies at x equal to 1 minus μ_s, where μ_s is the ratio of the combined Earth-Moon mass to the total mass. Taking the plane perpendicular to the x axis through the Earth-Moon barycenter as the section puts the Earth close to the section. The stable and unstable manifolds of the Lyapunov orbit around the Earth-Moon L2 point, propagated in the Sun-Earth model, all cross this section, and so do the manifolds of the Lyapunov orbits around the Sun-Earth L1 and L2 points. The intersections are described by two position and two velocity coordinates, and finding pairs of nearby intersections lets the manifolds be patched with a small velocity increment.

Placing the section at the Earth-Moon barycenter makes the manifolds of both three-body systems cross it transversely, and the geocentric position and velocity of a patch point can be compared directly, which makes it easy to screen patch points by position and velocity differences. The occurrence conditions and trajectory construction of low-energy Earth-Moon transfers are analyzed with this method, with the lunar phase handled separately. The relation between the weak stability boundary and invariant manifolds is also explained with sections of this kind \cite{belbrunoWeakStabilityBoundary2010}.

## Related Concepts

- [Jacobi Constant (JC)](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [Hill Region](/en/glossary/dynamics/libration-point-orbits/hill-region-and-hill-problem/)
- [Poincaré Map](/en/glossary/dynamics/libration-point-orbits/poincare-section/)
- Stability
- [PS Plane](/en/glossary/dynamics/foundations/ps-plane/)
- [Lyapunov Orbit](/en/glossary/orbits/lyapunov-orbit/)
- [Weak Stability and Weak Stability Boundary (WSB)](/en/glossary/dynamics/libration-point-orbits/wsb/)

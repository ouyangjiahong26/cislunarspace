---
title: Phase Flow Structure
description: The overall distribution and motion patterns of orbits in the phase space of the restricted three-body problem, revealing periodic orbits, invariant manifolds, and chaotic regions in phase space through methods such as Poincaré sections.
keywords: Phase Flow Structure, Phase Flow Structure, orbital mechanics, dynamical modeling, numerical integration
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Phase Flow Structure
  desc: A one-stop learning resource for cislunar research frontiers, terminology definitions, and tools.
  image: /logo.png
og:
  title: Phase Flow Structure Explained | Term Definition
  description: The overall distribution and motion patterns of orbits in the phase space of the restricted three-body problem, revealing periodic orbits, invariant manifolds, and chaotic regions in phase space through methods such as Poincaré sections.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Phase Flow Structure Explained | Term Definition
  description: The overall distribution and motion patterns of orbits in the phase space of the restricted three-body problem, revealing periodic orbits, invariant manifolds, and chaotic regions in phase space through methods such as Poincaré sections.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/phase-flow-structure/
---

# Phase Flow Structure

## Definition

The phase flow structure is the overall distribution and evolution pattern of solutions of the restricted three-body problem in phase space. The system is autonomous in the rotating frame, so states flow along non-intersecting trajectories, and libration points, periodic orbits, invariant manifolds, KAM tori, and chaotic regions nest by energy level to form the skeleton of the flow \cite{LiYanJunLiYongLaGeLangRiDianDeShenKongTanCeJiShu2015}.

## Physical Mechanism and Engineering Value

The Jacobi integral slices phase space into energy surfaces. In the planar problem each surface is three-dimensional, and a Poincaré section reduces it to a two-dimensional area-preserving map whose iterates are the successive intersections of an orbit with the section. Closed curves in the map correspond to quasi-periodic tori, island chains to periodic orbits and their period-doubling bifurcations, and scattered point sets to chaotic regions \cite{marchalThreebodyProblem1990}. Trajectory design relies on these structures: manifold tubes separate orbits that transit through a neck from those turned back by the forbidden region, designers read the position of an intersection point on a section to tell whether an arc is captured, transiting, or escaping, and low-energy connections are sought along manifolds and resonant orbits.

In cislunar space, knowing the phase flow structure helps choose whether a parking orbit sits inside a stable island or in the chaotic sea, assess long-term evolution risk, and define meaningful sections and initial condition ranges for global searches. The limitation is that the structure bifurcates as the Jacobi constant changes, so conclusions at one energy do not carry over to another.

## Related Concepts

- [Lyapunov Stability](/en/glossary/dynamics/libration-point-orbits/lyapunov-stability/)
- [Adams-Cowell Integrator](/en/glossary/dynamics/numerical-methods/adams-cowell-integrator/)
- [Control Curve (Control Curve, U_i)](/en/glossary/dynamics/foundations/control-curve-ui/)
- [Phase Space & Phase Space Conduit](/en/glossary/dynamics/libration-point-orbits/phase-space/)
- [Poincaré Section / Surface of Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/)
- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [Energy Level](/en/glossary/dynamics/libration-point-orbits/energy-level/)

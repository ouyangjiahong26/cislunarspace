---
title: Zero Radial Velocity Condition
description: The condition dr/dt = 0 satisfied at the intersection of a trajectory with the Poincaré section. It is one of the geometric characteristics of a weak stability boundary point lying on the stable manifold.
keywords: zero radial velocity condition, Zero Radial Velocity Condition, orbital dynamics, multi-body problem, perturbation
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Zero Radial Velocity Condition
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Zero Radial Velocity Condition Explained | Term Definition
  description: The condition dr/dt = 0 satisfied at the intersection of a trajectory with the Poincaré section. It is one of the geometric characteristics of a weak stability boundary point lying on the stable manifold.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Zero Radial Velocity Condition Explained | Term Definition
  description: The condition dr/dt = 0 satisfied at the intersection of a trajectory with the Poincaré section. It is one of the geometric characteristics of a weak stability boundary point lying on the stable manifold.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/zero-radial-velocity-condition/
---

# Zero Radial Velocity Condition

## Definition

The zero radial velocity condition states that when a trajectory intersects the Poincaré section its radial velocity relative to the primary is zero, so the velocity is perpendicular to the radial direction. In the construction of the weak stability boundary this condition selects the departure states on a Moon-centered section, and it is one of the geometric features that place boundary points on stable manifolds \cite{belbrunoWeakStabilityBoundary2010}.

## Physical Mechanism and Engineering Value

The weak stability boundary algorithm starts points on a circle around the Moon, gives each point an initial velocity perpendicular to the radius, and increases the speed step by step. At low speed the spacecraft stays in a stable motion around the Moon. Beyond a critical speed the motion turns unstable and may escape or impact, and that speed is the weak stability boundary speed of the point. The zero radial velocity condition confines the initial velocity to the tangential direction, so the initial state depends on speed alone and the boundary search drops from two dimensions to one. These boundary points belong to orbits whose radius takes an extremum at the section. Belbruno showed that these boundary points lie on stable manifolds, and the condition is the geometric trace the manifolds leave on the section.

In low-energy transfer design, a near-zero radial velocity on arrival means the spacecraft turns around near the Moon with a small relative velocity, which is the target state of ballistic capture. Combining the condition with a Poincaré section, a transfer is described by position and tangential speed alone. The limit is that in four-body and ephemeris models the condition is no longer a strict stability criterion, and stability must be judged point by point with numerical integration.

## Related Concepts

- [Weak Stability Boundary Transfer Trajectory](/en/glossary/orbits/weak-stability-boundary-transfer-trajectory/)
- [Ballistic Capture](/en/glossary/dynamics/foundations/ballistic-capture/)
- [Weak Capture](/en/glossary/dynamics/foundations/weak-capture/)
- [Poincaré Section / Surface of Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/)
- [Perilune Database](/en/glossary/dynamics/foundations/perilune-database/)
- [Laplace Method](/en/glossary/dynamics/foundations/laplace-method/)

---
title: Hill's Region and Hill Problem
description: 'The allowed region of motion bounded by the Jacobi constant (zero-velocity surface) and its topological configurations in the restricted three-body problem, together with the limiting model with mass parameter tending to zero, Hill''s problem: covers the five region configurations, Hill stability criterion, periodic orbit families, and the Lambert solution in the Hill model.'
keywords: Hill region, Hill's region, Hill stability, Hill problem, Hill model, zero-velocity surface, Jacobi constant, forbidden region, allowed region, periodic orbit family
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-08-09
wechatShare:
  title: Hill's Region and Hill Problem
  desc: 'Allowed regions of motion, topological configurations, and the Hill limiting model in the restricted three-body problem.'
  image: /logo.png
og:
  title: Hill's Region and Hill Problem Explained | Term Definition
  description: 'Allowed regions of motion bounded by the Jacobi constant (zero-velocity surface) and the Hill problem limiting model.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Hill's Region and Hill Problem Explained | Term Definition
  description: 'Hill''s region configurations and the Hill limiting model in the restricted three-body problem.'
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/hill-region-and-hill-problem/
---

# Hill's Region and Hill Problem

## Definition

Hill's region is the configuration-space region in which the third-body point mass is allowed to move in the circular restricted three-body problem\cite{szebehelyTheoryOrbitRestricted1967}. In the synodic frame, the particle's energy is measured by the Jacobi constant ([Jacobi Integral](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)). Given a value of $C$, the zero-velocity surface ([Zero-Velocity Surface](/en/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)) divides position space into allowed and forbidden regions; Hill's region is the projection of the energy manifold onto position space\cite{szebehelyTheoryOrbitRestricted1967,topputoOptimalTwoimpulseEarth2013a}. Physical intuition: a particle's potential energy in the forbidden region exceeds its total energy, so it cannot get there.

## Five Topological Configurations

The values of the Jacobi constant $C$ at the five libration points, $C(L_1), C(L_2), C(L_3), C(L_4)=C(L_5)$, divide the problem into five geometric configurations\cite{sousa-silvaFastEarthMoon2018}:

1. $C > C(L_1)$: the region consists of two disconnected neighborhoods of the primary bodies, and a particle cannot cross between them.
2. $C(L_2) < C < C(L_1)$: the two regions connect at the neck between the Earth and L1, and a particle can pass between the two primaries.
3. $C(L_3) < C < C(L_2)$: both the L1 and L2 channels are open, and the allowed region surrounds the inner region and extends outward.
4. $C(L_4) < C < C(L_3)$: the L3 channel opens, and the farther exterior is reachable from the inner region.
5. $C < C(L_4)$: all space is allowed except the neighborhoods of the two primary bodies (singularities), and the neighborhoods of the equilateral-triangle libration points become accessible.

The smaller $C$, the larger the allowed region and the greater the connectivity. This criterion determines whether a probe can pass freely between the Earth and Moon gravity domains and when a gravity assist or maneuver is needed; it is the basis of qualitative orbit accessibility analysis (Hill's region configurations refer to these five configurations).

## Hill Stability

Hill stability refers to the condition that mutual distances remain bounded in a three-body system: when the Jacobi constant of the particle satisfies $C > C(L_1)$ (for the circular restricted three-body problem), or when the corresponding energy criterion in the general three-body problem holds, the smaller primary does not escape from the other primary and the distance remains bounded. This concept can be partially generalized to the general three-body problem\cite{marchalThreebodyProblem1990}, and is a common tool for judging long-term orbital boundedness and distinguishing escape, non-escape, and bound motion.

## Hill Problem: Limiting Model as Mass Parameter Tends to Zero

Hill's problem is the limiting approximation of the restricted three-body problem as the mass parameter $\mu \to 0$ (with the third body near the small primary): the origin is shifted to the small primary and a local expansion is carried out, retaining first-order gravitational terms together with centrifugal and Coriolis terms, yielding the autonomous Hamiltonian system

$\ddot{x} - 2\dot{y} = 3x - \frac{x}{r^3}$, $\ddot{y} + 2\dot{x} = -\frac{y}{r^3}$, $\ddot{z} = -\frac{z}{r^3}$

(dimensionless, $r=\sqrt{x^2+y^2+z^2}$). This model retains the main dynamical features of the restricted three-body problem: there is a Jacobi-type integral of motion, periodic orbits are organized in one-parameter families (Hénon's classical family classification), and the period in the synodic frame is $2\pi$\cite{henonNumericalExplorationRestricted1969}. It is the theoretical starting point for deriving and classifying the basic periodic orbit families of Earth-Moon transfers, and an introductory model for understanding more complex three-body dynamics\cite{henonNumericalExplorationRestricted1969,mingottiTransfersDistantPeriodic2012}; Gómez et al. 2001 also gave a systematic discussion. Gómez and Marcote gave high-order analytical solutions of Hill's equations\cite{gomezHighorderAnalyticalSolutions2006}.

## Hill Model and Three-Body Lambert Solution

Another use in the engineering literature is to approximate the restricted three-body problem in Hill's equation form when the spacecraft motion range is much smaller than the separation between the two primary bodies, so that the three-body Lambert problem can be solved by a two-level iterative method that corrects the initial and final position vectors. Sukhanov and Prado proposed a Lambert solver with good convergence based on this in 2004\cite{sukhanovLambertProblemSolution2004}. This usage refers to a different object from Hill's region and Hill's problem; take care to distinguish them.

## Related Concepts

- [Jacobi Integral](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)

- [Zero-Velocity Surface](/en/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)

- [Synodic Frame](/en/glossary/fundamentals/synodic-frame/)

- [Poincaré Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/)

- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)

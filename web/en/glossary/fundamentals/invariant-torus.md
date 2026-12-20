---
title: Invariant Torus & Quasi-Periodic Tori
description: Invariant tori and quasi-periodic invariant tori (QPT) in the restricted three-body problem, torus manifolds in the bicircular four-body problem, and their applications in formation flying and orbit maintenance.
keywords: invariant torus, Invariant Torus, quasi-periodic invariant tori, QPT, bicircular four-body problem, formation flying, orbit maintenance
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-12
wechatShare:
  title: Invariant Torus & Quasi-Periodic Orbits (Invariant Torus & QPT)
  desc: Invariant tori, quasi-periodic orbits, and their mission applications in the three-body problem.
  image: /logo.png
og:
  title: Invariant Torus & Quasi-Periodic Orbits Explained | Cislunar Dynamics
  description: Invariant tori and quasi-periodic invariant tori (QPT) in the restricted three-body problem, torus manifolds in the bicircular four-body problem, and their applications in formation flying and orbit maintenance.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Invariant Torus & Quasi-Periodic Orbits Explained | Cislunar Dynamics
  description: Invariant tori and quasi-periodic invariant tori (QPT) in the restricted three-body problem, torus manifolds in the bicircular four-body problem, and their applications in formation flying and orbit maintenance.
  image: /logo.png
permalink: /en/glossary/fundamentals/invariant-torus/
related:
  - ref: dynamics/foundations/modal-decomposition
    relation: related
  - ref: dynamics/foundations/gmos-algorithm
    relation: related
  - ref: dynamics/libration-point-orbits/multiple-poincare-sections
    relation: related
  - ref: dynamics/foundations/expansion-maps
    relation: related
  - ref: orbits/dynamical-substitute
    relation: related
---

# Invariant Torus & Quasi-Periodic Tori

## Definition

An invariant torus is a closed high-dimensional surface in phase space spanned by motion with two or more independent frequencies. If the ratio of the frequencies of a trajectory on the torus in the two angular coordinate directions is irrational, the trajectory never closes and is called a quasi-periodic orbit. The trajectory densely fills the entire torus. In the CR3BP, invariant tori often surround a reference periodic orbit and form the geometric basis for understanding quasi-periodic Lissajous and quasi-periodic Halo orbit families (Gómez et al. 2001; Meyer & Offin 2017)\cite{gomezDynamicsMissionDesign2001Vol1,meyerIntroductionHamiltonianDynamical2017}.

## Two-Dimensional Invariant Tori and Lissajous / Halo Orbits

The two pairs of center frequencies in the center manifold of a collinear libration point can be parameterized as action-angle variables. For given two amplitudes, if the frequency ratio is irrational, a two-dimensional invariant torus is obtained. When one of the amplitudes is zero, the torus degenerates to a planar Lyapunov orbit. When the two frequencies satisfy a specific resonance relation, periodic solutions of the Halo orbit family can arise. Periodic orbits can therefore be regarded as resonant slices or bifurcation products of the family of invariant tori.

## Quasi-Periodic Invariant Tori (QPT)

QPT (Quasi-Periodic Invariant Tori) are bounded closed surfaces in the CRTBP covered by quasi-periodic non-resonant orbits. Compared with strictly periodic Halo orbits, trajectories on a QPT do not repeat and can drift naturally near a reference periodic orbit, with a natural confinement structure. Because the motion on the torus is bounded, QPTs can be used to design long-term stable relative trajectories for formation flying: spacecraft lie on different cross sections of the same family of tori, and their relative motion is naturally bounded (Capannolo et al. 2023)\cite{capannoloModelPredictiveControl2023}.

## Invariant Torus Manifolds in the Bicircular Four-Body Problem

In the bicircular restricted four-body problem (BCR4BP), the Sun acts as a fourth body imposing periodic perturbations on the Earth-Moon system. In this case, invariant tori on the Earth-Moon side can still approximately exist, and their stable/unstable manifolds are called invariant torus manifolds. In computation, the state transition matrix can be propagated along an orbit on the invariant curve, and its eigenvalues and eigenvectors determine the local stable/unstable directions of the torus, which then serve as initial values for continuation to the four-body model (Ren et al. 2012).

## Application Points

- Formation flying: using different initial phases on the same family of QPTs to construct companion-flying configurations that need no orbit maintenance over the long term.

- Orbit maintenance: quasi-periodic orbits are more compliant than periodic orbits and can reduce station-keeping cost in some missions.

- Model transition: tori and their manifolds can serve as initial structures for transitioning from the CR3BP to high-accuracy ephemeris models.

## Related Concepts

- [Center Manifold](/en/glossary/dynamics/libration-point-orbits/center-manifold/)

- [Modal Decomposition](/en/glossary/dynamics/foundations/modal-decomposition/)

- [KAM Theorem](/en/glossary/dynamics/libration-point-orbits/kam-theory/)

- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

- [Halo Orbit](/en/glossary/orbits/halo-orbit/)

- [Lyapunov Orbit](/en/glossary/orbits/lyapunov-orbit/)

- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)

- [Weak Stability Boundary (WSB)](/en/glossary/dynamics/libration-point-orbits/wsb/)

- [GMOS Algorithm](/en/glossary/dynamics/foundations/gmos-algorithm/)
- [Expansion Maps](/en/glossary/dynamics/foundations/expansion-maps/)
- [Quasi-Periodic Distant Retrograde Orbit (QPDRO)](/en/glossary/orbits/quasi-periodic-dro/)

- [Multiple Poincaré Sections](/en/glossary/dynamics/libration-point-orbits/multiple-poincare-sections/)

- [Dynamical Substitute](/en/glossary/orbits/dynamical-substitute/)

## References

- Ren, Y., et al. (2012). Manifolds of quasi-periodic orbits in the bicircular restricted four-body problem. *Celestial Mechanics and Dynamical Astronomy*.

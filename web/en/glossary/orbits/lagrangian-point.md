---
title: Libration Point / Lagrangian Point
description: 'The five equilibrium points of the circular restricted three-body problem: three collinear points L1/L2/L3 (Euler solutions, unstable) and two triangular points L4/L5 (Lagrange solutions, linearly stable when the mass ratio is below the Routh critical value, which the Earth-Moon system satisfies). The Jacobi-constant-defined Hill regions and neck passages determine the geometry of low-energy transfers.'
keywords: libration point, Lagrangian point, Libration Point, Lagrangian Point, L1, L2, L4, L5, Hill region, zero-velocity surface
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Libration Point / Lagrangian Point
  desc: A one-stop learning resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Libration Point / Lagrangian Point Explained | Term Definition
  description: 'The five equilibrium points of the circular restricted three-body problem: three collinear points L1/L2/L3 (Euler solutions, unstable) and two triangular points L4/L5 (Lagrange solutions, linearly stable when the mass ratio is below the Routh critical value, which the Earth-Moon system satisfies). The Jacobi-constant-defined Hill regions and neck passages determine the geometry of low-energy transfers.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Libration Point / Lagrangian Point Explained | Term Definition
  description: 'The five equilibrium points of the circular restricted three-body problem: three collinear points L1/L2/L3 (Euler solutions, unstable) and two triangular points L4/L5 (Lagrange solutions, linearly stable when the mass ratio is below the Routh critical value, which the Earth-Moon system satisfies). The Jacobi-constant-defined Hill regions and neck passages determine the geometry of low-energy transfers.'
  image: /logo.png
permalink: /en/glossary/orbits/lagrangian-point/
---

# Libration Point / Lagrangian Point

## Definition

The restricted three-body problem has five equilibrium points: the third body (of negligible mass) maintains a relatively fixed position with respect to the two primaries there. The three collinear libration points L1, L2, and L3 lie on the line joining the two bodies and are attributed to Euler. The two triangular libration points L4 and L5 lie at the vertices of equilateral triangles based on the line joining the two bodies and are attributed to Lagrange \cite{meyerIntroductionHamiltonianDynamical2017,murraySolarSystemDynamics1999}. Libration point is the term used in mechanics, while engineering literature often says Lagrangian point.

Positions in the Earth-Moon system (converted from Qiao's normalized distances \cite{qiaoOrbitalParameterCharacterization2025} using the Earth-Moon distance of 384,400 km): L1 is about 58,000 km from the Moon and about 326,000 km from Earth. L2 is about 64,500 km from the Moon and about 449,000 km from Earth. L3 lies on the far side of Earth from the Moon, about 382,000 km from Earth.

## Stability

- Collinear points are unstable: the linearized eigenvalues include a pair of real eigenvalues, and the motion modes are saddle × center × center (\cite{qiaoOrbitalParameterCharacterization2025}. \cite{meyerIntroductionHamiltonianDynamical2017} prove that collinear points are saddle points in the plane). For this reason, orbits near them carry hyperbolic invariant manifolds, which both gives them engineering value (low-energy transfer pathways) and creates challenges for target cataloging.
- Triangular points are conditionally stable: linearly stable when the mass ratio μ is below the Routh critical value μ₁≈0.0385. The Earth-Moon system satisfies this with μ≈0.0122 \cite{murraySolarSystemDynamics1999,meyerIntroductionHamiltonianDynamical2017}. Strictly, a few resonant mass ratios are exceptions in the planar case, but the Earth-Moon μ does not fall on any exception value.

## Zero-Velocity Surfaces, Hill Regions, and Neck Passages

The Jacobi integral C constrains the set of reachable positions ℌ(C)={x : W(x)≥C}, called the Hill region, whose boundary is the zero-velocity curve \cite{meyerIntroductionHamiltonianDynamical2017}. The critical Jacobi values are ordered C_L1 > C_L2 > C_L3 > C_L4,5 \cite{murraySolarSystemDynamics1999}: as C decreases from high values, the two zero-velocity surfaces surrounding Earth and the Moon first touch at L1 (C=C₁); when C is slightly below C₁, a narrow corridor opens slightly at L1. This is a necessary but not sufficient condition for a spacecraft to travel to the Moon through the L1 corridor; feasibility also depends on the initial state of the transfer orbit \cite{PengQiBoZaiRenDengYueDiYueZhuanYiGuiDaoFangAnZongShu2016}.

L1/L2 gateway (doorway): a descriptive term for the corridor region near L1/L2 through which trajectories pass from the vicinity of the Moon to external regions (or in reverse). It is used as an itinerary label in clustering studies of natural trajectories (lunar impact / departure via L1 or L2 / staying near the Moon) \cite{bosanacClusteringNaturalTrajectories2026}.

## L1 Transfer Corridor

Transfers through the L1 corridor \cite{PengQiBoZaiRenDengYueDiYueZhuanYiGuiDaoFangAnZongShu2016}: at C≈C₁ the L1 stable manifold is closest to Earth at about 0.1 times the Earth-Moon distance and cannot reach a low-altitude parking orbit, so connecting arcs are needed: the first impulse is applied on the low Earth parking orbit and the second when entering the L1 stable manifold. When there is no predetermined lunar orbit, the spacecraft often is captured automatically by lunar gravity after entering the Moon's sphere of attraction (requiring less energy than a Hohmann transfer in this case). When a lunar orbit is predetermined, a third impulse is generally applied near perilune. In the example, the time from the L1 stable manifold to passing through L1 is about 363 days. The review table gives such transfers as >4100 m/s and several tens to several hundred days. For crewed lunar landing, the original text notes that the energy is often not actually saved and that it wastes both time and energy, so it is not advisable.

## Applications

Although collinear points are unstable, halo orbits, quasi-halo orbits, and Lissajous orbits near them can be maintained at low cost, and their invariant manifolds can be used for low-energy transfers \cite{vellutiniShapebasedDesignLowthrust2014}. Mission examples: the Queqiao relay satellite in an Earth-Moon L2 halo orbit supports communications with the lunar far side. ARTEMIS entered L1/L2 Lissajous orbits. CAPSTONE validated the L2 southern-family NRHO (listed in the introduction of \cite{qiaoOrbitalParameterCharacterization2025}). For the triangular-point direction, see [Tadpole Orbit](/en/glossary/orbits/tadpole-orbit/) and [Horseshoe Orbit](/en/glossary/orbits/horseshoe-orbit/).

## Terminology Variants

| Term | Meaning | Source |
|------|------|------|
| Collinear libration point | L1/L2/L3, Euler solutions | \cite{meyerIntroductionHamiltonianDynamical2017} |
| Triangular libration point | L4/L5, Lagrange solutions, vertices of an equilateral triangle | \cite{murraySolarSystemDynamics1999} |
| Hill region | Jacobi-constant-defined reachable region {W(x)≥C} | \cite{meyerIntroductionHamiltonianDynamical2017} |
| L1 (transfer) corridor | Passage opening at L1 when C is slightly below C₁ | \cite{PengQiBoZaiRenDengYueDiYueZhuanYiGuiDaoFangAnZongShu2016} |
| L1/L2 gateway | Passage near L1/L2 connecting the vicinity of the Moon with external regions | \cite{bosanacClusteringNaturalTrajectories2026} |

## Related Concepts

- [Libration Point Orbit (LPO)](/en/glossary/orbits/libration-point-periodic-orbit/)
- [Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Tadpole Orbit](/en/glossary/orbits/tadpole-orbit/)
- [Horseshoe Orbit](/en/glossary/orbits/horseshoe-orbit/)
- [Weak Stability Boundary Transfer Trajectory](/en/glossary/orbits/weak-stability-boundary-transfer-trajectory/)

---
title: Lyapunov Orbit
description: A planar periodic orbit family near collinear libration points in the circular restricted three-body problem, whose existence is guaranteed by Lyapunov's center theorem. These orbits are unstable and possess invariant manifolds, making them a fundamental structure for low-energy transfer, weak stability boundary patching, and temporary capture studies.
keywords: Lyapunov orbit, Lyapunov Orbit, planar periodic orbit, libration point orbit, invariant manifold, low-energy transfer
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Lyapunov Orbit
  desc: One-stop learning for cislunar space research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Lyapunov Orbit Explained | Term Definition
  description: A planar periodic orbit family near collinear libration points in the circular restricted three-body problem, whose existence is guaranteed by Lyapunov's center theorem. These orbits are unstable and possess invariant manifolds, making them a fundamental structure for low-energy transfer, weak stability boundary patching, and temporary capture studies.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Lyapunov Orbit Explained | Term Definition
  description: A planar periodic orbit family near collinear libration points in the circular restricted three-body problem, whose existence is guaranteed by Lyapunov's center theorem. These orbits are unstable and possess invariant manifolds, making them a fundamental structure for low-energy transfer, weak stability boundary patching, and temporary capture studies.
  image: /logo.png
permalink: /en/glossary/orbits/lyapunov-orbit/
related:
  - ref: orbits/vertical-critical-orbit
    relation: related
---

# Lyapunov Orbit

## Definition

A Lyapunov orbit is a family of planar periodic orbits around a collinear libration point in the circular restricted three-body problem (CR3BP), with one family each at L1, L2, and L3 \cite{gomezDynamicsMissionDesign2001Vol1,parker2014low}. Under linearization, the center subspace of a collinear point decomposes into two normal oscillations: in-plane (frequency ωp) and out-of-plane (frequency ωv). The periodic solution that excites only the in-plane center mode is the planar Lyapunov orbit \cite{belloInvariantManifoldsLagrangian2010}. The existence of the family is guaranteed by Lyapunov's center theorem, from which the family takes its name \cite{alessiLeavingMoonMeans2009}; it is unrelated to Lyapunov stability theory.

What is usually called a Lyapunov orbit is the planar Lyapunov orbit. There is also a vertical family, a sibling family at the same level (see [Vertical Orbit](/en/glossary/orbits/vertical-orbit/)). The Earth-Moon L1/L2 families have periods of about 2–4 weeks (closer to the libration point approaches 2 weeks), and the L3 family about 4 weeks \cite{parker2014low}.

## Geometry and Symmetry

The orbits are symmetric about the x axis of the rotating frame, crossing the x axis vertically twice per revolution. Vertical crossing means the velocity at the crossing point has zero x component and points along y, with initial values of the form [x₀, 0, 0, ẏ₀] \cite{parker2014low,TanMingHuJiYuDaFuZhiLyapunovGuiDaoDeDiYueZhuanYiGuiDaoSheJiYanJiu2014}. The direction of motion is prograde on the near-Moon side and retrograde on the far side \cite{oshimaUseVerticalInstability2019} citing Lam & Whiffen 2005.

## Stability and Manifolds

All members of the family are unstable \cite{parker2014low}: the monodromy matrix eigenvalues are λ₁=λ₂=1, λ₃=1/λ₄, corresponding to stable/unstable directions \cite{TanMingHuJiYuDaFuZhiLyapunovGuiDaoDeDiYueZhuanYiGuiDaoSheJiYanJiu2014}. The manifolds form smooth tubes before approaching the Moon. Besides the in-plane hyperbolic mode, some members also have a vertical unstable mode; their out-of-plane stable/unstable manifolds are natural transport channels between in-plane and out-of-plane states and can raise inclination through multiple lunar flybys \cite{oshimaUseVerticalInstability2019}.

Two important corollaries:

- At the same Jacobi constant, free (zero-maneuver) heteroclinic transfers exist between members of the LL1 and LL2 families and can be found using Poincaré maps \cite{parker2014low}.
- The stable manifolds of L1/L2 planar Lyapunov orbits give the boundary of the WSB region, and the unstable manifolds govern temporary capture by the Moon \cite{fantinoNoteLibrationPoint2010}. Patching the Lyapunov manifolds of Sun-Earth EL1/EL2 with Earth-Moon LL2 is the classic construction of weak stability boundary transfers \cite{XuMingDiYueDiNengZhuanYiDeFaShengTiaoJianJiGuiJiGouZao2010}.

## Relationship with Other Families

- Bifurcation to the halo orbit family: when the in-plane and out-of-plane frequencies are equal (1:1 resonance), the member of the family at the vertical stability critical point bifurcates into the halo orbit family \cite{belloInvariantManifoldsLagrangian2010,gomezDynamicsMissionDesign2001Vol1,alessiLeavingMoonMeans2009}.
- Bifurcation to the axial orbit family, at a location different from the halo orbit family \cite{heReviewCislunarConstellation2026}.
- Sibling of the vertical family: the planar Lyapunov orbit is the Lissajous limit as out-of-plane amplitude tends to zero, and the vertical orbit is the Lissajous limit as in-plane amplitude tends to zero. The two are connected by a family of quasi-periodic tori \cite{belloInvariantManifoldsLagrangian2010,guzzettiRapidTrajectoryDesign2016}.

## Parameterization and Notation

Members of the family can be specified by any of x₀, ẏ₀, or the Jacobi constant C, and are commonly represented by x₀–C characteristic curves \cite{parker2014low}. Literature notation: ELi denotes an orbit at the Sun-Earth Li point, and LLi denotes an orbit at the Earth-Moon Li point \cite{XuMingDiYueDiNengZhuanYiDeFaShengTiaoJianJiGuiJiGouZao2010,parker2014low}.

## Large-Amplitude Members and Earth-Moon Transfer

Members with amplitudes large enough to be tangent to lunar orbits have special transfer value: their stable manifolds no longer have tube topology, but can reach near low-Earth orbit directly: a single stable manifold directly connects low-Earth orbit and low-lunar orbit \cite{TanMingHuJiYuDaFuZhiLyapunovGuiDaoDeDiYueZhuanYiGuiDaoSheJiYanJiu2014} first reported. \cite{ZhengYueJiYuDaFuZhiLyapunovGuiDaoWenDingLiuXingDeDiYueZhuanYiFangFa2023}. The resulting two-impulse Earth-Moon transfer saves about 100 m/s compared with Hohmann and takes less time than a WSB transfer \cite{TanMingHuJiYuDaFuZhiLyapunovGuiDaoDeDiYueZhuanYiGuiDaoSheJiYanJiu2014}. The example in \cite{ZhengYueJiYuDaFuZhiLyapunovGuiDaoWenDingLiuXingDeDiYueZhuanYiFangFa2023} has a total ΔV of about 3921 m/s and 62 days. \cite{XuMingDiYueDiNengZhuanYiDeFaShengTiaoJianJiGuiJiGouZao2010} gives a Lyapunov orbit tangent to a large-amplitude DRO…

Lyapunov-like orbits: In NRHO-to-DRO exterior transfers, the arc after a lunar flyby often has a large-amplitude Lyapunov shape: tangent to the DRO on one side and near the Moon on the other, naturally accompanied by a lunar flyby and favorable for low-impulse DRO insertion \cite{wangTransfersNRHOsDROs2021}, with the term traced to Zhang 2020. \cite{wangMechanismCharacteristicsAnalysis2025} further classifies the L1/L2 Lyapunov-like orbit segments in DRO capture trajectories by arrival Jacobi energy: high energy enters the near-Earth side directly; low energy enters the far-Earth side via a more inclined, larger-amplitude Lyapunov-like segment.

## Terminology Variants

| Term | Meaning | Source |
|------|---------|--------|
| Lyapunov orbit family / periodic orbit | The planar Lyapunov family | \cite{gomezDynamicsMissionDesign2001Vol1} |
| Planar Lyapunov (periodic) orbit | Periodic solution family with zero out-of-plane amplitude and frequency ωp | \cite{belloInvariantManifoldsLagrangian2010} |
| EL1/EL2/LL1/LL2 Lyapunov orbit | Lyapunov orbit at the corresponding Sun-Earth / Earth-Moon point | \cite{XuMingDiYueDiNengZhuanYiDeFaShengTiaoJianJiGuiJiGouZao2010} |
| Large-amplitude Lyapunov orbit | Family member tangent to lunar orbits whose stable manifold reaches near-Earth space directly | \cite{TanMingHuJiYuDaFuZhiLyapunovGuiDaoDeDiYueZhuanYiGuiDaoSheJiYanJiu2014,ZhengYueJiYuDaFuZhiLyapunovGuiDaoWenDingLiuXingDeDiYueZhuanYiFangFa2023} |
| Lyapunov-like orbit / orbit segment | Portion of a transfer arc with a large-amplitude Lyapunov shape | \cite{wangTransfersNRHOsDROs2021,wangMechanismCharacteristicsAnalysis2025} |

## Related Concepts

- [Vertical Orbit](/en/glossary/orbits/vertical-orbit/)
- [Axial Orbit](/en/glossary/orbits/axial-orbit/)
- [Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Lissajous Orbit](/en/glossary/orbits/lissajous-orbit/)
- [Manifold Connection](/en/glossary/orbits/manifold-connection/)
- [Weak Stability Boundary Transfer Trajectory](/en/glossary/orbits/weak-stability-boundary-transfer-trajectory/)
- [Mirror Configuration](/en/glossary/dynamics/foundations/mirror-configuration/)
- [Vertical Critical Orbit](/en/glossary/orbits/vertical-critical-orbit/)

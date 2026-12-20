---
title: Quasi-Periodic Distant Retrograde Orbit (QPDRO)
description: A two-dimensional quasi-periodic orbit surrounding a distant retrograde orbit, obtained in the CR3BP by invariant-torus continuation. It is the true form of a DRO in the ephemeris model and can be entered at low cost through a sticky-region transfer.
keywords: Quasi-Periodic Distant Retrograde Orbit, QPDRO, quasi-DRO, invariant torus, torus continuation, two-level differential correction, sticky region, DRO
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: Quasi-Periodic Distant Retrograde Orbit (QPDRO)
  desc: A one-stop learning resource for cislunar space research frontiers, terminology definitions, and tools.
  image: /logo.png
og:
  title: Quasi-Periodic Distant Retrograde Orbit (QPDRO) Explained | Terminology Definition
  description: A two-dimensional quasi-periodic orbit surrounding a distant retrograde orbit, obtained in the CR3BP by invariant-torus continuation. It is the true form of a DRO in the ephemeris model and can be entered at low cost through a sticky-region transfer.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Quasi-Periodic Distant Retrograde Orbit (QPDRO) Explained | Terminology Definition
  description: A two-dimensional quasi-periodic orbit surrounding a distant retrograde orbit, obtained in the CR3BP by invariant-torus continuation. It is the true form of a DRO in the ephemeris model and can be entered at low cost through a sticky-region transfer.
  image: /logo.png
permalink: /en/glossary/orbits/quasi-periodic-dro/
aliases:
  - 拟周期远距离逆行轨道
  - 准周期远距离逆行轨道
  - 拟周期 DRO
  - 准周期 DRO
  - quasi-periodic distant retrograde orbit
  - quasi-periodic DRO
  - quasi-DRO
  - QPDRO
related:
  - ref: orbits/distant-retrograde-orbit-dro
    relation: broader
  - ref: fundamentals/invariant-torus
    relation: related
  - ref: orbits/trajectory-section-width
    relation: related
  - ref: dynamics/libration-point-orbits/poincare-section
    relation: related
  - ref: dynamics/libration-point-orbits/sticky-region
    relation: related
  - ref: dynamics/foundations/gmos-algorithm
    relation: related
---

# Quasi-Periodic Distant Retrograde Orbit (QPDRO)

## Definition

A quasi-periodic distant retrograde orbit is a two-dimensional quasi-periodic orbit moving around a distant retrograde orbit (DRO), abbreviated in the literature as quasi-DRO or QPDRO. It is not strictly closed; its phase points are densely distributed on a two-dimensional invariant torus surrounding some DRO, and its intersection with a Poincaré section is a closed invariant curve rather than the isolated point of a periodic orbit \cite{wangFamily212024,scottTransfersStickyDistant2010}. The Chinese literature also uses a variant wording for the name; this entry uses "quasi-periodic" uniformly.

In the circular restricted three-body problem (CR3BP), the quasi-periodic DRO is a structural component of the phase space in the DRO neighborhood, and a periodic DRO can be regarded as the resonant slice of the torus family when the frequency ratio is rational. The linear stability of the DRO allows this center manifold to persist over long times, so the motion on the torus is bounded. In the ephemeris model, real perturbations such as solar gravity and lunar eccentricity destroy strict periodicity, so the DRO becomes a quasi-periodic orbit; the true form of a mission orbit is exactly this \cite{chenCalculatingQuasiperiodicDistant2024}.

Terminology note: Scott and Spencer use QPDRO in the Sun-Earth system to denote the quasi-periodic orbits surrounding the SPDRO inside the stability region. They belong to the same class as the two-dimensional quasi-periodic family in the neighborhood of the cislunar DRO, but the two dynamical systems differ, so their examples cannot be compared directly; see the sticky-region transfer section.

## Two-Dimensional Quasi-Periodic Families in the CR3BP

The 2:1 resonant DRO is the object of interest for cislunar missions; measured against the Moon's sidereal period of 27.32 days, its period is about 13.66 days, recorded in the original paper by Wang et al. as 13.65 days. For the two reference bases of the resonance ratio, see [Distant Retrograde Orbit](/en/glossary/orbits/distant-retrograde-orbit-dro/). Wang et al. computed two classes of two-dimensional quasi-periodic families in its neighborhood, the in-plane family and the vertical family, by torus continuation. The torus is first initialized from the complex eigenvectors of the center manifold; then the invariant curve is parameterized on the stroboscopic map and the correction equations are solved. The method structure is given in [GMOS Algorithm](/en/glossary/dynamics/foundations/gmos-algorithm/) \cite{wangFamily212024}.

As continuation passes through the resonance region, torus deformation intensifies and more discrete nodes are needed to represent the torus; an inappropriate step size can make the correction equations singular and abort the program. The adaptive continuation framework of Wang et al. automatically adjusts the step size and node count according to the current torus accuracy, with the node count increasing from 11 to 251 for the in-plane family and from 11 to 791 for the vertical family. Pseudo-arclength continuation and natural parameter continuation are used in parallel for cross-validation.

The boundaries of the two families are determined from Poincaré sections. The in-plane family is projected onto $(x,\dot x)$ on the $y=0$ section, and its members form a shell-like cluster of curves; continuation terminates near the 6/17 resonance, with the triple-period orbit P3DRO as a loose boundary on the section. The vertical family projects onto $(x,\dot z,z)$ on the section, with the quadruple-period orbit P4DRO as the boundary. At Jacobi constant $C=2.93052$, numerical integration for 2000 revolutions confirms that P3DRO and P4DRO are the geometric boundaries of the two families, respectively. P4DRO holds only when the energy is near this value; when the vertical center-manifold phase is near 1/5 or 1/6, the boundary may switch to another resonant DRO \cite{wangFamily212024}.

Stability is judged by the Floquet multipliers of the torus. A two-dimensional torus in an autonomous system has two pairs of multipliers equal to 1, while the remaining pair consists of complex conjugate roots of modulus 1 corresponding to the center directions, so both families are stable over long times. For the extent of the families on the section, see [Trajectory Section Width](/en/glossary/orbits/trajectory-section-width/); for the construction of the section, see [Poincaré Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/).

## Implementation in the Ephemeris Model

In the ephemeris model there is no strictly closed solution, and a quasi-periodic DRO is obtained by patching piecewise trajectory segments. Patch points are selected along the orbit: a first-level correction ensures position continuity while allowing velocity jumps between segments, and a second-level correction adjusts the patch-point positions and flight times to eliminate velocity discontinuities; the two levels are iterated alternately until the velocity discontinuity falls below a threshold \cite{chenCalculatingQuasiperiodicDistant2024}. The method itself is described in [Two-Level Differential Correction](/en/glossary/dynamics/numerical-methods/two-level-differential-correction/).

Patch points are usually taken at equal time intervals, but DRO states vary strongly with amplitude, so equal spacing is not optimal for most orbits. Chen Yujie et al. use differential evolution to search for patch-point positions first and then perform two-level correction. The journal example has 15 periods (about one year) and 60 patch points; the adaptive method takes 623.01 s with an orbit closure gap of 40,462.98 km, while the traditional equal-time-interval method takes 1,629.87 s with a gap of 50,323.93 km. In an example with a single period of about 25 days, the adaptive method takes 23.65 s with a gap of 15,321.01 km, versus 24.93 s and 16,172.74 km for the traditional method \cite{chenCalculatingQuasiperiodicDistant2024}.

Chen Yujie's dissertation also gives an example with 24 periods (about one year) and 4 patch points per period, 96 in total; the adaptive method takes 1,366.46 s with a closure gap of 26,143.21 km, while the traditional method takes 1,875.05 s with a gap of 39,974.56 km. The two sets of examples differ in patch-point count and duration and cannot be substituted for each other when cited \cite{ChenYuJieMianXiangDiYueKongJianTaiShiGanZhiDeDROGuiDaoSheJiYuKongZhiYanJiu2024}.

## Sticky-Region Transfer

The sticky region is the region at the outer edge of the stability region dominated by homoclinic tangles and lobe structures; orbits entering it have lifetimes far exceeding the Lyapunov time. In the Sun-Earth system, Scott and Spencer merge the Earth and the Moon into the secondary body; the boundary of the stability region is the triple-period unstable orbit of the Hénon g3 family, whose manifolds form lobe structures that govern transport into and out of the sticky region \cite{scottTransfersStickyDistant2010}.

The transfer proceeds in two steps. A single impulse departs a 200 km circular parking orbit and enters a lobe along the F5 transfer family; after coasting for several years, a small impulse is applied at an x-axis crossing to stabilize into orbit, targeting a stable quasi-periodic DRO. The Jacobi constant 1.4997 example stabilizes after 2.6 years of coasting with about 8 m/s, and the 1.4990 example stabilizes after 5.8 years with 18.7 m/s, saving 82% and 85% of the velocity increment relative to direct insertion into SPDRO, respectively. When a mission accepts a quasi-periodic orbit rather than a strictly periodic one, this is a low-cost entry path. For the cislunar counterpart and P3DRO transport, see [Sticky Region](/en/glossary/dynamics/libration-point-orbits/sticky-region/); the two systems differ, and the conclusions cannot be transferred directly.

## Related Concepts

- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)
- [Invariant Torus & Quasi-Periodic Tori](/en/glossary/fundamentals/invariant-torus/)
- [Trajectory Section Width](/en/glossary/orbits/trajectory-section-width/)
- [Poincaré Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/)
- [Sticky Region](/en/glossary/dynamics/libration-point-orbits/sticky-region/)
- [GMOS Algorithm](/en/glossary/dynamics/foundations/gmos-algorithm/)
- [Two-Level Differential Correction](/en/glossary/dynamics/numerical-methods/two-level-differential-correction/)
- [Quasi-Periodic Orbit (QPO)](/en/glossary/orbits/qpo/)

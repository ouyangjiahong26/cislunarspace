---
title: Moon-Centered Orbit
description: A class of periodic orbits around the Moon obtainable by continuation from two-body lunar initial guesses (prograde or retrograde), including the DRO, DPO, and LoPO families (corresponding to Hénon f/g/g′ families). In engineering, low lunar orbits and lunar parking orbits are common endpoints of low-energy transfers.
keywords: Moon-Centered Orbit, Planar Lunar Orbit, DRO, DPO, LoPO, low lunar orbit, lunar parking orbit
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-13
wechatShare:
  title: Moon-Centered Orbit
  desc: One-stop learning for cislunar space research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Moon-Centered Orbit Explained | Term Definition
  description: A class of periodic orbits around the Moon obtainable by continuation from two-body lunar initial guesses (prograde or retrograde), including the DRO, DPO, and LoPO families (corresponding to Hénon f/g/g′ families). In engineering, low lunar orbits and lunar parking orbits are common endpoints of low-energy transfers.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Moon-Centered Orbit Explained | Term Definition
  description: A class of periodic orbits around the Moon obtainable by continuation from two-body lunar initial guesses (prograde or retrograde), including the DRO, DPO, and LoPO families (corresponding to Hénon f/g/g′ families). In engineering, low lunar orbits and lunar parking orbits are common endpoints of low-energy transfers.
  image: /logo.png
permalink: /en/glossary/orbits/moon-centered-orbit/
aliases:
  - 平面月球轨道
  - Planar Lunar Orbit
  - planar lunar orbit
related:
  - ref: orbits/llo
    relation: related
---

# Moon-Centered Orbit

## Definition and Classification Position

A Moon-centered orbit is a periodic orbit around the Moon that can be obtained by continuation from an initial guess for the lunar two-body problem (prograde or retrograde) \cite{heReviewCislunarConstellation2026}. In periodic orbit classification, Moon-centered orbits stand alongside libration point orbits and resonant orbits \cite{heReviewCislunarConstellation2026,foltaEarthMoonSystem2015}.

## Members of the Three Families

Moon-centered orbits comprise three families, corresponding respectively to the f, g, and g′ families in Hénon 1969 \cite{henonNumericalExplorationRestricted1969} (classification of periodic orbits in the Hill problem) \cite{heReviewCislunarConstellation2026}:

- DRO (Distant Retrograde Orbit, f family): retrograde around the Moon in the rotating frame; as amplitude increases, it can extend beyond L1/L2. See [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/).
- DPO (Distant Prograde Orbit, g family): figure-eight shaped in the rotating frame, with periapsis near the Moon and apoapsis extending along the y direction.
- LoPO (Low Prograde Orbit, g′ family): prograde, near-circular, low-amplitude orbit; as amplitude increases, apoapsis extends along the x direction.

Planar Lunar Orbit refers to the planar case of the above families, namely periodic orbits with zero z-amplitude orbiting the Moon within the planar CR3BP. The f, g, and g′ families systematically classified by Hénon in the Hill problem are themselves planar periodic orbit families \cite{henonNumericalExplorationRestricted1969}.

## Engineering Members: Low Lunar Orbit and Lunar Parking Orbit

The Moon-centered orbits commonly used in engineering are [Low Lunar Orbit (LLO)](/en/glossary/orbits/llo/)/lunar parking orbits, which are two-body near-circular orbits rather than three-body orbit families. A typical application takes a 100 km altitude near-circular lunar orbit as the parking orbit. A large-amplitude L1 Lyapunov orbit tangent to it can be inserted directly into the parking orbit by a single tangential deceleration impulse at the tangent point (on the x-axis) \cite{ZhengYueJiYuDaFuZhiLyapunovGuiDaoWenDingLiuXingDeDiYueZhuanYiFangFa2023}; this mechanism forms a cislunar low-energy transfer in which manifolds connect near-Earth and near-Moon orbits (see [Low-Energy Transfer](/en/glossary/orbits/low-energy-transfer/)).

## Transfer Construction from Intersections of Lunar Periodic Orbits and Manifolds

Giancotti 2012 introduced a cylindrical isomorphic mapping in the planar CR3BP, reducing states of a given Jacobi constant to the (x, y, γ) phase space (γ is the velocity direction angle), so that lunar periodic orbits and the unstable manifold of an L1 Lyapunov orbit can be compared in the same space. At the intersection set of the two, take the minimum impulse that rotates only the velocity vector without changing its magnitude. In the example (a one-revolution lunar periodic orbit at C=3.185), the optimal transfer from the L1 Lyapunov orbit requires only 18.71 m/s \cite{giancottiLunarCaptureTrajectories2012}.

## Related Collective Term

Near-Moon periodic orbits is a cross-category collective term selected by distance from the Moon, including libration point orbit families (Halo, Lyapunov, Butterfly) and Moon-centered orbit families (DRO, LoPO) \cite{qiAnalysisAutonomousOrbit2023} (used for comparing optical autonomous orbit determination performance: the periapsis-apoapsis distance difference determines the range of lunar apparent diameter variation and thus affects orbit determination performance). It is not the same level of concept as Moon-centered orbit; take care to distinguish them when citing.

## Terminology Variant Comparison

| Term | Meaning | Source |
|------|---------|--------|
| Lunar parking orbit | Near-circular lunar orbit serving as a transfer endpoint (e.g., 100 km) | \cite{ZhengYueJiYuDaFuZhiLyapunovGuiDaoWenDingLiuXingDeDiYueZhuanYiFangFa2023} |
| Lunar periodic orbit | Closed orbit around the Moon in the planar CR3BP | \cite{giancottiLunarCaptureTrajectories2012} |
| Near-Moon periodic orbit | Cross-category collective term selected by distance from the Moon | \cite{qiAnalysisAutonomousOrbit2023} |
| DPO / LoPO | Distant prograde / low prograde orbit (g / g′ family) | \cite{heReviewCislunarConstellation2026} |
| Planar Lunar Orbit | Planar case of Moon-centered orbits (zero z-amplitude) | \cite{henonNumericalExplorationRestricted1969} |
| PLO | Polar Lunar Orbit, not an abbreviation for Planar Lunar Orbit | \cite{PengChaoDiYueKongJianDiNengZhuanYiGuiDaoQuanJuSheJiYuBingXingJiSuan2021} |

## Related Concepts

- [Distant Retrograde Orbit (DRO)](/en/glossary/orbits/distant-retrograde-orbit-dro/)
- [Quasi-Satellite Orbit (QSO)](/en/glossary/orbits/qso-quasi-satellite-orbit/)
- [Lyapunov Orbit](/en/glossary/orbits/lyapunov-orbit/)
- [Low-Energy Transfer](/en/glossary/orbits/low-energy-transfer/)
- [Low Lunar Orbit (LLO)](/en/glossary/orbits/llo/)

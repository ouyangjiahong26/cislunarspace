---
title: Deviation
description: The offset distance of a manifold start point relative to the nominal halo orbit, the core variable of the upper-level optimization in the bi-level optimization algorithm.
keywords: deviation, Deviation, orbital dynamics, multibody problem, libration point
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Deviation
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Deviation Explained | Term Definition
  description: The offset distance of a manifold start point relative to the nominal halo orbit, the core variable of the upper-level optimization in the bi-level optimization algorithm.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Deviation Explained | Term Definition
  description: The offset distance of a manifold start point relative to the nominal halo orbit, the core variable of the upper-level optimization in the bi-level optimization algorithm.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/deviation/
---

# Deviation

## Definition

Deviation is the offset distance of a manifold start point relative to the nominal halo orbit, and it is the core variable of the upper-level optimization in a bi-level optimization algorithm \cite{LiChenShuoJiYuRuoWenDingBianJieLiLunDeDiNengDiYueZhuanYiGuiDaoSheJi2024}.

## Physical Mechanism and Engineering Value

An invariant manifold approaches a periodic orbit asymptotically, so numerically the integration starts from a point offset from the orbit along the stable or unstable eigenvector by a small distance, and that distance is the deviation. If the deviation is too small the trajectory lingers near the periodic orbit, which makes the integration long and inaccurate. If it is too large the start point no longer lies in the locally linear region of the manifold. The deviation is therefore a quantity to be traded between numerical efficiency and manifold fidelity.

In low-energy Earth-Moon transfer design based on the weak stability boundary, the upper level of the bi-level algorithm selects the manifold start points of the halo orbit around the Earth-Moon L2 point, namely the position along the halo orbit and the deviation, while the lower level solves the patching optimization with the manifolds of the halo orbit around the Sun-Earth L2 point. Adjusting the deviation changes the local geometry of the manifold branch, which turns the rigid manifold into an adjustable space of trajectories and widens the range of feasible solutions considerably. After computing the positions and velocities of discrete manifold patch points to choose initial values, the optimization in the bicircular restricted four-body model yields transfers that need little energy and satisfy several constraints.

## Related Concepts

- Libration Point Orbit
- [Invariant Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- Impulsive Maneuver
- [Halo Orbit](/en/glossary/orbits/halo-orbit/)
- [Dual-Layer Iterative Algorithm](/en/glossary/dynamics/foundations/dual-layer-iterative-algorithm/)
- [Weak Stability and Weak Stability Boundary (WSB)](/en/glossary/dynamics/libration-point-orbits/wsb/)

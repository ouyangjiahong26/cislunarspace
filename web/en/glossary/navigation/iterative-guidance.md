---
title: Iterative Guidance
description: A closed-loop guidance method that re-solves the two-point boundary value problem each cycle and updates the remaining flight time and thrust direction.
keywords: iterative guidance, Iterative Guidance, navigation, guidance, orbit determination
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Iterative Guidance
  desc: A one-stop learning resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Iterative Guidance Explained | Term Definition
  description: A closed-loop guidance method that re-solves the two-point boundary value problem each cycle and updates the remaining flight time and thrust direction.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Iterative Guidance Explained | Term Definition
  description: A closed-loop guidance method that re-solves the two-point boundary value problem each cycle and updates the remaining flight time and thrust direction.
  image: /logo.png
permalink: /en/glossary/navigation/iterative-guidance/
---

## Definition

Iterative guidance is a closed-loop guidance method. Within each guidance cycle it re-solves a two-point boundary value problem from the current measured state to the target terminal conditions, updating the remaining flight time and the thrust-direction history, and applies the thrust according to the new solution in the next cycle. Each step treats the current state as a new starting point, so thrust misexecution, disturbances, and model errors do not accumulate. Linear-tangent guidance and perturbation guidance are two common implementations: the former iterates tangent corrections to the thrust direction under small-deviation assumptions, the latter applies linear corrections to the costate variables about the nominal optimal solution \cite{ZhangHongBoHangTianQiGuiDaoLiXueLiLunYuFangFa2015}.

## Physical Mechanism and Engineering Value

Iterative guidance turns the optimal control problem into a sequence of small boundary value problems whose computational load suits onboard real-time execution, and it is widely used in lunar powered ascent, orbit insertion braking, and low-thrust transfers. Accuracy depends on two assumptions: accurate current state estimation, and linearizable dynamics within each cycle. Near libration points the saddle structure amplifies small deviations exponentially, so the guidance cycle must be shortened accordingly. Compared with open-loop guidance, iterative guidance tolerates larger lift-off mass and thrust deviations and reduces the number of in-flight corrective maneuvers.

## Related Concepts

- Pinpoint Landing
- GNSS Ultra-rapid ephemerides
- Free Space Propagation Loss
- Lunar Navigation Satellite System B (LNSS-B)
- [Baseline Trajectory](/en/glossary/orbits/baseline-trajectory/)
- [Optimal Control and Trajectory Optimization](/en/glossary/dynamics/optimal-control/)
- [Nominal Transfer](/en/glossary/orbits/nominal-transfer/)

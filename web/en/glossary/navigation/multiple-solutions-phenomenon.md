---
title: Multiple Solutions Phenomenon
description: In cislunar initial orbit determination, based on three optical observations and circular restricted three-body problem dynamics, the initial orbit determination problem can yield up to four solutions rather than the three in the two-body problem.
keywords: Multiple Solutions Phenomenon, autonomous navigation, inter-satellite ranging, orbit determination
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Multiple Solutions Phenomenon
  desc: A one-stop learning resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Multiple Solutions Phenomenon Explained | Term Definition
  description: In cislunar initial orbit determination, based on three optical observations and circular restricted three-body problem dynamics, the initial orbit determination problem can yield up to four solutions rather than the three in the two-body problem.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Multiple Solutions Phenomenon Explained | Term Definition
  description: In cislunar initial orbit determination, based on three optical observations and circular restricted three-body problem dynamics, the initial orbit determination problem can yield up to four solutions rather than the three in the two-body problem.
  image: /logo.png
permalink: /en/glossary/navigation/multiple-solutions-phenomenon/
related:
  - ref: dynamics/foundations/laplace-method
    relation: related
---

# Multiple Solutions Phenomenon

## Definition

The multiple solutions phenomenon refers to the fact that in cislunar initial orbit determination based on three optical observations and the circular restricted three-body problem as the dynamical model, the initial orbit determination problem can yield up to four solutions rather than the three of the two-body problem \cite{liuMultipleSolutionsInitial2025}.

## Physical Mechanism and Engineering Value

An optical observation gives only the direction of the target, not its range, so three observations correspond to three unknown ranges. The dynamical model ties the states at the three epochs together by requiring that they be propagated from one and the same orbit, and after the other unknowns are eliminated this compatibility condition becomes a polynomial equation in a single range unknown, whose number of real roots is the number of candidate orbits. In the two-body problem the classical Gauss method leads to an eighth-degree equation with at most three real roots. Under the circular restricted three-body problem the dynamics contain the lunar gravity and the Coriolis and centrifugal terms of the rotating frame, the polynomial takes a different form after elimination, and the number of real roots can reach four. The same observations may therefore correspond to four distinct orbits that coincide in direction and differ only in range. In engineering, an initial orbit determination algorithm has to enumerate all real roots, refine each candidate orbit by least squares, and reject wrong solutions with later observations or range data, otherwise the target is cataloged on a wrong orbit. The optical surveillance of cislunar objects involves short arcs, large distances, and complex dynamics, so the multiple solutions phenomenon arises more readily. Multi-hypothesis approaches track each candidate orbit as an independent hypothesis in parallel and discard inconsistent hypotheses as new observations arrive, which is a common way to handle multiple solutions in short-arc angles-only orbit determination \cite{baduraMultihypothesisApproachAnglesonly2026}.

## Related Concepts

- Linked, Autonomous, Interplanetary Satellite Orbit Navigation, LiAISON
- Free Space Loss
- Flyby Phase
- Sum Linear Combination
- [Laplace Method](/en/glossary/dynamics/foundations/laplace-method/)
- [Very Short Arc (VSA)](/en/glossary/navigation/very-short-arc/)
- [Angles-Only Orbit Determination](/en/glossary/navigation/angles-only-orbit-determination/)
- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)

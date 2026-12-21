---
title: Spiral Region
description: The region of the initial costate trajectory where S>12, corresponding to a multi-revolution (more than 10 revolutions) low-thrust spiral transfer, with the thrust direction approximately tangential to the orbit.
keywords: spiral region, Spiral Region, orbital dynamics, control theory, optimal control
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Spiral Region
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Spiral Region Explained | Term Definition
  description: The region of the initial costate trajectory where S>12, corresponding to a multi-revolution (more than 10 revolutions) low-thrust spiral transfer, with the thrust direction approximately tangential to the orbit.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Spiral Region Explained | Term Definition
  description: The region of the initial costate trajectory where S>12, corresponding to a multi-revolution (more than 10 revolutions) low-thrust spiral transfer, with the thrust direction approximately tangential to the orbit.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/spiral-region/
---

# Spiral Region

## Definition

The spiral region is a region of the analytical initial costate solutions for low-thrust transfers, delimited by a parameter S. It is the part where S exceeds 12 and corresponds to multi-revolution low-thrust spiral transfers of more than ten revolutions, in which the thrust direction is approximately tangential to the orbit \cite{thorneOptimalContinuousthrustOrbit1996}.

## Physical Mechanism and Engineering Value

In an indirect method the thrust direction follows the primer vector, the velocity costate, and the thrust magnitude is set by a switching function, so numerical shooting needs an initial costate. The time scale of a multi-revolution spiral is long, the initial costates become very small and sensitive as the number of revolutions grows, and a direct guess rarely converges. With a small continuous thrust the orbit changes only slightly per revolution, and averaging over one revolution brings the optimal thrust direction close to the tangent, so the initial costates admit an analytical approximation. Classifying transfers by revolution count and orbit radius ratio splits the parameter plane of these solutions into regions, and the spiral region is the many-revolution part.

Analytical costate initialization for many-revolution geocentric low-thrust trajectories follows the same idea \cite{WuDi2021}. In cislunar space a low-thrust spacecraft climbs from a low Earth orbit in a spiral through many revolutions before reaching the lunar sphere of influence, and this leg lies in the spiral region. The near-tangential thrust lets relations such as Edelbaum's equation estimate the velocity increment and flight time, and the analytical costates serve as initial guesses for indirect shooting. The region also warns that costate scales in multi-revolution legs differ greatly from single-revolution legs, so node counts and costate scaling must be adjusted accordingly.

## Related Concepts

- [Hill Model](/en/glossary/dynamics/libration-point-orbits/hill-region-and-hill-problem/)
- [Formation Fixed Relative to Inertial Frame](/en/glossary/dynamics/relative-guidance-control/spacecraft-formation-flying/)
- [Perturbed Lambert Problem](/en/glossary/dynamics/perturbation-models/perturbed-lambert-problem/)
- Probe Targeting
- [Low-Thrust Trajectory](/en/glossary/orbits/low-thrust-trajectory/)
- [Edelbaum's Equation](/en/glossary/dynamics/foundations/edelbaums-equation/)
- [Indirect Shooting](/en/glossary/dynamics/optimal-control/indirect-shooting/)

---
title: Observation Constellation
description: A constellation designed for a specific observation target, such as Earth polar regions or the lunar south pole, using orbits close to the target (for example, cloverleaf orbits or L2 vertical Lyapunov orbits) to achieve continuous coverage.
keywords: Observation Constellation, observation constellation, astronomical observation, radio astronomy, optical navigation
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Observation Constellation
  desc: One-stop learning for cislunar space research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Observation Constellation Explained | Term Definition
  description: A constellation designed for a specific observation target, such as Earth polar regions or the lunar south pole, using orbits close to the target (for example, cloverleaf orbits or L2 vertical Lyapunov orbits) to achieve continuous coverage.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Observation Constellation Explained | Term Definition
  description: A constellation designed for a specific observation target, such as Earth polar regions or the lunar south pole, using orbits close to the target (for example, cloverleaf orbits or L2 vertical Lyapunov orbits) to achieve continuous coverage.
  image: /logo.png
permalink: /en/glossary/observation/observation-constellation/
---

# Observation Constellation

## Definition

An observation constellation is a group of spacecraft designed for a specific observation target, such as Earth's polar regions or the lunar south pole. It uses multi-body orbits close to the target, for example cloverleaf orbits or vertical Lyapunov orbits about Earth-Moon L2, to achieve continuous coverage \cite{heReviewCislunarConstellation2026}.

## Physical Mechanism and Engineering Value

The visibility time of a single spacecraft is limited by orbital geometry: gaps appear whenever the target is occulted, too far away, or outside the field of view. An observation constellation removes gaps through complementary phases and orbit families, obtains angle intersection or triangulation geometry through baselines, and tolerates single-point failures through redundancy. Design variables are the number of satellites, the orbit family and amplitude of each, the phase distribution, and the payload field of view. Metrics are coverage time percentage, longest gap, access frequency, and range or resolution.

Cislunar observation constellations are characterized by multi-body orbits that hover near the target. Earth's poles and the lunar south pole are hard to watch continuously from low Earth or low lunar orbit, while spacecraft near the libration points can stay above the target for long periods. Vertical Lyapunov orbits around Earth-Moon L2 look down on the lunar south pole from the far side and are a typical choice in lunar south pole coverage studies, and cloverleaf orbits, named after their shape, are another family of near-target periodic orbits \cite{grebowMultibodyOrbitArchitectures2008}. Most libration-point orbits are unstable, so the design must include station-keeping cost and phase control. A review of cislunar constellation design shows that the core of constellation optimization is exactly the trade among coverage, geometry, and keeping cost \cite{heReviewCislunarConstellation2026}.

## Related Concepts

- [Lunar-Based Low-Frequency Radio Astronomy](/en/glossary/observation/lunar-based-low-frequency-radio-astronomy/)
- [Kordylewski Clouds](/en/glossary/observation/kordylewski-clouds/)
- Field of View
- Observation Accuracy
- [Vertical Lyapunov Orbit](/en/glossary/dynamics/libration-point-orbits/vertical-lyapunov-orbit/)
- [Lyapunov Orbit](/en/glossary/orbits/lyapunov-orbit/)
- [Cislunar Domain Awareness](/en/glossary/observation/cda/)

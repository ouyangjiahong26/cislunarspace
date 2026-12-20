---
title: Solar Gravity
description: The gravitational effect of the Sun on spacecraft in the Earth-Moon system, and the dominant perturbation source near triangular libration points. Adding solar gravity to the restricted three-body problem yields the restricted four-body problem, which is difficult to solve analytically. In NASA Goddard's Swingby software, the Sun-Earth distance is set to 1 AU, and the solar gravitational constant is 333000 times that of the Earth. For relative motion at triangular libration points, neglecting solar gravity leads to a peak error of about 110 km (relative position error of about 1800%).
keywords: solar gravity, Solar Gravity, orbit design, optimal control, dynamics modeling, impulsive maneuver
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: Solar Gravity
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Solar Gravity Explained | Term Definition
  description: The gravitational effect of the Sun on spacecraft in the Earth-Moon system, and the dominant perturbation source near triangular libration points. Adding solar gravity to the restricted three-body problem yields the restricted four-body problem, which is difficult to solve analytically. In NASA Goddard's Swingby software, the Sun-Earth distance is set to 1 AU, and the solar gravitational constant is 333000 times that of the Earth. For relative motion at triangular libration points, neglecting solar gravity leads to a peak error of about 110 km (relative position error of about 1800%).
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Solar Gravity Explained | Term Definition
  description: The gravitational effect of the Sun on spacecraft in the Earth-Moon system, and the dominant perturbation source near triangular libration points. Adding solar gravity to the restricted three-body problem yields the restricted four-body problem, which is difficult to solve analytically. In NASA Goddard's Swingby software, the Sun-Earth distance is set to 1 AU, and the solar gravitational constant is 333000 times that of the Earth. For relative motion at triangular libration points, neglecting solar gravity leads to a peak error of about 110 km (relative position error of about 1800%).
  image: /logo.png
permalink: /en/glossary/dynamics/perturbation-models/solar-gravity/
---

# Solar Gravity

## Definition

The gravitational effect of the Sun on spacecraft in the Earth-Moon system, and the dominant perturbation source near triangular libration points. Adding solar gravity to the restricted three-body problem yields the restricted four-body problem, which is difficult to solve analytically. In NASA Goddard's Swingby software, the Sun-Earth distance is set to 1 AU, and the solar gravitational constant is 333000 times that of the Earth. For relative motion at triangular libration points, neglecting solar gravity leads to a peak error of about 110 km (relative position error of about 1800%), so solar gravity must be included in the model\cite{catlinEarthmoonTriangularLibration2007}.

## Application Value

It is used to analyze the motion characteristics of spacecraft in complex gravitational fields, and to assess the accuracy ceiling of navigation systems and guide filter design.

## Related Concepts

- [Adjoint-Control Transformation](/en/glossary/dynamics/optimal-control/adjoint-control-transformation/)
- [Lyapunov Orbit](/en/glossary/orbits/lyapunov-orbit/)
- State Transition Matrix

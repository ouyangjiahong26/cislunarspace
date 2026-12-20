---
title: Perilune Database
description: A trajectory-segment dataset built with a Monte Carlo trajectory shooting method. It stores spacecraft state vectors upon arrival at perilune from different departure conditions, velocity changes before and after impulses, and characteristics such as perilune altitude and velocity direction. Database entries are matched by perilune altitude, velocity direction, and distance from the Earth-Moon orbital plane, making the database a core data source for trajectory patching.
keywords: Perilune Database, Perilune Database, , orbital dynamics, three-body problem, libration points
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: Perilune Database
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Perilune Database Explained | Term Definition
  description: A trajectory-segment dataset built with a Monte Carlo trajectory shooting method. It stores spacecraft state vectors upon arrival at perilune from different departure conditions, velocity changes before and after impulses, and characteristics such as perilune altitude and velocity direction. Database entries are matched by perilune altitude, velocity direction, and distance from the Earth-Moon orbital plane, making the database a core data source for trajectory patching.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Perilune Database Explained | Term Definition
  description: A trajectory-segment dataset built with a Monte Carlo trajectory shooting method. It stores spacecraft state vectors upon arrival at perilune from different departure conditions, velocity changes before and after impulses, and characteristics such as perilune altitude and velocity direction. Database entries are matched by perilune altitude, velocity direction, and distance from the Earth-Moon orbital plane, making the database a core data source for trajectory patching.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/perilune-database/
---

# Perilune Database

## Definition

A trajectory-segment dataset built with a Monte Carlo trajectory shooting method. It stores spacecraft state vectors upon arrival at perilune from different departure conditions, velocity changes before and after impulses, and characteristics such as perilune altitude and velocity direction. Database entries are matched by perilune altitude, velocity direction, and distance from the Earth-Moon orbital plane, making the database a core data source for trajectory patching.

## Application Value

The perilune database stores a large number of Monte Carlo trajectory shooting results. During spacecraft trajectory planning, state vectors matching given conditions can be queried directly to quickly obtain key parameters such as perilune altitude and velocity direction, enabling efficient patching of trajectory segments\cite{pengLowenergyTransfersLunar2024}.

## Related Concepts

- Asymptotic Solution
- Non-axisymmetric Satellite
- [Libration Point Orbit Cataloging](/en/glossary/orbits/libration-point-periodic-orbit/)
- [Floquet Modal Method](/en/glossary/dynamics/libration-point-orbits/floquet-modal-method/)

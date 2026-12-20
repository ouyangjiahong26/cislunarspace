---
title: Backward Integration Method
description: A trajectory computation method that integrates backward in time from the terminal state of a known optimal solution to shrink the radius of the departure orbit. Exploiting the property that the optimal control solution approximates tangential thrust control during the escape phase, backward integration makes the orbit radius spiral down. Combined with intermediate circular-orbit velocity corrections, the departure orbit is progressively reduced from a large circular orbit to geosynchronous orbit.
keywords: Backward Integration Method, Backward Integration Method, orbital dynamics, three-body problem, libration point
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: Backward Integration Method
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Backward Integration Method Explained | Term Definition
  description: A trajectory computation method that integrates backward in time from the terminal state of a known optimal solution to shrink the radius of the departure orbit. Exploiting the property that the optimal control solution approximates tangential thrust control during the escape phase, backward integration makes the orbit radius spiral down. Combined with intermediate circular-orbit velocity corrections, the departure orbit is progressively reduced from a large circular orbit to geosynchronous orbit.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Backward Integration Method Explained | Term Definition
  description: A trajectory computation method that integrates backward in time from the terminal state of a known optimal solution to shrink the radius of the departure orbit. Exploiting the property that the optimal control solution approximates tangential thrust control during the escape phase, backward integration makes the orbit radius spiral down. Combined with intermediate circular-orbit velocity corrections, the departure orbit is progressively reduced from a large circular orbit to geosynchronous orbit.
  image: /logo.png
permalink: /en/glossary/dynamics/numerical-methods/backward-integration-method/
---

# Backward Integration Method

> Author of this article: 天疆说
>
> Source of this article: [Cislunar Space Beginner's Guide](https://cislunarspace.cn)

## Definition

A trajectory computation method that integrates backward in time from the terminal state of a known optimal solution to shrink the radius of the departure orbit. Exploiting the property that the optimal control solution approximates tangential thrust control during the escape phase, backward integration makes the orbit radius spiral down\cite{duNovelCalculationMethod2024}. Combined with intermediate circular-orbit velocity corrections, the departure orbit is progressively reduced from a large circular orbit to geosynchronous orbit.

## Application Value

The backward integration method solves trajectory problems by integrating from the endpoint and is one of the common methods for solving boundary value problems.

## Related Concepts

- Asymptotic Solution
- [Perilune Database](/glossary/dynamics/foundations/perilune-database/)
- [Libration Point Orbit Cataloging](/glossary/orbits/libration-point-periodic-orbit/)
- [Floquet Modal Method](/glossary/dynamics/libration-point-orbits/floquet-modal-method/)

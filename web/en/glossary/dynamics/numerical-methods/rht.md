---
title: Receding Horizon Targeting
description: A numerical method for constructing long-duration nominal orbits in an ephemeris model. It decomposes a long integration into several short segments, performs targeting corrections within each segment, and advances segment by segment to maintain orbit accuracy. It is suitable for cases such as NRHO that require a nominal orbit lasting several years, where direct differential correction struggles to converge. The cost is a small velocity discontinuity between segments, of order about 1 mm/s per revolution.
keywords: receding horizon targeting, Receding Horizon Targeting, RHT, dynamics
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: Receding Horizon Targeting
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Receding Horizon Targeting Explained | Term Definition
  description: A numerical method for constructing long-duration nominal orbits in an ephemeris model. It decomposes a long integration into several short segments, performs targeting corrections within each segment, and advances segment by segment to maintain orbit accuracy. It is suitable for cases such as NRHO that require a nominal orbit lasting several years, where direct differential correction struggles to converge. The cost is a small velocity discontinuity between segments, of order about 1 mm/s per revolution.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Receding Horizon Targeting Explained | Term Definition
  description: A numerical method for constructing long-duration nominal orbits in an ephemeris model. It decomposes a long integration into several short segments, performs targeting corrections within each segment, and advances segment by segment to maintain orbit accuracy. It is suitable for cases such as NRHO that require a nominal orbit lasting several years, where direct differential correction struggles to converge. The cost is a small velocity discontinuity between segments, of order about 1 mm/s per revolution.
  image: /logo.png
permalink: /en/glossary/dynamics/numerical-methods/rht/
---

# Receding Horizon Targeting

## Definition

A numerical method for constructing long-duration nominal orbits in an ephemeris model\cite{PerformanceAnalysisImpulsive2022}. It decomposes a long integration into several short segments, performs targeting corrections within each segment, and advances segment by segment to maintain orbit accuracy. It is suitable for cases such as NRHO that require a nominal orbit lasting several years, where direct differential correction struggles to converge\cite{williams2017targeting}. The cost is a small velocity discontinuity between segments, of order about 1 mm/s per revolution.

## Application Value

This term has important application value in cislunar mission planning and execution.

## Related Concepts

- [Hidden-Genes Genetic Algorithm (HGGA)](/en/glossary/fundamentals/hidden-genes-genetic-algorithm/)
- [Variable-Size Design Space (VSDS)](/en/glossary/fundamentals/variable-size-design-space/)
- [Station-Keeping](/en/glossary/dynamics/relative-guidance-control/station-keeping/)
- Target Point Method

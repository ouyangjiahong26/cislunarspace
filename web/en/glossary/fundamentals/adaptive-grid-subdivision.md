---
title: Adaptive Grid Subdivision
description: A set-oriented numerical method. Starting from an initial rectangle containing the target set, the method repeatedly bisects the radius along each coordinate direction to generate a family of increasingly smaller rectangular grids. After each subdivision step, only cells that intersect the target set are retained and the rest are discarded. The grid resolution in each dimension can be set independently, making the method suitable for computing invariant sets of different dimensions. This article applies it to constructing covers on the Poincaré section to systematically detect intersections of invariant manifolds.
keywords: adaptive grid subdivision, Adaptive Grid Subdivision, spacecraft, fundamentals, coordinates
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Adaptive Grid Subdivision
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Adaptive Grid Subdivision Explained | Term Definition
  description: A set-oriented numerical method. Starting from an initial rectangle containing the target set, the method repeatedly bisects the radius along each coordinate direction to generate a family of increasingly smaller rectangular grids. After each subdivision step, only cells that intersect the target set are retained and the rest are discarded. The grid resolution in each dimension can be set independently, making the method suitable for computing invariant sets of different dimensions. This article applies it to constructing covers on the Poincaré section to systematically detect intersections of invariant manifolds.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Adaptive Grid Subdivision Explained | Term Definition
  description: A set-oriented numerical method. Starting from an initial rectangle containing the target set, the method repeatedly bisects the radius along each coordinate direction to generate a family of increasingly smaller rectangular grids. After each subdivision step, only cells that intersect the target set are retained and the rest are discarded. The grid resolution in each dimension can be set independently, making the method suitable for computing invariant sets of different dimensions. This article applies it to constructing covers on the Poincaré section to systematically detect intersections of invariant manifolds.
  image: /logo.png
permalink: /en/glossary/fundamentals/adaptive-grid-subdivision/
---

# Adaptive Grid Subdivision

## Definition

A set-oriented numerical method. Starting from an initial rectangle containing the target set, the method repeatedly bisects the radius along each coordinate direction to generate a family of increasingly smaller rectangular grids. After each subdivision step, only cells that intersect the target set are retained and the rest are discarded. The grid resolution in each dimension can be set independently, making the method suitable for computing invariant sets of different dimensions. This article applies it to constructing covers on the Poincaré section to systematically detect intersections of invariant manifolds\cite{zanzotteraIntersectingInvariantManifolds2012}.

## Application Value

Invariant manifold theory is a key tool for combining low-energy transfer orbit design with dynamical analysis. In practical missions, the appropriate analysis method must be selected according to the specific application scenario and constraints.

## Related Concepts

- On-Board Software
- Barycentric Coordinate Time (TCB)
- Horizontal Coordinate System

## References

- Dellnitz and Junge, 2002

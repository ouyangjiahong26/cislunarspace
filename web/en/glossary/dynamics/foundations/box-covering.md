---
title: Box Covering
description: A set-covering method implemented in the GAIO software. By refining a grid over the high-dimensional space in which the Poincaré map lives, it gradually constructs families of ever smaller rectangular boxes to approximate the target set. Only boxes intersecting the target set are retained, forming a discrete approximation of the intersections between invariant manifolds and the section. The method can systematically detect connecting points between manifolds of different restricted three-body problems and control intersection errors in configuration space to a preset accuracy.
keywords: Box Covering, Box Covering, trajectory optimization, control theory, nonlinear control
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: Box Covering
  desc: A one-stop learning resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Box Covering Explained | Term Definition
  description: A set-covering method implemented in the GAIO software. By refining a grid over the high-dimensional space in which the Poincaré map lives, it gradually constructs families of ever smaller rectangular boxes to approximate the target set. Only boxes intersecting the target set are retained, forming a discrete approximation of the intersections between invariant manifolds and the section. The method can systematically detect connecting points between manifolds of different restricted three-body problems and control intersection errors in configuration space to a preset accuracy.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Box Covering Explained | Term Definition
  description: A set-covering method implemented in the GAIO software. By refining a grid over the high-dimensional space in which the Poincaré map lives, it gradually constructs families of ever smaller rectangular boxes to approximate the target set. Only boxes intersecting the target set are retained, forming a discrete approximation of the intersections between invariant manifolds and the section. The method can systematically detect connecting points between manifolds of different restricted three-body problems and control intersection errors in configuration space to a preset accuracy.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/box-covering/
---

# Box Covering

> Author of this article: 天疆说
>
>Site address: [https://cislunarspace.cn](https://cislunarspace.cn)

## Definition

A set-covering method implemented in the GAIO software\cite{SetOrientedNumerical2002}. By refining a grid over the high-dimensional space in which the Poincaré map lives, it gradually constructs families of ever smaller rectangular boxes to approximate the target set. Only boxes intersecting the target set are retained, forming a discrete approximation of the intersections between invariant manifolds and the section. The method can systematically detect connecting points between manifolds of different restricted three-body problems and control intersection errors in configuration space to a preset accuracy\cite{zanzotteraIntersectingInvariantManifolds2012}.

## Application Value

Based on the definition of this term, it has important application value in cislunar missions. For example, in orbit design, its characteristics can be used for transfer orbit optimization. In orbit maintenance, it enables precise orbit control. In navigation and orbit determination, it can be used to improve state estimation accuracy. In mission planning, it can assist in deciding the timing and strategy of orbit transfers. Specific engineering applications require comprehensive analysis combining mission constraints and orbital characteristics.

## Related Concepts

- [Differential Correction](/glossary/dynamics/numerical-methods/differential-correction/)
- [Indirect Methods](/glossary/dynamics/optimal-control/indirect-methods/)
- Resonance Conditions
- Low-Thrust Equilibrium Points

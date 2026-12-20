---
title: Precomputed Variational Data
description: A strategy that pre-integrates variational equations around a reference orbit and stores the state transition matrices and tensors. The time interval of the reference orbit is divided into 2^m equal subintervals, and the first- and second-order variational equations are integrated on each subinterval, storing the corresponding STM and STT. In the online stage, the precomputed data are concatenated via the cocycle property, avoiding numerical integration every time the optimal control problem is solved.
keywords: Precomputed Variational Data, coordinate system, spacecraft, orbit, precomputed variational data
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Precomputed Variational Data
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Precomputed Variational Data Explained | Term Definition
  description: A strategy that pre-integrates variational equations around a reference orbit and stores the state transition matrices and tensors. The time interval of the reference orbit is divided into 2^m equal subintervals, and the first- and second-order variational equations are integrated on each subinterval, storing the corresponding STM and STT. In the online stage, the precomputed data are concatenated via the cocycle property, avoiding numerical integration every time the optimal control problem is solved.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Precomputed Variational Data Explained | Term Definition
  description: A strategy that pre-integrates variational equations around a reference orbit and stores the state transition matrices and tensors. The time interval of the reference orbit is divided into 2^m equal subintervals, and the first- and second-order variational equations are integrated on each subinterval, storing the corresponding STM and STT. In the online stage, the precomputed data are concatenated via the cocycle property, avoiding numerical integration every time the optimal control problem is solved.
  image: /logo.png
permalink: /en/glossary/fundamentals/precomputed-variational-data/
---

# Precomputed Variational Data

## Definition

A strategy that pre-integrates variational equations around a reference orbit and stores the state transition matrices and tensors. The time interval of the reference orbit is divided into 2^m equal subintervals, and the first- and second-order variational equations are integrated on each subinterval, storing the corresponding STM and STT. In the online stage, the precomputed data are concatenated via the cocycle property, avoiding numerical integration every time the optimal control problem is solved \cite{jacksonkulikStateTransitionTensors2023}.

## Application Value

In spacecraft dynamics analysis and design, this concept plays an important role in understanding the motion characteristics of spacecraft in cislunar space and in mission design.

## Related Concepts

- Suborbital
- [Optimal Relative Motion Control](/en/glossary/dynamics/optimal-control/fuel-optimal/)
- Rocket Staging
- Cross-Product Matrix / Skew-Symmetric Matrix

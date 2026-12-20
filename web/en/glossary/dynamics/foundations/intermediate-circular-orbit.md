---
title: Intermediate Circular Orbit
description: A local circular orbit used for segmented velocity correction in the backward integration method. Because long backward integration is perturbed by lunar gravity and deviates from the approximate tangential direction, at the endpoint reached in each backward integration step a local circular-orbit velocity is computed, the spacecraft velocity is corrected by shooting to match the circular orbit, and this is used as the new starting point to continue the optimization, ensuring convergence of the computation.
keywords: intermediate circular orbit, Intermediate Circular Orbit, orbital dynamics, attitude control, stability
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: Intermediate Circular Orbit
  desc: A one-stop resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Intermediate Circular Orbit Explained | Term Definition
  description: A local circular orbit used for segmented velocity correction in the backward integration method. Because long backward integration is perturbed by lunar gravity and deviates from the approximate tangential direction, at the endpoint reached in each backward integration step a local circular-orbit velocity is computed, the spacecraft velocity is corrected by shooting to match the circular orbit, and this is used as the new starting point to continue the optimization, ensuring convergence of the computation.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Intermediate Circular Orbit Explained | Term Definition
  description: A local circular orbit used for segmented velocity correction in the backward integration method. Because long backward integration is perturbed by lunar gravity and deviates from the approximate tangential direction, at the endpoint reached in each backward integration step a local circular-orbit velocity is computed, the spacecraft velocity is corrected by shooting to match the circular orbit, and this is used as the new starting point to continue the optimization, ensuring convergence of the computation.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/intermediate-circular-orbit/
---

# Intermediate Circular Orbit

## Definition

A local circular orbit used for segmented velocity correction in the backward integration method. Because long backward integration is perturbed by lunar gravity and deviates from the approximate tangential direction, at the endpoint reached in each backward integration step a local circular-orbit velocity is computed, the spacecraft velocity is corrected by shooting to match the circular orbit, and this is used as the new starting point to continue the optimization, ensuring convergence of the computation\cite{duNovelCalculationMethod2024}.

## Application Value

This term has important application value in cislunar missions. In orbit design, it can be used to optimize transfer trajectories and reduce mission fuel consumption. In attitude control and dynamics analysis, it helps understand the motion characteristics of spacecraft in complex gravitational fields and provides theoretical support for mission planning. In navigation and orbit determination, methods based on this term can improve orbit prediction accuracy and support the development of autonomous navigation algorithms.

## Related Concepts

- [Unstable Manifold](/en/glossary/dynamics/libration-point-orbits/invariant-manifold/)

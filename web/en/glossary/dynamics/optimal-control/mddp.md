---
title: Multiple-Shooting Differential Dynamic Programming (MDDP)
description: An optimization framework that decomposes a multi-phase trajectory into multiple independent phases, each running its own HDDP iterations. Unlike the full-trajectory derivative coupling in multi-phase HDDP, MDDP first optimizes each phase independently in each iteration and then updates the initial and terminal states of each phase through an outer trust-region step, thereby confining the influence of sensitive segments such as gravity assists to their own phases. Each phase can be computed in parallel, making it suitable for long-duration trajectories with multiple gravity assists or complex maneuvers.
keywords: Multiple-Shooting Differential Dynamic Programming, MDDP, dynamics
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: Multiple-Shooting Differential Dynamic Programming
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Multiple-Shooting Differential Dynamic Programming Explained | Term Definition
  description: An optimization framework that decomposes a multi-phase trajectory into multiple independent phases, each running its own HDDP iterations. Unlike the full-trajectory derivative coupling in multi-phase HDDP, MDDP first optimizes each phase independently in each iteration and then updates the initial and terminal states of each phase through an outer trust-region step, thereby confining the influence of sensitive segments such as gravity assists to their own phases. Each phase can be computed in parallel, making it suitable for long-duration trajectories with multiple gravity assists or complex maneuvers.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Multiple-Shooting Differential Dynamic Programming Explained | Term Definition
  description: An optimization framework that decomposes a multi-phase trajectory into multiple independent phases, each running its own HDDP iterations. Unlike the full-trajectory derivative coupling in multi-phase HDDP, MDDP first optimizes each phase independently in each iteration and then updates the initial and terminal states of each phase through an outer trust-region step, thereby confining the influence of sensitive segments such as gravity assists to their own phases. Each phase can be computed in parallel, making it suitable for long-duration trajectories with multiple gravity assists or complex maneuvers.
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/mddp/
---

# Multiple-Shooting Differential Dynamic Programming (MDDP)

## Definition

An optimization framework that decomposes a multi-phase trajectory into multiple independent phases, each running its own HDDP iterations. Unlike the full-trajectory derivative coupling in multi-phase HDDP, MDDP first optimizes each phase independently in each iteration and then updates the initial and terminal states of each phase through an outer trust-region step, thereby confining the influence of sensitive segments such as gravity assists to their own phases. Each phase can be computed in parallel, making it suitable for long-duration trajectories with multiple gravity assists or complex maneuvers\cite{azizHybridDifferentialDynamic2019}.

## Application Value

The multiple-shooting differential dynamic programming method is used to solve large-scale optimization problems in cislunar mission planning, finding solutions that meet mission requirements under multiple constraints.

## Related Concepts

- [Hybrid Differential Dynamic Programming (HDDP)](/en/glossary/dynamics/optimal-control/hddp/)
- Differential Dynamic Programming (DDP)

## References

- Pellegrini & Russell, 2017, *A multiple-shooting differential dynamic programming algorithm*, AAS/AIAA Astrodynamics Specialist Conference, AAS 17-453

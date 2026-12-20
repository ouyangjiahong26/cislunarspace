---
title: Multiple Shooting Method
description: A boundary value problem solution method that splits the entire trajectory into several short segments and sets state and time variables simultaneously at the nodes, transforming the initial-value-sensitive long-arc computation into a segmented problem with controllable condition number via inter-segment state continuity conditions and differential correction; widely used in libration point orbit continuation, patching, and high-fidelity trajectory optimization.
keywords: Multiple Shooting Method, Multiple Shooting, shooting method, differential correction, boundary value problem, near-rectilinear halo orbit, orbit design
author: 天疆说
date: 2026-10-01
lastUpdated: 2026-11-12
wechatShare:
  title: Multiple Shooting Method
  desc: One-stop learning for cislunar space research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Multiple Shooting Method Explained | Term Definition
  description: A boundary value problem solution method that splits the entire trajectory into several short segments and sets state and time variables simultaneously at the nodes, transforming the initial-value-sensitive long-arc computation into a segmented problem with controllable condition number via inter-segment state continuity conditions and differential correction; widely used in libration point orbit continuation, patching, and high-fidelity trajectory optimization.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Multiple Shooting Method Explained | Term Definition
  description: A boundary value problem solution method that splits the entire trajectory into several short segments and sets state and time variables simultaneously at the nodes, transforming the initial-value-sensitive long-arc computation into a segmented problem with controllable condition number via inter-segment state continuity conditions and differential correction; widely used in libration point orbit continuation, patching, and high-fidelity trajectory optimization.
  image: /logo.png
permalink: /en/glossary/orbits/multiple-shooting/
aliases:
  - Multiple Shooting
  - 多重打靶
  - 多段打靶
related:
  - ref: orbits/ssdc
    relation: related
  - ref: orbits/nrho
    relation: related
  - ref: orbits/halo-orbit
    relation: related
  - ref: dynamics/foundations/gmos-algorithm
    relation: related
  - ref: orbits/multi-revolution-transfer
    relation: related
---

# Multiple Shooting Method

## Definition

The multiple shooting method is a class of numerical methods for solving orbital boundary value problems: split the entire trajectory into several short segments, set state and time variables simultaneously at each node, integrate each segment independently first, then construct correction equations from inter-segment state continuity conditions and boundary conditions, and iteratively adjust all variables simultaneously by differential correction or optimization. Compared with single shooting, which sets initial values only at the starting point, multiple shooting shortens the sensitivity accumulation time of each segment, keeps the condition number of the state transition matrix controllable, and thus significantly improves convergence for long-arc problems. The selection of shooting segments and the placement of patch points are themselves key to the method's success \cite{liuNoteComputationMultirevolution2025}. Unlike the nested iteration of [two-level differential correction](/en/glossary/dynamics/numerical-methods/two-level-differential-correction/), multiple shooting puts all patch point states and times into one correction system solved at once, with no position-level and velocity-level distinction among patch points.

## Lineage and Applications in Cislunar Orbit Design

- Multi-revolution near-rectilinear halo orbit computation: direct correction of multi-revolution near-rectilinear halo orbits under ephemeris models is difficult to converge, especially for members with very low perilune. From the multiple shooting perspective, first analyze the influence of the state transition matrix via condition number analysis, then select suitable trajectory segments and patch points, which can markedly improve convergence and computation under ephemeris models \cite{liuNoteComputationMultirevolution2025}.
- Long-duration near-rectilinear halo orbit design: split the near-rectilinear halo orbit into several convertible short segments, first convert each segment to the ephemeris model with multiple shooting, then patch them step by step with multiple shooting into a complete long-duration ephemeris reference orbit covering the spacecraft lifetime, and evaluate the low-energy stationkeeping cost with a target-point method \cite{ZhuYanWeiXingLiMoXingXiaJiYuDuoChongDaBaPinJieDeChangQiJinZhiXianYunGuiDaoSheJiFangFa2026}.
- Near-rectilinear halo orbit targeting: transfer design to a cislunar near-rectilinear halo orbit for crewed exploration is constructed with a target-pointing framework, in which multiple shooting incorporates multiple approach arcs and insertion conditions into a unified correction problem \cite{williams2017targeting}.
- High-fidelity multi-flyby optimization: high-fidelity trajectory optimization with multiple planetary flybys uses multiple shooting to organize all flyby segments and maneuver points, satisfying encounter and constraint conditions simultaneously under a high-fidelity ephemeris model \cite{ellisonHighfidelityMultipleflybyTrajectory2020}.

## Related Concepts

- [Single Shooting Differential Corrector](/en/glossary/orbits/ssdc/)
- [Two-Level Differential Correction](/en/glossary/dynamics/numerical-methods/two-level-differential-correction/)
- [Indirect Shooting](/en/glossary/dynamics/optimal-control/indirect-shooting/)
- [Direct Shooting](/en/glossary/dynamics/optimal-control/direct-shooting/)
- [Near-Rectilinear Halo Orbit](/en/glossary/orbits/nrho/)
- [Halo Orbit](/en/glossary/orbits/halo-orbit/)

- [GMOS Algorithm](/en/glossary/dynamics/foundations/gmos-algorithm/)
- [Multi-Revolution Transfer](/en/glossary/orbits/multi-revolution-transfer/)

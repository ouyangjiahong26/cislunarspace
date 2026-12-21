---
title: Real Force Model
description: A mechanical model of the real Earth-Moon system that accounts for lunar orbital eccentricity and solar gravitational perturbations. It is closer to the actual flight environment than the circular restricted three-body problem.
keywords: real force model, Real Force Model, orbital mechanics, optimal control, trajectory optimization
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Real Force Model
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Real Force Model Explained | Term Definition
  description: A mechanical model of the real Earth-Moon system that accounts for lunar orbital eccentricity and solar gravitational perturbations. It is closer to the actual flight environment than the circular restricted three-body problem.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Real Force Model Explained | Term Definition
  description: A mechanical model of the real Earth-Moon system that accounts for lunar orbital eccentricity and solar gravitational perturbations. It is closer to the actual flight environment than the circular restricted three-body problem.
  image: /logo.png
permalink: /en/glossary/dynamics/perturbation-models/real-force-model/
---

# Real Force Model

## Definition

A real force model is a mechanical model of the Earth-Moon system that accounts for the eccentricity and inclination of the lunar orbit and for solar gravitational perturbations, so it is closer to the actual flight environment than the circular restricted three-body problem. It takes body positions from ephemerides, its equations of motion depend explicitly on time, and no Jacobi integral exists \cite{liuApplicationTwoSpecial2014}.

## Physical Mechanism and Engineering Value

The circular restricted three-body problem simplifies the lunar orbit to a circle, drops the Sun, and keeps two primaries, which buys an autonomous rotating frame and a set of geometric tools. A real force model removes these assumptions: the Earth-Moon distance varies with eccentricity, the lunar orbital plane is inclined to the Earth's equator, the Sun acts as a third body, and the Moon's position is interpolated from an ephemeris. The closed periodic orbits then become quasi-periodic or slowly drifting trajectories, and integrating them unchanged gradually departs from the design values.

The standard practice is layered use. Orbits are searched and screened in the circular restricted three-body problem, then transitioned to the real force model with multiple shooting or differential correction. The transitioned orbits are used to assess station-keeping needs, navigation errors, and launch windows \cite{parkAssessmentDynamicalModels2024}. The real force model is also the basis of precision orbit determination, and both lunar satellite orbit determination and the search for halo orbits are done in it \cite{liuApplicationTwoSpecial2014,ZhangShouYuTaiYangXiZhenShiLiMoXingXiaHaloGuiDaoDeXunZhao2009}. The price is a marked increase in computation and sensitivity to initial guesses, so it sits at the end of the design chain rather than in global searches.

## Related Concepts

- [Hybrid Differential Dynamic Programming (HDDP)](/en/glossary/dynamics/optimal-control/hddp/)
- [Shape Method](/en/glossary/dynamics/optimal-control/shape-based-method/)
- Differential Dynamic Programming (DDP)
- Second-Order Cone Programming (SOCP)
- [Full Force Model](/en/glossary/dynamics/perturbation-models/full-force-model/)
- [Circular Restricted Three-Body Problem (CR3BP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
- [Ephemeris-Based N-Body Model](/en/glossary/dynamics/libration-point-orbits/ephemeris-based-n-body-model/)

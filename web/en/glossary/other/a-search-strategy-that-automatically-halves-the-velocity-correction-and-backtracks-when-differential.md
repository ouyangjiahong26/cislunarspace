---
title: Adaptive Backtracking Search
description: A search strategy that automatically halves the velocity-increment correction and backtracks when the differential correction iteration falls into an erroneous region (integration reaches the fixed time limit but the flight path angle violates the constraint). In the strongly nonlinear phase space around Halo orbits, standard differential correction tends to diverge or converge to large-impulse trajectories. The backtracking search progressively reduces the correction step size so that the iteration escapes the erroneous region and finds a solution satisfying the termination condition, thereby improving convergence robustness.
keywords: adaptive backtracking search, A search strategy that automatically halves the velocity correction and backtracks when differential correction iteration enters an erroneous region (integration reaches the fixed time limit without satisfying the flight path angle constraint). In the strongly nonlinear phase space around Halo orbits, standard differential correction tends to diverge or converge to large-impulse trajectories. Backstepping search progressively reduces the correction step size until the iteration escapes the erroneous region and finds a solution satisfying the termination condition, improving convergence robustness., , other
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Adaptive Backtracking Search
  desc: One-stop learning for cislunar space research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Adaptive Backtracking Search Explained | Term Definition
  description: A search strategy that automatically halves the velocity-increment correction and backtracks when the differential correction iteration falls into an erroneous region (integration reaches the fixed time limit but the flight path angle violates the constraint). In the strongly nonlinear phase space around Halo orbits, standard differential correction tends to diverge or converge to large-impulse trajectories. The backtracking search progressively reduces the correction step size so that the iteration escapes the erroneous region and finds a solution satisfying the termination condition, thereby improving convergence robustness.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Adaptive Backtracking Search Explained | Term Definition
  description: A search strategy that automatically halves the velocity-increment correction and backtracks when the differential correction iteration falls into an erroneous region (integration reaches the fixed time limit but the flight path angle violates the constraint). In the strongly nonlinear phase space around Halo orbits, standard differential correction tends to diverge or converge to large-impulse trajectories. The backtracking search progressively reduces the correction step size so that the iteration escapes the erroneous region and finds a solution satisfying the termination condition, thereby improving convergence robustness.
  image: /logo.png
permalink: /en/glossary/other/a-search-strategy-that-automatically-halves-the-velocity-correction-and-backtracks-when-differential/
---

# Adaptive Backtracking Search

## Definition

A search strategy that automatically halves the velocity-increment correction and backtracks when the differential correction iteration falls into an erroneous region (integration reaches the fixed time limit but the flight path angle violates the constraint). In the strongly nonlinear phase space around Halo orbits, standard differential correction tends to diverge or converge to large-impulse trajectories. The backtracking search progressively reduces the correction step size so that the iteration escapes the erroneous region and finds a solution satisfying the termination condition, thereby improving convergence robustness\cite{PengKunJiYuBuBianLiuXingDeDiYueL2DianHaloGuiDaoZhuanYiGuiDaoSheJi2016}.

## Application Value

This concept has important application value in cislunar space research and mission design, involving aspects such as orbit design, navigation and control, or mission planning.

## Related Concepts

- Ant Colony Optimization
- Radioisotope Thermoelectric Generator
- Vertical Take-off Vertical Landing

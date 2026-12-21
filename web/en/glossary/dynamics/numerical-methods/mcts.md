---
title: Monte Carlo Trajectory Shooting (MCTS)
description: A Monte Carlo shooting method that samples parameter sets, propagates the corresponding trajectory segments, and builds a database of candidate transfers and captures.
keywords: Monte Carlo Trajectory Shooting, MCTS, orbital mechanics, dynamics, control
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Monte Carlo Trajectory Shooting (MCTS)
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Monte Carlo Trajectory Shooting (MCTS) Explained | Term Definition
  description: A Monte Carlo shooting method that samples parameter sets, propagates the corresponding trajectory segments, and builds a database of candidate transfers and captures.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Monte Carlo Trajectory Shooting (MCTS) Explained | Term Definition
  description: A Monte Carlo shooting method that samples parameter sets, propagates the corresponding trajectory segments, and builds a database of candidate transfers and captures.
  image: /logo.png
permalink: /en/glossary/dynamics/numerical-methods/mcts/
---

## Definition

Monte Carlo trajectory shooting generates trajectory segments by randomly sampling parameter sets, propagating them, and storing the results in a database for later matching and patching. The parameter sets are usually initial states, maneuver times, impulse magnitudes, or positions on a Poincare section. Sampling follows a given distribution, each trajectory is integrated to its terminal condition, and the results are classified by terminal state. It solves no boundary value problem; it trades statistical coverage of many feasible trajectories for speed \cite{haapalaFrameworkConstructingTransfers2016}.

## Physical Mechanism and Engineering Value

The method is simple, embarrassingly parallel, and covers the whole parameter space in one pass, which suits generating candidate transfers in dynamically sensitive regions such as the vicinity of libration points before differential correction converges them. Its efficiency decays exponentially with dimension and precision, so it is usually paired with a staged strategy: coarse sampling first locates feasible regions, then denser sampling refines them. In Earth-Moon transfers it is used to build transfer databases, assess the statistical distribution of launch windows and collision probabilities, and provide initial guesses for direct methods.

## Related Concepts

- Powered Lunar Flyby (PLF)
- [Planar Circular Restricted Three-Body Problem (PCRTBP)](/en/glossary/dynamics/libration-point-orbits/cr3bp/)
- Insertion Delta-V
- Momentum Integral (MI)
- [Numerical Methods and Orbit Determination](/en/glossary/dynamics/numerical-methods/)
- [Poincaré Section / Surface of Section](/en/glossary/dynamics/libration-point-orbits/poincare-section/)
- [Grouping of Transfers](/en/glossary/orbits/grouping-of-transfers/)

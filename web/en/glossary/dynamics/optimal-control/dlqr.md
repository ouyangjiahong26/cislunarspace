---
title: Discrete Linear Quadratic Regulator
description: An optimal control strategy based on a discrete dynamics model. It forms a quadratic performance index from state deviations and control increments and obtains the optimal feedback gain matrix by recursively solving the Riccati equation. In station keeping, the advantage of DLQR is that the feedback gains can be precomputed and stored, and the infinite-horizon form requires only current-segment information, making it flexible to use.
keywords: Discrete Linear Quadratic Regulator, Discrete Linear Quadratic Regulator, DLQR, dynamics
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Discrete Linear Quadratic Regulator
  desc: A one-stop learning resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Discrete Linear Quadratic Regulator Explained | Term Definition
  description: An optimal control strategy based on a discrete dynamics model. It forms a quadratic performance index from state deviations and control increments and obtains the optimal feedback gain matrix by recursively solving the Riccati equation. In station keeping, the advantage of DLQR is that the feedback gains can be precomputed and stored, and the infinite-horizon form requires only current-segment information, making it flexible to use.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Discrete Linear Quadratic Regulator Explained | Term Definition
  description: An optimal control strategy based on a discrete dynamics model. It forms a quadratic performance index from state deviations and control increments and obtains the optimal feedback gain matrix by recursively solving the Riccati equation. In station keeping, the advantage of DLQR is that the feedback gains can be precomputed and stored, and the infinite-horizon form requires only current-segment information, making it flexible to use.
  image: /logo.png
permalink: /en/glossary/dynamics/optimal-control/dlqr/
---

# Discrete Linear Quadratic Regulator

## Definition

The Discrete Linear Quadratic Regulator (DLQR) is an optimal feedback control strategy built on a discrete-time linear model. It forms a quadratic performance index from the state deviation and the control, solves the discrete Riccati equation recursively to obtain the optimal feedback gain, and applies a linear state feedback. In station keeping in cislunar space the advantages of DLQR are that the feedback gains can be precomputed and stored and that the infinite-horizon form needs only the current segment's information, which makes it flexible to use \cite{lianStationkeepingRealEarth2014,PerformanceAnalysisImpulsive2022}.

## Physical Mechanism and Engineering Value

Divide a periodic orbit into segments and write the terminal deviation of each segment as a linear function of the initial deviation and the control through the state transition matrix. The performance index is the weighted sum of squares of the terminal deviation and of the control. The finite-horizon form recurses backward from the last segment by dynamic programming, solving one Riccati equation per step and producing a gain sequence that changes from segment to segment. The infinite-horizon form lets the recursion converge to a steady state with a constant gain matrix. The weight matrices decide the trade between deviation and fuel: a large deviation weight corrects quickly at higher cost, a large control weight saves fuel but lets the deviation decay slowly.

Station keeping is implemented in two ways: the orbital period is taken as the horizon and one impulse is applied at a fixed location of each period after comparing the measured state with the reference, or several small impulses are applied within one period. Infinite-horizon gains can be computed offline, and onboard only one matrix multiplication gives the correction, which suits spacecraft with limited computing resources. The limits of DLQR are that the linear model holds only near the reference orbit, so large excursions need relinearization or replanning with nonlinear programming, and it does not directly handle bounds on impulse magnitude or minimum spacing between impulses.

## Related Concepts

- [LQR and Riccati Equation](/en/glossary/dynamics/optimal-control/linear-quadratic-optimal-control/)
- [Station-Keeping / Orbit Maintenance](/en/glossary/dynamics/relative-guidance-control/station-keeping/)
- [Optimal Continuation Strategy (OCS)](/en/glossary/dynamics/optimal-control/ocs/)
- [Hidden-Genes Genetic Algorithm (HGGA)](/en/glossary/fundamentals/hidden-genes-genetic-algorithm/)
- [Variable-Size Design Space (VSDS)](/en/glossary/fundamentals/variable-size-design-space/)
- Target Point Method

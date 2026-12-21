---
title: Unscented OCBE (U-OCBE)
description: An estimator that combines unscented Kalman filtering with optimal-control-based estimation for nonlinear, non-stationary maneuvers in autonomous optical relative navigation.
keywords: Unscented OCBE, U-OCBE, U-OCBE, navigation, rendezvous and docking, guidance
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Unscented OCBE (U-OCBE)
  desc: A one-stop learning resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Unscented OCBE Explained | Term Definition
  description: An estimator that combines unscented Kalman filtering with optimal-control-based estimation for nonlinear, non-stationary maneuvers in autonomous optical relative navigation.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Unscented OCBE Explained | Term Definition
  description: An estimator that combines unscented Kalman filtering with optimal-control-based estimation for nonlinear, non-stationary maneuvers in autonomous optical relative navigation.
  image: /logo.png
permalink: /en/glossary/navigation/u-ocbe/
related:
  - ref: navigation/collision-avoidance-maneuver
    relation: related
---

## Definition

The Unscented Optimal Control Based Estimator (U-OCBE) joins two methods. The unscented transform of the unscented Kalman filter propagates means and covariances through nonlinear observation and dynamics models, avoiding the linearization error and Jacobian derivation of the extended Kalman filter. The optimal-control-based estimator models the target's unknown maneuver as the solution of an optimal control problem and augments the control into the state vector, so tracking is maintained while the target maneuvers non-stationarily \cite{greavesAutonomousOpticalonlySpacecrafttospacecraft2023}. It targets angles-only scenarios such as spacecraft-to-spacecraft relative navigation with cameras alone.

## Physical Mechanism and Engineering Value

Each filter cycle runs three steps: sigma points are generated from the current estimate and propagated through the dynamics and observation models to update the mean and covariance; the optimal-control-based estimator estimates the target acceleration and feeds the control estimate into the next prediction; and the process noise is tuned from the residuals so that convergence holds during maneuvers. Compared with the extended Kalman filter it diverges less often, and compared with particle filters it is cheaper, which suits onboard real-time execution. The limitation is that the maneuver must be expressible as a control problem; long strong maneuvers still drift and need maneuver detection logic.

## Related Concepts

- Holding Point
- Keep-Out Sphere
- Final Approach Sphere
- [Collision Avoidance Maneuver (CAM)](/en/glossary/navigation/collision-avoidance-maneuver/)
- [Unscented Kalman Filter (UKF)](/en/glossary/fundamentals/ukf/)
- [Optimal Control Based Estimator (OCBE)](/en/glossary/navigation/ocbe/)

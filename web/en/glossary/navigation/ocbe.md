---
title: Optimal Control Based Estimator (OCBE)
description: A filter that handles unmodeled dynamics and maneuver detection by dynamically linking measurement updates with optimal control estimation, capable of reconstructing unmodeled events within a single linear filter.
keywords: Optimal Control Based Estimator, OCBE, navigation, rendezvous and docking, guidance
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Optimal Control Based Estimator (OCBE)
  desc: A one-stop learning resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Optimal Control Based Estimator Explained | Term Definition
  description: A filter that handles unmodeled dynamics and maneuver detection by dynamically linking measurement updates with optimal control estimation, capable of reconstructing unmodeled events within a single linear filter.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Optimal Control Based Estimator Explained | Term Definition
  description: A filter that handles unmodeled dynamics and maneuver detection by dynamically linking measurement updates with optimal control estimation, capable of reconstructing unmodeled events within a single linear filter.
  image: /logo.png
permalink: /en/glossary/navigation/ocbe/
related:
  - ref: navigation/collision-avoidance-maneuver
    relation: related
---

# Optimal Control Based Estimator (OCBE)

## Definition

The Optimal Control Based Estimator (OCBE) is a filter that treats unmodeled accelerations, typically unknown maneuvers of a target spacecraft, as a control quantity to be estimated and dynamically links measurement updates with optimal control estimation. It formulates estimation as an optimal control problem whose cost combines a penalty on the control and the measurement residuals, so a single linear filter reconstructs both the target state and the unmodeled event, without running one filter per maneuver hypothesis \cite{greavesAutonomousOpticalonlySpacecrafttospacecraft2023}.

## Physical Mechanism and Engineering Value

When a target maneuvers abruptly, the innovation of a conventional filter exceeds its statistical gate. The usual responses are inflating the process noise, resetting the filter, or running a multiple-model adaptive estimator, which either smear the maneuver into noise or require a bank of filters, one per hypothesis. OCBE writes the unmodeled part of the dynamics as a control input u, forms a cost from the norm of u and the measurement residuals, and solves for the control history that minimizes it. Under a linearized model this is a linear-quadratic problem that can be solved recursively, and the control estimate and the state estimate correct each other within one framework. The resulting time history of u is itself a reconstruction of the maneuver: magnitude, direction, and duration can be read off directly, which allows maneuvers to be classified as impulsive, continuous, and so on. Greaves and Scheeres applied it to optical-only spacecraft-to-spacecraft absolute tracking in cislunar space and showed that orbit determination of a maneuvering target and identification of its maneuvers remain possible with angle-type observations only \cite{greavesAutonomousOpticalonlySpacecrafttospacecraft2023}. In engineering OCBE suits non-cooperative target surveillance and the proximity phase of rendezvous in cislunar space, where weak observation geometry coexists with model errors and target maneuvers: one filter returns state and maneuver estimates at a cost far below multi-model approaches, and convolutional-neural-network impulsive maneuver detection offers a complementary data-driven route \cite{zhangImpulsiveManeuverDetection2025}.

## Related Concepts

- Holding Point
- Keep-Out Sphere
- Final Approach Sphere
- [Collision Avoidance Maneuver, CAM](/en/glossary/navigation/collision-avoidance-maneuver/)
- [Unscented OCBE (U-OCBE)](/en/glossary/navigation/u-ocbe/)
- [O-C Residual (OC Residual)](/en/glossary/navigation/oc-residual/)
- [Extended Kalman Filter (EKF)](/en/glossary/navigation/ekf/)
- [Angles-Only Orbit Determination](/en/glossary/navigation/angles-only-orbit-determination/)

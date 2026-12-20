---
title: Relative Trajectory Following
description: 'An approach to a DRO formation orbit-keeping algorithm based on the target-point method: a corrective impulse is applied at periapsis, the state transition matrix predicts the relative position deviation at the next target point, and the velocity increment is computed by solving a system of linear equations so that the deputy spacecraft returns strictly to the reference trajectory at the next target point. The method does not rely on real-time state information from the primary spacecraft, is convenient to use, and has a slight advantage in reference trajectory tracking accuracy.'
keywords: relative trajectory following, Relative Trajectory Following, navigation, positioning, orbit determination, filtering, tracking and control
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-12
wechatShare:
  title: Relative Trajectory Following
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Relative Trajectory Following Explained | Term Definition
  description: 'An approach to a DRO formation orbit-keeping algorithm based on the target-point method: a corrective impulse is applied at periapsis, the state transition matrix predicts the relative position deviation at the next target point, and the velocity increment is computed by solving a system of linear equations so that the deputy spacecraft returns strictly to the reference trajectory at the next target point. The method does not rely on real-time state information from the primary spacecraft, is convenient to use, and has a slight advantage in reference trajectory tracking accuracy.'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Relative Trajectory Following Explained | Term Definition
  description: 'An approach to a DRO formation orbit-keeping algorithm based on the target-point method: a corrective impulse is applied at periapsis, the state transition matrix predicts the relative position deviation at the next target point, and the velocity increment is computed by solving a system of linear equations so that the deputy spacecraft returns strictly to the reference trajectory at the next target point. The method does not rely on real-time state information from the primary spacecraft, is convenient to use, and has a slight advantage in reference trajectory tracking accuracy.'
  image: /logo.png
permalink: /en/glossary/navigation/relative-trajectory-following/
related:
  - ref: navigation/collision-avoidance-maneuver
    relation: related
---

# Relative Trajectory Following

## Definition

An approach to a DRO formation orbit-keeping algorithm based on the target-point method: a corrective impulse is applied at periapsis, the state transition matrix predicts the relative position deviation at the next target point, and the velocity increment is computed by solving a system of linear equations so that the deputy spacecraft returns strictly to the reference trajectory at the next target point. The method does not rely on real-time state information from the primary spacecraft, is convenient to use, and has a slight advantage in reference trajectory tracking accuracy\cite{AoHaiYueYuanJuChiNiXingGuiDaoDeJinJuChiBianDuiGuiDaoBaoChiCeLue2024}.

## Application Value

This term is widely used in cislunar transfer orbit design to optimize transfer trajectories and reduce velocity increment consumption. When designing cislunar space missions, engineers can use this concept to evaluate performance differences among orbits and select the optimal scheme that satisfies mission constraints. In addition, it can be used to analyze the feasibility of orbit maneuver schemes and support mission planning and decision-making.

## Related Concepts

- [Collision Avoidance Maneuver, CAM](/en/glossary/navigation/collision-avoidance-maneuver/)
- State Estimation
- [Positioning, Navigation and Timing, PNT](/en/glossary/navigation/pnt/)
- Ephemeris Parameter Compression

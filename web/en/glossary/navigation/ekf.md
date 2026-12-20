---
title: Extended Kalman Filter (EKF)
description: 'An estimation algorithm that linearizes the state equation and measurement equation of a nonlinear system by first-order Taylor expansion at the current estimate and then applies the standard Kalman filter recursion. The paper applies the EKF to libration-point orbit celestial navigation: the state equation is the three-body problem dynamics equation, the measurement equation is the nonlinear relation between star-light angular distance and position, and the first-order linearized one-step transition matrix suffices for the accuracy requirement. Simulation results show that the EKF in the barycenter rotating frame can converge the positioning error to about 7.5 km (2 navigation stars, 10 s sampling period)\cite{ZhaoShuGeRiDiXiTongL2DianHaloGuiDaoZiZhuTianWenDaoHangJiJingDuFenXi2013}.'
keywords: Extended Kalman Filter, EKF, navigation
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-20
wechatShare:
  title: Extended Kalman Filter (EKF)
  desc: A one-stop learning resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Extended Kalman Filter Explained | Term Definition
  description: 'An estimation algorithm that linearizes the state equation and measurement equation of a nonlinear system by first-order Taylor expansion at the current estimate and then applies the standard Kalman filter recursion. The paper applies the EKF to libration-point orbit celestial navigation: the state equation is the three-body problem dynamics equation, the measurement equation is the nonlinear relation between star-light angular distance and position, and the first-order linearized one-step transition matrix suffices for the accuracy requirement. Simulation results show that the EKF in the barycenter rotating frame can converge the positioning error to about 7.5 km (2 navigation stars, 10 s sampling period).'
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Extended Kalman Filter Explained | Term Definition
  description: 'An estimation algorithm that linearizes the state equation and measurement equation of a nonlinear system by first-order Taylor expansion at the current estimate and then applies the standard Kalman filter recursion. The paper applies the EKF to libration-point orbit celestial navigation: the state equation is the three-body problem dynamics equation, the measurement equation is the nonlinear relation between star-light angular distance and position, and the first-order linearized one-step transition matrix suffices for the accuracy requirement. Simulation results show that the EKF in the barycenter rotating frame can converge the positioning error to about 7.5 km (2 navigation stars, 10 s sampling period).'
  image: /logo.png
permalink: /en/glossary/navigation/ekf/
related:
  - ref: navigation/vlbi
    relation: related
  - ref: navigation/orbit-improvement
    relation: related
  - ref: navigation/kinematic-orbit-determination
    relation: related
  - ref: navigation/variable-range-pointing-vector
    relation: related
  - ref: navigation/strong-tracking-filter
    relation: related
---

# Extended Kalman Filter (EKF)

## Definition

An estimation algorithm that linearizes the state equation and measurement equation of a nonlinear system by first-order Taylor expansion at the current estimate and then applies the standard Kalman filter recursion. The paper applies the EKF to libration-point orbit celestial navigation: the state equation is the three-body problem dynamics equation, the measurement equation is the nonlinear relation between star-light angular distance and position, and the first-order linearized one-step transition matrix suffices for the accuracy requirement. Simulation results show that the EKF in the barycenter rotating frame can converge the positioning error to about 7.5 km (2 navigation stars, 10 s sampling period)\cite{ZhaoShuGeRiDiXiTongL2DianHaloGuiDaoZiZhuTianWenDaoHangJiJingDuFenXi2013}.

## Application Value

The extended Kalman filter handles nonlinear problems through linearization and is widely used in libration-point orbit celestial navigation, where it can converge to high accuracy\cite{colagrossiGuidanceNavigationControl2021}\cite{pesceModernSpacecraftGuidance2023}.

## Related Concepts

- [Dilution of Precision (DOP)](/en/glossary/navigation/dilution-of-precision/)
- [Very Long Baseline Interferometry](/en/glossary/navigation/vlbi/)
- [Deep Space Network](/en/glossary/communication/deep-space-network/)
- [Kinematic Orbit Determination](/en/glossary/navigation/kinematic-orbit-determination/)
- [Variable Range Pointing Vector](/en/glossary/navigation/variable-range-pointing-vector/)
- [Strong Tracking Filter](/en/glossary/navigation/strong-tracking-filter/)

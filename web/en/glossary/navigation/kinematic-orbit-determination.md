---
title: Kinematic Orbit Determination
description: An orbit determination method that solves for the spacecraft position epoch by epoch using only the observation geometry. The solution introduces no orbital dynamics model, exists only at observed epochs, and its accuracy is governed by the observation geometry and observation noise.
keywords: kinematic orbit determination, Kinematic Orbit Determination, precise orbit determination, spaceborne GNSS, observation geometry, navigation
author: 天疆说
date: 2026-11-13
lastUpdated: 2026-11-13
wechatShare:
  title: Kinematic Orbit Determination
  desc: An orbit determination method that solves for the spacecraft position epoch by epoch using only the observation geometry.
  image: /logo.png
og:
  title: Kinematic Orbit Determination Explained | Term Definition
  description: Definition, solution method and accuracy of kinematic orbit determination, and its differences from dynamics-based statistical orbit determination and reduced-dynamic orbit determination.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Kinematic Orbit Determination Explained | Term Definition
  description: Definition, solution method and accuracy of kinematic orbit determination, and its differences from dynamics-based statistical orbit determination and reduced-dynamic orbit determination.
  image: /logo.png
permalink: /en/glossary/navigation/kinematic-orbit-determination/
aliases:
  - Kinematic Orbit Determination
  - kinematic orbit determination
  - 运动学定轨
  - 运动学法
related:
  - ref: observation/dynamics-based-statistical-orbit-determination
    relation: related
  - ref: navigation/reduced-dynamic-orbit-determination
    relation: related
  - ref: navigation/ground-space-joint-orbit-determination
    relation: related
  - ref: navigation/ekf
    relation: related
  - ref: navigation/dilution-of-precision
    relation: related
  - ref: navigation/orbit-improvement
    relation: related
---

# Kinematic Orbit Determination

## Definition

Kinematic Orbit Determination is an orbit determination method that solves for the spacecraft position epoch by epoch using only the observation geometry. The solution uses no orbital dynamics model; the position at each observed epoch is estimated independently, the solution exists only at observed epochs, and interpolation or filtering is needed between epochs to form a continuous orbit. The observations are range data such as pseudorange and carrier phase from spaceborne GNSS, and the position of the receiver antenna phase center is solved in the manner of geometric positioning\cite{svehla2003kinematic}.

## Solution Method and Accuracy

Epoch-by-epoch solution treats the position at each observation instant as an independent parameter, forms observation equations from all observations at that instant, and solves them by least squares or Kalman filtering\cite{WangXiaoYaDaoHangWeiXingJingMiDingGuiJiShu2017}. Undifferenced and double-differenced observation combinations, together with fixed and float carrier-phase ambiguity handling, constitute different solution strategies, and the accuracy of kinematic orbits varies with the strategy\cite{svehla2003kinematic}.

The kinematic solution has no dynamics smoothing, so position noise enters the solution directly. Epochs with few visible satellites, weak observation geometry, or unfixed carrier-phase ambiguities have larger errors; the strength of the geometry is measured by the [Dilution of Precision (DOP)](/en/glossary/navigation/dilution-of-precision/). For low Earth orbit satellites, both kinematic and reduced-dynamic orbit determination have reached high maturity under continuous spaceborne GPS tracking. The altimetry satellites TOPEX/POSEIDON achieved (sub)decimeter-level orbits using these two methods, while gravity satellites such as CHAMP, GRACE, and GOCE target centimeter-level orbit determination\cite{visser2003aiming}.

## Differences from Dynamics-Based Methods

[Dynamics-based statistical orbit determination](/en/glossary/observation/dynamics-based-statistical-orbit-determination/) constrains the entire arc with a complete dynamics model; observations are used only to correct the reference orbit, the whole arc is solvable continuously, and accuracy is limited by the accuracy of the dynamics model. Kinematic orbit determination abandons this constraint: unmodeled accelerations do not enter the solution, at the cost of losing continuity between epochs, with accuracy depending more on observation conditions.

[Reduced-Dynamic Orbit Determination](/en/glossary/navigation/reduced-dynamic-orbit-determination/) introduces pseudo-stochastic parameters on top of a deterministic dynamics model to absorb unmodeled accelerations, smoothing the position solution with partial dynamics information, so its accuracy and robustness fall between the two\cite{wu1991reduced}. The three are three independent orbit determination modes, not parameter variants of the same method; reduced-dynamic orbit determination must not be treated as an alias of kinematic orbit determination.

## Applications in Cislunar Space

Cislunar spacecraft are far from Earth, and beyond about 300,000 km from Earth, spaceborne GNSS faces few visible satellites, poor geometry, high pseudorange noise, and unavailable carrier phase\cite{ZhaoLiQianJiYuXingZaiGNSSDeDiYueKongJianHangTianQiDingWeiDingGuiFenXi2026}. Kinematic solutions reflect geometric degradation directly in epoch-by-epoch positions, introduce no dynamics model, and perform no numerical integration; a single epoch of observations suffices to produce a solution.

Zhao Liqian et al. take the distant retrograde orbit as an example, use a cislunar vehicle carrying a BeiDou-3 receiver for hardware-in-the-loop simulation, and propose a spaceborne GNSS pseudorange positioning and orbit determination method based on clock-information decoupling, analyzing the visibility of the BeiDou-3 constellation to the on-orbit spacecraft and the positioning accuracy\cite{ZhaoLiQianJiYuXingZaiGNSSDeDiYueKongJianHangTianQiDingWeiDingGuiFenXi2026}. Orbit determination under such observation conditions relies mainly on pseudorange, and the kinematic solution gives positions epoch by epoch within the observation arc without relying on dynamics extrapolation beyond the arc.

## Related Concepts

- [Dynamics-Based Statistical Orbit Determination](/en/glossary/observation/dynamics-based-statistical-orbit-determination/)
- [Reduced-Dynamic Orbit Determination](/en/glossary/navigation/reduced-dynamic-orbit-determination/)
- [Ground-Space Joint Orbit Determination](/en/glossary/navigation/ground-space-joint-orbit-determination/)
- [Extended Kalman Filter (EKF)](/en/glossary/navigation/ekf/)
- [Dilution of Precision (DOP)](/en/glossary/navigation/dilution-of-precision/)
- [Orbit Improvement](/en/glossary/navigation/orbit-improvement/)

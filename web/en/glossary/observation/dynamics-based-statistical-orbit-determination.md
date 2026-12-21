---
title: Dynamics-Based Statistical Orbit Determination
description: An orbit determination method that linearizes nonlinear observation equations at a reference state and iteratively solves for corrections to the estimated state quantities. Based on a complete dynamical model (N-body perturbations, nonspherical gravity, solar radiation pressure, etc.), it is the standard algorithm for precision orbit determination in cislunar space.
keywords: dynamics-based statistical orbit determination, Dynamics-Based Statistical Orbit Determination, observation, orbit determination, sensor
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Dynamics-Based Statistical Orbit Determination
  desc: A one-stop learning resource for cislunar research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Dynamics-Based Statistical Orbit Determination Explained | Term Definition
  description: An orbit determination method that linearizes nonlinear observation equations at a reference state and iteratively solves for corrections to the estimated state quantities. Based on a complete dynamical model (N-body perturbations, nonspherical gravity, solar radiation pressure, etc.), it is the standard algorithm for precision orbit determination in cislunar space.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Dynamics-Based Statistical Orbit Determination Explained | Term Definition
  description: An orbit determination method that linearizes nonlinear observation equations at a reference state and iteratively solves for corrections to the estimated state quantities. Based on a complete dynamical model (N-body perturbations, nonspherical gravity, solar radiation pressure, etc.), it is the standard algorithm for precision orbit determination in cislunar space.
  image: /logo.png
permalink: /en/glossary/observation/dynamics-based-statistical-orbit-determination/
related:
  - ref: communication/space-based-tracking-station
    relation: related
  - ref: navigation/reduced-dynamic-orbit-determination
    relation: related
  - ref: navigation/kinematic-orbit-determination
    relation: related
---

# Dynamics-Based Statistical Orbit Determination

## Definition

Dynamics-based statistical orbit determination is a method that linearizes the nonlinear observation equations at a reference state and iteratively solves for corrections to the estimated state. It rests on a complete dynamical model (N-body perturbations, nonspherical gravity, solar radiation pressure, and so on), returns the covariance of the estimate along with the state, and is the standard algorithm for precision orbit determination in cislunar space \cite{ChenYanLingDiYueKongJianBianMuXiTongGuanCeTiZhiYanJiu2025}.

## Physical Mechanism and Engineering Value

A batch of observations spans an arc. Starting from a reference state, the state and the state transition matrix are propagated over the arc to every observation epoch, which yields the observation residuals and the matrix of partial derivatives of the observations with respect to the state. The normal equations are then solved with observation weights to obtain the state correction, the reference state is updated, and the cycle repeats until the residuals stop decreasing. The word statistical enters twice: observations are weighted by accuracy, and the posterior covariance, obtained from the inverse of the normal matrix, expresses the confidence of the solution and serves as the prior for the next determination. Accuracy depends on observation geometry (arc length, station distribution, observation types), force-model completeness, and weight assignment, all of which are harder to secure in cislunar space where targets are distant, geometry is weak, and multi-body perturbations are complex.

In a cataloging system the method joins scattered observation arcs into one propagatable orbit element set for detection, tracking, and catalog maintenance \cite{ChenYanLingDiYueKongJianBianMuXiTongGuanCeTiZhiYanJiu2025}. Compared with reduced-dynamic orbit determination it does not introduce empirical accelerations to absorb model error and depends more heavily on the force model. Compared with kinematic orbit determination it can extrapolate and predict. Reviews of cataloging orbit determination theory and of orbit determination for space situational awareness list it as the baseline method for fusing ground-based and space-based observations \cite{YangLeiKongJianMuBiaoBianMuDingGuiLiLunYuJiShuJinZhan2023,kazemiOrbitDeterminationSpace2024}.

## Related Concepts

- Space-Based Optical Observation
- [Cislunar Domain Awareness](/en/glossary/observation/cda/)
- Subsatellite Point
- Orbit Prediction Accuracy
- [Space-based Tracking Station](/en/glossary/communication/space-based-tracking-station/)
- [Reduced-Dynamic Orbit Determination](/en/glossary/navigation/reduced-dynamic-orbit-determination/)
- [Kinematic Orbit Determination](/en/glossary/navigation/kinematic-orbit-determination/)
- [Batch Least-Squares Differential Correction](/en/glossary/navigation/batch-least-squares-differential-correction/)
- [Gravitational Asymmetry](/en/glossary/dynamics/perturbation-models/gravitational-asymmetry/)

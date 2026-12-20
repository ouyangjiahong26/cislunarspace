---
title: Reduced-Dynamic Orbit Determination
description: An orbit determination method that, on the basis of deterministic equations of motion, represents unmodeled accelerations as epoch-by-epoch stochastic parameters estimated together with the orbital state. The process noise level determines whether the solution favors dynamical constraints or observation fitting, placing the method between dynamical and kinematic orbit determination.
keywords: Reduced-Dynamic Orbit Determination, reduced-dynamic orbit determination, simplified dynamic orbit determination, process noise, pseudo-stochastic parameters, precise orbit determination, navigation
author: 天疆说
date: 2026-11-13
lastUpdated: 2026-11-13
wechatShare:
  title: Reduced-Dynamic Orbit Determination
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Reduced-Dynamic Orbit Determination Explained | Term Definition
  description: An orbit determination method that, on the basis of deterministic equations of motion, represents unmodeled accelerations as epoch-by-epoch stochastic parameters estimated together with the orbital state.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Reduced-Dynamic Orbit Determination Explained | Term Definition
  description: An orbit determination method that, on the basis of deterministic equations of motion, represents unmodeled accelerations as epoch-by-epoch stochastic parameters, estimated together with the orbital state.
  image: /logo.png
permalink: /en/glossary/navigation/reduced-dynamic-orbit-determination/
aliases:
  - Reduced-Dynamic Orbit Determination
  - reduced-dynamic orbit determination
  - Simplified Dynamic Orbit Determination
  - 简化动力学定轨
  - 简化动力学轨道确定
related:
  - ref: observation/dynamics-based-statistical-orbit-determination
    relation: related
  - ref: navigation/ground-space-joint-orbit-determination
    relation: related
  - ref: navigation/dilution-of-precision
    relation: related
  - ref: navigation/kinematic-orbit-determination
    relation: related
---

# Reduced-Dynamic Orbit Determination

## Definition

Reduced-dynamic orbit determination is an orbit determination method that, on the basis of deterministic equations of motion, represents unmodeled accelerations as epoch-by-epoch stochastic parameters estimated together with the orbital state. The stochastic parameters have zero mean, and their prior covariance is given by the process noise level. The observations constrain both the orbital state and these stochastic parameters, so the solution is constrained simultaneously by the dynamical model and the observation data, placing it between dynamical orbit determination, which relies entirely on force models, and kinematic orbit determination, which uses no dynamics at all\cite{yunckFirstAssessmentGPS1994}.

## Estimation Scheme and Noise Prior

Let the stochastic parameter at epoch $t_k$ be $\boldsymbol{\epsilon}_k$, with prior $\mathrm{E}[\boldsymbol{\epsilon}_k] = \boldsymbol{0}$ and $\mathrm{Cov}[\boldsymbol{\epsilon}_k] = \sigma_k^2 \boldsymbol{I}$. Batch least squares enters the stochastic parameters into the normal equations as pseudo-observations to be estimated, while sequential filtering adds them to the state prediction as process noise covariance. $\sigma_k$ is the core setting of this method: when small, the stochastic parameters are strongly constrained and the solution approaches the purely dynamical solution; when large, the stochastic parameters are nearly free and the solution follows the observations epoch by epoch, approaching the kinematic solution. The process noise level directly determines the accuracy and stability of the solution and can be adjusted adaptively according to observation residuals in practice\cite{staceyAdaptiveDynamicallyConstrained2020}.

## Differences from Adjacent Methods

Dynamical statistical orbit determination assumes a complete force model, uses observations only to correct the reference orbit, and solves the entire arc coherently with a single set of dynamical parameters\cite{WangXiaoYaDaoHangWeiXingJingMiDingGuiJiShu2017}. Force model errors enter the solution as systematic errors.

Kinematic orbit determination does not use dynamical equations and solves positions directly from observation geometry at each epoch. It yields solutions only at epochs with observations, with interpolation or filtering connecting the epochs. It is sensitive to observation geometry and observation noise, but is unaffected by force model errors.

Reduced-dynamic orbit determination retains the deterministic equations of motion and uses stochastic parameters to absorb unmodeled accelerations. Unlike the dynamical solution, it does not require the force model to be completely accurate; unlike the kinematic solution, it does not discard the dynamical continuity between epochs. The cost is that solution quality depends on the setting of the process noise level. The three are independent estimation strategies and are not aliases of one another.

## Applications in Cislunar Space

Spaceborne GNSS precise orbit determination of low Earth orbit satellites is the main application scenario of the reduced-dynamic method; spaceborne GNSS orbit determination is one of the key technologies for precise orbit determination of low Earth orbit satellites\cite{LiJiuYangDiGuiWeiXingXingZuoJingMiDingGuiJiYunXingKongZhiFaZhanZongShu2020}. In the force models of such missions, non-conservative forces such as atmospheric drag are difficult to model accurately, and stochastic parameters are used to absorb unmodeled accelerations.

Observation conditions in cislunar space are worse. Spaceborne GNSS faces insufficient available satellites, poor geometric configuration, large pseudorange observation noise, and unavailable carrier-phase measurements in regions more than 300,000 km from Earth\cite{ZhaoLiQianJiYuXingZaiGNSSDeDiYueKongJianHangTianQiDingWeiDingGuiFenXi2026}. With poor observation geometry, the risk of divergence in epoch-by-epoch geometric solutions increases, making dynamical constraints more valuable. In cislunar force models, lunar nonspherical gravity and solar radiation pressure errors are likewise difficult to model completely. Reduced-dynamic orbit determination absorbs part of these errors with process noise and is a compromise under such observation conditions.

## Related Concepts

- [Dynamics-Based Statistical Orbit Determination](/en/glossary/observation/dynamics-based-statistical-orbit-determination/)
- [Ground-Space Joint Orbit Determination](/en/glossary/navigation/ground-space-joint-orbit-determination/)
- [Dilution of Precision, DOP](/en/glossary/navigation/dilution-of-precision/)
- [Kinematic Orbit Determination](/en/glossary/navigation/kinematic-orbit-determination/)

---
title: Strong Tracking Filter
description: An adaptive robust filtering method in the Kalman filter framework that multiplies the one-step prediction covariance by a fading factor, increases the weight of current measurements, and keeps the innovation sequence approximately orthogonal through the orthogonality condition. When the model is mismatched or the target maneuvers, the gain increases to suppress divergence; when the model matches the system, the fading factor equals 1 and the filter reduces to a conventional Kalman filter.
keywords: strong tracking filter, Strong Tracking Filter, STF, fading factor, orthogonality principle, robust filtering, Kalman filter, angles-only tracking, non-cooperative maneuvering target, observation gap, cislunar space
author: 天疆说
date: 2026-12-20
lastUpdated: 2026-12-20
wechatShare:
  title: Strong Tracking Filter
  desc: An adaptive robust filtering method that multiplies the prediction covariance by a fading factor and keeps innovations approximately orthogonal through the orthogonality condition.
  image: /logo.png
og:
  title: Strong Tracking Filter Explained | Term Definition
  description: An adaptive robust filtering method in the Kalman filter framework that multiplies the one-step prediction covariance by a fading factor, increases the weight of current measurements, and keeps the innovation sequence approximately orthogonal through the orthogonality condition.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Strong Tracking Filter Explained | Term Definition
  description: An adaptive robust filtering method that multiplies the prediction covariance by a fading factor and keeps innovations approximately orthogonal through the orthogonality condition.
  image: /logo.png
permalink: /en/glossary/navigation/strong-tracking-filter/
aliases:
  - Strong Tracking Filter
  - strong tracking filter
  - STF
  - 强跟踪滤波
  - 强跟踪滤波器
related:
  - ref: navigation/ekf
    relation: related
  - ref: fundamentals/ukf
    relation: related
  - ref: navigation/variable-range-pointing-vector
    relation: related
  - ref: navigation/angles-only-orbit-determination
    relation: related
---

# Strong Tracking Filter

> Term source: Strong Tracking Filtering of Nonlinear Time-Varying Stochastic Systems with Coloured Noise: Application to Parameter Estimation and Empirical Robustness Analysis (Zhou and Frank, 1996)

## Definition

The strong tracking filter (STF) is an adaptive robust filtering method in the Kalman filter framework that multiplies the one-step prediction covariance by a fading factor and increases the weight of current measurements. It adjusts the fading factor online according to the orthogonality principle. When model mismatch, unmodeled dynamics, or target maneuvers cause an abnormal increase in innovation, the filter gain increases to keep the innovation sequence approximately orthogonal and suppress estimation divergence after sudden state changes. When the model matches the system, the fading factor equals 1 and the filter reduces to a conventional Kalman filter\cite{zhouStrongTrackingFiltering1996}.

## Fading Factor and Covariance Update

Let the state transition matrix be $\boldsymbol{\Phi}_{k+1,k}$, the measurement matrix be $\boldsymbol{H}_{k+1}$, and the process and measurement noise covariances be $\boldsymbol{Q}_k$ and $\boldsymbol{R}_{k+1}$. The strong tracking filter multiplies the one-step prediction covariance by a fading factor $\lambda_{k+1}$:

$$\hat{\boldsymbol{x}}_{k+1|k} = \boldsymbol{\Phi}_{k+1,k}\hat{\boldsymbol{x}}_{k|k}, \qquad \boldsymbol{P}_{k+1|k} = \lambda_{k+1}\boldsymbol{\Phi}_{k+1,k}\boldsymbol{P}_{k|k}\boldsymbol{\Phi}_{k+1,k}^{\mathsf{T}} + \boldsymbol{Q}_k.$$

The filter gain and state update are

$$\boldsymbol{K}_{k+1} = \boldsymbol{P}_{k+1|k}\boldsymbol{H}_{k+1}^{\mathsf{T}}\left(\boldsymbol{H}_{k+1}\boldsymbol{P}_{k+1|k}\boldsymbol{H}_{k+1}^{\mathsf{T}} + \boldsymbol{R}_{k+1}\right)^{-1},$$

$$\hat{\boldsymbol{x}}_{k+1|k+1} = \hat{\boldsymbol{x}}_{k+1|k} + \boldsymbol{K}_{k+1}\boldsymbol{\nu}_{k+1}, \qquad \boldsymbol{\nu}_{k+1} = \boldsymbol{z}_{k+1} - \boldsymbol{H}_{k+1}\hat{\boldsymbol{x}}_{k+1|k}.$$

The fading factor multiplies only the prediction covariance. A larger $\lambda_{k+1}$ makes $\boldsymbol{P}_{k+1|k}$ and $\boldsymbol{K}_{k+1}$ larger, so the filter responds faster to current measurements and relies less on historical measurements\cite{zhouStrongTrackingFiltering1996}.

## Orthogonality Condition and Determination of the Fading Factor

The strong tracking filter requires the innovation sequence to satisfy the orthogonality condition: innovations at different times are uncorrelated, $\mathbb{E}[\boldsymbol{\nu}_{k+1}\boldsymbol{\nu}_{k+1+j}^{\mathsf{T}}] = \boldsymbol{0}$ ($j \ge 1$), and the current innovation covariance agrees with the theoretical value given by the model. Engineering implementations turn enforced innovation orthogonality into an adjustment of $\lambda_{k+1}$ so that the actual residual covariance matches the theoretical residual covariance\cite{zhouStrongTrackingFiltering1996}. A common scalar suboptimal form is

$$\lambda_{k+1} = \max\left(1, \frac{\operatorname{tr}\boldsymbol{N}_{k+1}}{\operatorname{tr}\boldsymbol{M}_{k+1}}\right),$$

where $\boldsymbol{N}_{k+1} = \boldsymbol{V}_{0,k+1} - \boldsymbol{H}_{k+1}\boldsymbol{Q}_k\boldsymbol{H}_{k+1}^{\mathsf{T}} - \beta\boldsymbol{R}_{k+1}$ and $\boldsymbol{M}_{k+1} = \boldsymbol{H}_{k+1}\boldsymbol{\Phi}_{k+1,k}\boldsymbol{P}_{k|k}\boldsymbol{\Phi}_{k+1,k}^{\mathsf{T}}\boldsymbol{H}_{k+1}^{\mathsf{T}}$. Here $\boldsymbol{V}_{0,k+1}$ is a recursive estimate of the residual covariance matrix obtained by weighting historical and current residual outer products with a forgetting factor. The weakening factor $\beta \ge 1$ adjusts the fading-factor range and keeps the matrix positive definite\cite{zhouStrongTrackingFiltering1996}. When the ratio does not exceed 1, $\lambda_{k+1} = 1$ and the filter keeps the conventional Kalman recursion. With multiple measurement dimensions or different implementations, the fading factor can also be determined component by component; specific forms...

## Application to Cislunar Angles-Only Tracking

Luo, Yang, Li, and Duan (2026) studied space-based angles-only tracking with observation gaps in the Earth-Moon circular restricted three-body problem, with a non-cooperative maneuvering target as the object, and proposed the line-of-sight-discriminating adaptive pointing vector filter (LD-APV)\cite{luoRobustAnglesOnlyTracking2026}. The filter transforms the variable range pointing vector residual into the pointing coordinate frame, separately evaluates radial and transverse fading-factor candidates, uses a transverse test to exclude inflated radial pseudo-measurement variance, multiplies the final scalar fading factor onto the covariance globally, and then applies weak radial regularization to limit the Kalman gain along the line-of-sight direction\cite{luoRobustAnglesOnlyTracking2026}. During observation gaps, target maneuvers accumulate prior error, and the conventional strong tracking filter lacks direct radial information, so radial corrections outside a reasonable range readily appear when measurements are reacquired; this background explains...

Zhang et al. (2023) addressed orbit determination and thrust estimation for non-cooperative continuous-thrust maneuvering spacecraft under angles-only observations and proposed a variable-dimension adaptive interacting multiple model strong tracking filter algorithm (VAIMM-STEKF)\cite{zhangOrbitDeterminationThrust2023}. The algorithm uses two models to track maneuvering and non-maneuvering cases, respectively; the augmented-state strong tracking filter serves as the maneuvering-model subfilter, and the adaptive interacting multiple model adjusts the Markov transition matrix according to model output probabilities, illustrating the engineering use of the strong tracking filter in angles-only maneuvering target tracking\cite{zhangOrbitDeterminationThrust2023}.

## Distinction from Adjacent Concepts

The strong tracking filter uses the same first-order linearization and recursive update framework as the [extended Kalman filter](/en/glossary/navigation/ekf/). The extended Kalman filter updates with the gain given by the model when the process noise covariance is fixed, so model mismatch or target maneuvers cause residuals to keep growing. The strong tracking filter retains this framework, multiplies the prediction covariance online by a fading factor, increases the weight of current measurements, and constrains the innovation sequence anew with the orthogonality condition\cite{zhouStrongTrackingFiltering1996}.

The difference between the strong tracking filter and the [unscented Kalman filter](/en/glossary/fundamentals/ukf/) lies in how nonlinearity is handled. The unscented Kalman filter propagates nonlinear distributions with deterministic sample points, while the strong tracking filter itself does not rely on sigma points and focuses on robustness under model mismatch and sudden state changes; it can be combined with extended Kalman filters or interacting multiple model frameworks\cite{zhouStrongTrackingFiltering1996,zhangOrbitDeterminationThrust2023}.

The strong tracking filter and the [variable range pointing vector](/en/glossary/navigation/variable-range-pointing-vector/) are not at the same level. The variable range pointing vector is an observation modeling and pseudo-measurement construction method in angles-only tracking, while the strong tracking filter is a filtering method that adjusts covariance and gain with a fading factor. The pointing vector provides measurements and their noise covariance; the strong tracking filter or adaptive fading strategy provides covariance inflation and gain adjustment rules, and the two can be used together in angles-only tracking\cite{luoRobustAnglesOnlyTracking2026}.

## Related Concepts

- [Extended Kalman Filter (EKF)](/en/glossary/navigation/ekf/)
- [Unscented Kalman Filter (UKF)](/en/glossary/fundamentals/ukf/)
- [Variable Range Pointing Vector (VRPV)](/en/glossary/navigation/variable-range-pointing-vector/)
- [Angles-Only Orbit Determination](/en/glossary/navigation/angles-only-orbit-determination/)

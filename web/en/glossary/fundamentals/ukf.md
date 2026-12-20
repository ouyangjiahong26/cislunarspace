---
title: Unscented Kalman Filter (UKF)
description: A high-accuracy recursive state estimation algorithm that uses deterministic sampling of the unscented transform to capture the nonlinear propagation of the state mean and covariance.
keywords: unscented Kalman filter, UKF, filtering algorithm, autonomous navigation, nonlinear estimation
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-20
wechatShare:
  title: Unscented Kalman Filter (UKF)
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
permalink: /en/glossary/fundamentals/ukf/
related:
  - ref: navigation/strong-tracking-filter
    relation: related
---

# Unscented Kalman Filter (UKF)

## Definition

The Unscented Kalman Filter (UKF) is a nonlinear statistical filter estimation method based on the unscented transform (UT). The algorithm selects a set of deterministic sample points (sigma points) around the current estimated state distribution, propagates them exactly forward through the nonlinear dynamics and observation equations, and then reconstructs the higher-order mean and covariance of the posterior state. This overcomes the limitation of the traditional extended Kalman filter (EKF), which requires local first-order Taylor linearization and differentiation of nonlinear functions.

## Physical Mechanism and Engineering Value

In cislunar orbit determination and autonomous navigation, the coupling of asymmetric Earth and Moon gravitational fields and the saddle-point instability of libration points cause strongly nonlinear distortions in state propagation. An initial Gaussian probability density rapidly degenerates into an asymmetric banana-shaped or ring-shaped distribution after evolution.

The mechanical and engineering advantages of the UKF algorithm in such strongly nonlinear environments are:

1. Second-order and higher estimation accuracy: by matching the first-order mean and second-order covariance of the prior Gaussian distribution with $2n+1$ sigma points of a deterministic distribution, its nonlinear posterior propagation accuracy reaches at least the third-order term of the Taylor expansion, far better than the first-order truncation accuracy of the EKF.
2. No need to compute analytic Jacobian matrices: it avoids computing complicated and singularity-prone dynamical and observation Jacobian derivative matrices under complex perturbations (high-order lunar gravity field, solar radiation pressure).
3. High convergence robustness: in cislunar transfer initial orbit determination, lunar orbit insertion capture, and fusion filtering of autonomous optical and inter-satellite ranging measurements, it has a wider filter convergence tolerance for large initial orbit determination errors.

This algorithm has become one of the core benchmark algorithms for high-precision onboard autonomous orbit determination and joint attitude-orbit estimation of cislunar spacecraft \cite{YuDengYunRenGongZhiNengFuNengDiYueKongJianGanZhiJiShuXianZhuangJiZhanWang2025a}.

## Related Concepts

- [Extended Kalman Filter (EKF)](/en/glossary/navigation/ekf/)
- [Uncertainty Propagation](/en/glossary/fundamentals/uncertainty-propagation/)
- [Unscented Transform](/en/glossary/navigation/ut/)
- [Bidirectional Inter-Satellite Ranging](/en/glossary/navigation/bidirectional-inter-satellite-ranging/)
- [Strong Tracking Filter](/en/glossary/navigation/strong-tracking-filter/)

## References

- Julier, S. J., & Uhlmann, J. K. Unscented filtering and nonlinear estimation. Proceedings of the IEEE, 2004, 92(3): 401-422.

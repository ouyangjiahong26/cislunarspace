---
title: Feedback Linearization
description: A design method that transforms a nonlinear system exactly into a linear system through nonlinear state feedback and coordinate transformation. The transformed system can be handled with linear control theory for controller design. In orbit maintenance it is used to linearize the nonlinear spacecraft dynamics near libration points, but it has poor robustness to unmodeled disturbances and digital implementation.
keywords: Feedback Linearization, dynamics, nonlinear, stability, manifold, control
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: Feedback Linearization
  desc: A one-stop resource for cislunar research frontiers, terminology definitions, and tools.
  image: /logo.png
og:
  title: Feedback Linearization Explained | Term Definition
  description: A design method that transforms a nonlinear system exactly into a linear system through nonlinear state feedback and coordinate transformation. The transformed system can be handled with linear control theory for controller design. In orbit maintenance it is used to linearize the nonlinear spacecraft dynamics near libration points, but it has poor robustness to unmodeled disturbances and digital implementation.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Feedback Linearization Explained | Term Definition
  description: A design method that transforms a nonlinear system exactly into a linear system through nonlinear state feedback and coordinate transformation. The transformed system can be handled with linear control theory for controller design. In orbit maintenance it is used to linearize the nonlinear spacecraft dynamics near libration points, but it has poor robustness to unmodeled disturbances and digital implementation.
  image: /logo.png
permalink: /en/glossary/dynamics/foundations/feedback-linearization/
---

# Feedback Linearization

## Definition

A design method that transforms a nonlinear system exactly into a linear system through nonlinear state feedback and coordinate transformation. The transformed system can be handled with linear control theory for controller design. In orbit maintenance it is used to linearize the nonlinear spacecraft dynamics near libration points, but it has poor robustness to unmodeled disturbances and digital implementation\cite{elobaidApproximateTransverseFeedback2022}.

## Value of Application

This term is widely used in cislunar transfer orbit design to optimize transfer trajectories and reduce velocity-increment consumption\cite{sannaOptimalImpulsiveOrbit2024}. When designing cislunar missions, engineers can use this concept to evaluate performance differences between orbits and select the optimal scheme that satisfies mission constraints. In addition, it can be used to analyze the feasibility of orbit maneuver schemes and support mission planning and decision-making.

## Related Concepts

- [Elliptic Restricted Three-Body Problem](/en/glossary/dynamics/libration-point-orbits/er3bp/)
- Dynamical Consistency
- Combined Covariance
- [Nekhorosev Estimates](/en/glossary/dynamics/numerical-methods/nekhorosev-estimates/)

---
title: Multicollinearity
description: An approximate linear dependence among the column vectors of the extended design matrix H. In SST orbit determination, the right ascension of ascending node partial-derivative columns of two satellites on similar orbits are nearly opposite while their state transition relations are nearly the same, making the normal matrix ill-conditioned. Mixing orbits under different force models can weaken this collinearity.
keywords: Multicollinearity, Multicollinearity, dynamics, nonlinearity, stability, manifold, control
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-07-31
wechatShare:
  title: Multicollinearity
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Multicollinearity Explained | Term Definition
  description: An approximate linear dependence among the column vectors of the extended design matrix H. In SST orbit determination, the right ascension of ascending node partial-derivative columns of two satellites on similar orbits are nearly opposite while their state transition relations are nearly the same, making the normal matrix ill-conditioned. Mixing orbits under different force models can weaken this collinearity.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Multicollinearity Explained | Term Definition
  description: An approximate linear dependence among the column vectors of the extended design matrix H. In SST orbit determination, the right ascension of ascending node partial-derivative columns of two satellites on similar orbits are nearly opposite while their state transition relations are nearly the same, making the normal matrix ill-conditioned. Mixing orbits under different force models can weaken this collinearity.
  image: /logo.png
permalink: /en/glossary/dynamics/libration-point-orbits/multicollinearity/
---

# Multicollinearity

## Definition

An approximate linear dependence among the column vectors of the extended design matrix H. In SST orbit determination, the right ascension of ascending node partial-derivative columns of two satellites on similar orbits are nearly opposite while their state transition relations are nearly the same, making the normal matrix ill-conditioned. Mixing orbits under different force models can weaken this collinearity\cite{DuLanYuanXingXianZhiXingSanTiWenTiXiaHaloRaoYueGuiDaoDeXingJianCeJuDingGui2013}.

## Application Value

This term is widely used in cislunar transfer orbit design to optimize transfer trajectories and reduce velocity-increment consumption. When designing cislunar missions, engineers can use this concept to evaluate performance differences among orbits and select the optimal scheme satisfying mission constraints. It can also be used to analyze the feasibility of orbit maneuver plans and support mission planning and decision-making.

## Related Concepts

- [Elliptic Restricted Three-Body Problem](/en/glossary/dynamics/libration-point-orbits/er3bp/)
- Dynamical Consistency
- Combined Covariance
- [Nekhorosev Estimates](/en/glossary/dynamics/numerical-methods/nekhorosev-estimates/)

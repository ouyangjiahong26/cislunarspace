---
title: Normal Matrix
description: In least-squares orbit determination estimation, the matrix formed by multiplying the transpose of the extended coefficient matrix H by H. Positive definiteness of the normal matrix is a necessary condition for the parameter estimation to have a unique solution. In traditional two-body constellation SST orbit determination, the normal matrix is ill-conditioned or rank-deficient due to collinearity of column vectors.
keywords: Normal Matrix, cislunar space navigation, PNT services, orbit determination
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Normal Matrix
  desc: A one-stop learning resource for cislunar space research frontiers, term definitions, and tools.
  image: /logo.png
og:
  title: Normal Matrix Explained | Term Definition
  description: In least-squares orbit determination estimation, the matrix formed by multiplying the transpose of the extended coefficient matrix H by H. Positive definiteness of the normal matrix is a necessary condition for the parameter estimation to have a unique solution. In traditional two-body constellation SST orbit determination, the normal matrix is ill-conditioned or rank-deficient due to collinearity of column vectors.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Normal Matrix Explained | Term Definition
  description: In least-squares orbit determination estimation, the matrix formed by multiplying the transpose of the extended coefficient matrix H by H. Positive definiteness of the normal matrix is a necessary condition for the parameter estimation to have a unique solution. In traditional two-body constellation SST orbit determination, the normal matrix is ill-conditioned or rank-deficient due to collinearity of column vectors.
  image: /logo.png
permalink: /en/glossary/navigation/normal-matrix/
---

# Normal Matrix

>Term source: Acta Geodaetica et Cartographica Sinica, 2013, 42(2): 184-190

## Definition

In least-squares orbit determination estimation, the matrix formed by multiplying the transpose of the extended coefficient matrix H by H. Positive definiteness of the normal matrix is a necessary condition for the parameter estimation to have a unique solution. In traditional two-body constellation SST orbit determination, the normal matrix is ill-conditioned or rank-deficient due to collinearity of column vectors\cite{DuLanYuanXingXianZhiXingSanTiWenTiXiaHaloRaoYueGuiDaoDeXingJianCeJuDingGui2013}.

## Application Value

The normal matrix is used in cislunar space missions to determine a probe's position, velocity, or attitude information. Navigation filtering algorithms based on the normal matrix need to be combined with orbital dynamics models for processing, and have important application value during cislunar transfer and libration-point orbit phases.

## Related Concepts

- Cislunar Space Navigation System
- [Lyapunov Optimal Feedback Guidance](/en/glossary/navigation/lyapunov-optimal-feedback-guidance/)
- Range Observability

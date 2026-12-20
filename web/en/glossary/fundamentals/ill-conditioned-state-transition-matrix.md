---
title: Ill-Conditioned State Transition Matrix
description: In solving the three-body Lambert problem, the phenomenon in which the condition number of the inverse state transition matrix is too large, causing numerical iteration to diverge. When the long-term integration or the reference orbit approaches an unstable structure, the inversion of the state transition matrix amplifies errors, causing Newton-Raphson iterations to diverge. The improved method proposed in this article uses a genetic algorithm to presearch a reference orbit, shortens the distance between the reference orbit and the target orbit, and then uses a homotopy method to smooth the transition.
keywords: ill-conditioned state transition matrix, Ill-Conditioned State Transition Matrix, basic concepts, equations of motion, reference frame, parameters
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-10-01
wechatShare:
  title: Ill-Conditioned State Transition Matrix
  desc: One-stop learning for cislunar research frontiers, term definitions, and tool resources.
  image: /logo.png
og:
  title: Ill-Conditioned State Transition Matrix Explained | Term Definition
  description: In solving the three-body Lambert problem, the phenomenon in which the condition number of the inverse state transition matrix is too large, causing numerical iteration to diverge. When the long-term integration or the reference orbit approaches an unstable structure, the inversion of the state transition matrix amplifies errors, causing Newton-Raphson iterations to diverge. The improved method proposed in this article uses a genetic algorithm to presearch a reference orbit, shortens the distance between the reference orbit and the target orbit, and then uses a homotopy method to smooth the transition.
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Ill-Conditioned State Transition Matrix Explained | Term Definition
  description: In solving the three-body Lambert problem, the phenomenon in which the condition number of the inverse state transition matrix is too large, causing numerical iteration to diverge. When the long-term integration or the reference orbit approaches an unstable structure, the inversion of the state transition matrix amplifies errors, causing Newton-Raphson iterations to diverge. The improved method proposed in this article uses a genetic algorithm to presearch a reference orbit, shortens the distance between the reference orbit and the target orbit, and then uses a homotopy method to smooth the transition.
  image: /logo.png
permalink: /en/glossary/fundamentals/ill-conditioned-state-transition-matrix/
---

# Ill-Conditioned State Transition Matrix

## Definition

In solving the three-body Lambert problem, the phenomenon in which the condition number of the inverse state transition matrix is too large, causing numerical iteration to diverge. When the long-term integration or the reference orbit approaches an unstable structure, the inversion of the state transition matrix amplifies errors, causing Newton-Raphson iterations to diverge. The improved method proposed in this article uses a genetic algorithm to presearch a reference orbit, shortens the distance between the reference orbit and the target orbit, and then uses a homotopy method to smooth the transition \cite{SunYuJiYuSanTiLambertSuanFaDePingDongDianJiaoHuiGuiDaoSheJi2017}.

## Application Value

An ill-conditioned state transition matrix refers to the problem in which an excessively large matrix condition number makes numerical computation unstable. In orbit determination, an ill-conditioned state transition matrix amplifies the effect of observation errors, degrading estimation accuracy, and special numerical processing techniques are needed to improve the condition number.

## Related Concepts

- [Center-of-Mass Rotating Frame](/en/glossary/fundamentals/synodic-frame/)
- Mass Parameter
- [Jacobi Constant (JC)](/en/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [Normalized Units](/en/glossary/fundamentals/nondimensionalization/)

---
title: 拉格朗日稳定性（Lagrange Stability）
description: 轨道在全部未来时间内保持有界的性质，只要求有界而不要求邻近轨道彼此靠近，与李雅普诺夫稳定性不同，是三体运动的基本稳定性概念。
keywords: 拉格朗日稳定性, Lagrange Stability, 轨道, 动力学, 控制
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 拉格朗日稳定性（Lagrange Stability）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 拉格朗日稳定性详解 | 术语定义
  description: 轨道在全部未来时间内保持有界的性质，只要求有界而不要求邻近轨道彼此靠近，与李雅普诺夫稳定性不同，是三体运动的基本稳定性概念。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 拉格朗日稳定性详解 | 术语定义
  description: 轨道在全部未来时间内保持有界的性质，只要求有界而不要求邻近轨道彼此靠近，与李雅普诺夫稳定性不同，是三体运动的基本稳定性概念。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/lagrange-stability/
---

## 定义

拉格朗日稳定性指轨道在全部未来时间内保持有界：存在常数 $R$，使轨道上任意时刻的位置与速度范数都不超过 $R$。它只要求有界，不要求邻近轨道彼此靠近，因此与李雅普诺夫稳定性不同，后者要求相邻轨道的距离始终很小。在三体问题中拉格朗日稳定性是定性分析的基本概念，例如三角平动点在质量比满足条件时李雅普诺夫稳定，而共线平动点虽不稳定但附近的某些周期轨道仍可有界 \cite{marchalThreebodyProblem1990}。

## 物理机制与工程价值

有界性对应轨道被限制在相空间的某个区域内。对周期与准周期轨道，拉格朗日稳定性由 KAM 理论保证的不变环面给出；对混沌轨道，尽管不稳定，仍可能长期停留在混沌区内部而不逃逸，称为黏附区。工程上拉格朗日稳定性用于判断平动点轨道的长期可用性：有界轨道的轨道维持只需抵消小漂移，而无界轨道会沿不稳定流形离开。李雅普诺夫稳定性则用于评估误差增长速率，两者共同描述轨道的稳定性。

## 相关概念

- [保守系统（Conservative System）](/glossary/dynamics/foundations/conservative-system/)
- [空间流形动力学（Space Manifold Dynamics, SMD）](/glossary/dynamics/libration-point-orbits/space-manifold-dynamics/)
- [RSW坐标系（Radial-Transverse-Normal Frame, RSW Frame）](/glossary/dynamics/libration-point-orbits/orbital-coordinate-frames/)
- [李雅普诺夫稳定性（Lyapunov Stability）](/glossary/dynamics/libration-point-orbits/lyapunov-stability/)
- [阿诺德环面（Arnold Tori）](/glossary/dynamics/libration-point-orbits/arnold-tori/)
- [黏附区（Sticky Region）](/glossary/dynamics/libration-point-orbits/sticky-region/)

---
title: Richardson三阶解析解
description: Richardson于1980年发展的平动点附近周期轨道近似方法。将运动方程在平动点处展开至三阶，用Lindstedt-Poincare摄动法消除长期项，得到Halo轨道在面内和面外分量的三阶解析解，为后续数值微分修正提供初值。
keywords: Richardson三阶解析解, Richardson Third-Order Analytical Solution
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Richardson三阶解析解
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: Richardson三阶解析解详解 | 术语定义
  description: Richardson于1980年发展的平动点附近周期轨道近似方法。将运动方程在平动点处展开至三阶，用Lindstedt-Poincare摄动法消除长期项，得到Halo轨道在面内和面外分量的三阶解析解，为后续数值微分修正提供初值。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Richardson三阶解析解详解 | 术语定义
  description: Richardson于1980年发展的平动点附近周期轨道近似方法。将运动方程在平动点处展开至三阶，用Lindstedt-Poincare摄动法消除长期项，得到Halo轨道在面内和面外分量的三阶解析解，为后续数值微分修正提供初值。
  image: /logo.png
permalink: /glossary/dynamics/foundations/richardson-third-order-analytical-solution/
aliases:
  - Third-Order Richardson Expansion
  - 三阶Richardson展开
---

# Richardson三阶解析解

## 定义

Richardson于1980年发展的平动点附近周期轨道近似方法。将运动方程在平动点处展开至三阶，用Lindstedt-Poincare摄动法消除长期项，得到Halo轨道在面内和面外分量的三阶解析解，为后续数值微分修正提供初值\cite{DuLanYuanXingXianZhiXingSanTiWenTiXiaHaloRaoYueGuiDaoDeXingJianCeJuDingGui2013}。该展开以面内振幅 Ax、面外振幅 Az 和角频率 ω 为参数，逐阶修正线性化解的非线性项，精度高于一阶线性解并避免数值积分的高计算代价。

## 应用价值

在实际的地月空间任务中，该概念可用于轨道设计与优化，帮助规划航天器的转移路径和机动策略，考虑实际力学环境下的摄动影响，对轨道预报和轨道维持至关重要。

## 相关概念

- [航迹角γ（Flight-Path Angle）](/glossary/dynamics/foundations/flight-path-angle/)
- [球谐函数模型（Spherical Harmonic Model）](/glossary/dynamics/perturbation-models/spherical-harmonic-model/)
- 星历模型（Ephemeris Model）
- [人工平动点（Artificial Libration Point）](/glossary/dynamics/libration-point-orbits/artificial-libration-point/)
- 轨道周期
- [量纲归一化](/glossary/fundamentals/nondimensionalization/)
- [哈密顿量](/glossary/dynamics/foundations/hamiltonian/)

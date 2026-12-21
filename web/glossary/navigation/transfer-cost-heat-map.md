---
title: 转移成本热图（Transfer Cost Heat Map）
description: 以两条轨道的雅可比常数为坐标、用颜色表示估计速度增量的可视化图，用于快速筛选转移配对。
keywords: 转移成本热图, Transfer Cost Heat Map, 导航, 轨道确定, GNSS
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 转移成本热图（Transfer Cost Heat Map）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 转移成本热图详解 | 术语定义
  description: 以两条轨道的雅可比常数为坐标、用颜色表示估计速度增量的可视化图，用于快速筛选转移配对。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 转移成本热图详解 | 术语定义
  description: 以两条轨道的雅可比常数为坐标、用颜色表示估计速度增量的可视化图，用于快速筛选转移配对。
  image: /logo.png
permalink: /glossary/navigation/transfer-cost-heat-map/
---

## 定义

转移成本热图是把两条周期轨道各自的雅可比常数作为横纵坐标，在每个坐标格上估计从一条轨道到另一条轨道所需的速度增量，再用颜色深浅表示成本的可视化图。在在轨服务网络的设计中，它用来在大量候选轨道配对里快速找出成本低廉的配对，再对少数候选做精确求解 \cite{waldeckerOnorbitServicingNetworks2025}。

## 物理机制与工程价值

每个格点的成本由三部分估计：出发轨道与到达轨道的能量差对应的机动，流形在庞加莱截面上的失配，以及相位调整所需的时间或脉冲。能量相近的配对往往落在低成本的带状区域，能量差大的配对成本陡增。热图的价值在于把三维搜索压缩成二维可视化，使设计者一眼看出可行带与最便宜的配对区域，并用它决定哪些配对值得进入多重打靶或直接法的精细优化。它的局限是估计值依赖所用的截面与相位假设，只能用于筛选，不能替代最终求解。

## 相关概念

- [双程测距求和组合（Summation Combination of Dual One-Way Ranging）](/glossary/navigation/bidirectional-inter-satellite-ranging/)
- 长方体空间网格（Cuboidal Spatial Grid）
- 偏转角（Deflection Angle）
- [时间最优转移（Time-Optimal Transfer）](/glossary/dynamics/optimal-control/fuel-optimal/)
- [转移族曲线（Family Curve of Transfers）](/glossary/orbits/family-curve-of-transfers/)
- [分组转移（Grouping of Transfers）](/glossary/orbits/grouping-of-transfers/)
- [雅可比积分（Jacobi Integral / Jacobi Constant）](/glossary/dynamics/libration-point-orbits/jacobi-integral/)

---
title: 采样基可达集近似算法
description: 从六维单位球采样末端协态、利用最小时间轨迹与可达集边界的对偶性快速近似低推力可达集的算法。
keywords: 采样基可达集近似算法, Sampling-Based Reachable Set Approximation Algorithm, 动力学, 轨道力学, 控制理论, 优化
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 采样基可达集近似算法
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 采样基可达集近似算法详解 | 术语定义
  description: 从六维单位球采样末端协态、利用最小时间轨迹与可达集边界的对偶性快速近似低推力可达集的算法。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 采样基可达集近似算法详解 | 术语定义
  description: 从六维单位球采样末端协态、利用最小时间轨迹与可达集边界的对偶性快速近似低推力可达集的算法。
  image: /logo.png
permalink: /glossary/dynamics/numerical-methods/sampling-based-reachable-set-approximation-algorithm/
---

## 定义

采样基可达集近似算法用庞特里亚金最大原理的对偶性快速估计低推力航天器在给定时间内能到达的状态集合。最小时间问题的可达集边界上的每一点都对应一条最优轨迹，其末端协态位于六维单位球面上；算法从单位球上随机或均匀采样末端协态，对每个采样值反向积分伴随方程与状态方程，得到一条最小时间轨迹的终点，大量终点构成可达集边界的近似 \cite{bowerfindRapidApproximationLowthrust2024}。

## 物理机制与工程价值

可达集的直接计算要在状态空间网格上做大量前向积分，维度灾难使其代价随精度指数增长。采样算法把问题转化为一族两点边值问题，每个采样对应一个反向积分，计算量随采样数线性增长，并且天然可并行。精度由采样密度与协态的分布决定，球面上的均匀采样保证各方向的边界都被覆盖。地月空间的用途包括低推力转移的可行性筛查、任务窗口的快速评估，以及为直接法优化提供初值。

## 相关概念

- [平动点（Libration Point / Lagrange Point）](/glossary/dynamics/libration-point-orbits/libration-point/)
- [低推力轨迹（Low-Thrust Trajectory）](/glossary/orbits/low-thrust-trajectory/)
- [最优控制与轨迹优化](/glossary/dynamics/optimal-control/)
- [数值方法与轨道确定](/glossary/dynamics/numerical-methods/)

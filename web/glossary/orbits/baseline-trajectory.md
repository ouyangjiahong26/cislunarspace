---
title: 基准轨道（Baseline Trajectory）
description: 由非线性最优控制器在标称模型下求得的最优参考轨迹，追踪航天器沿其飞行并以此为反馈基准。
keywords: 基准轨道, Baseline Trajectory, 轨道设计, 轨道转移, 周期轨道
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 基准轨道（Baseline Trajectory）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 基准轨道详解 | 术语定义
  description: 由非线性最优控制器在标称模型下求得的最优参考轨迹，追踪航天器沿其飞行并以此为反馈基准。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 基准轨道详解 | 术语定义
  description: 由非线性最优控制器在标称模型下求得的最优参考轨迹，追踪航天器沿其飞行并以此为反馈基准。
  image: /logo.png
permalink: /glossary/orbits/baseline-trajectory/
---

## 定义

基准轨道是由非线性最优控制器在标称模型下离线求得的最优参考轨迹，包含位置、速度与控制量随时间的剖面。追踪航天器以它为预定飞行路线，飞行中把实测状态与基准状态之差送入反馈律，修正偏离。在地月交会场景中，基准轨道可由非线性模型预测控制或反馈线性化生成，兼顾燃料最优与相对运动约束 \cite{bucchioniRendezvousCislunarHalo2023}。

## 物理机制与工程价值

基准轨道把最优控制问题的解从在线计算移到离线，飞行中只需跟踪与修正，减轻星上计算负担。它的最优性体现在性能指标上，常用指标是燃料消耗或速度增量平方的积分，约束包括推力上限、接近速度限制与安全距离。基准轨道的鲁棒性由反馈增益与模型误差决定：在平动点附近，动力学鞍点结构使偏离按指数增长，基准轨道需要配合频繁的状态更新。与标称转移的区别在于基准轨道面向闭环控制，强调与制导律的配合，标称转移强调设计参数下的两点边值解。

## 相关概念

- 周期轨道（Periodic Orbit）
- 平动点轨道（Libration Point Orbit）
- [标称转移（Nominal Transfer）](/glossary/orbits/nominal-transfer/)
- [迭代制导（Iterative Guidance）](/glossary/navigation/iterative-guidance/)
- [晕轨道（Halo Orbit）](/glossary/orbits/halo-orbit/)

---
title: 离散线性二次调节器（Discrete Linear Quadratic Regulator）
description: 基于离散动力学模型的最优控制策略。以状态偏差和控制增量构成二次型性能指标，通过递推求解 Riccati 方程获得最优反馈增益矩阵。在驻留维持中，DLQR 的优势在于反馈增益可预先计算存储，且无穷时域形式只需当前段信息，使用灵活。
keywords: 离散线性二次调节器, Discrete Linear Quadratic Regulator, DLQR, dynamics
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 离散线性二次调节器（Discrete Linear Quadratic Regulator）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 离散线性二次调节器详解 | 术语定义
  description: 基于离散动力学模型的最优控制策略。以状态偏差和控制增量构成二次型性能指标，通过递推求解 Riccati 方程获得最优反馈增益矩阵。在驻留维持中，DLQR 的优势在于反馈增益可预先计算存储，且无穷时域形式只需当前段信息，使用灵活。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 离散线性二次调节器详解 | 术语定义
  description: 基于离散动力学模型的最优控制策略。以状态偏差和控制增量构成二次型性能指标，通过递推求解 Riccati 方程获得最优反馈增益矩阵。在驻留维持中，DLQR 的优势在于反馈增益可预先计算存储，且无穷时域形式只需当前段信息，使用灵活。
  image: /logo.png
permalink: /glossary/dynamics/optimal-control/dlqr/
---

# 离散线性二次调节器（Discrete Linear Quadratic Regulator）

## 定义

离散线性二次调节器（Discrete Linear Quadratic Regulator，DLQR）是基于离散时间线性模型的最优反馈控制策略：以状态偏差和控制量构成二次型性能指标，通过递推求解离散 Riccati 方程得到最优反馈增益矩阵，控制律是状态的线性反馈。在地月空间的驻留维持中，DLQR 的优势在于反馈增益可预先计算存储，且无穷时域形式只需当前段信息，使用灵活\cite{lianStationkeepingRealEarth2014,PerformanceAnalysisImpulsive2022}。

## 物理机制与工程价值

把周期轨道分成若干段，每段用状态转移矩阵把终端偏差写成初始偏差与控制量的线性关系，取终端偏差加权平方与控制量加权平方之和作为指标。有限时域形式按动态规划从最后一段向前递推，每步解一个 Riccati 方程，得到随段序号变化的增益序列。无穷时域形式让递推收敛到稳态，增益变为常数矩阵。权重矩阵决定对偏差与燃料的取舍，偏差权重大则修正快但消耗多，控制权重大则节省燃料但偏差衰减慢。

驻留维持的实现方式有两种：以轨道周期为时域，在每个周期的固定位置比较实测状态与参考状态后施加一次脉冲。或在周期内多点施加小脉冲。无穷时域增益可以离线算好存上，星上只需一次矩阵乘法就能得到修正量，适合计算资源有限的航天器。DLQR 的限制是线性模型只在参考轨道附近成立，偏离过大时需要重新线性化或用非线性规划重新规划，而且它不直接处理脉冲幅值上下限与最短间隔这类约束。

## 相关概念

- [线性二次型最优控制与 Riccati 方程（LQR and Riccati Equation）](/glossary/dynamics/optimal-control/linear-quadratic-optimal-control/)
- [轨道维持（Station-Keeping / Orbit Maintenance）](/glossary/dynamics/relative-guidance-control/station-keeping/)
- [最优延续策略（Optimal Continuation Strategy, OCS）](/glossary/dynamics/optimal-control/ocs/)
- [隐藏基因遗传算法（Hidden-Genes Genetic Algorithm, HGGA）](/glossary/fundamentals/hidden-genes-genetic-algorithm/)
- [变长设计空间（Variable-Size Design Space, VSDS）](/glossary/fundamentals/variable-size-design-space/)
- 目标点法（Target Point Method）

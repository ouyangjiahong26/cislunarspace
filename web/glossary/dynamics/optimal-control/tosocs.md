---
title: 稀疏最优控制轨迹优化软件
description: Lockheed Martin公司开发的三自由度开放轨迹设计与优化工具，基于商业优化引擎SOCS构建，用于高保真全历表模型下的DRO转移轨道优化设计。
keywords: 稀疏最优控制轨迹优化软件, Trajectory Optimization with Sparse Optimal Control Software, TOSOCS, TOSOCS, 轨道优化, 粒子群, 遗传算法, 控制理论
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 稀疏最优控制轨迹优化软件
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 稀疏最优控制轨迹优化软件详解 | 术语定义
  description: Lockheed Martin公司开发的三自由度开放轨迹设计与优化工具，基于商业优化引擎SOCS构建，用于高保真全历表模型下的DRO转移轨道优化设计。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 稀疏最优控制轨迹优化软件详解 | 术语定义
  description: Lockheed Martin公司开发的三自由度开放轨迹设计与优化工具，基于商业优化引擎SOCS构建，用于高保真全历表模型下的DRO转移轨道优化设计。
  image: /logo.png
permalink: /glossary/dynamics/optimal-control/tosocs/
related:
  - ref: other/otis
    relation: related
---

# 稀疏最优控制轨迹优化软件

## 定义

稀疏最优控制轨迹优化软件（TOSOCS）是 Lockheed Martin 开发的三自由度开放轨迹设计与优化工具，基于商业优化引擎 SOCS 构建，用于高保真全历表模型下的 DRO 转移轨道优化设计\cite{welchMissionConsiderationsTransfers2015a}。

## 物理机制与工程价值

直接转录法把连续时间的状态与控制离散成节点上的代数变量，动力学方程、边界条件和路径约束都变成代数约束，最优控制问题于是成为大规模非线性规划问题。问题规模随节点数增长，但每个约束只与相邻少数节点有关，雅可比与赫森矩阵高度稀疏，SOCS 这类稀疏非线性规划引擎正是利用这一结构，用稀疏线性代数求解每个迭代步的线性子问题，使含上万变量的轨迹问题可以在可接受的时间内求解。

在地月空间，TOSOCS 用于远距逆行轨道（DRO）转移的燃料与时间优化：动力学直接取星历模型中的地球、月球和太阳引力，不需要先在圆型限制性三体问题里求解再修正，得到的解与高保真模型一致，可以作为任务设计基准。使用时给定出发停泊轨道、到达 DRO 的插入条件、推力上限与比冲，由优化器决定脉冲或有限推力的时刻与方向，以插入速度增量或总燃料消耗为目标。开放结构允许替换动力学模型和约束，但需要自行提供初值，收敛速度取决于初值质量。

## 相关概念

- [直接配点法（Direct Collocation）](/glossary/dynamics/optimal-control/direct-collocation/)
- [直接法（Direct Methods）](/glossary/dynamics/optimal-control/direct-methods/)
- [约束非线性优化（Constrained Nonlinear Optimization）](/glossary/dynamics/optimal-control/constrained-nonlinear-optimization/)
- RKF7(8)积分器（RKF7(8) Integrator）
- [复合粒子群算法（Compound Particle Swarm Optimization）](/glossary/dynamics/optimal-control/cpso/)
- 平均运动共振（Mean Motion Resonance, MMR）
- 推力加速度（Thrust Acceleration）

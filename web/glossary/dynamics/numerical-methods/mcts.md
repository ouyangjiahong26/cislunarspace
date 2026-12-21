---
title: 蒙特卡洛轨迹打靶法（Monte Carlo Trajectory Shooting, MCTS）
description: 随机采样参数集并传播对应轨迹段以构建轨迹数据库的蒙特卡洛打靶方法，用于快速生成转移与捕获的候选解。
keywords: 蒙特卡洛轨迹打靶法, Monte Carlo Trajectory Shooting, MCTS, MCTS, 轨道力学, 动力学, 控制
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 蒙特卡洛轨迹打靶法（Monte Carlo Trajectory Shooting, MCTS）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 蒙特卡洛轨迹打靶法详解 | 术语定义
  description: 随机采样参数集并传播对应轨迹段以构建轨迹数据库的蒙特卡洛打靶方法，用于快速生成转移与捕获的候选解。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 蒙特卡洛轨迹打靶法详解 | 术语定义
  description: 随机采样参数集并传播对应轨迹段以构建轨迹数据库的蒙特卡洛打靶方法，用于快速生成转移与捕获的候选解。
  image: /logo.png
permalink: /glossary/dynamics/numerical-methods/mcts/
---

## 定义

蒙特卡洛轨迹打靶法通过随机采样参数集生成轨迹段并传播，把结果存入数据库，用于后续匹配与拼接。参数集通常是初值、机动时刻、脉冲大小或庞加莱截面上的位置，采样在给定分布下进行，每条轨迹用数值积分推进到终止条件，再按终点状态归类。它不求解边值问题，而是用大量可行轨迹的统计覆盖换取速度 \cite{haapalaFrameworkConstructingTransfers2016}。

## 物理机制与工程价值

方法的优势在于实现简单、天然并行，并且能一次采样覆盖整个参数空间，适合在平动点附近等动力学敏感区域生成候选转移，再用微分修正收敛为精确解。代价是效率随维度与精度要求指数下降，因此常与分层策略配合：先用粗采样定位可行区域，再在区域内加密。地月转移中，它被用于构建转移数据库、评估发射窗口的统计分布与碰撞概率，以及为直接法提供初值。

## 相关概念

- 有动力月球借力（Powered Lunar Flyby, PLF）
- [平面圆形限制性三体问题（Planar Circular Restricted Three-Body Problem, PCRTBP）](/glossary/dynamics/libration-point-orbits/cr3bp/)
- 插入速度增量（Insertion Delta-V）
- 动量积分（Momentum Integral, MI）
- [数值方法与轨道确定](/glossary/dynamics/numerical-methods/)
- [庞加莱截面（Poincaré Section / Surface of Section）](/glossary/dynamics/libration-point-orbits/poincare-section/)
- [分组转移（Grouping of Transfers）](/glossary/orbits/grouping-of-transfers/)

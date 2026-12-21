---
title: 插入机动（Insertion Maneuver, IM）
description: 航天器到达不稳定流形与稳定流形连接点时施加的脉冲，使航天器转入稳定流形并被目标轨道捕获。
keywords: 插入机动, Insertion Maneuver, IM, IM, 地月空间, cislunar
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 插入机动（Insertion Maneuver, IM）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 插入机动详解 | 术语定义
  description: 航天器到达不稳定流形与稳定流形连接点时施加的脉冲，使航天器转入稳定流形并被目标轨道捕获。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 插入机动详解 | 术语定义
  description: 航天器到达不稳定流形与稳定流形连接点时施加的脉冲，使航天器转入稳定流形并被目标轨道捕获。
  image: /logo.png
permalink: /glossary/dynamics/relative-guidance-control/im/
---

## 定义

插入机动是航天器沿转移轨迹或不稳定流形到达连接点时施加的脉冲机动，目的是消除与目标稳定流形的速度失配，使航天器转入稳定流形并被 L1 或 L2 附近的 Halo 轨道捕获。连接点通常取在庞加莱截面上两条流形相交或距离最近的区域，插入脉冲等于两个流形在该点的速度差 \cite{tengAutonomousOrbitDetermination2025}。

## 物理机制与工程价值

插入脉冲的大小取决于连接点处的能量失配与相位。同雅可比常数的连接理论上可以零脉冲，但受日地月相位与模型差异影响，实际失配为每秒米到每秒几十米量级，比直接进入 Halo 轨道的脉冲小一到两个量级。插入机动的时刻与方向由星上自主导航或地面测控确定，导航误差直接转化为脉冲增量，因此连接点附近对相对速度的估计精度要求较高。在自主轨道确定试验中，插入机动也是验证星上制导能力的关键节点。

## 相关概念

- 利差点轨道（Libration Point Orbit）
- 状态转移矩阵（State Transition Matrix）
- 六自由度（Six-Degree-of-Freedom）
- [高斯伪谱法（Gauss Pseudospectral Method）](/glossary/dynamics/optimal-control/pseudospectral-method/)
- [流形连接（Manifold Connection）](/glossary/orbits/manifold-connection/)
- [Halo轨道插入（Halo Orbit Insertion, HOI）](/glossary/orbits/hoi/)
- [低能转移（Low-Energy Transfer）](/glossary/orbits/low-energy-transfer/)

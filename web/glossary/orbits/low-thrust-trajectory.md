---
title: 低推力轨迹（Low-Thrust Trajectory）
description: 由电推进等小推力发动机持续推进形成的轨迹，推力小、作用时间长，用最优控制方法设计。
keywords: 低推力轨迹, Low-Thrust Trajectory, 轨道设计, 转移轨道, 周期轨道
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 低推力轨迹（Low-Thrust Trajectory）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 低推力轨迹详解 | 术语定义
  description: 由电推进等小推力发动机持续推进形成的轨迹，推力小、作用时间长，用最优控制方法设计。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 低推力轨迹详解 | 术语定义
  description: 由电推进等小推力发动机持续推进形成的轨迹，推力小、作用时间长，用最优控制方法设计。
  image: /logo.png
permalink: /glossary/orbits/low-thrust-trajectory/
related:
  - ref: navigation/proximity-operations
    relation: related
  - ref: orbits/missed-thrust-event
    relation: related
---

## 定义

低推力轨迹是航天器在持续小推力加速度（通常 $10^{-4}$ 到 $10^{-2}$ $g$）作用下飞行的轨迹，推力源是电推进、太阳电推进或核电推进。由于加速度远小于重力，轨迹变化缓慢，推力方向与开关时刻成为设计变量，轨迹由最优控制问题求解，而不是由少数几次脉冲决定 \cite{rossDynamicalSystemsThreebody2022}。

## 物理机制与工程价值

低推力轨迹用状态方程 $\dot{\mathbf{x}}=\mathbf{f}(\mathbf{x})+\dfrac{T}{m}\mathbf{u}$ 描述，$\mathbf{u}$ 为单位推力方向，质量随推进剂消耗减少，推力加速度随时间增大。性能指标常用燃料或时间，约束包括推力上限、功率限制与中间点约束。求解分间接法（庞特里亚金最大原理，两点边值问题）与直接法（配点或多重打靶，非线性规划）。地月空间的应用包括从近地轨道到月球轨道的货物转移、平动点轨道之间的转移以及轨道维持。低推力转移的飞行时间通常为数月，速度增量低于脉冲转移，但需要长期稳定的推力与导航支持。

## 相关概念

- [接近操作（Proximity Operations）](/glossary/navigation/proximity-operations/)
- [Lyapunov周期轨道（Lyapunov Periodic Orbit）](/glossary/orbits/lyapunov-orbit/)
- 偏转角（Deflection Angle）
- [双程测距求和组合（Summation Combination of Dual One-Way Ranging）](/glossary/navigation/bidirectional-inter-satellite-ranging/)
- [推力中断事件（Missed Thrust Event, MTE）](/glossary/orbits/missed-thrust-event/)：低推力弧未按计划执行的事件与恢复裕度设计
- [功率受限发动机（Power-Limited Engine）](/glossary/dynamics/foundations/power-limited-engine/)
- [最优控制与轨迹优化](/glossary/dynamics/optimal-control/)
- [分段环转移（Phasing Loop Transfer）](/glossary/orbits/phasing-loop-transfer/)

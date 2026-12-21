---
title: 初始周期轨道（Initial Periodic Orbit）
description: 低推力转移设计中，航天器出发时所在的近地周期轨道。本文中 IPO 是 PCR3BP 中一条周期约一天、半径接近地球同步轨道的近圆轨道，由无量纲时间参数 τ 唯一确定航天器在轨道上的点火位置。
keywords: 初始周期轨道, Initial Periodic Orbit, IPO, 轨道, Halo轨道, DRO, 共振轨道, 平动点
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 初始周期轨道（Initial Periodic Orbit）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 初始周期轨道详解 | 术语定义
  description: 低推力转移设计中，航天器出发时所在的近地周期轨道。本文中 IPO 是 PCR3BP 中一条周期约一天、半径接近地球同步轨道的近圆轨道，由无量纲时间参数 τ 唯一确定航天器在轨道上的点火位置。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 初始周期轨道详解 | 术语定义
  description: 低推力转移设计中，航天器出发时所在的近地周期轨道。本文中 IPO 是 PCR3BP 中一条周期约一天、半径接近地球同步轨道的近圆轨道，由无量纲时间参数 τ 唯一确定航天器在轨道上的点火位置。
  image: /logo.png
permalink: /glossary/orbits/ipo/
---

# 初始周期轨道（Initial Periodic Orbit）

## 定义

初始周期轨道是低推力转移设计中航天器出发时所在的近地周期轨道。在平面圆型限制性三体问题的全局搜索里，IPO 是一条周期约一天、半径接近地球同步轨道的近圆轨道，无量纲时间参数 τ 唯一确定航天器在轨道上的点火位置 \cite{oshimaGlobalSearchLowthrust2017}。

## 物理机制与工程价值

在平面圆型限制性三体问题里，近地圆轨道受月球摄动后不再是严格的开普勒圆，而是一条周期解，由微分修正求出。选它作为出发轨道有两个好处：一是周期解上的状态由 τ 单参数给定，点火点的位置与速度随之确定，出发端的边界条件不再需要额外优化。二是 τ 在 0 到 1 之间取值就覆盖了整条轨道，点火相位的扫描与推力作用时间、飞行时间等量一起构成全局搜索的网格变量。

全局搜索先在 τ 与少量控制参数构成的网格上批量积分，筛出到达月球附近的候选，再用最优控制方法精化。IPO 的半径接近地球同步轨道，处于低推力地月转移常见的停泊高度范围内。

## 相关概念

- 低推力转移（Low-Thrust Transfer）
- [径向振幅（Radial Amplitude）](/glossary/orbits/ax/)
- [z方向运动振幅（z-direction Motion Amplitude）](/glossary/orbits/zm/)
- [共振轨道（Resonant Orbit）](/glossary/orbits/ro/)
- [圆形轨道边界条件（Circular Orbit Boundary Conditions）](/glossary/orbits/circular-orbit-boundary-conditions/)
- [周期解（Periodic Solution）](/glossary/orbits/periodic-solution/)
- [低推力轨迹（Low-Thrust Trajectory）](/glossary/orbits/low-thrust-trajectory/)
- [轨道相位（Orbit Phase）](/glossary/orbits/tau/)

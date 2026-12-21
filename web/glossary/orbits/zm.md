---
title: z方向运动振幅（z-direction Motion Amplitude）
description: 三维DRO在垂直于地月轨道面（z轴）方向上运动位置分量的最大值。振幅越大，DRO对月球高纬度地区的可见仰角越大，星座对极区的覆盖能力越强。
keywords: z方向运动振幅, z-direction Motion Amplitude, Zm, 轨道, Halo轨道, DRO, 共振轨道, 平动点
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: z方向运动振幅（z-direction Motion Amplitude）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: z方向运动振幅详解 | 术语定义
  description: 三维DRO在垂直于地月轨道面（z轴）方向上运动位置分量的最大值。振幅越大，DRO对月球高纬度地区的可见仰角越大，星座对极区的覆盖能力越强。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: z方向运动振幅详解 | 术语定义
  description: 三维DRO在垂直于地月轨道面（z轴）方向上运动位置分量的最大值。振幅越大，DRO对月球高纬度地区的可见仰角越大，星座对极区的覆盖能力越强。
  image: /logo.png
permalink: /glossary/orbits/zm/
---

# z方向运动振幅（z-direction Motion Amplitude）

## 定义

z 方向运动振幅是三维 DRO 在垂直于地月轨道面的方向上位置分量的最大值。振幅越大，DRO 上的卫星飞过月球的高纬度越高，对月球极区的可见仰角越大，星座对极区的覆盖能力越强 \cite{zhouDesignCircumlunarGlobal2024}。

## 物理机制与工程价值

平面 DRO 在垂直方向稳定，沿振幅延拓就得到三维 DRO 族，每个振幅对应不同的轨道倾角与周期。振幅增大时星下点纬度范围展宽，极区用户到卫星的仰角抬高，遮挡与多径减少，卫星分布在更宽的空间里也改善了定位几何。代价有三项：入轨时要把轨道面转出地月平面，振幅越大面外速度增量越大。轨道穿越地月平面的位置与时刻改变，发生食的机会也随之改变，功率与热控要重新核算。大振幅成员的稳定性与保持代价随振幅变化，要逐个核对。

在环月导航星座设计里，振幅与星座卫星数、相位一起作为优化变量，用极区覆盖重数与定位精度因子作目标，在覆盖与入轨代价之间取平衡。

## 相关概念

- [初始周期轨道（Initial Periodic Orbit）](/glossary/orbits/ipo/)
- 低推力转移（Low-Thrust Transfer）
- [径向振幅（Radial Amplitude）](/glossary/orbits/ax/)
- [共振轨道（Resonant Orbit）](/glossary/orbits/ro/)
- [面外振幅（Out-of-plane Amplitude, Az）](/glossary/orbits/az/)
- [远距离逆行轨道（Distant Retrograde Orbit, DRO）](/glossary/orbits/distant-retrograde-orbit-dro/)
- [星座（Multi-Body Constellation）](/glossary/orbits/multi-body-constellation/)

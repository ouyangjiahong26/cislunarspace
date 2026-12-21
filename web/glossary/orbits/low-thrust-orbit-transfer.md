---
title: 低推力轨道转移（Low-thrust Orbit Transfer）
description: 利用连续小推力发动机实现的轨道机动，与化学脉冲推力相比所需推进剂更少但飞行时间更长。
keywords: 低推力轨道转移, Low-thrust Orbit Transfer, 轨道, 转移, 周期轨道
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 低推力轨道转移（Low-thrust Orbit Transfer）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 低推力轨道转移详解 | 术语定义
  description: 利用连续小推力发动机实现的轨道机动，与化学脉冲推力相比所需推进剂更少但飞行时间更长。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 低推力轨道转移详解 | 术语定义
  description: 利用连续小推力发动机实现的轨道机动，与化学脉冲推力相比所需推进剂更少但飞行时间更长。
  image: /logo.png
permalink: /glossary/orbits/low-thrust-orbit-transfer/
related:
  - ref: orbits/multi-revolution-transfer
    relation: related
---

# 低推力轨道转移（Low-thrust Orbit Transfer）

## 定义

低推力轨道转移是利用连续小推力发动机实现的轨道机动。与化学脉冲推力相比，它所需的推进剂更少，但飞行时间更长 \cite{pozziOptimalLowthrustOrbit2025}。

## 物理机制与工程价值

电推进的比冲远高于化学推进，单位质量推进剂能提供的速度增量大，但推力很小，加速度远小于引力，所以轨道是缓慢连续变化的，而不是由几次脉冲拼接。数学上它是最优控制问题：在推力幅值上限与比冲约束下最小化燃料或时间，庞特里亚金极小值原理给出推力沿[主矢量](/glossary/dynamics/foundations/primer-vector/)（primer vector，与速度分量对应的协态向量）方向、幅值取零或上限的 bang-bang 结构。在圆型限制性三体问题里，把推力弧段安排在动力学敏感的区域，例如流形附近或月球近旁，用同样的速度增量能换来更大的轨道变化。

求解多用直接法、序列凸优化或间接法，并以推力幅值延拓或能量到燃料的同伦改善收敛。工程上它适合货物运输与深空任务，但要处理长时间飞行的导航误差、推力中断事件与功率约束。与不变流形结合可以缩短飞行时间。

## 相关概念

- 月球自由返回轨道（Lunar Free-Return Orbit, LFO）
- [弱稳定边界弹道转移（Weak Stability Boundary-like Ballistic Transfer, WSB-like）](/glossary/orbits/weak-stability-boundary-transfer-trajectory/)
- [平面月球轨道（Planar Lunar Orbit）](/glossary/orbits/moon-centered-orbit/)
- [单次打靶微分修正器（Single-shooting Differential Corrector）](/glossary/orbits/ssdc/)
- [多圈转移（Multi-Revolution Transfer）](/glossary/orbits/multi-revolution-transfer/)
- [强制滑行（Forced Coast）](/glossary/dynamics/perturbation-models/forced-coast/)
- [低推力轨迹（Low-Thrust Trajectory）](/glossary/orbits/low-thrust-trajectory/)
- [控制加速度（Control Acceleration）](/glossary/orbits/control-acceleration/)
- [能量-燃料同伦延拓法（Energy-to-Fuel Homotopy Continuation）](/glossary/orbits/energy-to-fuel-homotopy-continuation/)
- [推力中断事件（Missed Thrust Event, MTE）](/glossary/orbits/missed-thrust-event/)
- [推力幅值延拓法（Thrust-Magnitude Continuation）](/glossary/orbits/thrust-magnitude-continuation/)

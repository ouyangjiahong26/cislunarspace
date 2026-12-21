---
title: 推力幅值延拓法（Thrust-Magnitude Continuation）
description: 从较大推力幅值出发，利用当前解作为下一次求解的初值猜测，逐步减小推力至目标值。大推力问题收敛容易、解的结构较简单，延拓法借此逐步逼近难以直接收敛的低推力解。
keywords: 推力幅值延拓法, Thrust-Magnitude Continuation, 轨道设计, 转移轨道, 周期轨道
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 推力幅值延拓法（Thrust-Magnitude Continuation）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 推力幅值延拓法详解 | 术语定义
  description: 从较大推力幅值出发，利用当前解作为下一次求解的初值猜测，逐步减小推力至目标值。大推力问题收敛容易、解的结构较简单，延拓法借此逐步逼近难以直接收敛的低推力解。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 推力幅值延拓法详解 | 术语定义
  description: 从较大推力幅值出发，利用当前解作为下一次求解的初值猜测，逐步减小推力至目标值。大推力问题收敛容易、解的结构较简单，延拓法借此逐步逼近难以直接收敛的低推力解。
  image: /logo.png
permalink: /glossary/orbits/thrust-magnitude-continuation/
related:
  - ref: navigation/proximity-operations
    relation: related
---

# 推力幅值延拓法（Thrust-Magnitude Continuation）

## 定义

推力幅值延拓法从较大的推力幅值出发，把当前解作为下一次求解的初值猜测，逐步把推力减小到目标值。大推力问题收敛容易、解的结构较简单，延拓法借此逐步逼近难以直接收敛的低推力解 \cite{zhangLowthrustMinimumfuelOptimization2015,caillauMinimumFuelControl2012}。

## 物理机制与工程价值

燃料最优的低推力控制是 bang-bang 结构，推力越小、飞行时间越长，开关次数越多，协态（与状态共轭的伴随变量）初值越敏感，直接求解经常发散。推力大时问题接近脉冲极限，开关次数少、收敛半径宽，解容易得到。把推力幅值当作延拓参数，每次减小一点，上一步的解改一下尺度就是下一步的初值，开关序列在延拓中逐步增生，求解器只需跟踪每一步的小变化。延拓曲线上可能出现折返或开关结构突变，这时用伪弧长延拓（把延拓曲线的弧长而不是原参数作为延拓变量）或对开关函数做检测，可以继续向前。

工程上它配合间接法使用，是求解地月低推力转移与平动点轨道入轨的常规初始化手段。与能量到燃料的同伦延拓正交，两者可以叠加成两步延拓。它的前提是目标推力下解存在，这一点可以先用最小推力轨道验证。

## 相关概念

- [接近操作（Proximity Operations）](/glossary/navigation/proximity-operations/)
- [Lyapunov周期轨道（Lyapunov Periodic Orbit）](/glossary/orbits/lyapunov-orbit/)
- 偏转角（Deflection Angle）
- [双程测距求和组合（Summation Combination of Dual One-Way Ranging）](/glossary/navigation/bidirectional-inter-satellite-ranging/)
- [能量-燃料同伦延拓法（Energy-to-Fuel Homotopy Continuation）](/glossary/orbits/energy-to-fuel-homotopy-continuation/)
- [同伦方法（Homotopy Method）](/glossary/dynamics/numerical-methods/homotopy-method/)
- [数值延拓（Numerical Continuation）](/glossary/dynamics/numerical-methods/continuation/)
- [低推力轨道转移（Low-thrust Orbit Transfer）](/glossary/orbits/low-thrust-orbit-transfer/)
- [最小推力轨道（Minimum-Thrust Trajectory）](/glossary/orbits/tmin/)

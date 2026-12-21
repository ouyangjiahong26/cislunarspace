---
title: 可控性（Controllability）
description: 对任意两个给定状态，存在容许控制使系统从前一状态到达后一状态的性质。三体问题在雅可比常数小于 L1 点对应值时在 X_μ^1 子流形上是可控的。
keywords: 可控性, Controllability, 轨道, 动力学, 控制
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 可控性（Controllability）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 可控性详解 | 术语定义
  description: 对任意两个给定状态，存在容许控制使系统从前一状态到达后一状态的性质。三体问题在雅可比常数小于 L1 点对应值时在 X_μ^1 子流形上是可控的。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 可控性详解 | 术语定义
  description: 对任意两个给定状态，存在容许控制使系统从前一状态到达后一状态的性质。三体问题在雅可比常数小于 L1 点对应值时在 X_μ^1 子流形上是可控的。
  image: /logo.png
permalink: /glossary/dynamics/foundations/controllability/
---

# 可控性（Controllability）

## 定义

可控性指对任意两个给定状态，都存在容许控制把系统从前一状态送到后一状态。相关研究证明了当雅可比常数小于 L1 点对应值时，三体问题在子流形 X_μ^1 上是可控的 \cite{Caillau2012}。

## 物理机制与工程价值

把航天器视为在圆型限制性三体问题中受有界低推力控制的质点，无推力时雅可比常数守恒，运动被限制在等能面上，Hill 区域决定可达范围。雅可比常数高于 L1 点的值时，地球附近与月球附近被禁行区域隔开，不加控制无法穿越。低于这个值时 L1 处的颈部打开，地球与月球周围的区域连成一片，X_μ^1 正是与这一能量条件相伴的相空间子集。

证明借助几何控制理论，考察漂移向量场与控制向量场经过李括号生成的分布，说明该分布在 X_μ^1 上满秩，于是任意两状态之间都存在容许控制相连。可控性保证在所考察的区域内总有转移存在，为最短时间控制等最优问题提供了解存在的前提。工程上它说明只要有持续的低推力，探测器就能在雅可比常数不超过 L1 对应值的区域内于地月空间的大范围区域间机动，低推力轨道设计不必依赖脉冲假设。

## 相关概念

- [保守系统（Conservative System）](/glossary/dynamics/foundations/conservative-system/)
- [空间流形动力学（Space Manifold Dynamics, SMD）](/glossary/dynamics/libration-point-orbits/space-manifold-dynamics/)
- [RSW坐标系（Radial-Transverse-Normal Frame, RSW Frame）](/glossary/dynamics/libration-point-orbits/orbital-coordinate-frames/)
- [允许控制集（Allowable Control Set）](/glossary/dynamics/foundations/allowable-control-set/)
- [Hill 区域与 Hill 问题（Hill's Region & Hill Problem）](/glossary/dynamics/libration-point-orbits/hill-region-and-hill-problem/)
- [雅可比积分（Jacobi Integral / Jacobi Constant）](/glossary/dynamics/libration-point-orbits/jacobi-integral/)

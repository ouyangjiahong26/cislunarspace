---
title: 转移族曲线（Family Curve of Transfers）
description: 用伪弧长延拓得到的完整转移解族，以雅可比常数为参数呈现极小值、极大值与拐点。
keywords: 转移族曲线, Family Curve of Transfers, 轨道设计, 转移轨道, 周期轨道
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 转移族曲线（Family Curve of Transfers）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 转移族曲线详解 | 术语定义
  description: 用伪弧长延拓得到的完整转移解族，以雅可比常数为参数呈现极小值、极大值与拐点。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 转移族曲线详解 | 术语定义
  description: 用伪弧长延拓得到的完整转移解族，以雅可比常数为参数呈现极小值、极大值与拐点。
  image: /logo.png
permalink: /glossary/orbits/family-curve-of-transfers/
related:
  - ref: navigation/proximity-operations
    relation: related
---

## 定义

转移族曲线是对转移两点边值问题用伪弧长延拓得到的完整解族。以雅可比常数（或能量）为参数连续延拓，每个参数值对应一条转移轨道，把速度增量或飞行时间对参数画成曲线，就得到转移族曲线。曲线上出现局部极小值、局部极大值与拐点，它们分别对应最优转移、分岔与解的稳定性变化 \cite{capdevilaTransferNetworkLinking2018}。

## 物理机制与工程价值

伪弧长延拓以弧长而非参数作为延拓变量，能穿过普通参数延拓无法通过的折叠点，把分支完整跟出来。族曲线的极小值点是给定能量下最省燃料的转移，设计时优先选取；极大值点与拐点附近解对参数敏感，应避开。转移网络中的每条边都是一条族曲线，网络的总成本由各族曲线的极小值决定。在地月转移中，族曲线还揭示低能转移与直接转移之间的过渡：随能量降低，解从脉冲型过渡到流形型。

## 相关概念

- [接近操作（Proximity Operations）](/glossary/navigation/proximity-operations/)
- [Lyapunov周期轨道（Lyapunov Periodic Orbit）](/glossary/orbits/lyapunov-orbit/)
- 偏转角（Deflection Angle）
- [分组转移（Grouping of Transfers）](/glossary/orbits/grouping-of-transfers/)
- [数值延拓（Numerical Continuation）](/glossary/dynamics/numerical-methods/continuation/)
- [低能转移（Low-Energy Transfer）](/glossary/orbits/low-energy-transfer/)

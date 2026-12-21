---
title: 发射时间（Departure Time）
description: 航天器从出发轨道（如LEO）施加出发脉冲的时刻。发射时间是影响转移轨道解的存在性和入轨脉冲大小的关键参数，在伪弧长延拓中常被固定或作为延拓参数。
keywords: 发射时间, Departure Time, 轨道设计, 转移轨道, 周期轨道
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 发射时间（Departure Time）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 发射时间详解 | 术语定义
  description: 航天器从出发轨道（如LEO）施加出发脉冲的时刻。发射时间是影响转移轨道解的存在性和入轨脉冲大小的关键参数，在伪弧长延拓中常被固定或作为延拓参数。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 发射时间详解 | 术语定义
  description: 航天器从出发轨道（如LEO）施加出发脉冲的时刻。发射时间是影响转移轨道解的存在性和入轨脉冲大小的关键参数，在伪弧长延拓中常被固定或作为延拓参数。
  image: /logo.png
permalink: /glossary/orbits/departure-time/
related:
  - ref: navigation/proximity-operations
    relation: related
---

# 发射时间（Departure Time）

## 定义

发射时间是航天器在出发轨道（如近地停泊轨道）上施加出发脉冲的时刻。它决定出发时航天器相对月球与太阳的相位，因此影响转移解是否存在以及入轨脉冲的大小。在伪弧长延拓（把延拓曲线的弧长作为延拓变量的方法）中常被固定，或作为延拓参数使用 \cite{ZhangChenJiYuShuZhiYanTuoDeRiYueZongHeJieLiDRORuGuiCeLue2024}。

## 物理机制与工程价值

在圆型限制性三体问题里，时间只以相位的形式进入方程，发射时间等价于出发点的相位角，它决定了到达月球时航天器与月球、太阳的相对几何，从而决定借力能否把航天器送到目标 DRO 附近。在星历模型里它是绝对历元，月球轨道偏心率与太阳位置使入轨代价随发射时间呈近似月相周期的起伏，只有其中一段窗口的解代价可以接受。

在数值延拓里，固定发射时间可以把几何因素孤立出来，只沿转移族的其他参数延拓。把发射时间作为延拓参数，则能画出代价随日期变化的曲线，并在曲线折返处靠伪弧长约束顺利通过。两者配合，是 DRO 入轨策略从单解扩展到窗口与转移族的常规做法。

## 相关概念

- [接近操作（Proximity Operations）](/glossary/navigation/proximity-operations/)
- [Lyapunov周期轨道（Lyapunov Periodic Orbit）](/glossary/orbits/lyapunov-orbit/)
- 偏转角（Deflection Angle）
- [月转移入射（Trans-Lunar Injection, TLI）](/glossary/orbits/trans-lunar-injection/)
- [入轨相位角（Insertion Phase Angle）](/glossary/orbits/insertion-phase-angle/)
- [转移族（Transfer Family）](/glossary/orbits/transfer-family/)
- [数值延拓（Numerical Continuation）](/glossary/dynamics/numerical-methods/continuation/)

---
title: 弱稳定区转移（Weak Stability Region Transfer）
description: 利用弱稳定区特性设计的低能量地月转移轨道，利用该区域航天器仅需很小速度增量即可远距离移动的特点。
keywords: 弱稳定区转移, Weak Stability Region Transfer, WSRT, 轨道设计, 转移轨道
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 弱稳定区转移（Weak Stability Region Transfer）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 弱稳定区转移详解 | 术语定义
  description: 利用弱稳定区特性设计的低能量地月转移轨道，利用该区域航天器仅需很小速度增量即可远距离移动的特点。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 弱稳定区转移详解 | 术语定义
  description: 利用弱稳定区特性设计的低能量地月转移轨道，利用该区域航天器仅需很小速度增量即可远距离移动的特点。
  image: /logo.png
permalink: /glossary/orbits/wsrt/
---

# 弱稳定区转移（Weak Stability Region Transfer）

## 定义

弱稳定区转移是利用弱稳定区中轨道对微小速度增量高度敏感的特性设计的低能地月转移：航天器被送入地球引力与太阳、月球摄动接近平衡的区域，由摄动在较长时间内把地心轨道能量推到足以到达月球的程度 \cite{LiYanJunLiYongLaGeLangRiDianDeShenKongTanCeJiShu2015}。

## 物理机制与工程价值

弱稳定区是地心轨道在太阳与月球摄动下不再能保证有界、却仍可能被临时捕获或逃逸的区域，其边界具有分形结构，与平动点周期轨道的不变流形在能量和几何上对应 \cite{belbrunoWeakStabilityBoundary2010}。航天器在近地点施加不大的脉冲把远地点抬入该区后，太阳摄动在远地点附近缓慢改变轨道能量，若干轨道周期后远地点可到达月球轨道附近。到达时航天器速度与月球轨道速度接近，捕获或入轨所需脉冲很小。用数值延拓可以从一条已知解出发，系统地给出转移族及其对应的发射窗口 \cite{zhangWeakStabilityBoundary2022}。

代价是飞行时间长达数月，窗口依赖日月相位，轨迹对初始误差敏感，因此中途修正更频繁。工程上多用于货物运输、备份转移方案和对燃料敏感的小型航天器，不适合对时间要求高的任务。

## 相关概念

- 地球-月球L1光环轨道（Earth-Moon L1 Halo Orbit）
- [弹道月球转移（Ballistic Lunar Transfer）](/glossary/orbits/ballistic-lunar-transfer/)
- [弱稳定区（Weak Stability Region）](/glossary/dynamics/libration-point-orbits/wsb/)
- [准周期轨道（Quasi-Periodic Orbit）](/glossary/orbits/qpo/)
- [弱稳定边界转移轨道（Weak Stability Boundary Transfer Trajectory）](/glossary/orbits/weak-stability-boundary-transfer-trajectory/)
- [LGA+WSB转移（LGA+WSB Transfer）](/glossary/orbits/lgawsb/)

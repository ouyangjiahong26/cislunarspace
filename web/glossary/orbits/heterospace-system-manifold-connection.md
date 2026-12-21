---
title: 异系统流形拼接（Heterospace-system Manifold Connection）
description: 将日地系统和地月系统的不变流形在庞加莱截面上拼接，实现跨三体系统的低能轨道转移。
keywords: 异系统流形拼接, Heterospace-system Manifold Connection, 周期轨道, 轨道转移, Halo轨道
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 异系统流形拼接（Heterospace-system Manifold Connection）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 异系统流形拼接详解 | 术语定义
  description: 将日地系统和地月系统的不变流形在庞加莱截面上拼接，实现跨三体系统的低能轨道转移。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 异系统流形拼接详解 | 术语定义
  description: 将日地系统和地月系统的不变流形在庞加莱截面上拼接，实现跨三体系统的低能轨道转移。
  image: /logo.png
permalink: /glossary/orbits/heterospace-system-manifold-connection/
---

# 异系统流形拼接（Heterospace-system Manifold Connection）

## 定义

异系统流形拼接是把两个不同三体系统（如日地系统与地月系统）的不变流形在选定的庞加莱截面上对接，使航天器从一个系统的周期轨道出发，经另一个系统的流形进入目标轨道，实现跨系统的低能转移 \cite{canaliasComputingNaturalTransfers2008}。

## 物理机制与工程价值

两个三体系统各有自己的周期轨道和渐近流形，流形在相空间中是管状集合。把日地 L1 或 L2 周期轨道的不稳定流形与地月系统某条周期轨道的稳定流形同时投影到一张庞加莱截面上，若两条截面曲线相交，交点就是零脉冲的转移点。两个系统不能同时严格成立，实际计算在日地月四体模型或双三体拼接模型下进行，用微分修正把截面上的失配收敛到零 \cite{koonHeteroclinicConnectionsPeriodic2000}。

交叠程度由两端的雅可比常数与相对相位决定。日地系统的能量尺度远大于地月系统，可拼接的是日地流形靠近月球轨道的那部分与地月系统外侧的流形。交叠面积越大，允许的出发时刻越多。转移时间通常长达数月到一年以上，对星历相位敏感，因此需要与发射窗口联合设计。典型用法是日地平动点到月球的低能转移，以及弹道月球转移中借助日地流形的外侧段。

## 相关概念

- [地心天体参考框架（Geocentric Celestial Reference Frame）](/glossary/fundamentals/inertial-reference-frames/)
- [运行轨道库（Operational Orbit Library）](/glossary/orbits/operational-orbit-library/)
- 月球自由返回轨道（Lunar Free-Return Orbit, LFO）
- 临界轨道（Critical Orbit）
- [流形连接（Manifold Connection）](/glossary/orbits/manifold-connection/)
- [庞加莱截面（Poincaré Section / Surface of Section）](/glossary/dynamics/libration-point-orbits/poincare-section/)
- [不变流形（Invariant Manifold）](/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [弹道月球转移（Ballistic Lunar Transfer）](/glossary/orbits/ballistic-lunar-transfer/)

---
title: 流形连接（Manifold Connection）
description: 两条周期轨道的不变流形在庞加莱截面上相交形成的零燃料转移路径，包含异宿与同宿连接。
keywords: 流形连接, Manifold Connection, 轨道设计, 转移轨道, 晕轨道
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 流形连接（Manifold Connection）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 流形连接详解 | 术语定义
  description: 两条周期轨道的不变流形在庞加莱截面上相交形成的零燃料转移路径，包含异宿与同宿连接。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 流形连接详解 | 术语定义
  description: 两条周期轨道的不变流形在庞加莱截面上相交形成的零燃料转移路径，包含异宿与同宿连接。
  image: /logo.png
permalink: /glossary/orbits/manifold-connection/
aliases:
  - Connection
  - 轨道连接
---

## 定义

流形连接指一条周期轨道的不稳定流形与另一条周期轨道的稳定流形在状态空间中相交，航天器沿不稳定流形离开出发轨道，再沿稳定流形进入目标轨道，中间无需机动的转移路径。连接两条不同轨道的称为异宿连接，离开又回到同一轨道的称为同宿连接。连接存在的条件是两条流形在选定的庞加莱截面上有交叠，且雅可比常数在两端相容 \cite{koonHeteroclinicConnectionsPeriodic2000}。

轨道连接（connection）是同一概念的另一种叫法，地月转移设计用它指两条轨道之间经不变流形相连的零速度增量转移通道 \cite{haapalaTrajectorySelectionStrategy2013}。

轨道连接（connection）是同一概念的另一种叫法，地月转移设计用它指两条轨道之间经不变流形相连的零速度增量转移通道 \cite{haapalaTrajectorySelectionStrategy2013}。

## 物理机制与工程价值

连接是否可用取决于能量与相位。在圆型限制性三体问题中，不变流形的雅可比常数守恒，所以连接两端轨道的雅可比常数必须相同；在四体或星历模型中，太阳摄动使能量缓慢变化，连接通过微小的脉冲或微小的时间偏移实现，用微分修正把失配收敛到零。地月空间的典型连接有：日地 L1 或 L2 晕轨道到地月系统的低能转移，地月 L2 晕轨道之间的转移，以及近直线晕轨道与远距离逆行轨道之间的转移。连接给出的转移时间通常为数十天到一百天以上，速度增量可低到每秒米量级，是低能转移设计的核心结构 \cite{spreenTrajectoryDesignTargeting2021}。

## 相关概念

- [弹道月球转移（Ballistic Lunar Transfer）](/glossary/orbits/ballistic-lunar-transfer/)
- [转移窗口（Transfer Window）](/glossary/orbits/transfer-family/)
- [近直线晕轨道（Near Rectilinear Halo Orbit）](/glossary/orbits/nrho/)
- [标称Halo轨道（Nominal Halo Orbit）](/glossary/orbits/halo-orbit/)
- [不变流形](/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [低能转移（Low-Energy Transfer）](/glossary/orbits/low-energy-transfer/)
- [异宿轨道转移（Heteroclinic Orbit Transfer）](/glossary/dynamics/libration-point-orbits/heteroclinic-orbit-transfer/)

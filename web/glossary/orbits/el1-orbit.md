---
title: EL1轨道（EL1 Orbit）
description: 日地系L1点附近的周期轨道。在四体问题框架下，EL1轨道与LL2轨道的不变流形相交，为构造弱稳定边界转移提供了动力学通道。
keywords: EL1轨道, EL1 Orbit, 轨道设计, 转移轨道, 周期轨道
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: EL1轨道（EL1 Orbit）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: EL1轨道详解 | 术语定义
  description: 日地系L1点附近的周期轨道。在四体问题框架下，EL1轨道与LL2轨道的不变流形相交，为构造弱稳定边界转移提供了动力学通道。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: EL1轨道详解 | 术语定义
  description: 日地系L1点附近的周期轨道。在四体问题框架下，EL1轨道与LL2轨道的不变流形相交，为构造弱稳定边界转移提供了动力学通道。
  image: /logo.png
permalink: /glossary/orbits/el1-orbit/
---

# EL1轨道（EL1 Orbit）

## 定义

EL1 轨道指日地系统 L1 点附近的周期轨道，通常是 Lyapunov 轨道或晕轨道。在日地月四体问题框架下，EL1 轨道的不变流形与地月系 L2 点（LL2）轨道的不变流形相交，形成从日地 L1 区域进入地月系统内部的动力学通道，是构造弱稳定边界转移的几何基础 \cite{XuMingDiYueDiNengZhuanYiDeFaShengTiaoJianJiGuiJiGouZao2010}。

## 物理机制与工程价值

日地 L1 是日地系统两侧区域之间的门户，地月 L2 是地月系统通向外部的门户。在拼接的双三体模型里，两个系统各有一张不变流形网络，若 EL1 轨道的稳定或不稳定流形与 LL2 轨道的流形在位置空间相交，航天器就能在交点处以近似零代价从一张流形切换到另一张，再经 LL2 进入地月内部并被月球捕获。相交是否成立取决于两张网络的能量与相位，在四体模型里表现为日地月几何随时间的变化，所以这类通道只在特定的日地月相位下张开。

设计时先在两个三体系统里分别计算流形，按相位搜索交点，用微分修正把拼接处收敛到零，最后放入星历模型校验。这类通道用于设计从外部进入的低能地月转移，也解释了弱稳定边界转移为何对出发相位敏感。

## 相关概念

- [异宿轨道转移（Heteroclinic Orbit Transfer）](/glossary/dynamics/libration-point-orbits/heteroclinic-orbit-transfer/)
- 月球借力（Lunar Flyby）
- 地球同步轨道（Geosynchronous Orbit, GSO）
- [日地系统（Sun-Earth System）](/glossary/orbits/sun-earth-system/)
- [异系统流形拼接（Heterospace-system Manifold Connection）](/glossary/orbits/heterospace-system-manifold-connection/)
- [Lyapunov 轨道（Lyapunov Orbit）](/glossary/orbits/lyapunov-orbit/)
- [弱稳定边界转移轨道](/glossary/orbits/weak-stability-boundary-transfer-trajectory/)

---
title: P2HO2 轨道（P2HO2 Orbit）
description: 一种周期轨道家族，用于作为服务 hub，具体特性与蝴蝶轨道族相关 。
keywords: P2HO2 轨道, P2HO2 Orbit, P2HO2, 轨道, 转移, 周期轨道
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: P2HO2 轨道（P2HO2 Orbit）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: P2HO2 轨道详解 | 术语定义
  description: 一种周期轨道家族，用于作为服务 hub，具体特性与蝴蝶轨道族相关 。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: P2HO2 轨道详解 | 术语定义
  description: 一种周期轨道家族，用于作为服务 hub，具体特性与蝴蝶轨道族相关 。
  image: /logo.png
permalink: /glossary/orbits/p2ho2/
---

# P2HO2 轨道（P2HO2 Orbit）

## 定义

P2HO2 轨道是地月系平动点附近的一族三维周期轨道，与蝴蝶轨道族（P2HO1）共用同一套族命名，几何与动力学特性相近。Waldecker 与 Howell 提出的地月空间在轨服务网络框架把它选作服务航天器的驻留轨道，即服务 hub \cite{waldeckerOnorbitServicingNetworks2025}。

## 物理机制与工程价值

作为 hub，P2HO2 的价值来自可达性，而不是轨道本身某一项指标。蝴蝶族一类的三维周期轨道跨度大、绕经月球两侧，不变流形能同时接触近直线晕轨道、DRO 与低月球轨道等客户轨道。服务航天器从 hub 出发沿流形弧段飞往客户，完成任务后再返回，所花时间与速度增量主要由相位差决定。因此在该框架里，hub 的选取用遗传算法按部署代价、轨道保持需求和月球南极覆盖等准则筛选，转移代价用流形弧段加相位惩罚快速估计，避免对每一对轨道都做完整打靶。

与其他周期族一样，P2HO2 的成员用微分修正配合雅可比常数延拓生成，hub 选定后还要在族内挑选具体成员以平衡覆盖与保持代价。服务顺序再用拍卖算法或遗传算法排程，使往返代价总和最小。

## 相关概念

- 月球自由返回轨道（Lunar Free-Return Orbit, LFO）
- [弱稳定边界弹道转移（Weak Stability Boundary-like Ballistic Transfer, WSB-like）](/glossary/orbits/weak-stability-boundary-transfer-trajectory/)
- [平面月球轨道（Planar Lunar Orbit）](/glossary/orbits/moon-centered-orbit/)
- [低推力轨道转移（Low-thrust Orbit Transfer）](/glossary/orbits/low-thrust-orbit-transfer/)
- [蝴蝶轨道（Butterfly Orbit）](/glossary/orbits/butterfly-orbit/)
- [远距离交会（Far Rendezvous）](/glossary/orbits/far-rendezvous/)
- [轨道保持（Stationkeeping）](/glossary/orbits/stationkeeping/)

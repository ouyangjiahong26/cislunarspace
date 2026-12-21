---
title: 共线平动点（Collinear Libration Points）
description: L1、L2、L3 三个位于两天体连线上的平动点，鞍点乘中心乘中心型平衡，附近存在周期轨道与转移颈部。
keywords: 轨道, 动力学, 控制, 稳定性
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 共线平动点（Collinear Libration Points）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 共线平动点详解 | 术语定义
  description: L1、L2、L3 三个位于两天体连线上的平动点，鞍点乘中心乘中心型平衡，附近存在周期轨道与转移颈部。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 共线平动点详解 | 术语定义
  description: L1、L2、L3 三个位于两天体连线上的平动点，鞍点乘中心乘中心型平衡，附近存在周期轨道与转移颈部。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/collinear-libration-points/
---

## 定义

共线平动点是 L1、L2、L3 三个位于两个主天体连线上的平动点，由 Euler 于 1772 年求得。地月系统中 L1 位于地球与月球之间，距月心约 5.8 万公里，L2 位于月球背向地球一侧，距月心约 6.4 万公里，L3 位于地球背向月球一侧。位置由 Euler 五次方程确定，级数解为 $x_{1,2}\approx\pm(1\mp(\mu/3)^{1/3})$ 的一阶近似 \cite{szebehelyTheoryOrbitRestricted1967}。

## 物理机制与工程价值

三个共线点线性化后的特征值结构相同：一对实特征值与两对纯虚数特征值，即鞍点乘中心乘中心，平衡不稳定，但在中心方向存在周期与准周期轨道族，包括平面 Lyapunov 轨道、三维晕轨道与 Lissajous 轨道。鞍点方向对应的不变流形在能量允许时形成连接地球区域、月球区域与外部空间的颈部，Conley 对颈部区域的分类给出了穿越与非穿越轨道的分界 \cite{conleyLowEnergyTransit1968}。工程上 L1、L2 是地月转移的中转站与观测位置，L3 应用较少。三个点的稳定流形与不稳定流形构成低能转移设计的骨架。

## 相关概念

- [L4（L4）](/glossary/dynamics/foundations/l4/)
- 轨道内分量（In-Plane）
- Hill方程（Hill's Equations）
- [雅可比能量（Jacobi Energy）](/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [平动点（Libration Point / Lagrange Point）](/glossary/dynamics/libration-point-orbits/libration-point/)
- [不变流形](/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [低能转移（Low-Energy Transfer）](/glossary/orbits/low-energy-transfer/)

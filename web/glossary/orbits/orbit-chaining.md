---
title: 轨道链式法（Orbit Chaining）
description: 利用晕轨道族内中间轨道连接形成初始猜测的技术。轨道族中雅可比常数连续变化，通过在出发点与目标轨道之间插入中间晕轨道，可构造能量光滑过渡的初始猜测 。
keywords: 轨道链式法, Orbit Chaining, 轨道, 周期轨道, Halo轨道
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 轨道链式法（Orbit Chaining）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 轨道链式法详解 | 术语定义
  description: 利用晕轨道族内中间轨道连接形成初始猜测的技术。轨道族中雅可比常数连续变化，通过在出发点与目标轨道之间插入中间晕轨道，可构造能量光滑过渡的初始猜测 。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 轨道链式法详解 | 术语定义
  description: 利用晕轨道族内中间轨道连接形成初始猜测的技术。轨道族中雅可比常数连续变化，通过在出发点与目标轨道之间插入中间晕轨道，可构造能量光滑过渡的初始猜测 。
  image: /logo.png
permalink: /glossary/orbits/orbit-chaining/
---

# 轨道链式法（Orbit Chaining）

## 定义

轨道链式法是在出发点与目标轨道之间插入若干中间周期轨道并依次连接，从而构造初始猜测的技术。周期轨道族内雅可比常数随参数连续变化，相邻成员几何相近，连接它们的脉冲很小，所以链上每一段都容易收敛，整条链给出能量光滑过渡的初始猜测 \cite{yukikayamaLowthrustTrajectoryDesign2022}。

## 物理机制与工程价值

链式法的动力学依据是周期轨道族关于参数的连续性。族内相邻成员在相空间中彼此靠近，连接它们的脉冲或短转移弧段小到足以让打靶法在少数几步内收敛。逐段求解后把各段拼接并统一修正，就得到连接任意两端的完整初始猜测。低推力情形下，链式法给出的分段初值再经推力矢量的多项式或正弦函数拟合，交给凸优化等算法细化成满足推力幅值约束的解 \cite{yukikayamaLowthrustTrajectoryDesign2022}。

在地月系统中，把三体周期轨道按能量顺序串成转移链，可以连接平动点轨道与绕月或绕地轨道，形成低能转移网络的骨架 \cite{parkerChainingPeriodicThreebody2010}。工程价值在于把一个初值敏感、收敛半径小的大问题拆成一串小问题。代价是需要求解多个子问题，且链的走向依赖设计者对轨道族的了解。

## 相关概念

- [异系统Halo轨道（Heterospace-system Halo Orbit）](/glossary/orbits/halo-orbit/)
- [晕轨道族（Halo Orbit Family）](/glossary/orbits/halo-orbit/)
- 转移-停泊-交会一体化轨道设计（Integrated Transfer-Parking-Rendezvous Orbit Design）
- [EL1-Lyapunov轨道（EL1 Lyapunov Orbit）](/glossary/orbits/lyapunov-orbit/)
- [周期轨道族（Periodic Orbit Family）](/glossary/orbits/periodic-orbit-family/)
- [数值延拓（Numerical Continuation）](/glossary/dynamics/numerical-methods/continuation/)
- [微分修正与打靶法](/glossary/dynamics/numerical-methods/differential-correction/)

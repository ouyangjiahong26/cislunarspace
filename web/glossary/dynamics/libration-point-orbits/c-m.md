---
title: C-M管（Conley-McGehee Tube, C-M Tube）
description: 共线平动点附近周期轨道的稳定与不稳定流形构成的管状曲面，把附近轨道分为穿越与非穿越两类。
keywords: C-M管, Conley-McGehee Tube, C-M Tube, C-M管, 轨道力学, 动力学, 控制
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: C-M管（Conley-McGehee Tube, C-M Tube）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: C-M管详解 | 术语定义
  description: 共线平动点附近周期轨道的稳定与不稳定流形构成的管状曲面，把附近轨道分为穿越与非穿越两类。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: C-M管详解 | 术语定义
  description: 共线平动点附近周期轨道的稳定与不稳定流形构成的管状曲面，把附近轨道分为穿越与非穿越两类。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/c-m/
---

## 定义

C-M 管是 Conley 与 McGehee 在研究共线平动点附近动力学时提出的管状不变流形。平面圆型限制性三体问题的相空间是四维，雅可比积分把能量面降为三维；周期轨道是一维的，它的稳定流形与不稳定流形各是二维管状曲面。曲面内的轨道可以穿越颈部，曲面外的轨道被反射回原区域，曲面上的轨道渐近地趋向周期轨道 \cite{xuConstructionLowenergyCislunar2013}。空间问题的相空间是六维，能量面是五维，周期轨道的中心流形是三维，其稳定与不稳定流形各是四维管状区域，穿越与非穿越的划分与平面情形相同。

## 物理机制与工程价值

C-M 管是低能转移的几何语言：从地球区域进入月球区域的轨道必须位于 L1 或 L2 的 C-M 管内部，转移设计就是让出发轨道的末端落在目标管内。管在庞加莱截面上的投影是一个圆盘，两管的交叠区域给出异宿连接与零脉冲转移。管的位置与形状随雅可比常数变化，能量越高管越细，因此捕获窗口也随能量变化。工程上用 C-M 管的截面位置确定插入脉冲与发射窗口，在日地与地月系统的拼接中管更是跨系统转移的基础。

## 相关概念

- [蒙特卡洛轨迹打靶法（Monte Carlo Trajectory Shooting, MCTS）](/glossary/dynamics/numerical-methods/mcts/)
- 有动力月球借力（Powered Lunar Flyby, PLF）
- [平面圆形限制性三体问题（Planar Circular Restricted Three-Body Problem, PCRTBP）](/glossary/dynamics/libration-point-orbits/cr3bp/)
- 插入速度增量（Insertion Delta-V）
- [不变流形](/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [低能转移（Low-Energy Transfer）](/glossary/orbits/low-energy-transfer/)
- [不变流形管（Invariant Manifold Tube）](/glossary/dynamics/libration-point-orbits/flow-tube/)

---
title: 准周期轨道（Quasi-Periodic Orbit, QPO）
description: 由多个互不可通约的频率叠加而成、相空间像为环面的轨道，在准周期模型中替代三角平动点作为航天器的名义轨道。
keywords: 准周期轨道, Quasi-Periodic Orbit, QPO, QPO, 轨道设计, 转移轨道
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 准周期轨道（Quasi-Periodic Orbit, QPO）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 准周期轨道详解 | 术语定义
  description: 由多个互不可通约的频率叠加而成、相空间像为环面的轨道，在准周期模型中替代三角平动点作为航天器的名义轨道。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 准周期轨道详解 | 术语定义
  description: 由多个互不可通约的频率叠加而成、相空间像为环面的轨道，在准周期模型中替代三角平动点作为航天器的名义轨道。
  image: /logo.png
permalink: /glossary/orbits/qpo/
---

# 准周期轨道（Quasi-Periodic Orbit, QPO）

## 定义

准周期轨道是由多个互不可通约的频率叠加而成的轨道，它在相空间中的像是环面而不是闭合曲线。在准周期模型（如双圆型限制性四体问题或星历模型）中，三角平动点不再是平衡点，准周期轨道取代它们成为航天器的名义轨道 \cite{gomezDynamicsMissionDesign2001Vol4}。

## 物理机制与工程价值

频率不可通约意味着轨道永不精确重复，但在环面上稠密缠绕，所以它的几何范围有界、可预测。计算上用 Lindstedt-Poincaré 摄动法或 Fourier 级数展开，把解写成以各基本频率为自变量的三角级数，逐阶满足平衡条件。也可以直接对不变环面做数值延拓。太阳引入的频率与月球公转频率不可通约，是地月系与日地系准周期解的来源，共线平动点附近的李萨如轨道和拟晕轨道同样属于准周期轨道。

工程上准周期轨道是高精度模型中的名义轨道：平动点周期轨道在星历模型里没有严格解，任务设计要么以准周期轨道为目标，要么接受周期性的保持机动。它的振幅与频率由族参数连续控制，可用于挑选满足通信、观测与食限约束的成员。

## 相关概念

- 地球-月球L1光环轨道（Earth-Moon L1 Halo Orbit）
- [弹道月球转移（Ballistic Lunar Transfer）](/glossary/orbits/ballistic-lunar-transfer/)
- [弱稳定区（Weak Stability Region）](/glossary/dynamics/libration-point-orbits/wsb/)
- [三角平动点（Triangular Libration Points）](/glossary/dynamics/libration-point-orbits/l4-l5/)
- [展开映射（Expansion Maps）](/glossary/dynamics/foundations/expansion-maps/)
- [动力学替代轨道（Dynamical Substitute）](/glossary/orbits/dynamical-substitute/)
- [李萨如轨道（Lissajous Orbit）](/glossary/orbits/lissajous-orbit/)
- [拟晕轨道（Quasi-Halo Orbit）](/glossary/orbits/quasi-halo-orbit/)
- [三角平动点周期轨道族](/glossary/dynamics/libration-point-orbits/periodic-orbit-family-at-triangular-libration-point/)

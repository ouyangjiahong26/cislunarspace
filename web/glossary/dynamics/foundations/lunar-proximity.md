---
title: 月球临近（Lunar Proximity）
description: 航天器在接近月球的位置执行流形插入机动，此时插入代价最低，是低能量转移的关键因素。
keywords: 月球临近, Lunar Proximity
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 月球临近（Lunar Proximity）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 月球临近详解 | 术语定义
  description: 航天器在接近月球的位置执行流形插入机动，此时插入代价最低，是低能量转移的关键因素。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 月球临近详解 | 术语定义
  description: 航天器在接近月球的位置执行流形插入机动，此时插入代价最低，是低能量转移的关键因素。
  image: /logo.png
permalink: /glossary/dynamics/foundations/lunar-proximity/
---

# 月球临近（Lunar Proximity）

## 定义

月球临近指航天器在转移过程中经过月球附近并在那里接入目标轨道稳定流形的动力学过程。在飞往地月 L2 晕轨道的转移设计中，Gordon 把流形插入机动放在靠近月球的位置，此时插入代价最低，这是低能量转移的关键因素 \cite{gordon2008transfers}。

## 物理机制与工程价值

晕轨道的稳定流形是一族渐近接近晕轨道的轨迹，从近地轨道出发的航天器必须与流形的某一段相交，再施加一次脉冲消除速度差。流形不同分支与地球和月球的几何关系不同，在远离月球的分支上直接插入需要较大的速度差。让航天器先飞到月球附近，月球引力改变它的地心速度方向，在月球附近与流形相遇时两者速度接近，插入脉冲就小。于是转移分成两段，一段从近地轨道到月球附近，另一段从月球附近沿流形渐近接近晕轨道，两段在月球附近拼接。

设计时搜索近月点高度、经过月球的时刻和流形插入点，用微分修正收敛两段的状态连续性。与直接转移相比，月球临近把一次大的插入机动换成借月球引力转向加小脉冲接入流形，总速度增量降低，飞行时间增加。限制是近月点高度太低有碰撞风险，太阳摄动和月球轨道偏心率会改变流形的位置，需要在高保真模型中修正。

## 相关概念

- [晕轨道（Halo Orbit）](/glossary/orbits/halo-orbit/)
- [不变流形](/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [低能转移（Low-Energy Transfer）](/glossary/orbits/low-energy-transfer/)
- [月球飞越与月球引力辅助（Lunar Flyby and Lunar Gravity Assist）](/glossary/dynamics/perturbation-models/lunar-flyby/)
- [近月点数据库（Perilune Database）](/glossary/dynamics/foundations/perilune-database/)
- [伪谱法（Pseudospectral Method）](/glossary/dynamics/optimal-control/pseudospectral-method/)

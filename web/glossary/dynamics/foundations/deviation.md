---
title: 偏离量（Deviation）
description: 流形起点相对于标称Halo轨道的偏移距离，是双层优化算法上层优化的核心变量。
keywords: 偏离量, Deviation, 轨道动力学, 多体问题, 平动点
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 偏离量（Deviation）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 偏离量详解 | 术语定义
  description: 流形起点相对于标称Halo轨道的偏移距离，是双层优化算法上层优化的核心变量。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 偏离量详解 | 术语定义
  description: 流形起点相对于标称Halo轨道的偏移距离，是双层优化算法上层优化的核心变量。
  image: /logo.png
permalink: /glossary/dynamics/foundations/deviation/
---

# 偏离量（Deviation）

## 定义

偏离量是不变流形起点相对于标称晕轨道的偏移距离，是双层优化算法上层优化的核心变量 \cite{LiChenShuoJiYuRuoWenDingBianJieLiLunDeDiNengDiYueZhuanYiGuiDaoSheJi2024}。

## 物理机制与工程价值

不变流形渐近地贴近周期轨道，数值上要从周期轨道沿稳定或不稳定特征向量方向偏移一小段距离后再开始积分，这段距离就是偏离量。偏离量太小，轨迹在周期轨道附近停留很久，积分时间长且精度差，偏离量太大，起点又不再落在流形的局部线性区域内。偏离量因此是一个要在数值效率与流形精度之间折中的量。

在基于弱稳定边界的地月低能转移设计中，双层优化算法的上层选择地月 L2 点晕轨道的流形起点，也就是起点沿晕轨道的位置和偏离量，下层求解与日地 L2 点晕轨道流形的拼接优化。调整偏离量会改变流形分支的局部几何，相当于把原本刚性的流形拓展成一片可调节的轨迹空间，可行解的范围因此明显扩大。计算离散流形拼接点的位置和速度后选出优化初值，再在双圆限制性四体模型下优化得到转移轨道，所得轨道所需能量较低并满足多种约束。

## 相关概念

- 平动点轨道（Libration Point Orbit）
- [不变流形（Invariant Manifold）](/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- 脉冲机动（Impulsive Maneuver）
- [晕轨道（Halo Orbit）](/glossary/orbits/halo-orbit/)
- [双层迭代算法（Dual-Layer Iterative Algorithm）](/glossary/dynamics/foundations/dual-layer-iterative-algorithm/)
- [弱稳定性与弱稳定边界（Weak Stability Boundary, WSB）](/glossary/dynamics/libration-point-orbits/wsb/)

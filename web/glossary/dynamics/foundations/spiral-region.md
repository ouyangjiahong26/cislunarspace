---
title: 螺旋区域（Spiral Region）
description: 初始协态轨迹中S>12的区域，对应多圈（10圈以上）低推力螺旋转移，推力方向近似沿轨道切向。
keywords: 螺旋区域, Spiral Region, 轨道动力学, 控制理论, 最优控制
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 螺旋区域（Spiral Region）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 螺旋区域详解 | 术语定义
  description: 初始协态轨迹中S>12的区域，对应多圈（10圈以上）低推力螺旋转移，推力方向近似沿轨道切向。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 螺旋区域详解 | 术语定义
  description: 初始协态轨迹中S>12的区域，对应多圈（10圈以上）低推力螺旋转移，推力方向近似沿轨道切向。
  image: /logo.png
permalink: /glossary/dynamics/foundations/spiral-region/
---

# 螺旋区域（Spiral Region）

## 定义

螺旋区域是低推力转移解析初始协态解里用参数 S 划出的一个区域，指 S 大于 12 的部分，对应十圈以上的多圈低推力螺旋转移，此时推力方向近似沿轨道切向 \cite{thorneOptimalContinuousthrustOrbit1996}。

## 物理机制与工程价值

间接法把推力方向取沿先驱向量，也就是速度协态，推力大小由开关函数决定，数值打靶要先给出初始协态。多圈螺旋转移的时间尺度长，初始协态随圈数增长而变得极小且敏感，直接猜测几乎无法收敛。连续低推力使轨道每圈只变化一点，对一圈平均后最优推力方向趋近切向，初始协态于是可以写成解析近似。把转移按圈数和轨道半径比分类后，初始协态的解析表达式在参数平面上分成若干区域，螺旋区域是其中圈数很多的一段。

多圈地心低推力轨迹的解析协态初始化沿用同一思路 \cite{WuDi2021}。在地月空间，低推力探测器从近地轨道以螺旋方式上升，要经历很多圈才到达月球影响球，这一段正落在螺旋区域内。知道推力近似切向，就可以用 Edelbaum 公式一类的关系估算速度增量与飞行时间，并用解析协态作为间接打靶的初值。螺旋区域也提醒设计者，多圈段的协态尺度与单圈段差别很大，直接法的节点数和间接法的协态缩放都要相应调整。

## 相关概念

- [Hill 模型（Hill Model）](/glossary/dynamics/libration-point-orbits/hill-region-and-hill-problem/)
- [惯性坐标系固定编队（Formation Fixed Relative to Inertial Frame）](/glossary/dynamics/relative-guidance-control/spacecraft-formation-flying/)
- [摄动 Lambert 问题（Perturbed Lambert Problem）](/glossary/dynamics/perturbation-models/perturbed-lambert-problem/)
- 探测器定位（Probe Targeting）
- [低推力轨迹（Low-Thrust Trajectory）](/glossary/orbits/low-thrust-trajectory/)
- [Edelbaum公式（Edelbaum's Equation）](/glossary/dynamics/foundations/edelbaums-equation/)
- [间接打靶法（Indirect Shooting）](/glossary/dynamics/optimal-control/indirect-shooting/)

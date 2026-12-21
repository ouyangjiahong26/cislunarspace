---
title: 航迹角γ（Flight-Path Angle）
description: 当地速度方向与当地水平面之间的夹角。航迹角决定了推力在径向和横向分量之间的分配，是小推力轨迹设计中的关键几何参数。切向推力假设下航迹角等于推力角。
keywords: 航迹角γ, Flight-Path Angle
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 航迹角γ（Flight-Path Angle）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 航迹角γ详解 | 术语定义
  description: 当地速度方向与当地水平面之间的夹角。航迹角决定了推力在径向和横向分量之间的分配，是小推力轨迹设计中的关键几何参数。切向推力假设下航迹角等于推力角。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 航迹角γ详解 | 术语定义
  description: 当地速度方向与当地水平面之间的夹角。航迹角决定了推力在径向和横向分量之间的分配，是小推力轨迹设计中的关键几何参数。切向推力假设下航迹角等于推力角。
  image: /logo.png
permalink: /glossary/dynamics/foundations/flight-path-angle/
---

# 航迹角γ（Flight-Path Angle）

## 定义

航迹角 γ 是航天器速度方向与当地水平面之间的夹角，向上为正。它决定推力在径向分量和横向分量之间的分配，是小推力轨迹设计中的关键几何参数。切向推力假设下推力方向与速度方向一致，航迹角等于推力角 \cite{vellutiniShapebasedDesignLowthrust2014}。

## 物理机制与工程价值

把速度按当地径向和横向分解，径向速度等于 v sin γ，横向速度等于 v cos γ，γ 把速度大小分成改变半径和改变横向角速度的两部分。二体椭圆轨道上 γ 由轨道要素决定，γ 的正切等于 e sin f 除以 1 加 e cos f，f 为真近点角，近地点和远地点处 γ 为零。切向推力时推力加速度沿速度方向，径向与横向分量按 γ 分配，γ 小时推力主要改变横向速度，半长轴增长最快。

在形状法里，把 γ 写成时间或弧长的解析函数，就等于给定了半径和速度的变化率，由它可以反算所需推力加速度的大小与方向，从而构造满足动力学的解析轨迹。地月转移的初步设计用这类轨迹为优化器提供初值，Edelbaum 公式的圆轨道间螺旋转移也假设推力沿切向，此时 γ 接近零。限制是切向推力假设只是近似，燃料最优解的推力方向由先驱向量决定，一般与速度方向有夹角，航迹角不再等于推力角，需要把推力角作为独立变量处理。

## 相关概念

- [形状基方法与速度 Hodograph](/glossary/dynamics/optimal-control/shape-based-method/)
- [低推力轨迹（Low-Thrust Trajectory）](/glossary/orbits/low-thrust-trajectory/)
- [先驱向量（Primer Vector）](/glossary/dynamics/foundations/primer-vector/)
- [抛物区域（Parabolic Region）](/glossary/dynamics/foundations/parabolic-region/)
- [Edelbaum公式（Edelbaum's Equation）](/glossary/dynamics/foundations/edelbaums-equation/)
- [球谐函数模型（Spherical Harmonic Model）](/glossary/dynamics/perturbation-models/spherical-harmonic-model/)
- 星历模型（Ephemeris Model）
- [人工平动点（Artificial Libration Point）](/glossary/dynamics/libration-point-orbits/artificial-libration-point/)

---
title: 抛物区域（Parabolic Region）
description: 初始协态轨迹中S≤1的区域，对应小于约四分之一圈的低推力转移，可近似为零重力条件解析求解。
keywords: 抛物区域, Parabolic Region, 轨道动力学, 轨道优化, 非线性动力学
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 抛物区域（Parabolic Region）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 抛物区域详解 | 术语定义
  description: 初始协态轨迹中S≤1的区域，对应小于约四分之一圈的低推力转移，可近似为零重力条件解析求解。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 抛物区域详解 | 术语定义
  description: 初始协态轨迹中S≤1的区域，对应小于约四分之一圈的低推力转移，可近似为零重力条件解析求解。
  image: /logo.png
permalink: /glossary/dynamics/foundations/parabolic-region/
---

# 抛物区域（Parabolic Region）

## 定义

抛物区域是初始协态轨迹中参数 S 不大于 1 的区域，对应小于约四分之一圈的短弧低推力转移。这类转移的推力弧段短，重力引起的方向变化小，可以近似为零重力条件下的匀加速运动解析求解 \cite{thorneOptimalContinuousthrustOrbit1996}。

## 物理机制与工程价值

间接法求低推力轨迹时要给定初始协态，其分量没有直观物理意义，初值对收敛极其敏感。Thorne 的近似方法是在推力弧段短的前提下忽略引力项，把状态方程和协态方程化为常系数线性方程组，解析积分后把终端约束写成初始协态的函数，反解得到近似初值。按参数 S 的大小把解分成三类：S 不大于 1 时弧段短于约四分之一圈，轨迹近似为零重力下的抛物线型加速运动，S 在 1 到 12 之间对应一到数圈的椭圆弧，S 大于 12 对应多圈螺旋转移。

工程上抛物区域的解析初值可以直接作为数值优化的起点，用于地月转移中从近地轨道出发的短弧段、月球附近的中段修正和低推力轨道插入的初步评估。闭式解可以在设计早期快速扫描推力加速度与飞行时间的影响，为直接法或间接法提供初值。限制是零重力近似只对短弧和大推力加速度成立，弧段超过四分之一圈后误差迅速增长，需要换用椭圆区域或螺旋区域的近似，近似解一般只满足部分终端条件，剩余偏差要由数值方法修正 \cite{yangFastHomotopyMethod2019}。

## 相关概念

- [椭圆区域（Elliptic Region）](/glossary/dynamics/foundations/elliptic-region/)
- [螺旋区域（Spiral Region）](/glossary/dynamics/foundations/spiral-region/)
- [初始猜测（Initial Guess）](/glossary/dynamics/foundations/initial-guess/)
- [先驱向量（Primer Vector）](/glossary/dynamics/foundations/primer-vector/)
- [间接法（Indirect Methods）](/glossary/dynamics/optimal-control/indirect-methods/)
- [航迹角γ（Flight-Path Angle）](/glossary/dynamics/foundations/flight-path-angle/)
- 希尔球半径（Hill Sphere Radius）
- [伪谱凸优化（Pseudospectral Convex Optimization）](/glossary/dynamics/optimal-control/pseudospectral-convex-optimization/)
- [庞加莱截面（Poincaré Section / Surface of Section）](/glossary/dynamics/libration-point-orbits/poincare-section/)
- [微分修正与打靶法](/glossary/dynamics/numerical-methods/differential-correction/)

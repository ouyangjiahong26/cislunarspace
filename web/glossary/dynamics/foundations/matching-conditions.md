---
title: 匹配条件（Matching Conditions）
description: 多弧段轨迹优化中，相邻弧段在界面处状态变量和协态变量需满足的连续性条件。
keywords: 匹配条件, Matching Conditions, 轨道动力学, 多体问题, 摄动
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 匹配条件（Matching Conditions）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 匹配条件详解 | 术语定义
  description: 多弧段轨迹优化中，相邻弧段在界面处状态变量和协态变量需满足的连续性条件。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 匹配条件详解 | 术语定义
  description: 多弧段轨迹优化中，相邻弧段在界面处状态变量和协态变量需满足的连续性条件。
  image: /logo.png
permalink: /glossary/dynamics/foundations/matching-conditions/
---

# 匹配条件（Matching Conditions）

## 定义

匹配条件是多弧段轨迹优化中相邻弧段在界面处必须满足的连续性条件，内容是状态变量连续，协态变量连续或按最优性要求的跳跃条件变化。只有满足匹配条件，分段求得的解拼起来才是原整段问题的最优解 \cite{pozziOptimalLowthrustOrbit2025}。

## 物理机制与工程价值

整条轨迹用一个弧段求解时，推力开关、飞越月球附近和长时间积分使数值问题变得病态，初值域很窄。多重打靶法把轨迹在界面处切成若干弧段，每段独立积分，再把界面上的连续性要求写成等式约束，与终端约束一起交给牛顿迭代或非线性规划求解 \cite{bockMultipleShootingAlgorithm1984}。状态连续是物理要求，来自位置和速度不能跳变。协态连续来自最优性的一阶必要条件：界面上没有脉冲时协态在两侧相等，界面时刻也自由时哈密顿函数还相等。界面上有脉冲或状态约束激活时，协态和哈密顿函数按相应的跳跃条件衔接，这些都属于匹配条件。

在地月转移中，弧段常按事件划分，例如推力开关、进入月球影响球、从日地系统切换到地月系统。匹配条件让每一段可以采用不同的动力学模型和积分器，初值容错更大。代价是约束数量随界面数增加，界面位置可以固定，也可以作为自由变量由优化器选择切换时刻。忽略协态匹配可能收敛到可行但不最优的解，所以匹配条件在间接法中是必需的。

## 相关概念

- [多段轨迹优化（Multi-arc Trajectory Optimization）](/glossary/dynamics/optimal-control/multi-arc-trajectory-optimization/)
- [拼接点（Patch Point）](/glossary/dynamics/foundations/patch-point/)
- [Weierstrass-Erdmann角点条件（Weierstrass-Erdmann Corner Conditions）](/glossary/dynamics/foundations/weierstrass-erdmann-corner-conditions/)
- [子弧（Subarc）](/glossary/dynamics/foundations/subarc/)
- [内部区间（Interior Interval）](/glossary/dynamics/foundations/interior-interval/)
- [拉普拉斯方法（Laplace Method）](/glossary/dynamics/foundations/laplace-method/)

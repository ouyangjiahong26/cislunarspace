---
title: 多脉冲级联制导（Multi-Impulsive Staging Guidance, MISG）
description: 借鉴运载器级联质量优化思想，以各脉冲速度增量指数乘积为目标函数，通过递推求解最优推力方向的数值脉冲规划算法。
keywords: 多脉冲级联制导, Multi-Impulsive Staging Guidance, MISG, MISG, 轨道力学, 动力学, 控制
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 多脉冲级联制导（Multi-Impulsive Staging Guidance, MISG）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 多脉冲级联制导详解 | 术语定义
  description: 借鉴运载器级联质量优化思想，以各脉冲速度增量指数乘积为目标函数，通过递推求解最优推力方向的数值脉冲规划算法。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 多脉冲级联制导详解 | 术语定义
  description: 借鉴运载器级联质量优化思想，以各脉冲速度增量指数乘积为目标函数，通过递推求解最优推力方向的数值脉冲规划算法。
  image: /logo.png
permalink: /glossary/dynamics/relative-guidance-control/misg/
---

# 多脉冲级联制导（Multi-Impulsive Staging Guidance, MISG）

## 定义

多脉冲级联制导（Multi-Impulsive Staging Guidance，MISG）是一种数值脉冲规划算法，它借鉴运载火箭多级质量优化的级联思想，把各脉冲的速度增量通过指数函数相乘构成目标函数，用递推方式逐个求出每次脉冲的最优推力方向和幅值\cite{cuevasdelvalleRelativeDynamicsModern2022}。

## 物理机制与工程价值

火箭质量比公式表明，一列速度增量串联施加时，最终质量是初始质量乘以各阶段速度增量对应质量因子的乘积，每一阶段的因子都作用于它之前的全部质量，所以越早的阶段对总燃料的影响越大。MISG 把这一结构搬到多次脉冲机动上：把每次脉冲的速度增量写成指数形式并以乘积为目标，前一脉冲的幅值会放大后续脉冲的质量代价，目标函数自然地把燃料消耗与脉冲顺序耦合起来，而不是像速度增量之和那样把各次脉冲同等对待。求解时把最后一个脉冲的参数用终端条件表示，再向前一脉冲递推，每一步只对当前脉冲的方向做一维或低维优化，计算量随脉冲数线性增长。

在平动点轨道附近的交会中，MISG 用于规划入轨后的多次修正脉冲与离轨机动：给定当前相对状态和终端相对状态，算法给出各脉冲的时刻、方向和幅值序列，并能直接评估改变脉冲次数对燃料的影响。与把全部脉冲放进一个非线性规划的做法相比，递推结构的初值要求低，适合在星上计算。限制是递推假设脉冲时刻固定或按给定规则分布，脉冲时刻本身需要在外层另外搜索，而且目标函数基于脉冲近似，对有限推力阶段要把每次脉冲展成推力弧后再修正。

## 相关概念

- [最优多脉冲机动（Optimal Multi-Impulse, Opt-MI）](/glossary/dynamics/optimal-control/opt-mi/)
- [脉冲机动与交会（Impulsive Maneuvers & Rendezvous）](/glossary/dynamics/relative-guidance-control/two-impulse-rendezvous/)
- [相对运动（Relative Motion）](/glossary/dynamics/relative-guidance-control/relative-motion/)
- [圆型非线性相对运动方程（Circular Non-linear Equations of Relative Motion, CNERM）](/glossary/dynamics/relative-guidance-control/cnerm/)
- [蒙特卡洛轨迹打靶法（Monte Carlo Trajectory Shooting, MCTS）](/glossary/dynamics/numerical-methods/mcts/)
- 有动力月球借力（Powered Lunar Flyby, PLF）
- [平面圆形限制性三体问题（Planar Circular Restricted Three-Body Problem, PCRTBP）](/glossary/dynamics/libration-point-orbits/cr3bp/)
- 插入速度增量（Insertion Delta-V）

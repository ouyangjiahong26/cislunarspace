---
title: 能量范围（Energy Range）
description: 按雅可比常数划分的转移可行能量区间，决定哪些平动点颈部打开以及可用的周期轨道族区段。
keywords: 能量范围, Energy Range, 轨道力学, 最优控制, 轨迹优化
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 能量范围（Energy Range）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 能量范围详解 | 术语定义
  description: 按雅可比常数划分的转移可行能量区间，决定哪些平动点颈部打开以及可用的周期轨道族区段。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 能量范围详解 | 术语定义
  description: 按雅可比常数划分的转移可行能量区间，决定哪些平动点颈部打开以及可用的周期轨道族区段。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/energy-range/
---

## 定义

能量范围是按雅可比常数 $C$ 划分的区间，用来判断哪些零速度曲面颈部打开、哪些转移可以发生。以地月系为例，$C$ 从大到小依次经过 $C_1$、$C_2$、$C_3$、$C_{4,5}$ 四个临界值：$C>C_1$ 时地球区域与月球区域完全隔离，$C_2<C<C_1$ 时 L1 颈部打开，$C_3<C<C_2$ 时 L2 颈部也打开，$C<C_3$ 时航天器可以离开地月系统，$C<C_{4,5}$ 时三角平动点附近也不再禁入。两脉冲地月转移的可行域按这四个临界值划成 a、b、c、d 四个范围 \cite{topputoOptimalTwoimpulseEarth2013a}。

## 物理机制与工程价值

能量范围直接对应转移拓扑。只有 $C$ 低于 $C_1$ 的轨道才能无脉冲进入月球区域，因此到达端可被弹道捕获的轨道必须在 $C_2<C<C_1$ 范围内。设计时先用能量范围筛选可行区域，再用庞加莱截面在范围内寻找具体的转移，可以把搜索空间缩小几个量级。近直线晕轨道族在 $C$ 轴上占据一段区间，族内成员的稳定性变化对应 $C$ 的分界，所以能量范围也是轨道族分类的坐标。

## 相关概念

- [混合差分动态规划（Hybrid Differential Dynamic Programming）](/glossary/dynamics/optimal-control/hddp/)
- [形状法（Shape Method）](/glossary/dynamics/optimal-control/shape-based-method/)
- 差分动态规划（Differential Dynamic Programming, DDP）
- 二阶锥规划（Second-Order Cone Programming, SOCP）
- [零速度曲面（Zero-Velocity Surface, ZVS）](/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)
- [雅可比积分（Jacobi Integral / Jacobi Constant）](/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [低能转移（Low-Energy Transfer）](/glossary/orbits/low-energy-transfer/)

---
title: 能量水平（Energy Level）
description: 雅可比常数的取值，决定零速度曲面拓扑与周期轨道族的分岔位置，是庞加莱截面分析的坐标之一。
keywords: 能量水平, Energy Level, 轨道力学, 最优控制, 轨迹优化
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 能量水平（Energy Level）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 能量水平详解 | 术语定义
  description: 雅可比常数的取值，决定零速度曲面拓扑与周期轨道族的分岔位置，是庞加莱截面分析的坐标之一。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 能量水平详解 | 术语定义
  description: 雅可比常数的取值，决定零速度曲面拓扑与周期轨道族的分岔位置，是庞加莱截面分析的坐标之一。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/energy-level/
---

## 定义

能量水平指雅可比常数 $C$ 的具体取值，$C=2\Omega-v^2$，其中 $\Omega$ 是旋转坐标系中的有效势，$v$ 是旋转坐标系中的速度。圆型限制性三体问题中 $C$ 沿轨道守恒，它等价于把轨道固定在一个能量水平上，每个能量水平对应一张确定的零速度曲面与一组周期轨道族 \cite{szebehelyTheoryOrbitRestricted1967}。

## 物理机制与工程价值

能量水平与零速度曲面拓扑一一对应，临界值 $C_1$ 至 $C_{4,5}$ 把能量轴分成几个区间，区间内可以运动的区域形态不同。周期轨道族在能量轴上按分岔组织：Lyapunov 轨道族在某个能量水平分岔出晕轨道族，晕轨道族又在特定能量水平发生稳定性变化。庞加莱截面通常固定能量水平再画，截面上的流形交点对应转移轨道，因此能量水平是转移搜索的第一个参数。在星历模型中 $C$ 不再守恒，但瞬时能量水平仍用于划分可达区域。

## 相关概念

- [混合差分动态规划（Hybrid Differential Dynamic Programming）](/glossary/dynamics/optimal-control/hddp/)
- [形状法（Shape Method）](/glossary/dynamics/optimal-control/shape-based-method/)
- 差分动态规划（Differential Dynamic Programming, DDP）
- 二阶锥规划（Second-Order Cone Programming, SOCP）
- [能量范围（Energy Range）](/glossary/dynamics/libration-point-orbits/energy-range/)
- [零速度曲面（Zero-Velocity Surface, ZVS）](/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)
- [雅可比积分（Jacobi Integral / Jacobi Constant）](/glossary/dynamics/libration-point-orbits/jacobi-integral/)

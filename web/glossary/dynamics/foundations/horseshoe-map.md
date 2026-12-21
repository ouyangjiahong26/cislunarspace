---
title: 马蹄映射（Horseshoe Map）
description: 把相空间区域拉伸折叠回自身的符号动力学模型，是判断混沌存在的标准结构。
keywords: Horseshoe Map, 三体问题, 动力学分叉, 轨道力学, 马蹄映射
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 马蹄映射（Horseshoe Map）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 马蹄映射详解 | 术语定义
  description: 把相空间区域拉伸折叠回自身的符号动力学模型，是判断混沌存在的标准结构。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 马蹄映射详解 | 术语定义
  description: 把相空间区域拉伸折叠回自身的符号动力学模型，是判断混沌存在的标准结构。
  image: /logo.png
permalink: /glossary/dynamics/foundations/horseshoe-map/
---

## 定义

马蹄映射是 Smale 构造的一种二维映射：把相空间中的矩形区域沿一个方向拉伸、沿另一方向压缩，再折叠成马蹄形放回原区域。映射的不变集是一个康托尔集，其上的动力学等价于符号序列的移位，轨道个数随周期指数增长，相邻轨道指数分离，这些是混沌的标志。任何系统中能嵌入马蹄映射的区域必然存在混沌 \cite{marchalThreebodyProblem1990}。

## 物理机制与工程价值

在天体力学中，马蹄结构出现在稳定流形与不稳定流形横截相交的地方。平动点附近的同宿缠绕、共线平动点之间流形的多重交叠、共振分离引起的 KAM 环面破裂，都可以归结为局部存在马蹄，于是周期轨道在附近稠密，轨道对初值敏感。地月空间的工程含义有两点：一是流形交叠区域的转移轨道对发射与机动误差高度敏感，导航精度要求高；二是混沌区域的轨道预测时长有限，碰撞概率评估与轨道维持需要按概率而非确定性方式处理。庞加莱截面上流形交点的分布是判断马蹄是否存在的直接证据。

## 相关概念

- 最小范数解（Minimum Norm Solution）
- 刚体动力学（Rigid Body Dynamics）
- [变长设计空间（Variable-Size Design Space, VSDS）](/glossary/fundamentals/variable-size-design-space/)
- 分析梯度（Analytical Gradient）
- [不变流形](/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [阿诺德环面（Arnold Tori）](/glossary/dynamics/libration-point-orbits/arnold-tori/)
- [庞加莱截面（Poincaré Section / Surface of Section）](/glossary/dynamics/libration-point-orbits/poincare-section/)

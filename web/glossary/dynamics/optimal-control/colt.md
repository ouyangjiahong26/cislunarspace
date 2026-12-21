---
title: 低推力配点优化工具
description: 基于直接配点法的低推力轨道设计与优化工具，集成了IPOPT优化器、网格细化策略和多种约束条件，用于求解连续最优控制问题。
keywords: 低推力配点优化工具, Collocation with Optimization for Low-Thrust, COLT, dynamics
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 低推力配点优化工具
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 低推力配点优化工具详解 | 术语定义
  description: 基于直接配点法的低推力轨道设计与优化工具，集成了IPOPT优化器、网格细化策略和多种约束条件，用于求解连续最优控制问题。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 低推力配点优化工具详解 | 术语定义
  description: 基于直接配点法的低推力轨道设计与优化工具，集成了IPOPT优化器、网格细化策略和多种约束条件，用于求解连续最优控制问题。
  image: /logo.png
permalink: /glossary/dynamics/optimal-control/colt/
---

# 低推力配点优化工具

## 定义

低推力配点优化工具（COLT）是一类以直接配点法为核心的低推力轨迹优化软件，把连续最优控制问题转录为非线性规划问题后交给内点法求解器\cite{hermanImprovedCollocationMethods2016}，集成了 IPOPT 优化器、网格细化策略和多种约束条件。

## 物理机制与工程价值

直接配点法把飞行时间划分成若干段，每段用多项式插值状态与控制，在配点处强制满足动力学方程，这些条件写成缺陷约束，与边界条件、路径约束和性能指标一起构成非线性规划问题。低推力轨道推力小、飞行时间长，推力弧段与滑行段的切换使控制出现快速变化，单一网格难以兼顾精度与规模，所以这类工具把网格细化作为核心功能：先在粗网格上得到收敛解，再按缺陷约束残差细分误差大的区间。

配点法产生的块带状雅可比与内点法的稀疏线性代数相匹配。工程上这类工具用于地月空间低能转移与低推力制导的初步设计：给定出发与到达端条件、推力上限和比冲，求得燃料或能量最优的推力剖面，作为闭环制导的参考轨迹。它的局限是收敛依赖初值，多圈、长飞行时间的问题需要分步求解或借助同伦方法。

## 相关概念

- [直接配点法（Direct Collocation）](/glossary/dynamics/optimal-control/direct-collocation/)
- [配点法（Collocation）](/glossary/dynamics/optimal-control/collocation/)
- [隐藏基因遗传算法（Hidden-Genes Genetic Algorithm, HGGA）](/glossary/fundamentals/hidden-genes-genetic-algorithm/)
- [变长设计空间（Variable-Size Design Space, VSDS）](/glossary/fundamentals/variable-size-design-space/)
- [轨道维持（Station-Keeping / Orbit Maintenance）](/glossary/dynamics/relative-guidance-control/station-keeping/)
- 目标点法（Target Point Method）

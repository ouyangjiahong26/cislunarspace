---
title: 约束非线性优化（Constrained Nonlinear Optimization）
description: 在给定约束条件下寻找目标函数最优解的非线性优化方法。本文用MATLAB的fmincon优化直接转移轨迹，以DRO插入速度增量最小化为目标。
keywords: 约束非线性优化, Constrained Nonlinear Optimization, 轨道动力学, 多体问题, 摄动
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 约束非线性优化（Constrained Nonlinear Optimization）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 约束非线性优化详解 | 术语定义
  description: 在给定约束条件下寻找目标函数最优解的非线性优化方法。本文用MATLAB的fmincon优化直接转移轨迹，以DRO插入速度增量最小化为目标。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 约束非线性优化详解 | 术语定义
  description: 在给定约束条件下寻找目标函数最优解的非线性优化方法。本文用MATLAB的fmincon优化直接转移轨迹，以DRO插入速度增量最小化为目标。
  image: /logo.png
permalink: /glossary/dynamics/optimal-control/constrained-nonlinear-optimization/
related:
  - ref: dynamics/optimal-control/distributionally-robust-optimization
    relation: related
---

# 约束非线性优化（Constrained Nonlinear Optimization）

## 定义

约束非线性优化（Constrained Nonlinear Optimization）是在一组等式或不等式约束下求非线性目标函数极小值的数学方法，目标函数或约束中至少有一个是决策变量的非线性函数。在地月转移设计中，它可以用来优化直接转移轨迹的脉冲参数，例如用 MATLAB 的 fmincon 以 DRO 插入速度增量最小化为目标\cite{welchMissionConsiderationsTransfers2015a}。

## 物理机制与工程价值

非线性规划求解器从初值出发，每一步用目标函数与约束的梯度构造局部二次模型，求出使模型下降又尽量满足约束的方向，再通过线搜索或信赖域决定步长。约束的处理方式决定算法类别：序列二次规划每步求解一个以拉格朗日函数赫森矩阵为二次项、以约束线性化为约束的子问题。内点法给不等式约束加障碍项，把约束转化成一系列光滑无约束问题。两类方法收敛时都满足卡罗需-库恩-塔克条件，乘子给出各约束的松紧。

轨道设计中决策变量可以是脉冲的时刻、方向和幅值，约束是到达时刻的位置、速度或轨道根数，目标函数是总速度增量或燃料，动力学模型从圆型限制性三体问题到全星历模型都可以直接嵌入。与线性规划不同，非线性规划只保证局部最优，地月转移的目标函数常有多个局部极小，实践中用多个初值或全局算法先定位再精化。fmincon 一类通用求解器可以直接接受用户定义的动力学函数，但收敛依赖梯度质量和初值，脉冲数增加时求解时间快速上升。

## 相关概念

- [卡罗需-库恩-塔克条件（Karush-Kuhn-Tucker Conditions）](/glossary/dynamics/optimal-control/kkt-system/)
- [约束马尔可夫决策过程（Constrained Markov Decision Process）](/glossary/dynamics/optimal-control/cmdp/)
- [最优多脉冲机动（Optimal Multi-Impulse, Opt-MI）](/glossary/dynamics/optimal-control/opt-mi/)
- [拉普拉斯方法（Laplace Method）](/glossary/dynamics/foundations/laplace-method/)
- [分布鲁棒优化（Distributionally Robust Optimization）](/glossary/dynamics/optimal-control/distributionally-robust-optimization/)
- 月球飞越法（Lunar Fly-by Method）
- 可达集（Reachability Set）
- 最大能量逃逸轨迹（Maximum-Energy Escape Trajectory）

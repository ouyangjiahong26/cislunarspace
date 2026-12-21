---
title: 拉格朗日松弛（Lagrange Relaxation）
description: 用拉格朗日乘子把复杂约束并入目标函数、把原问题分解为易求解子问题并对偶更新乘子的方法，用于整数规划与约束马尔可夫决策过程。
keywords: 拉格朗日松弛, Lagrange Relaxation, 动力学, 轨道力学, 控制理论, 优化
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 拉格朗日松弛（Lagrange Relaxation）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 拉格朗日松弛详解 | 术语定义
  description: 用拉格朗日乘子把复杂约束并入目标函数、把原问题分解为易求解子问题并对偶更新乘子的方法，用于整数规划与约束马尔可夫决策过程。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 拉格朗日松弛详解 | 术语定义
  description: 用拉格朗日乘子把复杂约束并入目标函数、把原问题分解为易求解子问题并对偶更新乘子的方法，用于整数规划与约束马尔可夫决策过程。
  image: /logo.png
permalink: /glossary/dynamics/optimal-control/lagrange-relaxation/
aliases:
  - Lagrangian Relaxation Method
  - 拉格朗日松弛法
---

## 定义

拉格朗日松弛法用拉格朗日乘子把约束优化问题中的复杂约束吸收进目标函数，得到一个对偶问题：每给定一组乘子，原问题化为一个容易求解的子问题，再在外层调整乘子使对偶间隙最小。它有两种常见用法。一是整数规划：把耦合约束乘上乘子加入目标后，子问题按变量独立求解，对偶值给出原问题下界，常与分支定界结合。二是约束马尔可夫决策过程：把累积约束代价的期望约束乘上乘子并入目标，CMDP 转化为无约束的 MDP，乘子由对偶梯度法更新。

## 物理机制与工程价值

松弛的代价是对偶间隙：原问题非凸时对偶最优值一般不等于原问题最优值，整数规划的间隙需要分支定界或在子问题中加有效不等式消除。乘子的更新常用次梯度法或乘子交替方向法，步长与初始值影响收敛速度。在地月空间的轨迹优化与在轨服务任务规划中，它用于处理燃料、时间与观测窗口等多类耦合约束：把燃料约束松弛后，子问题是按时间步独立的最优控制或资源分配问题，计算量远低于联合求解。

## 相关概念

- [平动点（Libration Point / Lagrange Point）](/glossary/dynamics/libration-point-orbits/libration-point/)
- [卡罗需-库恩-塔克条件（Karush-Kuhn-Tucker Conditions）](/glossary/dynamics/optimal-control/kkt-system/)

## 参考文献

- Yuan 等 - 2024，题录待补

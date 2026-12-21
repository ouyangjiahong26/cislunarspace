---
title: 约束泛函（Constrained Functional）
description: 由TFC框架构造的函数，无论自由函数取值如何，始终满足预先指定的边界约束条件。对于Lambert问题，对p(t)、θ(t)、h(t)三个变量各构造一个约束泛函。
keywords: 约束泛函, Constrained Functional, 轨道动力学, 多体问题, 平动点
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 约束泛函（Constrained Functional）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 约束泛函详解 | 术语定义
  description: 由TFC框架构造的函数，无论自由函数取值如何，始终满足预先指定的边界约束条件。对于Lambert问题，对p(t)、θ(t)、h(t)三个变量各构造一个约束泛函。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 约束泛函详解 | 术语定义
  description: 由TFC框架构造的函数，无论自由函数取值如何，始终满足预先指定的边界约束条件。对于Lambert问题，对p(t)、θ(t)、h(t)三个变量各构造一个约束泛函。
  image: /logo.png
permalink: /glossary/dynamics/optimal-control/constrained-functional/
---

# 约束泛函（Constrained Functional）

## 定义

约束泛函（Constrained Functional）是函数连接理论（Theory of Functional Connections，TFC）中用来表示待求函数的表达式，它由一个自由函数加上一组由边界条件确定的修正项构成，无论自由函数取什么值，表达式都自动满足预先指定的边界约束。对于 Lambert 问题，需要对极径 p(t)、极角 θ(t)、出平面坐标 h(t) 三个变量各构造一个约束泛函\cite{criscolaApplicationTheoryFunctional2024}。

## 物理机制与工程价值

TFC 先把满足边界条件这一要求从待解函数中剥离：取一组线性无关的基函数，求出恰好满足各边界条件的线性组合作为修正项。自由函数与基函数同空间，乘上一个在边界处为零的开关项后加到修正项上，边界处的取值完全由修正项决定，内部取值由自由函数调节。约束泛函由此把带边界条件的泛函优化问题变成无约束问题，未知量只剩自由函数的展开系数，可以用最小二乘或非线性规划直接求解。

在 Lambert 问题里，边界条件是两端的位置与速度，把约束泛函代入二阶常微分方程后在配点上取残差，残差平方和作为目标函数，对系数求极小便得到轨道。与打靶法不同，每次迭代得到的函数都满足端点条件，不存在端点偏差对初值敏感的问题。与伪谱法相比，边界条件不再作为约束进入方程组。代价是基函数的选取影响收敛，高阶基函数在大时间区间上条件数变差，工程上需要用区间分割或正交多项式控制数值稳定性。

## 相关概念

- [直接配点法（Direct Collocation）](/glossary/dynamics/optimal-control/direct-collocation/)
- [约束非线性优化（Constrained Nonlinear Optimization）](/glossary/dynamics/optimal-control/constrained-nonlinear-optimization/)
- 平动点轨道（Libration Point Orbit）
- [不变流形（Invariant Manifold）](/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- 脉冲机动（Impulsive Maneuver）
- [Halo轨道（Halo Orbit）](/glossary/orbits/halo-orbit/)

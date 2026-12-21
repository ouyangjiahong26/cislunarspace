---
title: 最小欧氏范数（Minimum Euclidean Norm）
description: 微分校正中确定迭代步长的数学方法。当自由变量多于约束变量（欠约束系统）时，用伪逆矩阵求范数最小的修正量，使每步修正幅度最小，保证迭代收敛的稳定性。
keywords: 最小欧氏范数, Minimum Euclidean Norm, 轨道力学, 最优控制, 非线性动力学
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 最小欧氏范数（Minimum Euclidean Norm）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 最小欧氏范数详解 | 术语定义
  description: 微分校正中确定迭代步长的数学方法。当自由变量多于约束变量（欠约束系统）时，用伪逆矩阵求范数最小的修正量，使每步修正幅度最小，保证迭代收敛的稳定性。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 最小欧氏范数详解 | 术语定义
  description: 微分校正中确定迭代步长的数学方法。当自由变量多于约束变量（欠约束系统）时，用伪逆矩阵求范数最小的修正量，使每步修正幅度最小，保证迭代收敛的稳定性。
  image: /logo.png
permalink: /glossary/dynamics/foundations/minimum-euclidean-norm/
---

# 最小欧氏范数（Minimum Euclidean Norm）

## 定义

最小欧氏范数是微分修正中确定迭代步长的原则。当自由变量多于约束变量时线性化方程组欠定，解不唯一，用伪逆矩阵求出的修正量是所有满足线性化约束的修正量中欧氏范数最小的那个，每步修正幅度最小，有利于迭代稳定收敛 \cite{LiXingMingDiYueZhouQiGuiDaoDuiDiYueL1YuL2FuJinHaloGuiDaoDeKeJianXingFenXi2024}。

## 物理机制与工程价值

把非线性约束在当前点线性化为雅可比矩阵乘修正量等于残差的负值。约束数少于变量数时矩阵的零空间非空，通解是一个特解加上零空间中的任意向量。用 Moore-Penrose 伪逆得到的特解与零空间正交，因此范数最小。几何上这是把残差以最小的变量变化分配到所有自由变量上，避免某一个变量承担全部修正。

在地月空间轨道设计中，微分修正用于把流形拼接、晕轨道初值和转移靶点收敛到约束面上。自由变量常多于约束，例如允许各段初始速度和飞行时间一起变化，最小范数解让修正分散到各变量，保持设计者给出的初值结构。这一选择只出现在自由变量多于约束数的修正步里，方程为方的两级微分修正与多重打靶法不涉及。限制是欧氏范数不考虑物理量纲，位置、速度和时间混在一起时范数没有统一意义，要在无量纲化或加权之后使用。零空间维数高时修正后的解依赖初值，可能收敛到不同的轨道分支。

## 相关概念

- [微分修正与打靶法](/glossary/dynamics/numerical-methods/differential-correction/)
- [两级微分修正（Two-Level Differential Correction）](/glossary/dynamics/numerical-methods/two-level-differential-correction/)
- [零向量（Null Vector）](/glossary/dynamics/foundations/null-vector/)
- [零空间向量（Null Space Vector）](/glossary/dynamics/foundations/null-space-vector/)
- [状态转移矩阵](/glossary/fundamentals/stm/)
- [燃料最优控制（Fuel-optimal Control）](/glossary/dynamics/optimal-control/fuel-optimal/)
- [双向对发星间测距（Bidirectional Inter-Satellite Ranging）](/glossary/navigation/bidirectional-inter-satellite-ranging/)

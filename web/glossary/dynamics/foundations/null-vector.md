---
title: 零向量（Null Vector）
description: 雅可比矩阵的零空间向量，指向族延拓的切向方向。
keywords: 零向量, Null Vector, 轨道动力学, 三体问题, 平动点
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 零向量（Null Vector）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 零向量详解 | 术语定义
  description: 雅可比矩阵的零空间向量，指向族延拓的切向方向。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 零向量详解 | 术语定义
  description: 雅可比矩阵的零空间向量，指向族延拓的切向方向。
  image: /logo.png
permalink: /glossary/dynamics/foundations/null-vector/
---

# 零向量（Null Vector）

## 定义

零向量是约束雅可比矩阵的零空间向量，即与雅可比矩阵相乘为零的非零方向。在周期轨道族与转移族的延拓中，它指向族的切向，也就是参数连续变化时解的移动方向 \cite{spreenTrajectoryDesignTargeting2021}。

## 物理机制与工程价值

把周期轨道的初值和周期写成向量，微分修正后的解满足约束方程。约束雅可比矩阵的秩低于变量数时存在零空间，零空间中的方向不改变约束残差。周期轨道族以雅可比常数或某个振幅为参数，沿族移动时约束仍然成立，所以族的切向量必须与雅可比矩阵相乘为零，也就是零向量。数值上对雅可比矩阵做奇异值分解，最小奇异值对应的右奇异向量就是零向量。延拓时把当前解沿零向量移动一个小步长作为下一步初值，再用微分修正拉回约束流形，就能沿族逐点计算而不必重新搜索。

在地月空间的晕轨道、远距离逆行轨道和 Lyapunov 轨道族的计算中，零向量给出从一条已知轨道到相邻轨道的自动延拓方向，是构造轨道库和寻找分岔的基础。族的某个位置出现分岔时零空间维数增加，需要引入额外约束，例如固定周期、固定振幅或对称性，才能继续延拓。限制是零向量只给出局部切向，步长太大时线性化失效，需要自适应步长，分岔点附近雅可比矩阵接近奇异，零向量的计算精度下降。

## 相关概念

- [零空间向量（Null Space Vector）](/glossary/dynamics/foundations/null-space-vector/)
- [微分修正与打靶法](/glossary/dynamics/numerical-methods/differential-correction/)
- [系统平移（System Translation）](/glossary/dynamics/foundations/system-translation/)
- [最小欧氏范数（Minimum Euclidean Norm）](/glossary/dynamics/foundations/minimum-euclidean-norm/)
- [特征乘子（Characteristic Multiplier）](/glossary/dynamics/foundations/characteristic-multiplier/)
- [拼接点（Patch Point）](/glossary/dynamics/foundations/patch-point/)
- [零速度曲面（Zero-Velocity Surface, ZVS）](/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)
- [圆形限制性三体问题（Circular Restricted Three-Body Problem）](/glossary/dynamics/libration-point-orbits/cr3bp/)
- [积分不变量（Integral Invariant）](/glossary/dynamics/numerical-methods/integral-invariant/)

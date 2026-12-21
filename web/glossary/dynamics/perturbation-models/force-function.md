---
title: 力函数（Force Function）
description: 势函数的负值，即F=-V。在限制性三体问题中，力函数显式依赖于时间（惯性系）或不含时间（旋转系）。
keywords: 力函数, Force Function
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 力函数（Force Function）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 力函数详解 | 术语定义
  description: 势函数的负值，即F=-V。在限制性三体问题中，力函数显式依赖于时间（惯性系）或不含时间（旋转系）。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 力函数详解 | 术语定义
  description: 势函数的负值，即F=-V。在限制性三体问题中，力函数显式依赖于时间（惯性系）或不含时间（旋转系）。
  image: /logo.png
permalink: /glossary/dynamics/perturbation-models/force-function/
---

# 力函数（Force Function）

## 定义

力函数是势函数的负值，即 F = -V，引入它是为了让加速度直接写成力函数的梯度而不必带负号。在限制性三体问题中，力函数在旋转坐标系里不显含时间，在惯性坐标系里则因两个主天体在运动而显式依赖于时间 \cite{szebehelyTheoryOrbitRestricted1967}。

## 物理机制与工程价值

在圆型限制性三体问题的旋转系中，力函数由两个主天体的牛顿引力势项和随旋转系出现的离心项组成，对它求偏导数就得到运动方程右端的加速度分量，数值积分和微分修正用的正是这组表达式。旋转系中力函数不随时间变化，力函数的两倍与速度平方之差因此守恒，这就是雅可比积分。力函数等于常数的曲面即零速度曲面，决定了给定能量下的可达区域与禁止区域。换到惯性系后地球和月球的位置随时间变化，力函数显含时间，能量积分不再存在。

在地月空间的工程用法上，力函数是否显含时间决定了能否用能量做快速筛选：旋转系里可以按雅可比常数一次性判断哪些轨道族与转移方案可行，惯性系或真实力模型中则必须逐条积分。力函数的极值点给出平动点位置，它的二阶偏导数构成线性化方程的系数矩阵，是平动点轨道周期解、稳定性分析和不变流形计算的出发点 \cite{szebehelyTheoryOrbitRestricted1967}。

## 相关概念

- 聚类聚合（Cluster Aggregation）
- [伪谱法（Pseudospectral Method）](/glossary/dynamics/optimal-control/pseudospectral-method/)
- [势函数（Potential Function）](/glossary/dynamics/perturbation-models/potential-function/)
- [雅可比积分（Jacobi Integral / Jacobi Constant）](/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [零速度曲面（Zero-Velocity Surface, ZVS）](/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)

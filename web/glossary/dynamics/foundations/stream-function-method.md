---
title: 流函数法（Stream Function Method）
description: 通过调整雅可比常数连续追踪周期轨道族的数值方法。以雅可比常数为连续参数，对一族周期轨道逐点计算，得到不同轨道参数（如共振比）对应的远距离逆行轨道。
keywords: 流函数法, Stream Function Method, 轨道动力学, 多体问题, 摄动
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 流函数法（Stream Function Method）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 流函数法详解 | 术语定义
  description: 通过调整雅可比常数连续追踪周期轨道族的数值方法。以雅可比常数为连续参数，对一族周期轨道逐点计算，得到不同轨道参数（如共振比）对应的远距离逆行轨道。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 流函数法详解 | 术语定义
  description: 通过调整雅可比常数连续追踪周期轨道族的数值方法。以雅可比常数为连续参数，对一族周期轨道逐点计算，得到不同轨道参数（如共振比）对应的远距离逆行轨道。
  image: /logo.png
permalink: /glossary/dynamics/foundations/stream-function-method/
---

# 流函数法（Stream Function Method）

## 定义

流函数法是通过调整雅可比常数连续追踪周期轨道族的数值方法。它以雅可比常数为延拓参数，从一条已知的周期轨道出发，逐点计算同一族中不同能量下的轨道，得到不同轨道参数（如共振比）对应的远距离逆行轨道。

## 物理机制与工程价值

圆型限制性三体问题中雅可比常数守恒，给定雅可比常数后周期轨道的约束减少为在截面上寻找满足垂直穿越条件的初值。流函数法把这个条件写成一个标量函数在 x 轴上的零点，用一维求根得到该雅可比常数下的周期轨道，然后改变雅可比常数重复求解，轨道族就按能量排序逐点产生。以雅可比常数为参数的好处是能量直接可控，相邻两条轨道的能量差固定，分岔和稳定性随能量的变化一目了然。

远距离逆行轨道族在地月系统中跨越很宽的能量范围，低能端靠近月球，高能端半径超出月球影响球，不同位置的轨道对应不同的地月共振比，是低能转移捕获、月球导航星座和长期驻留轨道的候选 \cite{chenDistantRetrogradeOrbits2022}。流函数法可以直接给出整个族的图像，并定位周期倍化分岔和与 Lyapunov 轨道的分岔。限制是分岔点附近零点不唯一或退化，需要更换参数或加约束。星历模型中没有雅可比常数，须改用其他能量指标。

## 相关概念

- [远距离逆行轨道（Distant Retrograde Orbit, DRO）](/glossary/orbits/distant-retrograde-orbit-dro/)
- [构造流函数法（Flow Function Construction Method）](/glossary/dynamics/foundations/flow-function-construction-method/)
- [零向量（Null Vector）](/glossary/dynamics/foundations/null-vector/)
- [特征乘子（Characteristic Multiplier）](/glossary/dynamics/foundations/characteristic-multiplier/)
- [共振轨道族（Resonant Orbit Family）](/glossary/orbits/resonant-orbit-family/)
- [雅可比积分（Jacobi Integral / Jacobi Constant）](/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- 稳定特征向量（Stable Eigenvector）

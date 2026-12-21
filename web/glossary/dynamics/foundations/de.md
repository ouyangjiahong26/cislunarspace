---
title: 差分进化算法（Differential Evolution）
description: 一种基于群体差异进化的全局优化算法，用于搜索低推力转移的最优协态初值和转移时间。
keywords: 差分进化算法, Differential Evolution, DE, 地月空间, cislunar
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 差分进化算法（Differential Evolution）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 差分进化算法详解 | 术语定义
  description: 一种基于群体差异进化的全局优化算法，用于搜索低推力转移的最优协态初值和转移时间。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 差分进化算法详解 | 术语定义
  description: 一种基于群体差异进化的全局优化算法，用于搜索低推力转移的最优协态初值和转移时间。
  image: /logo.png
permalink: /glossary/dynamics/foundations/de/
---

# 差分进化算法（Differential Evolution）

## 定义

差分进化算法是一种基于实数编码种群的全局优化算法，用种群中个体之间的差向量生成新个体，通过变异、交叉和选择推动搜索。相关研究用它搜索低推力转移的最优协态初值和转移时间 \cite{pozziOptimalLowthrustOrbit2025}。

## 物理机制与工程价值

算法把每个待优化的变量组编码为一个个体。每代对每个目标个体随机选取三个互不相同的个体，把后两个个体的差向量乘以缩放因子后加到第一个个体上得到变异向量，再按交叉概率把变异向量与目标个体的分量混合成试验向量，目标函数更优者进入下一代。差向量的长度随种群收敛自动变小，搜索从粗到细自适应。

间接法低推力轨迹优化的难点在于初始协态没有直观物理意义，目标函数高度非线性且多峰，梯度法从任意初值出发很少收敛。差分进化不需要梯度，对这类目标函数稳健，在地月空间轨道设计里用于寻找使终端位置和速度残差最小的协态初值与转移时间，再交给梯度类方法精化 \cite{smallHaloOrbitDesign2017}。每评估一次目标函数都要积分一条轨迹，计算量随种群规模和代数线性增长，所以全局粗搜与局部精修要分工。

## 相关概念

- [间接法（Indirect Methods）](/glossary/dynamics/optimal-control/indirect-methods/)
- [初始猜测（Initial Guess）](/glossary/dynamics/foundations/initial-guess/)
- [平动点周期轨道（Libration Point Orbit, LPO）](/glossary/orbits/libration-point-periodic-orbit/)
- [状态转移矩阵](/glossary/fundamentals/stm/)
- [全局搜索（Global Search）](/glossary/fundamentals/global-search/)
- [伪谱法（Pseudospectral Method）](/glossary/dynamics/optimal-control/pseudospectral-method/)
- [两级微分修正（Two-Level Differential Correction）](/glossary/dynamics/numerical-methods/two-level-differential-correction/)

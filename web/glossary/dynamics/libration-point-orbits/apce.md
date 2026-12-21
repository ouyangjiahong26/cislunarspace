---
title: 自适应多项式混沌展开（Adaptive Polynomial Chaos Expansion）
description: 一种自适应多项式混沌展开代理模型，通过最小角回归等自适应系数回归方法克服维度灾难，用于高效求解不确定多圈Lambert问题。
keywords: 自适应多项式混沌展开, Adaptive Polynomial Chaos Expansion, APCE, 地月空间, cislunar
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 自适应多项式混沌展开（Adaptive Polynomial Chaos Expansion）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 自适应多项式混沌展开详解 | 术语定义
  description: 一种自适应多项式混沌展开代理模型，通过最小角回归等自适应系数回归方法克服维度灾难，用于高效求解不确定多圈Lambert问题。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 自适应多项式混沌展开详解 | 术语定义
  description: 一种自适应多项式混沌展开代理模型，通过最小角回归等自适应系数回归方法克服维度灾难，用于高效求解不确定多圈Lambert问题。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/apce/
---

# 自适应多项式混沌展开（Adaptive Polynomial Chaos Expansion）

## 定义

自适应多项式混沌展开是一种用于不确定性传播的代理模型：把随机输入下的输出表示成关于输入随机变量的正交多项式级数，再用最小角回归等自适应系数回归方法只保留贡献最大的基函数项，从而在维数较高时仍保持稀疏可算。它被用于高效求解不确定多圈 Lambert 问题 \cite{duanAdaptivePolynomialChaos2025}。

## 物理机制与工程价值

标准多项式混沌展开的项数随输入维数和多项式阶数组合增长，直接拟合会遇到维度灾难。自适应版本按输入与输出的相关程度逐个挑选基函数，用远少于全部项数的样本确定系数，并根据验证误差决定是否继续增加项。在不确定多圈 Lambert 问题里，输入是带误差的初始与终端位置、飞行时间等，输出是 Lambert 解给出的速度增量等量 \cite{schumacherUncertainLambertProblem2015}。每次 Lambert 求解都要迭代，直接做蒙特卡洛代价很高，而代理模型一旦训练好就能以接近解析的代价给出输出的均值、方差和分位数 \cite{duanAdaptivePolynomialChaos2025}。

工程上这适合在轨道设计早期评估机动脉冲对导航误差的敏感度、比较不同圈数解的鲁棒性。限制是多圈解在不同分支边界处不连续，光滑多项式难以逼近，需要先按解的分支分别建模。

## 相关概念

- 利差点轨道（Libration Point Orbit）
- 状态转移矩阵（State Transition Matrix）
- 六自由度（Six-Degree-of-Freedom）
- [高斯伪谱法（Gauss Pseudospectral Method）](/glossary/dynamics/optimal-control/pseudospectral-method/)
- [Lambert问题（Lambert Problem）](/glossary/orbits/lambert-problem/)
- [蒙特卡洛轨迹射击法（Monte Carlo Trajectory Shooting）](/glossary/dynamics/numerical-methods/monte-carlo-trajectory-shooting/)

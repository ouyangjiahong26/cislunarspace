---
title: 损失函数（Loss Function）
description: 基于微分方程残差定义的优化目标函数，在TFC方法中通过迭代最小二乘法使其最小化以获得最优控制解。
keywords: 损失函数, Loss Function, 轨道设计, 最优控制, 动力学建模, 脉冲机动
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 损失函数（Loss Function）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 损失函数详解 | 术语定义
  description: 基于微分方程残差定义的优化目标函数，在TFC方法中通过迭代最小二乘法使其最小化以获得最优控制解。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 损失函数详解 | 术语定义
  description: 基于微分方程残差定义的优化目标函数，在TFC方法中通过迭代最小二乘法使其最小化以获得最优控制解。
  image: /logo.png
permalink: /glossary/dynamics/foundations/loss-function/
---

# 损失函数（Loss Function）

## 定义

损失函数是基于微分方程残差定义的优化目标函数。在理论泛函连接方法中，约束通过约束表达式严格嵌入自由函数，动力学方程不再被逐点满足，而是把残差在时间节点上的加权平方和作为损失函数，用迭代最小二乘使其最小化来获得满足动力学和边界条件的解 \cite{johnstonFuelEfficientPoweredDescent2020}。

## 物理机制与工程价值

理论泛函连接先把待求的状态和控制写成自由函数加修正项的形式，修正项由边界条件和初始条件线性组合而成，使表达式对任意自由函数都满足约束。把表达式代入微分方程得到残差，残差只依赖自由函数的参数，例如多项式基或 Chebyshev 基的系数。损失函数是残差在节点上的加权平方和，它的极小点就是方程的近似解，残差越小动力学满足得越好。约束已经严格满足，迭代中的每个候选解都可行，优化只处理残差。残差对参数线性时用线性最小二乘求解，非线性时用高斯牛顿类迭代，不等式约束通过统一函数或罚项并入损失函数 \cite{johnstonAnalysisTheoryFunctional2020}。

在地月空间，这一形式的损失函数已用于低能地月转移的求解，与同伦法结合可以处理非光滑的最优控制问题 \cite{campanaLowenergyEarthMoon2024}。限制是最小化的结果是残差最小而不是严格解，权矩阵和基函数的选择影响精度。控制有界和状态约束等非凸约束仍需外部处理，权重不当时残差在不同项之间不平衡，会出现满足边界条件但违反动力学的伪解。

## 相关概念

- [对偶控制变换（Adjoint-Control Transformation）](/glossary/dynamics/optimal-control/adjoint-control-transformation/)
- [Lyapunov 轨道（Lyapunov Orbit）](/glossary/orbits/lyapunov-orbit/)
- [状态转移矩阵](/glossary/fundamentals/stm/)
- [伪谱法（Pseudospectral Method）](/glossary/dynamics/optimal-control/pseudospectral-method/)
- [间接法（Indirect Methods）](/glossary/dynamics/optimal-control/indirect-methods/)
- [低能转移（Low-Energy Transfer）](/glossary/orbits/low-energy-transfer/)

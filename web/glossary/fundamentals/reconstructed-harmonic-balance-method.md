---
title: 重构谐波平衡法（Reconstructed Harmonic Balance Method）
description: 一种求解非线性动力系统周期轨道的数值方法，通过谐波展开和重构技术获得高精度周期解，能够生成比传统微分修正法更丰富的DRO轨道族。
keywords: 重构谐波平衡法, Reconstructed Harmonic Balance Method
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 重构谐波平衡法（Reconstructed Harmonic Balance Method）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 重构谐波平衡法详解 | 术语定义
  description: 一种求解非线性动力系统周期轨道的数值方法，通过谐波展开和重构技术获得高精度周期解，能够生成比传统微分修正法更丰富的DRO轨道族。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 重构谐波平衡法详解 | 术语定义
  description: 一种求解非线性动力系统周期轨道的数值方法，通过谐波展开和重构技术获得高精度周期解，能够生成比传统微分修正法更丰富的DRO轨道族。
  image: /logo.png
permalink: /glossary/fundamentals/reconstructed-harmonic-balance-method/
---

# 重构谐波平衡法（Reconstructed Harmonic Balance Method）

## 定义

重构谐波平衡法是在频域求解非线性动力学系统周期轨道的数值方法：把周期解写成有限项傅里叶级数，代入运动方程并逐阶平衡谐波系数，得到以傅里叶系数和周期为未知量的代数方程组，用牛顿迭代求解，非线性项的高阶谐波系数通过时域重构得到。在地月空间，DRO 族的生成与参数化是导航星座选轨的基础 \cite{zhouDesignCircumlunarGlobal2024}，重构谐波平衡法为这类计算提供了高阶次可行的频域途径。

## 物理机制与工程价值

周期轨道的每个状态分量用傅里叶级数表示，运动方程中的线性项逐阶对应到谐波系数，而非线性项会产生无穷多阶谐波，截断到有限阶后用牛顿法求解系数方程，周期作为未知量一并解出。所谓重构，指对频域非线性量的时域等价重构：不再逐项推导非线性乘积产生的高阶谐波公式，而是把级数解变换到时域逐点计算非线性项，再变换回频域取其谐波系数，使超高阶次的计算不必依赖冗长的解析推导。与微分修正相比，该方法不依赖一条贴近目标轨道的初值沿族逐步延拓，而是直接在频域求解，因此能覆盖振幅范围更宽的 DRO 族，并避开近月点附近月球奇异点引起的病态。工程上，这类 DRO 族可以作为月面定位星座的候选轨道库，配合单值矩阵评估稳定性，为地月导航星座的选轨提供依据。

## 相关概念

- [控制正则化（Control Regularization）](/glossary/fundamentals/control-regularization/)
- Cholesky因子分解（Cholesky Factorization）
- [SPICE 星历工具包（Spacecraft Planet Instrument C-matrix Events）](/glossary/other/spice/)
- 抛物线轨道（Parabolic Orbit）
- [Lindstedt-Poincaré 方法（Lindstedt-Poincaré Method）](/glossary/fundamentals/lindstedt-poincare-method/)
- [两级微分修正（Two-Level Differential Correction）](/glossary/dynamics/numerical-methods/two-level-differential-correction/)
- [远距离逆行轨道（Distant Retrograde Orbit, DRO）](/glossary/orbits/distant-retrograde-orbit-dro/)
- [周期轨道族（Periodic Orbit Family）](/glossary/orbits/periodic-orbit-family/)

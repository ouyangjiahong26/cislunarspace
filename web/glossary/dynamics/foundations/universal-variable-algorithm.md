---
title: 通用变量算法（Universal Variable Algorithm）
description: 用通用变量与 Stumpff 函数统一描述三类圆锥曲线轨道推进与 Lambert 求解的算法。
keywords: Universal Variable Algorithm, 三体问题, 动力学分叉, 轨道力学, 通用变量算法
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 通用变量算法（Universal Variable Algorithm）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 通用变量算法详解 | 术语定义
  description: 用通用变量与 Stumpff 函数统一描述三类圆锥曲线轨道推进与 Lambert 求解的算法。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 通用变量算法详解 | 术语定义
  description: 用通用变量与 Stumpff 函数统一描述三类圆锥曲线轨道推进与 Lambert 求解的算法。
  image: /logo.png
permalink: /glossary/dynamics/foundations/universal-variable-algorithm/
---

## 定义

通用变量算法用一组不依赖轨道偏心率的变量描述开普勒运动，使椭圆、抛物线与双曲线轨道可以用同一组公式推进与求解。核心变量是通用变量 $\chi$，时间方程为 $\sqrt{\mu}\,\Delta t = \dfrac{\mathbf{r}_0\cdot\mathbf{v}_0}{\sqrt{\mu}}\chi^2 C(z) + (1-\alpha r_0)\chi^3 S(z) + r_0\chi$，其中 $z=\alpha\chi^2$，$\alpha=1/a$，$C$ 与 $S$ 是 Stumpff 函数，$z$ 的正负对应椭圆与双曲线，$z=0$ 对应抛物线 \cite{valladoFundamentalsAstrodynamicsApplications2022}。

## 物理机制与工程价值

经典开普勒求解器要按偏心率分支选用不同级数，通用变量形式避免了分支，迭代格式在三类轨道上都收敛，特别适合接近抛物线的转移，例如从近地轨道到月球的转移轨道偏心率接近 1。Lambert 问题的普适变量法把飞行时间写成 $\chi$ 的函数，用 Newton 迭代求解后再由 $\chi$ 反算两端速度。地月转移设计中先用通用变量法求脉冲解，再把 Lambert 弧作为微分修正的初值，修正到包含月球引力与太阳摄动的模型。算法的数值稳定性取决于 Stumpff 函数在 $z\approx0$ 附近的级数展开与迭代步长控制。

## 相关概念

- 最小范数解（Minimum Norm Solution）
- 刚体动力学（Rigid Body Dynamics）
- [变长设计空间（Variable-Size Design Space, VSDS）](/glossary/fundamentals/variable-size-design-space/)
- 分析梯度（Analytical Gradient）
- [Lambert问题（Lambert Problem）](/glossary/orbits/lambert-problem/)
- [数值方法与定轨（Numerical Methods and Orbit Determination）](/glossary/dynamics/numerical-methods/)
- [吻切轨道根数（Osculating Orbital Elements）](/glossary/fundamentals/osculating-orbital-elements/)

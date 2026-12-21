---
title: 数值积分（轨道）
description: 用数值积分逐步推进航天器运动方程得到离散时刻状态的过程，常用 Runge-Kutta 与 Gauss-Jackson 等方法。
keywords: 数值积分（轨道）, Numerical integration (orbit propagation), 轨道动力学, 轨道优化, 非线性动力学
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 数值积分（轨道）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 数值积分（轨道）详解 | 术语定义
  description: 用数值积分逐步推进航天器运动方程得到离散时刻状态的过程，常用 Runge-Kutta 与 Gauss-Jackson 等方法。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 数值积分（轨道）详解 | 术语定义
  description: 用数值积分逐步推进航天器运动方程得到离散时刻状态的过程，常用 Runge-Kutta 与 Gauss-Jackson 等方法。
  image: /logo.png
permalink: /glossary/dynamics/numerical-methods/numerical-integration-orbit-propagation/
---

## 定义

数值积分轨道推进是用数值方法求解航天器运动微分方程 $\ddot{\mathbf{r}}=\mathbf{a}(t,\mathbf{r},\dot{\mathbf{r}})$，从初始状态逐步得到离散时刻的位置与速度。常用方法分为单步法（Runge-Kutta 系列）与多步法（Adams-Bashforth-Moulton、Gauss-Jackson），以及为保持轨道几何性质设计的辛积分器 \cite{valladoFundamentalsAstrodynamicsApplications2022}。

## 物理机制与工程价值

方法选择取决于精度、速度与稳定性。单步法自启动、易变步长，适合受力复杂或事件频繁的段；多步法每步只需一次力计算，适合长时间、受力平稳的推进，但要先起步并在事件处重启；辛积分器在长时间推进中保持能量与轨道元素的长期误差不漂移，适合轨道演化研究。右端函数包括中心天体引力、非球形位场、第三体引力、太阳光压与大气阻力，计算量主要由位场阶数决定。误差控制用局部截断误差估计自适应步长，并 监测能量与角动量的漂移作为一致性检查。轨道推进是定轨、轨道设计与碰撞预警的共同基础。

## 相关概念

- 希尔球半径（Hill Sphere Radius）
- [伪谱凸优化（Pseudospectral Convex Optimization）](/glossary/dynamics/optimal-control/pseudospectral-convex-optimization/)
- [庞加莱映射表示（Poincaré Map Representation）](/glossary/dynamics/libration-point-orbits/poincare-section/)
- [最小范数靶点法（Minimum Norm Targeting）](/glossary/dynamics/numerical-methods/differential-correction/)
- [多步积分器](/glossary/dynamics/numerical-methods/adams-cowell-integrator/)
- [龙格-库塔法（Runge-Kutta Method）](/glossary/fundamentals/rk/)

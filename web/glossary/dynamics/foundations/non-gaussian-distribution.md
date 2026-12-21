---
title: 非高斯分布（Non-Gaussian Distribution）
description: 不确定性在大飞行时间、大初始散布下传播后呈现的非高斯概率分布，线性协方差近似失效。
keywords: 非高斯分布, Non-Gaussian Distribution, 动力学, 控制, 优化, 稳定性分析
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 非高斯分布（Non-Gaussian Distribution）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 非高斯分布（Non-Gaussian Distribution）详解 | 术语定义
  description: 不确定性在大飞行时间、大初始散布下传播后呈现的非高斯概率分布，线性协方差近似失效。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 非高斯分布（Non-Gaussian Distribution）详解 | 术语定义
  description: 不确定性在大飞行时间、大初始散布下传播后呈现的非高斯概率分布，线性协方差近似失效。
  image: /logo.png
permalink: /glossary/dynamics/foundations/non-gaussian-distribution/
---

## 定义

非高斯分布是概率密度不满足高斯形式的分布。在不确定 Lambert 问题中，当飞行时间长、初始位置与速度不确定性大时，终端状态的分布因非线性动力学作用而呈现弯曲、多峰或环状形态，线性协方差传播与高斯假设不再适用 \cite{duanAdaptivePolynomialChaos2025}。

## 物理机制与工程价值

非线性传播使初始高斯分布发生形变：在平动点附近鞍点结构把分布沿不稳定方向拉伸成香蕉形，在交会问题中大飞行时间使终端分布出现多个峰值。处理手段包括蒙特卡洛采样、无迹变换与多项式混沌展开。多项式混沌把随机变量表示为正交多项式的级数，通过 Galerkin 投影得到确定性的方程组，计算量低于蒙特卡洛，且能给出高阶统计量。自适应多项式混沌根据解的收敛情况调整阶数，适合地月转移这种长时间、强非线性的场景。工程上非高斯分析用于碰撞概率、交会安全走廊与捕获窗口的评估。

## 相关概念

- [雅可比积分（Jacobi Integral）](/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [科氏定理（Coriolis Theorem）](/glossary/dynamics/foundations/coriolis-theorem/)
- 速度函数（Velocity Function）
- [误差演化（Uncertainty Propagation）](/glossary/fundamentals/uncertainty-propagation/)
- [无迹卡尔曼滤波（Unscented Kalman Filter, UKF）](/glossary/fundamentals/ukf/)
- [Lambert问题（Lambert Problem）](/glossary/orbits/lambert-problem/)

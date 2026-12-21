---
title: 测量雅可比矩阵（Measurement Jacobian）
description: "描述测量量对系统状态局部敏感程度的矩阵，即测量函数对状态向量的偏导数。在可观测性Gramian P(x₀) = ∫₀ᵀ Φ'(t)H'(t)H(t)Φ(t)dt 中，H即测量雅可比，与基本矩阵解 Φ 共同决定Gramian的各元素。"
keywords: 测量雅可比矩阵, Measurement Jacobian, 轨道动力学, 轨道优化, 非线性动力学
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 测量雅可比矩阵（Measurement Jacobian）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 测量雅可比矩阵详解 | 术语定义
  description: "描述测量量对系统状态局部敏感程度的矩阵，即测量函数对状态向量的偏导数。在可观测性Gramian P(x₀) = ∫₀ᵀ Φ'(t)H'(t)H(t)Φ(t)dt 中，H即测量雅可比，与基本矩阵解 Φ 共同决定Gramian的各元素。"
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 测量雅可比矩阵详解 | 术语定义
  description: "描述测量量对系统状态局部敏感程度的矩阵，即测量函数对状态向量的偏导数。在可观测性Gramian P(x₀) = ∫₀ᵀ Φ'(t)H'(t)H(t)Φ(t)dt 中，H即测量雅可比，与基本矩阵解 Φ 共同决定Gramian的各元素。"
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/measurement-jacobian/
---

# 测量雅可比矩阵（Measurement Jacobian）

## 定义

测量雅可比矩阵是测量函数对状态向量的偏导数矩阵，描述测量量对系统状态局部变化的敏感程度。在可观测性 Gramian P(x₀) = ∫₀ᵀ Φ'(t)H'(t)H(t)Φ(t)dt 中，H 即测量雅可比，与基本矩阵解 Φ 共同决定 Gramian 的各元素 \cite{fowlerObservabilityMetricsSpacebased2023}。

## 物理机制与工程价值

Gramian 把一段时间内的测量信息累加到初始状态上：Φ 把 t 时刻的状态扰动映射回初始状态，H'H 给出该时刻测量对扰动的敏感度，所以 Gramian 的特征值刻画了哪些初始状态方向能被观测、哪些方向看不见。H 的形式取决于测量类型：角度测量只对状态的方向分量敏感，测距和测速只对径向分量敏感，把它们组合起来才能让 Gramian 满秩。在扩展卡尔曼滤波里，同一个 H 用于把状态协方差投影到测量空间，决定增益和更新量的大小。

地月空间的天基监视与编目中，观测器与目标的几何随时间缓慢变化，H 的秩和条件数沿轨迹变化很大，用 H 算出的 Gramian 奇异值因此被用作传感器布置、星座构型和跟踪弧段选择的指标，也用来判断一次机动是否可被检测 \cite{friedmanObservabilityEstimabilityAnalysis2020}。数值上 H 可由测量模型的解析偏导或有限差分得到，随状态一起通过变分方程传播。

## 相关概念

- 希尔球半径（Hill Sphere Radius）
- [伪谱凸优化（Pseudospectral Convex Optimization）](/glossary/dynamics/optimal-control/pseudospectral-convex-optimization/)
- [庞加莱映射表示（Poincaré Map Representation）](/glossary/dynamics/libration-point-orbits/poincare-section/)
- [最小范数靶点法（Minimum Norm Targeting）](/glossary/dynamics/numerical-methods/differential-correction/)
- [状态Jacobian矩阵（State Jacobian Matrix）](/glossary/dynamics/libration-point-orbits/state-jacobian-matrix/)
- [变分方程（Variational Equations）](/glossary/dynamics/numerical-methods/variational-equations/)

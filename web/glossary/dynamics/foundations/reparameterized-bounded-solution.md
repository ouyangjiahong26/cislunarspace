---
title: 再参数化有界解（Reparameterized bounded solution）
description: 将DRO上线性化相对运动有界解表示为三个振幅和两个初始相角的函数形式，实现参数化设计，便于编队轨道快速设计。
keywords: 轨道, 动力学, 控制, 稳定性
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 再参数化有界解（Reparameterized bounded solution）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 再参数化有界解详解 | 术语定义
  description: 将DRO上线性化相对运动有界解表示为三个振幅和两个初始相角的函数形式，实现参数化设计，便于编队轨道快速设计。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 再参数化有界解详解 | 术语定义
  description: 将DRO上线性化相对运动有界解表示为三个振幅和两个初始相角的函数形式，实现参数化设计，便于编队轨道快速设计。
  image: /logo.png
permalink: /glossary/dynamics/foundations/reparameterized-bounded-solution/
---

# 再参数化有界解（Reparameterized bounded solution）

## 定义

再参数化有界解是把 DRO 上线性化相对运动的有界解重新表示为三个振幅和两个初始相角的函数形式，实现参数化设计，便于编队轨道的快速设计 \cite{yangCloseRelativeMotion2023}。

## 物理机制与工程价值

DRO 由数值方法得到，其上的近距离相对运动没有现成的解析解，这限制了相对轨迹的设计。沿 DRO 建立线性化相对动力学后，利用 Floquet 理论可以得到通解，并按解中周期成分的不同把它们分成若干模态。每个模态经过再参数化，用三个振幅和两个初始相角代替原来的积分常数，振幅决定相对轨迹在各方向上的尺度，相角决定相对轨迹相对 DRO 的相位。各模态的解写成统一表达式，周期成分展开为截断的 Fourier 级数，于是得到 DRO 上有界相对运动的解析表达。

有了解析解，编队几何可以用几个参数直接扫掠，不用逐次数值积分。分析表明自然周期模态始终位于目标航天器的一侧，适合作为交会对接的停泊轨道，拟周期模态则给出围绕目标的各类绕飞构型。参数化形式还方便作为非线性模型中微分修正的初值，把线性解过渡到真实 DRO 上的相对轨迹。在 DRO 编队的相对定轨和构型保持中，它提供了可预报的相对几何，用来安排星间测量和机动计划。

## 相关概念

- [L4（L4）](/glossary/dynamics/foundations/l4/)
- 轨道内分量（In-Plane）
- Hill方程（Hill's Equations）
- [雅可比能量（Jacobi Energy）](/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [自然绕飞（Natural surrounding fly）](/glossary/dynamics/foundations/natural-surrounding-fly/)
- [远距离逆行轨道（Distant Retrograde Orbit, DRO）](/glossary/orbits/distant-retrograde-orbit-dro/)
- [单值矩阵与Floquet稳定性分析（Monodromy Matrix and Floquet Stability Analysis）](/glossary/dynamics/libration-point-orbits/monodromy-matrix/)

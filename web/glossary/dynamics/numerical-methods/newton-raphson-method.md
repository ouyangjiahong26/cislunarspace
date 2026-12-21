---
title: 牛顿拉夫森法（Newton-Raphson Method）
description: 对非线性方程组线性化后迭代求解的牛顿法，是微分修正与多脉冲参数优化的核心迭代格式。
keywords: 牛顿拉夫森法, Newton-Raphson Method, , 轨道动力学, 流形, 转移轨道, 优化
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 牛顿拉夫森法（Newton-Raphson Method）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 牛顿拉夫森法详解 | 术语定义
  description: 对非线性方程组线性化后迭代求解的牛顿法，是微分修正与多脉冲参数优化的核心迭代格式。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 牛顿拉夫森法详解 | 术语定义
  description: 对非线性方程组线性化后迭代求解的牛顿法，是微分修正与多脉冲参数优化的核心迭代格式。
  image: /logo.png
permalink: /glossary/dynamics/numerical-methods/newton-raphson-method/
---

## 定义

牛顿拉夫森法是求解非线性方程组 $\mathbf{F}(\mathbf{x})=\mathbf{0}$ 的迭代方法：在当前近似 $\mathbf{x}_k$ 处把 $\mathbf{F}$ 线性化为 $\mathbf{F}(\mathbf{x}_k)+\mathbf{J}(\mathbf{x}_k)(\mathbf{x}-\mathbf{x}_k)$，令其为零解出 $\mathbf{x}_{k+1}=\mathbf{x}_k-\mathbf{J}^{-1}(\mathbf{x}_k)\mathbf{F}(\mathbf{x}_k)$，重复直到残差小于容差。在轨道设计中它用于多脉冲机动的参数优化，约束是远地点高度、轨道倾角等终端条件，通过反复线性化与修正使转移轨道满足约束 \cite{kikuchiComparisonTransferTrajectory2024}。

## 物理机制与工程价值

牛顿法在解附近二次收敛，但需要好的初值与可逆的雅可比。雅可比由状态转移矩阵或有限差分给出；病态时用伪逆或阻尼牛顿法。多脉冲设计中自由变量是脉冲大小与方向，约束是终端轨道元素，残差对脉冲的偏导数通过变分方程计算。每次迭代的成本主要是积分与线性求解，维度不高，因此几十次迭代即可收敛。工程上它是微分修正、Lambert 求解与配点法内层求解的共同内核。

## 相关概念

- [Weak Stability Boundary](/glossary/dynamics/libration-point-orbits/wsb/)
- [Earth-Moon Manifold](/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [微分修正与打靶法](/glossary/dynamics/numerical-methods/differential-correction/)
- [伪逆牛顿更新（Pseudo-inverse Newton Update）](/glossary/dynamics/numerical-methods/pseudo-inverse-newton-update/)
- [状态转移矩阵](/glossary/fundamentals/stm/)

---
title: 球面摆（Spherical Pendulum）
description: 质点被约束在球面上摆动的可积哈密顿系统，是研究不变环面与混沌的入门模型。
keywords: 球面摆, Spherical Pendulum, 轨道动力学, 多体问题, 摄动
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 球面摆（Spherical Pendulum）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 球面摆详解 | 术语定义
  description: 质点被约束在球面上摆动的可积哈密顿系统，是研究不变环面与混沌的入门模型。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 球面摆详解 | 术语定义
  description: 质点被约束在球面上摆动的可积哈密顿系统，是研究不变环面与混沌的入门模型。
  image: /logo.png
permalink: /glossary/dynamics/foundations/spherical-pendulum/
---

## 定义

球面摆是质量为 $m$ 的质点在重力场中被无质量刚性杆约束在半径为 $l$ 的球面上运动的系统。它有两个自由度，哈密顿量为 $H=\dfrac{p_{\theta}^2}{2ml^2}+\dfrac{p_{\phi}^2}{2ml^2\sin^2\theta}-mgl\cos\theta$，绕竖直轴的角动量 $p_{\phi}$ 守恒，因此可积，运动在二维环面上准周期演化 \cite{meyerIntroductionHamiltonianDynamical2017}。

## 物理机制与工程价值

球面摆是二自由度可积系统的范例：固定能量与角动量后，轨道限制在二维不变环面上，相空间由环面分层填充。加入微扰后，KAM 定理保证多数环面存活，共振环面破裂为岛屿与混沌层，这使球面摆成为讲授不变环面、共振与混沌的标准模型。平面摆是它在 $p_{\phi}=0$ 时的退化情形。在天体力学中，它的角变量结构与限制性三体问题在平动点附近的中心方向类似，因此常用来解释 Lissajous 轨道的准周期性。

## 相关概念

- 月球飞越法（Lunar Fly-by Method）
- 可达集（Reachability Set）
- 最大能量逃逸轨迹（Maximum-Energy Escape Trajectory）
- [拉普拉斯方法（Laplace Method）](/glossary/dynamics/foundations/laplace-method/)
- [阿诺德环面（Arnold Tori）](/glossary/dynamics/libration-point-orbits/arnold-tori/)
- [克比方法（Kozai Method）](/glossary/dynamics/foundations/kozai-method/)
- [保守系统（Conservative System）](/glossary/dynamics/foundations/conservative-system/)

---
title: 积分不变量（Integral Invariant）
description: 哈密顿系统中相空间体积在时间演化下保持不变的特性，是刘维尔定理的体现。
keywords: 积分不变量, Integral Invariant, 轨道动力学, 三体问题, 平动点
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 积分不变量（Integral Invariant）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 积分不变量详解 | 术语定义
  description: 哈密顿系统中相空间体积在时间演化下保持不变的特性，是刘维尔定理的体现。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 积分不变量详解 | 术语定义
  description: 哈密顿系统中相空间体积在时间演化下保持不变的特性，是刘维尔定理的体现。
  image: /logo.png
permalink: /glossary/dynamics/numerical-methods/integral-invariant/
related:
  - ref: dynamics/foundations/geometric-configuration-invariant
    relation: related
---

# 积分不变量（Integral Invariant）

## 定义

积分不变量是沿相流保持不变的积分量。对哈密顿系统而言，相空间体积在时间演化下保持不变，这是刘维尔定理的体现，也是庞加莱绝对积分不变量的内容 \cite{marchalThreebodyProblem1990}。

## 物理机制与工程价值

哈密顿相流是无散度的，相空间中一团初始状态在演化中会被拉伸、折叠，但体积不变，因此某个方向上的收缩必然伴随其他方向上的膨胀。在平动点附近，稳定方向的收缩与不稳定方向的膨胀正是通过这一约束联系起来的，轨道误差不会整体缩小，只能被重新分配。在固定能量的庞加莱截面上，这一性质表现为返回映射保面积：截面上岛链与混沌区的总面积在映射迭代中守恒，这是 KAM 环面、共振岛与混沌区长期统计分析的几何基础。

工程上，它约束不确定性传播的结果：用蒙特卡洛或粒子云方法传播误差时，概率密度沿轨线守恒，动力学本身不能把一团误差压缩，只能靠机动来修正。数值上则要求长期积分使用保辛的积分器，否则截面上岛与混沌区的结构会随积分时间变形 \cite{frauenfelderSymplecticMethodsNumerical2023}。地月空间停泊轨道的长期寿命估计和平动点附近相空间结构的分类，都以这一守恒性质为前提。

## 相关概念

- 多段轨迹设计（Multiple Segment Trajectory Design）
- [零速度面（Zero-Velocity Surface）](/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)
- [零向量（Null Vector）](/glossary/dynamics/foundations/null-vector/)
- [圆形限制性三体问题（Circular Restricted Three-Body Problem）](/glossary/dynamics/libration-point-orbits/cr3bp/)
- [几何构型不变量（Geometric Configuration Invariant）](/glossary/dynamics/foundations/geometric-configuration-invariant/)
- [哈密顿函数（Hamiltonian）](/glossary/dynamics/foundations/hamiltonian/)
- [庞加莱截面（Poincaré Section / Surface of Section）](/glossary/dynamics/libration-point-orbits/poincare-section/)
- [KAM理论与长期稳定性（KAM Theory and Long-Term Stability）](/glossary/dynamics/libration-point-orbits/kam-theory/)
- [数值积分（轨道）](/glossary/dynamics/numerical-methods/numerical-integration-orbit-propagation/)

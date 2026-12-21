---
title: 迭代制导（Iterative Guidance）
description: 在飞行中反复求解两点边值问题并更新剩余飞行时间与推力方向的闭环制导方法。
keywords: 迭代制导, Iterative Guidance, 导航, 制导, 定轨
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 迭代制导（Iterative Guidance）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 迭代制导详解 | 术语定义
  description: 在飞行中反复求解两点边值问题并更新剩余飞行时间与推力方向的闭环制导方法。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 迭代制导详解 | 术语定义
  description: 在飞行中反复求解两点边值问题并更新剩余飞行时间与推力方向的闭环制导方法。
  image: /logo.png
permalink: /glossary/navigation/iterative-guidance/
---

## 定义

迭代制导是一种闭环制导方法。制导周期内，根据当前实测状态与目标终端条件重新求解一个两点边值问题，更新剩余飞行时间与推力方向随时间的剖面，下一周期按新解施加推力。每一步都把当前状态当作新的起点，所以推力偏差、风与模型误差不会累积。线性切线制导与摄动制导是它的两种常见实现，前者在小偏差假设下迭代求出推力方向的切线修正，后者在标称最优控制解附近对协态变量做线性修正 \cite{ZhangHongBoHangTianQiGuiDaoLiXueLiLunYuFangFa2015}。

## 物理机制与工程价值

迭代制导把最优控制问题化为一系列小规模边值问题，计算量适合星上实时执行，在月面动力上升、入轨制动与低推力转移中广泛使用。它的精度取决于两点假设：当前状态估计准确，以及每周期内动力学可以线性化。在平动点附近，鞍点结构使小偏差按指数放大，制导周期要相应缩短。与开环制导相比，迭代制导允许更大的起飞质量偏差与推力偏差，减少飞行中的修正机动次数。

## 相关概念

- 定点着陆（Pinpoint Landing）
- GNSS超快星历（GNSS Ultra-rapid ephemerides）
- 自由空间传播损耗（Free Space Propagation Loss）
- 月球导航卫星系统B（LNSS-B）
- [基准轨道（Baseline Trajectory）](/glossary/orbits/baseline-trajectory/)
- [最优控制与轨迹优化](/glossary/dynamics/optimal-control/)
- [标称转移（Nominal Transfer）](/glossary/orbits/nominal-transfer/)

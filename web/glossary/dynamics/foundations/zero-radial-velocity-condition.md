---
title: 零径向速度条件（Zero Radial Velocity Condition）
description: 轨迹与庞加莱截面交点处满足dr/dt = 0的条件，是弱稳定边界点位于稳定流形上的几何特征之一。
keywords: 零径向速度条件, Zero Radial Velocity Condition, 轨道动力学, 多体问题, 摄动
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 零径向速度条件（Zero Radial Velocity Condition）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 零径向速度条件详解 | 术语定义
  description: 轨迹与庞加莱截面交点处满足dr/dt = 0的条件，是弱稳定边界点位于稳定流形上的几何特征之一。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 零径向速度条件详解 | 术语定义
  description: 轨迹与庞加莱截面交点处满足dr/dt = 0的条件，是弱稳定边界点位于稳定流形上的几何特征之一。
  image: /logo.png
permalink: /glossary/dynamics/foundations/zero-radial-velocity-condition/
---

# 零径向速度条件（Zero Radial Velocity Condition）

## 定义

零径向速度条件指轨迹与庞加莱截面相交时相对主天体的径向速度为零，速度方向与径向垂直。在弱稳定边界的构造中，这条条件用来在月心截面上选取出发状态，是边界点位于稳定流形上的几何特征之一 \cite{belbrunoWeakStabilityBoundary2010}。

## 物理机制与工程价值

弱稳定边界的算法从月球附近一圈截面上的点出发，给每个点一个与径向垂直的初速度，再逐步增大速度大小。速度较小时航天器在月球附近绕行保持稳定，速度超过某个临界值后运动由稳定变为不稳定，可能逃逸或撞向月球，临界值就是该点的弱稳定边界速度。零径向速度条件把初速度限制在切向，初态只随速度大小变化，边界搜索由二维降为一维。这些边界点对应的轨道在截面处半径取极值，Belbruno 证明这些边界点位于稳定流形上，零径向速度条件是流形在截面上留下的几何特征。

在低能转移设计中，航天器到达月球附近时径向速度接近零意味着它在月球附近转向、相对速度小，是弹道捕获的目标状态。把零径向速度条件与庞加莱截面结合，截面上只需记录位置和切向速度大小两个量就能描述一条转移。限制是在四体模型与星历模型下，这条条件不再是严格的稳定边界判据，稳定与否要靠数值积分逐点判定。

## 相关概念

- [弱稳定边界转移轨道](/glossary/orbits/weak-stability-boundary-transfer-trajectory/)
- [弹道捕获（Ballistic Capture）](/glossary/dynamics/foundations/ballistic-capture/)
- [弱捕获（Weak Capture）](/glossary/dynamics/foundations/weak-capture/)
- [庞加莱截面（Poincaré Section / Surface of Section）](/glossary/dynamics/libration-point-orbits/poincare-section/)
- [近月点数据库（Perilune Database）](/glossary/dynamics/foundations/perilune-database/)
- [拉普拉斯方法（Laplace Method）](/glossary/dynamics/foundations/laplace-method/)

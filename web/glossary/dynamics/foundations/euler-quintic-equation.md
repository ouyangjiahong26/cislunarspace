---
title: 欧拉五次方程（Euler Quintic Equation）
description: 用于确定圆型限制性三体问题中共线平动点距离参数γ的五次代数方程。
keywords: 欧拉五次方程, Euler Quintic Equation, 轨道动力学, 三体问题, 平动点
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 欧拉五次方程（Euler Quintic Equation）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 欧拉五次方程详解 | 术语定义
  description: 用于确定圆型限制性三体问题中共线平动点距离参数γ的五次代数方程。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 欧拉五次方程详解 | 术语定义
  description: 用于确定圆型限制性三体问题中共线平动点距离参数γ的五次代数方程。
  image: /logo.png
permalink: /glossary/dynamics/foundations/euler-quintic-equation/
---

# 欧拉五次方程（Euler Quintic Equation）

## 定义

欧拉五次方程是圆型限制性三体问题中用来确定共线平动点距离参数 γ 的五次代数方程 \cite{gomezDynamicsMissionDesign2001f}。

## 物理机制与工程价值

共线平动点 L1、L2、L3 位于两个主天体的连线上，在那里两大天体的引力与旋转坐标系中的离心力彼此平衡。令 γ 为平动点到较近主天体的距离与主天体间距之比，把平衡条件按 γ 整理，得到一个五次多项式，它含有 γ 的一次到五次项和常数项 μ，四次项和三次项的系数分别含 3-μ 和 3-2μ，正负号随所论的平动点而变，μ 是小天体质量与总质量之比。五次方程没有一般的求根公式，实根要用牛顿迭代求数值解，μ 很小时 L1 与 L2 的根接近 μ 与三之比的三次方根，可以作为迭代初值。

γ 确定后共线平动点的位置随之确定，Hill 区域在平动点处的颈部宽度、按 γ 缩放的局部坐标以及晕轨道和 Lyapunov 轨道到月球的距离都以它为基准。解析展开的坐标缩放和渐近解都建立在 γ 上，因此它是平动点轨道理论里最先要算的一个量。

## 相关概念

- 多段轨迹设计（Multiple Segment Trajectory Design）
- [零速度面（Zero-Velocity Surface）](/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)
- [零向量（Null Vector）](/glossary/dynamics/foundations/null-vector/)
- [圆形限制性三体问题（Circular Restricted Three-Body Problem）](/glossary/dynamics/libration-point-orbits/cr3bp/)
- [共线平动点（Collinear Libration Points）](/glossary/dynamics/libration-point-orbits/collinear-libration-points/)
- [Hill 区域与 Hill 问题（Hill's Region & Hill Problem）](/glossary/dynamics/libration-point-orbits/hill-region-and-hill-problem/)

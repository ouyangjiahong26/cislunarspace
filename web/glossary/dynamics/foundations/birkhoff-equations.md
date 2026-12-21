---
title: Birkhoff方程（Birkhoff Equations）
description: 圆型限制性三体问题的等价运动方程组，将状态变量从 (x, y, vx, vy) 约化为 (x, y, γ)，其中 γ 是速度矢量与 x 轴的夹角。通过雅可比积分将速度大小表示为位置的函数，方程组不含显式速度分量，从而将等能面上的四维相空间降至三维，便于几何可视化。
keywords: Birkhoff方程, Birkhoff Equations, 动力学, 最优控制, 轨迹优化
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Birkhoff方程（Birkhoff Equations）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: Birkhoff方程详解 | 术语定义
  description: 圆型限制性三体问题的等价运动方程组，将状态变量从 (x, y, vx, vy) 约化为 (x, y, γ)，其中 γ 是速度矢量与 x 轴的夹角。通过雅可比积分将速度大小表示为位置的函数，方程组不含显式速度分量，从而将等能面上的四维相空间降至三维，便于几何可视化。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Birkhoff方程详解 | 术语定义
  description: 圆型限制性三体问题的等价运动方程组，将状态变量从 (x, y, vx, vy) 约化为 (x, y, γ)，其中 γ 是速度矢量与 x 轴的夹角。通过雅可比积分将速度大小表示为位置的函数，方程组不含显式速度分量，从而将等能面上的四维相空间降至三维，便于几何可视化。
  image: /logo.png
permalink: /glossary/dynamics/foundations/birkhoff-equations/
---

# Birkhoff方程（Birkhoff Equations）

## 定义

Birkhoff 方程是圆型限制性三体问题的一组等价运动方程，把状态变量从位置和速度四个分量约化为 x、y 和航迹角 γ 三个量，γ 是速度矢量与 x 轴的夹角。通过雅可比积分把速度大小表示为位置的函数，方程组不含显式速度分量，等能面上的四维相空间因此降到三维，便于几何可视化 \cite{pontaniPolyhedralRepresentationInvariant2016,giancottiLunarCaptureTrajectories2012}。

## 物理机制与工程价值

平面圆型限制性三体问题里状态有四个分量，雅可比常数等于两倍有效势减去速度平方，给定能量后速度大小只由位置决定。把速度分量写成速度大小与 γ 的余弦和正弦的乘积，再代入运动方程，就得到关于 x、y 和 γ 的三个一阶方程。γ 的变化率由有效势的梯度和速度方向共同决定，它正是轨迹在物理平面上的切线倾角，因此 Birkhoff 方程把运动刻画成一张带有斜率场的平面图。

两倍有效势减去雅可比常数小于零的位置是禁行区，轨迹不能进入。在共线平动点附近，方程的奇点结构与不变流形的管道对应，穿越、渐近与反弹三类轨迹在 x、y、γ 空间中占据不同区域，可以用流形管道区分 \cite{giancottiLunarCaptureTrajectories2012}。地月低能转移的研究里，这一表示与圆柱同构映射和多面体表示配合，用来识别月球捕获轨道、同宿连接以及流形管道的几何特征。

## 相关概念

- 三体问题（Three-Body Problem）
- 最优控制（Optimal Control）
- 轨迹优化（Trajectory Optimization）
- [雅可比积分（Jacobi Integral / Jacobi Constant）](/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [航迹角γ（Flight-Path Angle）](/glossary/dynamics/foundations/flight-path-angle/)
- [多面体表示（Polyhedral Representation）](/glossary/dynamics/foundations/polyhedral-representation/)
- [圆柱同构映射（Cylindrical Isomorphic Mapping）](/glossary/dynamics/foundations/cylindrical-isomorphic-mapping/)

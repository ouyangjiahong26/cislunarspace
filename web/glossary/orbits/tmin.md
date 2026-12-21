---
title: 最小推力轨道（Minimum-Thrust Trajectory）
description: 给定角距离和边界条件下，使推力值最小化的轨道。用于验证解的存在性并修正地心和月心段的角距离分配。
keywords: 最小推力轨道, Minimum-Thrust Trajectory, T_min, 地月空间, cislunar
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 最小推力轨道（Minimum-Thrust Trajectory）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 最小推力轨道详解 | 术语定义
  description: 给定角距离和边界条件下，使推力值最小化的轨道。用于验证解的存在性并修正地心和月心段的角距离分配。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 最小推力轨道详解 | 术语定义
  description: 给定角距离和边界条件下，使推力值最小化的轨道。用于验证解的存在性并修正地心和月心段的角距离分配。
  image: /logo.png
permalink: /glossary/orbits/tmin/
---

# 最小推力轨道（Minimum-Thrust Trajectory）

## 定义

最小推力轨道是在给定边界条件与地心段、月心段角距离分配下，使推力幅值取最小值的低推力轨迹。它用来判断解是否存在，并反过来修正地心段与月心段之间的角距离分配 \cite{yoonMinimumfuelLowthrustTrajectories2023}。

## 物理机制与工程价值

低推力地月转移常在约定的拼接边界（如月球影响球或 L1 附近的颈状通道）分成地心段与月心段，每段各自满足圆轨道或给定的端点条件，航天器在段内飞过的角度就是角距离。推力幅值给定时，角距离越大，用于改变能量的时间越长，但飞行时间也越长。角距离太小则推力来不及把轨道抬到目标，方程无解。于是对每一组分配都存在一个临界的推力幅值，低于它问题无解，这个临界值就是最小推力。

求解时把推力幅值当作未知量、飞行时间固定，用打靶或直接法解单参数问题，比直接做燃料优化容易收敛。得到的最小推力随分配的变化曲线，一方面给出可行域，另一方面其最小值指出应当把角距离更多分给哪一段，作为后续燃料优化的起点。

## 相关概念

- 利差点轨道（Libration Point Orbit）
- 状态转移矩阵（State Transition Matrix）
- 六自由度（Six-Degree-of-Freedom）
- [高斯伪谱法（Gauss Pseudospectral Method）](/glossary/dynamics/optimal-control/pseudospectral-method/)
- [低推力轨迹（Low-Thrust Trajectory）](/glossary/orbits/low-thrust-trajectory/)
- [地心段（Geocentric Segment）](/glossary/orbits/geocentric-segment/)
- [月心段（Selenocentric Segment）](/glossary/orbits/selenocentric-segment/)
- [推力幅值延拓法（Thrust-Magnitude Continuation）](/glossary/orbits/thrust-magnitude-continuation/)

---
title: 单次打靶微分修正器（Single-shooting Differential Corrector）
description: 通过调整初始速度使轨迹在指定平面内垂直相交来生成周期轨道的打靶法，常用于在全星历模型中生成准周期DRO轨道。
keywords: 单次打靶微分修正器, Single-shooting Differential Corrector, SSDC, 轨道, 转移, 周期轨道
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 单次打靶微分修正器（Single-shooting Differential Corrector）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 单次打靶微分修正器详解 | 术语定义
  description: 通过调整初始速度使轨迹在指定平面内垂直相交来生成周期轨道的打靶法，常用于在全星历模型中生成准周期DRO轨道。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 单次打靶微分修正器详解 | 术语定义
  description: 通过调整初始速度使轨迹在指定平面内垂直相交来生成周期轨道的打靶法，常用于在全星历模型中生成准周期DRO轨道。
  image: /logo.png
permalink: /glossary/orbits/ssdc/
---

# 单次打靶微分修正器（Single-shooting Differential Corrector）

## 定义

单次打靶微分修正器是一种生成周期轨道的打靶方法：猜测一个初态，积分半个周期或一个周期后，用状态转移矩阵修正初始速度，使轨迹在指定平面内垂直相交。它常用于在全星历模型中生成拟周期 DRO 轨道 \cite{wangJointNavigationPerformance2019}。

## 物理机制与工程价值

圆型限制性三体问题里关于 x 轴对称的周期轨道在穿越 x 轴时速度垂直于该轴，于是只需从 x 轴上一点、取径向速度为零出发，积分到下一次穿越，要求横向速度分量也为零。这个约束的残差对初始速度的偏导数由状态转移矩阵给出，牛顿迭代几次即可收敛。全星历模型没有这种对称性，但 DRO 稳定，一个周期内的偏差不会放大，所以可以放宽为只要求轨迹在某个参考平面内垂直相交，比如历元时刻的地月连线平面，修正后得到一条几何上每圈重复、严格说不闭合的拟周期 DRO。

单次打靶实现简单、计算快，适合批量生成 DRO 族作为导航星座与转移的目标轨道。对不稳定轨道则应改用多重打靶，以免积分跨度内的指数发散吃掉修正精度。

## 相关概念

- 月球自由返回轨道（Lunar Free-Return Orbit, LFO）
- [弱稳定边界弹道转移（Weak Stability Boundary-like Ballistic Transfer, WSB-like）](/glossary/orbits/weak-stability-boundary-transfer-trajectory/)
- [平面月球轨道（Planar Lunar Orbit）](/glossary/orbits/moon-centered-orbit/)
- [低推力轨道转移（Low-thrust Orbit Transfer）](/glossary/orbits/low-thrust-orbit-transfer/)
- [直接打靶（Direct Shooting）](/glossary/dynamics/optimal-control/direct-shooting/)
- [微分修正与打靶法](/glossary/dynamics/numerical-methods/differential-correction/)
- [多重打靶法（Multiple Shooting Method）](/glossary/orbits/multiple-shooting/)
- [正交穿平面条件（Orthogonal Plane-Crossing Condition）](/glossary/orbits/orthogonal-plane-crossing-condition/)
- [拟周期远距离逆行轨道（Quasi-Periodic Distant Retrograde Orbit, QPDRO）](/glossary/orbits/quasi-periodic-dro/)
- [远距离逆行轨道（Distant Retrograde Orbit, DRO）](/glossary/orbits/distant-retrograde-orbit-dro/)

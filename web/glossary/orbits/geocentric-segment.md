---
title: 地心段（Geocentric Segment）
description: 地月转移轨道中从地球轨道出发、在约定的拼接边界处与月心段衔接的地心动力学飞行段。
keywords: 地心段, Geocentric Segment, 转移轨道, 周期轨道, 晕轨道
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 地心段（Geocentric Segment）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 地心段详解 | 术语定义
  description: 地月转移轨道中从地球轨道出发、在约定的拼接边界处与月心段衔接的地心动力学飞行段。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 地心段详解 | 术语定义
  description: 地月转移轨道中从地球轨道出发、在约定的拼接边界处与月心段衔接的地心动力学飞行段。
  image: /logo.png
permalink: /glossary/orbits/geocentric-segment/
related:
  - ref: orbits/earth-moon-transfer-orbit
    relation: related
---

# 地心段（Geocentric Segment）

## 定义

地心段是地月转移轨道中从地球轨道出发、以地球引力为主、在约定的拼接边界处与月心段衔接的飞行段 \cite{yoonMinimumfuelLowthrustTrajectories2023}。

## 物理机制与工程价值

地心段内的运动可以用以地球为中心的二体模型或受摄二体模型近似，推力弧段与滑行弧段交替。低推力转移在这一段用许多圈螺旋逐步抬升远地点，直到远地点接近 L1。月球影响球或 L1 附近的颈状通道是常用的分界：地心段的终端状态和质量就是月心段的初始条件，两段在拼接处的状态必须连续，做协方差分析时协方差也要一并传递 \cite{yoonMinimumfuelLowthrustTrajectories2023}。

分段的价值在于把一个长时域、多圈的最优控制问题拆成两个较短的问题：地心段在二体近似下有解析或半解析的代价估计，月心段在三体模型下求解，两段各自优化后再联合修正。限制是 L1 附近地球与月球引力相当，二体近似失效，拼接点附近必须用三体或星历模型。分界点的选择影响两段的收敛性与整体最优性，所以分段点通常作为设计变量参与优化。

## 相关概念

- [低能月球转移轨道（Low-Energy Lunar Transfer）](/glossary/orbits/low-energy-transfer/)
- [内外侧转移（Inner and Outer Transfer）](/glossary/orbits/low-energy-transfer/)
- [地月转移轨道（Earth-Moon Transfer Orbit）](/glossary/orbits/earth-moon-transfer-orbit/)
- 调相轨迹（Phasing Trajectory）
- 近火卫点距离（Periapsis Distance）
- [月心段（Selenocentric Segment）](/glossary/orbits/selenocentric-segment/)
- [低推力轨迹（Low-Thrust Trajectory）](/glossary/orbits/low-thrust-trajectory/)

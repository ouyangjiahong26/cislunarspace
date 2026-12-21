---
title: 能量最优螺旋（Energy-Optimal Spiral）
description: 从地球静止转移轨道（GTO）远地点出发的螺旋轨道，推力方向与速度矢量对齐以最大化自然哈密顿量随时间的增长率。
keywords: 能量最优螺旋, Energy-Optimal Spiral, 转移轨道, 周期轨道, 晕轨道
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 能量最优螺旋（Energy-Optimal Spiral）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 能量最优螺旋详解 | 术语定义
  description: 从地球静止转移轨道（GTO）远地点出发的螺旋轨道，推力方向与速度矢量对齐以最大化自然哈密顿量随时间的增长率。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 能量最优螺旋详解 | 术语定义
  description: 从地球静止转移轨道（GTO）远地点出发的螺旋轨道，推力方向与速度矢量对齐以最大化自然哈密顿量随时间的增长率。
  image: /logo.png
permalink: /glossary/orbits/energy-optimal-spiral/
---

# 能量最优螺旋（Energy-Optimal Spiral）

## 定义

能量最优螺旋是从地球静止转移轨道远地点出发的低推力螺旋轨道，推力方向与速度矢量对齐，以使自然哈密顿量随时间的增长率最大 \cite{coxTransitCapturePlanar2021}。

## 物理机制与工程价值

在圆型限制性三体问题中，不含显式时间的哈密顿量沿无推力轨道守恒，有推力时它随时间的变化率等于推力加速度与速度的点乘。要让轨道能量增长最快，推力方向应沿速度方向。切向推力使半长轴单调增大而偏心率变化有限，轨迹在惯性系中表现为从远地点开始逐圈向外扩展的螺旋，直到能量足以进入目标流形或脱离地球引力 \cite{coxTransitCapturePlanar2021}。

与基于最优控制的低推力转移相比，切向推力策略不需求解两点边值问题，只需沿轨道积分并随时更新推力方向，适合作为初始猜测或工程近似。Edelbaum 型方法把推力方向由主矢量给定，能量变化同样由推力与速度的点乘决定 \cite{kechichianReformulationEdelbaumsLowthrust1997}。Cox 等把这种螺旋与平动点不变流形拼接，先用低推力把航天器送入流形，再沿流形自然转移与捕获，从而把低推力弧段限制在地球附近。

## 相关概念

- [低能月球转移轨道（Low-Energy Lunar Transfer）](/glossary/orbits/low-energy-transfer/)
- [内外侧转移（Inner and Outer Transfer）](/glossary/orbits/low-energy-transfer/)
- 调相轨迹（Phasing Trajectory）
- [逃逸螺旋（Earth-Escape Spiral）](/glossary/orbits/earth-escape-spiral/)
- [低推力轨迹（Low-Thrust Trajectory）](/glossary/orbits/low-thrust-trajectory/)
- [超地球同步转移轨道（Super-Geostationary Transfer Orbit, sGTO）](/glossary/orbits/sgto/)

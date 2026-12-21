---
title: 到达偏转角（Arrival Deflection Angle）
description: 到达远距离逆行轨道时的脉冲速度矢量与 DRO 当地速度矢量的夹角，逆时针为正。
keywords: 到达偏转角, Arrival Deflection Angle, 轨道动力学, 多体问题, 摄动
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 到达偏转角（Arrival Deflection Angle）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 到达偏转角详解 | 术语定义
  description: 到达远距离逆行轨道时的脉冲速度矢量与 DRO 当地速度矢量的夹角，逆时针为正。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 到达偏转角详解 | 术语定义
  description: 到达远距离逆行轨道时的脉冲速度矢量与 DRO 当地速度矢量的夹角，逆时针为正。
  image: /logo.png
permalink: /glossary/dynamics/relative-guidance-control/arrival-deflection-angle/
---

## 定义

到达偏转角是航天器到达远距离逆行轨道并施加插入脉冲时，脉冲速度矢量相对于 DRO 当地速度矢量的夹角，逆时针为正、顺时针为负。它刻画插入机动需要把速度矢量转动多少才能与目标轨道相切，是 DRO 捕获分析的几何参数 \cite{wangMechanismAnalysisDRO2025}。

## 物理机制与工程价值

偏转角与插入速度增量、到达端相对速度一起决定捕获代价。偏转角接近零表示到达速度已与 DRO 相切，只需径向修正；偏转角接近 $\pi$ 表示需要反向，速度增量约等于速度大小的两倍。在投影面匹配方法中，不同捕获轨迹族的偏转角分布形成可行区，设计时在可行区内选偏转角小且插入脉冲小的点。到达偏转角也与太阳相位与转移类型有关，低能转移借助流形到达时偏转角通常较小，直接转移则较大。

## 相关概念

- 月球飞越法（Lunar Fly-by Method）
- 可达集（Reachability Set）
- 最大能量逃逸轨迹（Maximum-Energy Escape Trajectory）
- [拉普拉斯方法（Laplace Method）](/glossary/dynamics/foundations/laplace-method/)
- [月球DRO插入速度增量（Lunar DRO Insertion Delta-V）](/glossary/orbits/v/)
- [远距离逆行轨道（Distant Retrograde Orbit, DRO）](/glossary/orbits/distant-retrograde-orbit-dro/)
- [DRO捕获投影面（DRO Capture Projection Surface）](/glossary/observation/dro-capture-projection-surface/)

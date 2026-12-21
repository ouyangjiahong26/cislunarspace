---
title: 分段环转移（Phasing Loop Transfer）
description: 把地月转移分成多次小推力点火并在环地轨道上绕行若干圈的转移策略，用于降低单次点火的引力损失。
keywords: 分段环转移, Phasing Loop Transfer, 轨道, 周期轨道, 转移
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 分段环转移（Phasing Loop Transfer）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 分段环转移详解 | 术语定义
  description: 把地月转移分成多次小推力点火并在环地轨道上绕行若干圈的转移策略，用于降低单次点火的引力损失。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 分段环转移详解 | 术语定义
  description: 把地月转移分成多次小推力点火并在环地轨道上绕行若干圈的转移策略，用于降低单次点火的引力损失。
  image: /logo.png
permalink: /glossary/orbits/phasing-loop-transfer/
---

## 定义

分段环转移是在环地轨道上把地月转移所需的能量分成多次小推力点火施加，每次点火后航天器绕地球飞行若干圈再进行下一次点火，直到远地点抬升到月球轨道。与一次大脉冲的直接转移相比，它用较长的时间换取较低的引力损失与较小的单次点火量 \cite{CaoPengFeiChangEWuHaoTanCeQiDuoQuanDiaoXiangDiYueZhuanYiYingJiGuiDaoSheJiYuFenXi2022}。

## 物理机制与工程价值

引力损失近似为 $\Delta v_{loss}\approx\dfrac{1}{2}g_0\tau\sin^2\gamma$，与点火时间 $\tau$ 和飞行路径角 $\gamma$ 有关。把大脉冲拆成多次短脉冲，每次都在近地点附近施加，可以把引力损失压到很小，总速度增量接近理想值。代价是转移时间延长数天到数周，并且每次点火都引入导航与控制误差。嫦娥五号探测器采用多次调相的环地转移进入地月转移轨道，为多圈分段点火提供了工程实例。设计时要权衡圈数、点火位置与飞行时间。

## 相关概念

- 平面远距逆行轨道（Planar Distant Retrograde Orbit）
- 近月点（Periselene）
- [轴向共振轨道（Axial Resonant Orbit）](/glossary/orbits/axial-orbit/)
- [低推力轨迹（Low-Thrust Trajectory）](/glossary/orbits/low-thrust-trajectory/)
- [地月转移轨道（Earth-Moon Transfer Orbit）](/glossary/orbits/earth-moon-transfer-orbit/)
- [齐奥尔科夫斯基火箭方程（Tsiolkovsky Rocket Equation）](/glossary/fundamentals/tsiolkovsky-rocket-equation/)

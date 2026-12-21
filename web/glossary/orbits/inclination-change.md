---
title: 倾角变化（Inclination Change）
description: 轨道面与参考平面夹角的改变。在地月空间中，垂直稳定流形的倾角在多次月球借力过程中可被显著放大，是利用垂直不稳定性设计NRHO到DRO转移的关键物理机制。
keywords: 倾角变化, Inclination Change, 轨道, 周期轨道, Halo轨道
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 倾角变化（Inclination Change）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 倾角变化详解 | 术语定义
  description: 轨道面与参考平面夹角的改变。在地月空间中，垂直稳定流形的倾角在多次月球借力过程中可被显著放大，是利用垂直不稳定性设计NRHO到DRO转移的关键物理机制。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 倾角变化详解 | 术语定义
  description: 轨道面与参考平面夹角的改变。在地月空间中，垂直稳定流形的倾角在多次月球借力过程中可被显著放大，是利用垂直不稳定性设计NRHO到DRO转移的关键物理机制。
  image: /logo.png
permalink: /glossary/orbits/inclination-change/
---

# 倾角变化（Inclination Change）

## 定义

倾角变化指轨道面与参考平面之间夹角的改变。在地月空间里，与 L1、L2 平面 Lyapunov 轨道垂直不稳定性相伴的流形，其轨道面倾角可以在多次月球借力中被显著改变，这是利用垂直不稳定性设计 NRHO 到 DRO 转移的关键物理机制 \cite{oshimaUseVerticalInstability2019}。

## 物理机制与工程价值

用脉冲改变倾角的代价近似等于速度的两倍乘以倾角变化半角的正弦，近直线晕轨道与平面 DRO 之间的倾角差很大，直接变轨代价高。三体动力学提供了替代途径：平面 Lyapunov 轨道在垂直方向不稳定，微小的面外扰动会沿垂直 Lyapunov 轨道族的方向增长，与之相伴的流形把大面外振幅的运动与面内运动连接起来，沿它靠近平面轨道时面外分量逐步收缩。航天器从 NRHO 出发，经一次或多次月球飞越，每次飞越都旋转一次轨道面，最终接近平面 Lyapunov 轨道附近的流形，再顺势进入平面 DRO。

飞越的几何与次数决定了累计的倾角变化与飞行时间，次数越多代价越低但时间越长。设计时按目标倾角差挑选飞越序列，用微分修正匹配每次飞越前后的状态，并在星历模型中校核飞越高度。

## 相关概念

- [异系统Halo轨道（Heterospace-system Halo Orbit）](/glossary/orbits/halo-orbit/)
- [晕轨道族（Halo Orbit Family）](/glossary/orbits/halo-orbit/)
- 转移-停泊-交会一体化轨道设计（Integrated Transfer-Parking-Rendezvous Orbit Design）
- [EL1-Lyapunov轨道（EL1 Lyapunov Orbit）](/glossary/orbits/lyapunov-orbit/)
- [近直线晕轨道（Near-Rectilinear Halo Orbit, NRHO）](/glossary/orbits/nrho/)
- [远距离逆行轨道（Distant Retrograde Orbit, DRO）](/glossary/orbits/distant-retrograde-orbit-dro/)
- [无动力月球引力辅助](/glossary/orbits/unpowered-lunar-gravity-assist-unpowered-lga/)

---
title: 共振轨道（Resonant Orbit, RES）
description: 轨道周期与基准周期成整数比的周期或准周期轨道，地月空间常指与月球恒星周期或会合周期共振的轨道。
keywords: 共振轨道, Resonant Orbit, RES, RES, 地月空间, cislunar
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 共振轨道（Resonant Orbit, RES）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 共振轨道详解 | 术语定义
  description: 轨道周期与基准周期成整数比的周期或准周期轨道，地月空间常指与月球恒星周期或会合周期共振的轨道。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 共振轨道详解 | 术语定义
  description: 轨道周期与基准周期成整数比的周期或准周期轨道，地月空间常指与月球恒星周期或会合周期共振的轨道。
  image: /logo.png
permalink: /glossary/orbits/res/
---

## 定义

共振轨道是轨道周期与某个基准周期成简单整数比 $p:q$ 的周期或准周期轨道。地月空间有两种常用基准：相对月球绕地球公转的恒星周期 27.32 天，以及日地月几何重复的会合周期 29.53 天。前者用于远距离逆行轨道与共振平动点轨道，如 2:1 共振使轨道在半个月球公转内重复几何构型 \cite{vaqueroLeveragingResonantorbitManifolds2014}；后者用于近直线晕轨道，Gateway 选择的 9:2 会合共振使地日月几何每九圈重复两次，便于避食与通信规划。

## 物理机制与工程价值

共振使轨道在惯性空间与会合坐标系中的几何构型周期性重复，这种重复带来两类收益：光照、通信与遮挡条件按周期重现，任务规划可以只分析一个周期；轨道修正与轨道维持的时机也可以按周期安排。代价是共振项在平均化模型中不能消去，轨道对摄动的响应包含长周期项，稳定性分析要用共振平均模型而非一般摄动理论。近直线晕轨道族中只有少数成员满足 9:2 共振，族内选型时需要同时满足振幅与共振比两个条件 \cite{guzzettiRapidTrajectoryDesign2016}。

## 相关概念

- 利差点轨道（Libration Point Orbit）
- 状态转移矩阵（State Transition Matrix）
- 六自由度（Six-Degree-of-Freedom）
- [高斯伪谱法（Gauss Pseudospectral Method）](/glossary/dynamics/optimal-control/pseudospectral-method/)
- [月球会合共振（Lunar Synodic Resonance, LSR）](/glossary/dynamics/libration-point-orbits/lsr/)
- [近直线晕轨道（Near-Rectilinear Halo Orbit, NRHO）](/glossary/orbits/nrho/)
- [轨道共振](/glossary/dynamics/libration-point-orbits/orbital-resonance/)

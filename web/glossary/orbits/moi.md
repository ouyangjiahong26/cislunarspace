---
title: 稳定流形插入（Stable Manifold Insertion, MOI）
description: 航天器最后一次机动在Halo轨道的稳定流形上执行、之后沿流形自然演化进入Halo轨道的入轨方式。目标是从Halo轨道反向积分稳定流形得到的一个面，参数空间比Halo轨道插入大，优化难度更高，但潜在地更省燃料，因为流形本身提供零成本的接近路径 。
keywords: 稳定流形插入, Stable Manifold Insertion, MOI, MOI, orbits
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 稳定流形插入（Stable Manifold Insertion, MOI）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 稳定流形插入详解 | 术语定义
  description: 航天器最后一次机动在Halo轨道的稳定流形上执行、之后沿流形自然演化进入Halo轨道的入轨方式。目标是从Halo轨道反向积分稳定流形得到的一个面，参数空间比Halo轨道插入大，优化难度更高，但潜在地更省燃料，因为流形本身提供零成本的接近路径 。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 稳定流形插入详解 | 术语定义
  description: 航天器最后一次机动在Halo轨道的稳定流形上执行、之后沿流形自然演化进入Halo轨道的入轨方式。目标是从Halo轨道反向积分稳定流形得到的一个面，参数空间比Halo轨道插入大，优化难度更高，但潜在地更省燃料，因为流形本身提供零成本的接近路径 。
  image: /logo.png
permalink: /glossary/orbits/moi/
---

# 稳定流形插入（Stable Manifold Insertion, MOI）

## 定义

稳定流形插入是航天器最后一次机动在目标晕轨道的稳定流形上执行、之后沿流形自然演化渐近进入晕轨道的入轨方式。插入目标是由晕轨道反向积分稳定流形得到的一张曲面，参数空间比直接插入晕轨道大，优化难度更高，但因流形本身提供零成本的接近路径而潜在地更省燃料 \cite{serbanHaloOrbitMission2002}。

## 物理机制与工程价值

稳定流形上的点在正向积分时无限逼近晕轨道，所以只要脉冲后的状态精确落在流形上，航天器就不再需要机动。流形以晕轨道为骨架向远离轨道的方向展开：插入点沿流形的位置决定到达流形所需的速度改变与对到达状态的要求，流形管越细处对状态精度要求越高。离轨道越远，流形管越粗，可选位置越多，飞行时间越长。工程上在流形上选一个插入点，使转移轨道末端速度与流形上该点速度之差最小 \cite{howellApplicationDynamicalSystems1997}。

与 Halo 轨道插入相比，HOI 的目标是轨道本身这条曲线，变量少、收敛性好。MOI 的目标是曲面，要同时确定插入点在流形上的位置，通常用晕轨道相位与流形上的积分时长参数化，以及到达时刻，搜索空间更大，但允许的到达条件更宽松，给发射窗口与中途修正留出余量。Genesis 任务的平动点轨道入轨就采用流形插入，用最优控制把修正机动与插入统一设计 \cite{serbanHaloOrbitMission2002}。

## 相关概念

- 平动点轨道（Libration Point Orbit, LPO）
- [最小停泊轨道（Minimum Parking Orbit, MPO）](/glossary/orbits/mpo/)
- [超地球同步转移轨道（Super-Geostationary Transfer Orbit, sGTO）](/glossary/orbits/sgto/)
- 部署轨迹（Deployment Trajectory）
- [Halo轨道插入（Halo Orbit Insertion, HOI）](/glossary/orbits/hoi/)
- [流形插入（Manifold Insertion）](/glossary/orbits/vmi/)
- [不变流形（Invariant Manifold）](/glossary/dynamics/libration-point-orbits/invariant-manifold/)

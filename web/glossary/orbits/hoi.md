---
title: Halo轨道插入（Halo Orbit Insertion, HOI）
description: 航天器在Halo轨道附近执行最后一次机动、直接进入Halo轨道的入轨方式。在Genesis任务中，航天器沿转移轨道飞抵平动点区域后，通过一次速度增量脉冲与Halo轨道在预定位置和时刻匹配。与稳定流形插入相比，HOI的目标是轨道本身（一条曲线），参数空间较小，优化收敛性更好。
keywords: Halo轨道插入, Halo Orbit Insertion, HOI, HOI, orbits
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Halo轨道插入（Halo Orbit Insertion, HOI）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: Halo轨道插入详解 | 术语定义
  description: 航天器在Halo轨道附近执行最后一次机动、直接进入Halo轨道的入轨方式。在Genesis任务中，航天器沿转移轨道飞抵平动点区域后，通过一次速度增量脉冲与Halo轨道在预定位置和时刻匹配。与稳定流形插入相比，HOI的目标是轨道本身（一条曲线），参数空间较小，优化收敛性更好。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Halo轨道插入详解 | 术语定义
  description: 航天器在Halo轨道附近执行最后一次机动、直接进入Halo轨道的入轨方式。在Genesis任务中，航天器沿转移轨道飞抵平动点区域后，通过一次速度增量脉冲与Halo轨道在预定位置和时刻匹配。与稳定流形插入相比，HOI的目标是轨道本身（一条曲线），参数空间较小，优化收敛性更好。
  image: /logo.png
permalink: /glossary/orbits/hoi/
related:
  - ref: orbits/tcm
    relation: related
---

# Halo轨道插入（Halo Orbit Insertion, HOI）

## 定义

航天器在Halo轨道附近执行最后一次机动、直接进入Halo轨道的入轨方式。在Genesis任务中，航天器沿转移轨道飞抵平动点区域后，通过一次速度增量脉冲与Halo轨道在预定位置和时刻匹配 \cite{serbanHaloOrbitMission2002}。与稳定流形插入相比，HOI的目标是轨道本身（一条曲线），参数空间较小，优化收敛性更好 \cite{serbanHaloOrbitMission2002}。

## 应用价值

该术语在地月空间任务规划与执行中具有重要应用价值。

## 物理机制与工程价值

Halo 轨道属于三体引力场中的不稳定周期轨道，其相空间鞍点结构决定了航天器若偏离轨道将迅速沿不稳定流形发散漂离。光环轨道插入的时刻与速度增量矢量必须精密计算，通常选择轨道速度极小点或与不变流形相切点作为点火位置，以最小化插入燃料消耗并确保进入闭合周期。

## 相关概念

- 平动点轨道（Libration Point Orbit, LPO）
- [最小停泊轨道（Minimum Parking Orbit, MPO）](/glossary/orbits/mpo/)
- [超地球同步转移轨道（Super-Geostationary Transfer Orbit, sGTO）](/glossary/orbits/sgto/)
- 部署轨迹（Deployment Trajectory）
- [轨迹修正机动](/glossary/orbits/tcm/)
- [晕轨道](/glossary/orbits/halo-orbit/)
- [不变流形](/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [微分修正](/glossary/dynamics/numerical-methods/differential-correction/)

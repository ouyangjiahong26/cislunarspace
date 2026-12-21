---
title: 超地球同步转移轨道（Super-Geostationary Transfer Orbit, sGTO）
description: 远地点远超地球同步高度（通常在地球同步轨道半径数倍以上）的大椭圆转移轨道。在地月空间任务中，sGTO常作为低推力转移的出发轨道，其远地点接近地月 L1 附近的颈状通道，便于利用不变流形实现低能耗的地月转移。
keywords: 超地球同步转移轨道, Super-Geostationary Transfer Orbit, sGTO, sGTO, orbits
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 超地球同步转移轨道（Super-Geostationary Transfer Orbit, sGTO）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 超地球同步转移轨道详解 | 术语定义
  description: 远地点远超地球同步高度（通常在地球同步轨道半径数倍以上）的大椭圆转移轨道。在地月空间任务中，sGTO常作为低推力转移的出发轨道，其远地点接近地月 L1 附近的颈状通道，便于利用不变流形实现低能耗的地月转移。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 超地球同步转移轨道详解 | 术语定义
  description: 远地点远超地球同步高度（通常在地球同步轨道半径数倍以上）的大椭圆转移轨道。在地月空间任务中，sGTO常作为低推力转移的出发轨道，其远地点接近地月 L1 附近的颈状通道，便于利用不变流形实现低能耗的地月转移。
  image: /logo.png
permalink: /glossary/orbits/sgto/
related:
  - ref: other/geo
    relation: related
---

# 超地球同步转移轨道（Super-Geostationary Transfer Orbit, sGTO）

## 定义

超地球同步转移轨道是远地点远超地球同步高度、通常在地球同步轨道半径数倍以上的大椭圆转移轨道。在地月空间任务中，sGTO 常作为低推力转移的出发轨道，其远地点接近地月 L1 附近的颈状通道，便于利用不变流形实现低能耗的地月转移 \cite{singhLowthrustTransfersSouthern2021}。

## 物理机制与工程价值

从二体角度看，sGTO 的半长轴大于地球静止转移轨道，远地点速度低。低推力航天器在远地点附近改变能量的效率高，螺旋抬升主要在远地点弧段进行。远地点一旦接近地月 L1 附近的颈状通道，运动就由地球、月球与太阳引力的共同作用主导，可以与地月 L1 或 L2 平动点的不稳定流形和稳定流形相接，由流形把航天器送到目标平动点轨道附近，低推力只用于把远地点推入流形以及在目标轨道入轨 \cite{singhLowthrustTransfersSouthern2021}。

工程上 sGTO 是由搭载发射进入地球静止转移轨道的航天器前往地月空间的中间轨道：远地点越高，低推力速度增量越小，但飞行时间越长、穿越辐射带的时间也越长。设计变量是远地点高度、倾角与升交点赤经，它们决定流形交接的位置和时刻，须与发射窗口及日月相位匹配。低推力弧段长、弧段多，轨迹优化通常用多圈打靶或正交配置方法求解。

## 相关概念

- 平动点轨道（Libration Point Orbit, LPO）
- [最小停泊轨道（Minimum Parking Orbit, MPO）](/glossary/orbits/mpo/)
- 部署轨迹（Deployment Trajectory）
- [Halo轨道插入（Halo Orbit Insertion, HOI）](/glossary/orbits/hoi/)
- [地球静止轨道（Geostationary Orbit, GEO）](/glossary/other/geo/)
- [低推力轨迹（Low-Thrust Trajectory）](/glossary/orbits/low-thrust-trajectory/)
- [稳定流形插入（Stable Manifold Insertion, MOI）](/glossary/orbits/moi/)

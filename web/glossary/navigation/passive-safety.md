---
title: 被动安全（Passive Safety）
description: 交会轨迹在计划机动失效后仍不会撞上目标的开环安全性质。以 24 h 自由漂移轨迹不进入逼近球或安全球为典型判据，是地月空间交会轨迹设计的重要约束。
keywords: 被动安全, Passive Safety, passive safety, passively safe, 自由漂移, 交会安全, 逼近球, 安全球, 禁止集, NRHO
aliases:
  - passive safety
  - passively safe
  - passively-safe
  - 被动安全
  - 被动安全轨迹
author: 天疆说
date: 2026-11-04
lastUpdated: 2026-12-06
wechatShare:
  title: 被动安全（Passive Safety）
  desc: 地月空间交会轨迹在失去轨控后仍不撞上目标的安全判据。
  image: /logo.png
og:
  title: 被动安全（Passive Safety）详解 | 术语定义
  description: 交会轨迹在计划机动失效后仍不会撞上目标的开环安全性质，含 24 h 自由漂移判据与地月空间交会设计方法。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 被动安全（Passive Safety）详解 | 术语定义
  description: 交会轨迹在计划机动失效后仍不会撞上目标的开环安全性质，含 24 h 自由漂移判据与地月空间交会设计方法。
  image: /logo.png
permalink: /glossary/navigation/passive-safety/
related:
  - ref: navigation/orbital-rendezvous
    relation: broader
  - ref: navigation/nrho-rendezvous-and-docking
    relation: related
  - ref: navigation/close-range-rendezvous
    relation: related
  - ref: orbits/approach-phase
    relation: related
  - ref: dynamics/optimal-control/scp
    relation: related
  - ref: navigation/rendezvous-interoperability-standard
    relation: related
  - ref: navigation/collision-avoidance-maneuver
    relation: related
  - ref: navigation/proximity-operations
    relation: related
  - ref: navigation/keep-out-sphere
    relation: related
  - ref: navigation/automatic-abort-corridor
    relation: related
---

# 被动安全（Passive Safety）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

被动安全（Passive Safety）是交会轨迹的一种开环安全性质：航天器在任一计划机动执行后，即使后续机动因故障未能执行，其自由漂移轨迹在给定安全时间窗内也不进入目标周围的禁止集\cite{nakamuraRendezvousTrajectoryDesign2023,elangoSuccessiveConvexificationPassivelysafe2025}。判断对象是失去轨控后的自然运动，不依赖故障后的闭环控制或地面指令，因此满足该性质的轨迹也称为被动安全轨迹。

## 判据与禁止集

把目标周围需要避开的区域记为禁止集 $\mathcal{A}$，例如交会球、逼近球或安全球。以 $t$ 时刻的相对状态 $x(t)$ 为初值，令控制量为零并积分到 $t+\tau$，得到自由漂移状态 $\varphi_{t+\tau}(x(t))$。若对安全时间窗 $[0,t_{\mathrm{s}}]$ 内的任意 $\tau$，漂移轨迹都不进入 $\mathcal{A}$，则该状态被动安全。用禁止集的后向可达集

$$\mathcal{B}_t(\tau)=\left\{x(t):\varphi_{t+\tau}(x(t))\in\mathcal{A}\right\}$$

可将判据写成

$$x(t)\notin\bigcup_{\tau\in[0,t_{\mathrm{s}}]}\mathcal{B}_t(\tau)$$

即初始状态不属于任何一个后向可达集\cite{elangoSuccessiveConvexificationPassivelysafe2025}。

典型工程判据取 $t_{\mathrm{s}}=24\ \mathrm{h}$。[交会对接互操作标准（International Rendezvous System Interoperability Standards, IRSIS）](/glossary/navigation/rendezvous-interoperability-standard/)的初始设计值取半径 10 km 的交会球、1 km 的逼近球（Approach Sphere）、200 m 的安全球（Keep-Out Sphere），并要求航天器在接近起始机动之前，所有滑行轨迹至少 24 h 不进入逼近球\cite{internationalRendezvousSystemInteroperability2019}。JAXA 的 HTV-X 月球门户补给任务研究沿用这一判据：从 NRHO 插入到距 Gateway 500 m 的最终逼近开始之前，任一计划机动之后 24 h 的自由漂移轨迹都不得进入禁止集\cite{nakamuraRendezvousTrajectoryDesign2023}。

## 与主动安全的区别

主动安全依靠故障检测、闭环制导、[碰撞规避机动（Collision Avoidance Maneuver, CAM）](/glossary/navigation/collision-avoidance-maneuver/)，在故障发生后重新规划并点火，把航天器带离目标。它要求推进系统、导航链路、决策环节仍然可用。被动安全把安全性前置到轨迹设计阶段，不依赖故障后的任何动作，因此覆盖推进完全失效或航天器失联的情形\cite{bucchioniOpenLoopSafe2020}。工程上两者互补，远距离段以被动安全为主，安全球内的最终逼近则依靠接近走廊与主动中止保护\cite{bucchioniFullySafeRendezvous2022}。

## 交会轨迹设计中的用法

设计时对每段转移逐点检验自由漂移轨迹。若不满足判据，调整机动时刻、停泊点位置或接近方向，使失效后的漂移轨迹朝远离目标的方向发散。优化方法把被动安全写成路径约束，用禁止集的后向可达集构造约束，并采用连续时间形式避免只在离散节点上检查而漏掉节点之间的违规\cite{elangoSuccessiveConvexificationPassivelysafe2025}。

地月空间的相对运动由三体动力学主导，NRHO 等周期轨道具有不稳定流形，微小误差会沿流形快速放大，近地轨道常用的 Clohessy-Wiltshire 方程与安全椭圆不再适用。工程分析通常用三体动力学模型或包含太阳光压与月球非球形引力的高保真星历模型做数值漂移检验，而不是只依赖线性相对运动方程\cite{elangoSuccessiveConvexificationPassivelysafe2025}。

## 相关概念

- [轨道交会（Orbital Rendezvous）](/glossary/navigation/orbital-rendezvous/)
- [近直线晕轨道交会对接（NRHO Rendezvous and Docking）](/glossary/navigation/nrho-rendezvous-and-docking/)
- [近距离逼近（Close-Range Rendezvous）](/glossary/navigation/close-range-rendezvous/)
- [接近段（Approach Phase）](/glossary/orbits/approach-phase/)
- [序列凸规划（Successive Convex Programming）](/glossary/dynamics/optimal-control/scp/)
- [交会对接互操作标准（IRSIS）](/glossary/navigation/rendezvous-interoperability-standard/)
- [碰撞规避机动（Collision Avoidance Maneuver, CAM）](/glossary/navigation/collision-avoidance-maneuver/)
- [接近操作（Proximity Operations）](/glossary/navigation/proximity-operations/)
- [安全球（Keep-Out Sphere, KOS）](/glossary/navigation/keep-out-sphere/)
- [自动中止走廊（Automatic Abort Corridor, AAC）](/glossary/navigation/automatic-abort-corridor/)

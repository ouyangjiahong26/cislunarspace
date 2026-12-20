---
title: 接近操作（Proximity Operations）
description: 追踪航天器完成交会后在目标航天器附近实施的近场相对运动与作业，覆盖停泊点保持、绕飞、逼近与最终平移靠拢。与交会合称 RPO，在三体动力学下需要专门的相对运动建模、制导与安全设计。
keywords: 接近操作, Proximity Operations, RPO, 交会与接近操作, 相对导航, 近场操作, 停泊点, 绕飞, 逼近走廊, 被动安全
author: 天疆说
date: 2026-11-13
lastUpdated: 2026-12-12
wechatShare:
  title: 接近操作（Proximity Operations）
  desc: 交会之后在目标附近实施的近场相对运动与作业，含停泊点保持、绕飞、逼近与安全设计。
  image: /logo.png
og:
  title: 接近操作（Proximity Operations）详解 | 术语定义
  description: 接近操作的定义、作业内容、相对动力学建模、制导导航控制与地月空间任务中的安全设计。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 接近操作（Proximity Operations）详解 | 术语定义
  description: 接近操作的定义、作业内容、相对动力学建模、制导导航控制与地月空间任务中的安全设计。
  image: /logo.png
permalink: /glossary/navigation/proximity-operations/
aliases:
  - Proximity Operations
  - proximity operations
  - Rendezvous and Proximity Operations
  - RPO
  - 交会与接近操作
  - 近场操作
  - 接近操作
related:
  - ref: navigation/orbital-rendezvous
    relation: broader
  - ref: navigation/close-range-rendezvous
    relation: related
  - ref: navigation/nrho-rendezvous-and-docking
    relation: related
  - ref: navigation/passive-safety
    relation: related
  - ref: navigation/collision-avoidance-maneuver
    relation: related
  - ref: navigation/rendezvous-interoperability-standard
    relation: related
  - ref: orbits/far-rendezvous
    relation: related
  - ref: orbits/departure-time
    relation: related
  - ref: orbits/family-curve-of-transfers
    relation: related
  - ref: orbits/low-thrust-trajectory
    relation: related
  - ref: orbits/position-keeping
    relation: related
  - ref: orbits/thrust-magnitude-continuation
    relation: related
  - ref: dynamics/relative-guidance-control/spacecraft-formation-flying
    relation: related
  - ref: navigation/on-orbit-servicing
    relation: related
---

# 接近操作（Proximity Operations）

> 本文作者：天疆说
>
>本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

接近操作（Proximity Operations）指追踪航天器在完成交会后，于目标航天器附近实施的近场相对运动与作业，覆盖停泊点保持、绕飞、逼近与最终平移靠拢，直至对接、捕获或撤离\cite{fehseAutomatedRendezvousDocking2003,bucchioniFullySafeRendezvous2022}。交会与接近操作合称 RPO（Rendezvous and Proximity Operations）。

这个定义有三个要素：与目标保持足以测量相对状态的相对运动、在目标附近的受限空间内可控地改变相对状态、按任务目标完成一项作业。三个要素同时成立，才构成一次完整的接近操作任务。

接近操作与[轨道交会](/glossary/navigation/orbital-rendezvous/)是前后衔接的阶段，不是同义词。交会在远距离上消除相位差与轨道面偏差，把追踪器送到目标附近。接近操作在相对距离小、相对耦合强的条件下完成精细位置与姿态控制。交会对接互操作标准在交会之后划分出接近、绕飞与近距离操作等阶段，并以交会球、逼近球、安全球与接近走廊约束这些阶段的进入与退出\cite{internationalRendezvousSystemInteroperability2019}。

## 作业内容

接近操作按任务分为几类作业，边界由任务设计与接口标准共同确定。

停泊点保持是接近过程中的常态作业。追踪器在目标周围的指定停泊点等待许可，停泊点位置按候选失效情形下的漂移安全性预先分配。远距离段先按停泊点组织安全，近距离段再叠加主动规避\cite{bucchioniFullySafeRendezvous2022}。停泊期间航天器维持相对状态，等待地面或星上自主系统的下一步指令。

绕飞是对目标几何构型的抵近观测。追踪器沿相对轨迹在多个视角上获取目标图像与位姿信息。非合作目标的绕飞需要在线重规划，因为目标状态与相对运动约束都随时间变化\cite{ChenYingHangTianQiJiaoHuiYuJieJinCaoZuoCaiYangYunDongGuiHuaYuKongZhi2020}。

逼近是从停泊点或绕飞轨道向目标靠近的过程。工程上把逼近限制在接近走廊内，走廊以对接端口轴线为中心，并要求视线角与接近速度满足约束\cite{internationalRendezvousSystemInteroperability2019}。最终逼近之后进入对接、停靠捕获或采样等接触作业，接触之后的操作不再属于接近操作。

## 相对动力学与建模

接近操作的建模难点来自相对距离与参考轨道的组合。近地轨道上目标多为圆轨道，相对距离远小于轨道半径时可以用 Clohessy-Wiltshire 方程做线性化分析，相对运动近似为常系数线性系统，停泊点与直线逼近轨迹的设计比较直接。

地月空间的参考轨道多为三体系统中的周期轨道，相对运动方程是周期时变的，经典 Clohessy-Wiltshire 方程不再适用。处理方式有三类。一是把目标周期轨道做解析近似，再在近似轨道附近推导简化的相对运动方程，得到半解析解\cite{conteSemianalyticalSolutionsProximity2019}。二是用 Floquet 理论与状态转移矩阵处理周期时变线性化系统，用于稳定性分析与相对轨迹设计。三是直接在高保真星历模型下数值积分，用于末端校核与闭环仿真。

地月 L1、L2 附近的 Halo、Lyapunov 与 NRHO 等周期轨道具有不稳定特征，相对状态偏差沿不稳定方向增长，接近操作期间需要比近地轨道更频繁的修正\cite{blazquezRendezvousOptimizationGNC2021,zuehlkeRendezvousProximityOperations2023}。地月空间与地面的往返通信时延可达 2.4 s，靠地面闭环来不及响应这种发散，接近操作因此更依赖星上自主的导航、制导与控制\cite{zuehlkeRendezvousProximityOperations2023}。线性化模型在相对导航中仍然常用，把相对运动在当前相对状态附近线性化，用于滤波与协方差分析\cite{zuehlkeRendezvousProximityOperations2023}。

## 制导、导航与控制

相对导航是接近操作的前提。远距离段用射频测距获取距离与距离变化率，近距离段用激光雷达、视觉相机或二次状态确定系统接替，提供独立的相对位姿\cite{internationalRendezvousSystemInteroperability2019}。视觉方法可在极低分辨率下识别目标，服务于近距离交会与接近操作\cite{bezouskaVeryLowResolution2020}。测量手段受限时可用纯角度测量支撑交会与接近操作，但距离可观测性弱，需要专门设计机动提高可观测性\cite{cavesmithAnglesonlyRobustTrajectory2024}。

制导把相对状态约束转成轨迹或控制指令。常见做法是设计接近走廊内的参考轨迹，用视线锥、速度上限与推力上限约束跟踪误差。一类附加控制层（Time Shift Governor, TSG）通过调整参考轨迹的时间平移参数把状态维持在安全走廊内，在 NRHO 的接近操作仿真中同时约束视线锥、推力、接近速度与稳定性\cite{kimAutonomousSpacecraftProximity2025}。非合作目标场景可以用采样运动规划生成可行轨迹，再用滚动时域控制跟踪\cite{ChenYingHangTianQiJiaoHuiYuJieJinCaoZuoCaiYangYunDongGuiHuaYuKongZhi2020}。对接段的六自由度控制同时处理平移与转动，状态相关 Riccati 方程与线性二次型跟踪是两类常用设计\cite{leeOptimalControlProximity2010}。

## 安全设计

接近操作的安全设计围绕两类失效展开。

一类是轨迹本身的失效，即计划机动之后若后续机动未执行，自由漂移轨迹是否进入禁止集。[被动安全](/glossary/navigation/passive-safety/)要求追踪器在接近起始机动之前的所有滑行轨迹至少 24 h 不进入逼近球，中止指令须把追踪器置于 24 h 安全自由漂移轨迹\cite{internationalRendezvousSystemInteroperability2019}。日本 HTV-X 的月球门户补给任务按这一判据设计 NRHO 交会轨迹，从 NRHO 插入到距 Gateway 500 m 的最终逼近开始之前，任一计划机动之后的自由漂移轨迹都不得进入禁止集\cite{nakamuraRendezvousTrajectoryDesign2023}。

另一类是接近过程中的突发交会风险，需要[碰撞规避机动](/glossary/navigation/collision-avoidance-maneuver/)作为主动手段补充\cite{bucchioniFullySafeRendezvous2022}。远距离段依靠停泊点分配保证安全，近距离段在故障下依靠主动规避，两类手段在同一交会策略中配合。

轨迹优化也把被动安全写成约束。序列凸化可以把非凸的安全约束凸化后迭代求解，在 NRHO 交会中生成满足被动安全要求的轨迹\cite{elangoSuccessiveConvexificationPassivelysafe2025}。

## 地月空间任务中的应用

地月空间的接近操作集中在月球门户与月球轨道基础设施的建造与补给。猎户座飞船在 NRHO 上与门户交会对接，货运与乘员轮换任务同样需要交会对接。平动点附近的交会对接缺少在轨飞行经验，方案主要依赖地面分析与仿真验证\cite{blazquezRendezvousOptimizationGNC2021}。

搜救任务也用接近操作接近失能航天器。NRHO 中失能航天器的搜救研究比较了从 DRO 与 L1、L2 Lyapunov 轨道出发的救援器响应时间\cite{fayInvestigationNearrectilinearHalo2024}。接近操作的地面验证用硬件在环试验台复现地月空间的相对运动与作业流程\cite{muralidharanHardwareintheloopProximityOperations2022}。

## 与相关概念的辨析

与[轨道交会](/glossary/navigation/orbital-rendezvous/)。交会解决从远处到达目标附近的问题，接近操作解决到达之后在目标附近的作业问题，RPO 把两者合称。

与[近距离逼近](/glossary/navigation/close-range-rendezvous/)。该词条按交会对接的阶段划分，把 100 km 到 1 km 的进入段称为近距离逼近。本条的接近操作从交会结束、接近起始机动之后展开，先抵达逼近球，再在逼近球以内完成绕飞、逼近与最终平移，两者的边界按任务与文献口径衔接。

与[轨道保持](/glossary/orbits/stationkeeping/)。轨道保持维持航天器在名义轨道上，不针对具体目标。接近操作以目标为基准控制相对状态，目的不是维持轨道而是完成作业。

与[航天器编队飞行（Spacecraft Formation Flying）](/glossary/dynamics/relative-guidance-control/spacecraft-formation-flying/)。编队保持维持多星之间的相对几何，通常不涉及抵近与接触。接近操作包含抵近与接触前的作业，安全约束更强。

## 相关概念

- [轨道交会（Orbital Rendezvous）](/glossary/navigation/orbital-rendezvous/)
- [远距离交会（Far Rendezvous）](/glossary/orbits/far-rendezvous/)
- [近距离逼近（Close-Range Rendezvous）](/glossary/navigation/close-range-rendezvous/)
- [近直线晕轨道交会对接（NRHO Rendezvous and Docking）](/glossary/navigation/nrho-rendezvous-and-docking/)
- [被动安全（Passive Safety）](/glossary/navigation/passive-safety/)
- [碰撞规避机动（Collision Avoidance Maneuver, CAM）](/glossary/navigation/collision-avoidance-maneuver/)
- [交会对接互操作标准（IRSIS）](/glossary/navigation/rendezvous-interoperability-standard/)
- [发射时间（Departure Time）](/glossary/orbits/departure-time/)
- [转移族曲线（Family Curve of Transfers）](/glossary/orbits/family-curve-of-transfers/)
- [低推力轨迹（Low-Thrust Trajectory）](/glossary/orbits/low-thrust-trajectory/)
- [定点保持（Position-Keeping）](/glossary/orbits/position-keeping/)
- [推力幅值延拓法（Thrust-Magnitude Continuation）](/glossary/orbits/thrust-magnitude-continuation/)
- [航天器编队飞行（Spacecraft Formation Flying）](/glossary/dynamics/relative-guidance-control/spacecraft-formation-flying/)
- [在轨服务（On-Orbit Servicing, OOS）](/glossary/navigation/on-orbit-servicing/)
- [平均相对轨道要素（Mean Relative Orbital Elements）](/glossary/dynamics/relative-guidance-control/mean-relative-orbital-elements/)

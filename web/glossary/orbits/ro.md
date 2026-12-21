---
title: 共振轨道（Resonant Orbit）
description: 轨道周期与月球公转周期成整数比（如 2:1、3:1）的周期轨道。共振使航天器每隔固定次数回到近地点时月球重新处于相同的相对相位，每次近月飞越的几何重复出现。典型应用包括 IBEX 探测器利用 3:1 共振执行延展任务，以及 TESS 任务使用 2:1 共振轨道进行科学观测。
keywords: 共振轨道, Resonant Orbit, RO, 轨道, Halo轨道, DRO, 共振轨道, 平动点
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 共振轨道（Resonant Orbit）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 共振轨道详解 | 术语定义
  description: 轨道周期与月球公转周期成整数比（如 2:1、3:1）的周期轨道。共振使航天器每隔固定次数回到近地点时月球重新处于相同的相对相位，每次近月飞越的几何重复出现。典型应用包括 IBEX 探测器利用 3:1 共振执行延展任务，以及 TESS 任务使用 2:1 共振轨道进行科学观测。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 共振轨道详解 | 术语定义
  description: 轨道周期与月球公转周期成整数比（如 2:1、3:1）的周期轨道。共振使航天器每隔固定次数回到近地点时月球重新处于相同的相对相位，每次近月飞越的几何重复出现。典型应用包括 IBEX 探测器利用 3:1 共振执行延展任务，以及 TESS 任务使用 2:1 共振轨道进行科学观测。
  image: /logo.png
permalink: /glossary/orbits/ro/
---

# 共振轨道（Resonant Orbit）

## 定义

共振轨道是轨道周期与另一天体公转周期成整数比（如 2:1、3:1）的周期轨道。在地月系统中指地心轨道周期与月球公转周期成简单整数比的轨道，如 2:1 或 3:1。共振使航天器每隔固定次数回到近地点时月球重新处于相同的相对相位，近月飞越的几何重复出现。典型应用包括 IBEX 探测器利用 3:1 共振执行延展任务，以及 TESS 任务使用 2:1 共振轨道进行科学观测 \cite{vaqueroLeveragingResonantorbitManifolds2014,carricoLunarresonantTrajectoryDesign2012}。

## 物理机制与工程价值

在旋转坐标系中，共振轨道是周期为月球公转周期整数倍的周期解，每个周期以相同几何通过月球附近一次，月球引力在每次飞越时对轨道做方向相同的微小改变。设计得当时这些改变相互抵消，轨道长期保持。否则改变会累积并导致逃逸或碰撞，这就是共振轨道稳定性与分岔分析的核心 \cite{liStabilityBifurcationAnalyses2021}。共振轨道的不变流形连接近地段与平动点区域，共振轨道之间的异宿连接构成低能转移的中间环节 \cite{vaqueroLeveragingResonantorbitManifolds2014}。

工程上，可预测的反复近月飞越为借力、通信与观测提供固定节拍，稳定共振成员的保持代价低。地心共振轨道的远地点位于月球轨道附近，长期演化受太阳摄动与月球轨道偏心率、倾角的影响，需要在四体或星历模型下评估。低能月球轨迹设计把共振轨道当作平动点轨道与近地轨道之间的过渡轨道族 \cite{parker2014low}。

## 相关概念

- [初始周期轨道（Initial Periodic Orbit）](/glossary/orbits/ipo/)
- 低推力转移（Low-Thrust Transfer）
- [径向振幅（Radial Amplitude）](/glossary/orbits/ax/)
- [z方向运动振幅（z-direction Motion Amplitude）](/glossary/orbits/zm/)
- [共振轨道族（Resonant Orbit Family）](/glossary/orbits/resonant-orbit-family/)
- [地月周期轨道（Cislunar Periodic Orbit）](/glossary/orbits/cislunar-periodic-orbit/)
- [流形连接（Manifold Connection）](/glossary/orbits/manifold-connection/)

---
title: 高置信度仿真（High-Fidelity Simulation）
description: 采用完整力学模型（含地球非球形摄动、太阳光压、太阳系所有天体引力等）和精密星历进行轨道仿真的方法。本文用GMAT的高置信度力模型计算DRO族并与CR3BP结果对比，量化各种摄动对轨道尺寸、形状和周期的影响。
keywords: 高置信度仿真, High-Fidelity Simulation, 轨道力学, 引力场, 坐标系统, 优化理论
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 高置信度仿真（High-Fidelity Simulation）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 高置信度仿真详解 | 术语定义
  description: 采用完整力学模型（含地球非球形摄动、太阳光压、太阳系所有天体引力等）和精密星历进行轨道仿真的方法。本文用GMAT的高置信度力模型计算DRO族并与CR3BP结果对比，量化各种摄动对轨道尺寸、形状和周期的影响。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 高置信度仿真详解 | 术语定义
  description: 采用完整力学模型（含地球非球形摄动、太阳光压、太阳系所有天体引力等）和精密星历进行轨道仿真的方法。本文用GMAT的高置信度力模型计算DRO族并与CR3BP结果对比，量化各种摄动对轨道尺寸、形状和周期的影响。
  image: /logo.png
permalink: /glossary/fundamentals/high-fidelity-simulation/
---

# 高置信度仿真（High-Fidelity Simulation）

## 定义

高置信度仿真是采用完整力学模型和精密星历进行轨道外推的方法：力模型包含大行星的质点引力、地球与月球的非球形引力场、太阳辐射压和相对论改正，天体位置取自精密历表，而不是用圆型限制性三体问题这类简化模型。在经日地 L1 点搭载转移进入 DRO 的研究中，用通用任务分析工具（GMAT）的高置信度力模型计算了 DRO 族，并与圆型限制性三体问题的结果对比，量化各种摄动对轨道尺寸、形状和周期的影响 \cite{parsayTransferDistantRetrograde2022}。

## 物理机制与工程价值

圆型限制性三体问题把地球和月球轨道简化为圆轨道，忽略太阳、行星、非球形引力和光压。真实地月系统则是椭圆限制性的四体乃至多体问题，周期轨道在真实力模型中变成拟周期轨道，振幅和周期随时间漂移。高置信度仿真的作用就是量化这一差距：以简化模型的周期解为初值，在完整力模型中做微分修正或多重打靶，得到动力学替代轨道，再比较两者的尺寸、形状、周期和稳定性。模型等级评估把太阳引力、月球轨道偏心率等因素逐项加入比较，以判断哪一项引起主要变形 \cite{parkAssessmentDynamicalModels2024}。在 DRO 一类长期稳定的轨道上，拟周期 DRO 可以在星历模型下用自适应两级微分修正求得 \cite{chenCalculatingQuasiperiodicDistant2024}。工程上高置信度仿真是星历模型下轨道设计的最后一道环节：转移轨迹的端点条件、入轨时机和修正机动都要在完整力模型中重新校核。代价是计算量大、不再有解析积分可用，所以通常只用于校核由简化模型筛选出的少量候选方案。

## 相关概念

- [脉冲转向（Orbital Axis Slewing）](/glossary/fundamentals/orbital-axis-slewing/)
- 推进剂质量比（Propellant Mass Fraction）
- [Lyapunov轨道（Lyapunov Orbit）](/glossary/orbits/lyapunov-orbit/)
- 状态转移矩阵（State Transition Matrix）
- [高保真模型（High-Fidelity Model）](/glossary/dynamics/foundations/high-fidelity-model/)
- [完整力模型（Full Force Model）](/glossary/dynamics/perturbation-models/full-force-model/)
- [远距离逆行轨道（Distant Retrograde Orbit, DRO）](/glossary/orbits/distant-retrograde-orbit-dro/)
- [通用任务分析工具（General Mission Analysis Tool, GMAT）](/glossary/other/gmat/)

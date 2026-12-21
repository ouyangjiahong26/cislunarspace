---
title: 管状结构（Tube Structure）
description: 小幅值平动点周期轨道的不变流形在相空间中形成的管道形拓扑结构。探测器可在流管内部的穿越轨道上自由通行，实现不同空间区域间的转移。大幅值Lyapunov轨道的稳定流形不再具有管状结构，而是展开为单条分支。
keywords: 管状结构, Tube Structure, , 轨道动力学, 三体问题, 平动点
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 管状结构（Tube Structure）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 管状结构详解 | 术语定义
  description: 小幅值平动点周期轨道的不变流形在相空间中形成的管道形拓扑结构。探测器可在流管内部的穿越轨道上自由通行，实现不同空间区域间的转移。大幅值Lyapunov轨道的稳定流形不再具有管状结构，而是展开为单条分支。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 管状结构详解 | 术语定义
  description: 小幅值平动点周期轨道的不变流形在相空间中形成的管道形拓扑结构。探测器可在流管内部的穿越轨道上自由通行，实现不同空间区域间的转移。大幅值Lyapunov轨道的稳定流形不再具有管状结构，而是展开为单条分支。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/tube-structure/
---

# 管状结构（Tube Structure）

## 定义

管状结构是小幅值平动点周期轨道的不变流形在相空间中形成的管道形拓扑结构。探测器可以在流管内部的穿越轨道上自由通行，实现不同空间区域之间的转移。大幅值 Lyapunov 轨道的稳定流形则不再具有管状结构，而是展开为单条分支 \cite{ZhengYueJiYuDaFuZhiLyapunovGuiDaoWenDingLiuXingDeDiYueZhuanYiFangFa2023}。

## 物理机制与工程价值

在固定雅可比常数的能量面上，Lyapunov 轨道的稳定流形和不稳定流形各自是一条三维的管子，管壁由渐近到周期轨道的轨道组成，管内的轨道从颈部一侧穿到另一侧，管外的轨道被挡回 \cite{conleyLowEnergyTransit1968}。取一个庞加莱截面，流管被截成一条闭合曲线，曲线内部就是穿越区，曲线随能量增大而张开，设计转移时就是寻找两段流管在截面上的交点来做拼接 \cite{oshimaLinkingLowtoHighenergy2020}。当 Lyapunov 轨道幅值增大，流形的整体几何发生改变，稳定流形在截面上的投影不再围成闭合的管而展开为单条分支，此时穿越轨道与不穿越轨道的边界要靠流形的分支来判断 \cite{ZhengYueJiYuDaFuZhiLyapunovGuiDaoWenDingLiuXingDeDiYueZhuanYiFangFa2023}。

工程上，管状结构是低能转移和捕获轨道设计的基础：从地球附近出发的轨道只有落在地月系统 L1 或 L2 流管内部，才能不靠脉冲进入月球附近。流管对初值敏感，发射误差和机动误差会让轨道从穿越变成不穿越，这是低能转移需要中途修正和严格窗口的原因。

## 相关概念

- 渐近解（Asymptotic Solution）
- [近月点数据库（Perilune Database）](/glossary/dynamics/foundations/perilune-database/)
- [平动点轨道编目（Libration Point Orbit Cataloging）](/glossary/orbits/libration-point-periodic-orbit/)
- [Floquet模态法（Floquet Modal Method）](/glossary/dynamics/libration-point-orbits/floquet-modal-method/)
- [Conley-McGehee管（Conley-McGehee Tube）](/glossary/dynamics/libration-point-orbits/conley-mcgehee-tube/)
- [不变流形管（Invariant Manifold Tube）](/glossary/dynamics/libration-point-orbits/flow-tube/)
- [不变流形（Invariant Manifold）](/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [Lyapunov 轨道（Lyapunov Orbit）](/glossary/orbits/lyapunov-orbit/)
- [非转移轨道（Non-Transit Orbit）](/glossary/orbits/non-transit-orbit/)

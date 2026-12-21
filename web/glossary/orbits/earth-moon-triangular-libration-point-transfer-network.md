---
title: 地月三角平动点转移网络
description: 以月球为中心枢纽、连接地球、近地轨道、月球远距离逆行轨道与三角平动点区域的双脉冲转移网络。
keywords: 地月三角平动点转移网络, Earth-Moon Triangular Libration Point Transfer Network, 轨道设计, 轨道力学, 平动点
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 地月三角平动点转移网络
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 地月三角平动点转移网络详解 | 术语定义
  description: 以月球为中心枢纽、连接地球、近地轨道、月球远距离逆行轨道与三角平动点区域的双脉冲转移网络。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 地月三角平动点转移网络详解 | 术语定义
  description: 以月球为中心枢纽、连接地球、近地轨道、月球远距离逆行轨道与三角平动点区域的双脉冲转移网络。
  image: /logo.png
permalink: /glossary/orbits/earth-moon-triangular-libration-point-transfer-network/
---

## 定义

地月三角平动点转移网络是以月球为中枢的转移网络：所有转移段的一端落在月球附近的远距离逆行轨道，另一端分别连接地球、近地轨道、地月 L2 附近的近直线晕轨道与三角平动点区域，每一段都用双脉冲转移实现。Capdevila 与 Howell 在 2018 年给出了这个网络的构建方法，并指出月球远距离逆行轨道因长期稳定而适合作为网络的枢纽 \cite{capdevilaTransferNetworkLinking2018}。

## 物理机制与工程价值

网络把地月空间的多个目的地组织成以 DRO 为中心的星型结构，任意两个目的地之间的行程都可以分解为先到 DRO 再出发的两段，从而减少需要维护的转移段数量。每段转移用双脉冲 Lambert 型解给出初值，再用微分修正纳入月球引力与太阳摄动。三角平动点区域的连接依赖 L4、L5 附近的准周期轨道与月球公转的共振，转移时间通常以月计。工程上这类网络适合在轨服务与货物中转，服务航天器长期驻留 DRO，按需求出发访问各个节点。

## 相关概念

- 轨道面共面约束（Coplanar Orbital Plane Constraint）
- [利萨如轨道（Lissajous Orbit）](/glossary/orbits/lissajous-orbit/)
- [高地球轨道（High Earth Orbit, HEO）](/glossary/other/heo/)
- [远距离逆行轨道（Distant Retrograde Orbit, DRO）](/glossary/orbits/distant-retrograde-orbit-dro/)
- [Lambert问题（Lambert Problem）](/glossary/orbits/lambert-problem/)
- [L4点（L4 Point）](/glossary/fundamentals/l4-point/)

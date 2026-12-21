---
title: Hénon f族轨道（Hénon f-Family Orbits）
description: Hénon在限制性三体问题中通过数值探索发现的周期轨道族之一。f族轨道的特征是飞行器围绕两个主天体运动，绕行方向与第三体公转方向相反，远距离逆行轨道即属于此族。
keywords: Hénon f族轨道, Hénon f-Family Orbits, 轨道, 动力学, 控制
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: Hénon f族轨道（Hénon f-Family Orbits）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: Hénon f族轨道详解 | 术语定义
  description: Hénon在限制性三体问题中通过数值探索发现的周期轨道族之一。f族轨道的特征是飞行器围绕两个主天体运动，绕行方向与第三体公转方向相反，远距离逆行轨道即属于此族。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Hénon f族轨道详解 | 术语定义
  description: Hénon在限制性三体问题中通过数值探索发现的周期轨道族之一。f族轨道的特征是飞行器围绕两个主天体运动，绕行方向与第三体公转方向相反，远距离逆行轨道即属于此族。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/hnon-f-family-orbits/
---

# Hénon f族轨道（Hénon f-Family Orbits）

## 定义

Hénon f 族轨道是 Hénon 对限制性三体问题进行数值探索时发现并编号的周期轨道族之一 \cite{henonNumericalExplorationRestricted1969}。该族的特征是航天器围绕两个主天体运动，绕行方向与主天体的公转方向相反，远距离逆行轨道即属于此族 \cite{minghuTransferLongTerm2014}。

## 物理机制与工程价值

Hénon 以垂直穿过 x 轴的对称轨道为对象，按几何形态把周期轨道分成若干族，并追踪每族随雅可比常数延拓时的稳定性变化，f 族是其中幅度大、逆行、同时包住两个主天体的一支。在地月系统中，f 族中距离较远的部分就是远距离逆行轨道：它在旋转坐标系里逆行，科氏力的恢复作用使其在线性意义上稳定，因此被考虑作为长期停泊与中转轨道 \cite{chenDistantRetrogradeOrbits2022}。族的延拓曲线在稳定性图上穿过倍周期等分岔点，分岔出的高周期轨道围绕 DRO 形成共振岛链，这是 DRO 周围稳定边界和黏附区结构的来源。

工程上，知道一条轨道属于 f 族，就能通过族的延拓关系快速找到不同尺寸的 DRO 作为设计初值，也能借助族的稳定性变化判断该段是否适合长期驻留。

## 相关概念

- [保守系统（Conservative System）](/glossary/dynamics/foundations/conservative-system/)
- [空间流形动力学（Space Manifold Dynamics, SMD）](/glossary/dynamics/libration-point-orbits/space-manifold-dynamics/)
- [RSW坐标系（Radial-Transverse-Normal Frame, RSW Frame）](/glossary/dynamics/libration-point-orbits/orbital-coordinate-frames/)
- [远距离逆行轨道（Distant Retrograde Orbit, DRO）](/glossary/orbits/distant-retrograde-orbit-dro/)
- [周期轨道族（Periodic Orbit Family）](/glossary/orbits/periodic-orbit-family/)
- [数值延拓（Numerical Continuation）](/glossary/dynamics/numerical-methods/continuation/)
- [稳定性指数（Stability Index）](/glossary/dynamics/libration-point-orbits/stability-index/)
- [黏附区（Sticky Region）](/glossary/dynamics/libration-point-orbits/sticky-region/)

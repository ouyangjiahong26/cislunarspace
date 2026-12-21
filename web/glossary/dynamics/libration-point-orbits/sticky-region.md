---
title: 黏附区（Sticky Region）
description: DRO稳定区与P3DRO黏附区共同构成的稳定屏障，阻止航天器偏离或进入DRO。黏附区寿命更长，使航天器在附近长期停留。
keywords: 黏附区, Sticky Region, 动力学, 最优控制, 轨迹优化
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 黏附区（Sticky Region）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 黏附区详解 | 术语定义
  description: DRO稳定区与P3DRO黏附区共同构成的稳定屏障，阻止航天器偏离或进入DRO。黏附区寿命更长，使航天器在附近长期停留。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 黏附区详解 | 术语定义
  description: DRO稳定区与P3DRO黏附区共同构成的稳定屏障，阻止航天器偏离或进入DRO。黏附区寿命更长，使航天器在附近长期停留。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/sticky-region/
---

# 黏附区（Sticky Region）

## 定义

黏附区是动力系统里黏附现象所在的相空间区域：混沌轨道在逃离之前会沿着 KAM 环面或共振岛的分层边界徘徊很长时间。在远距离逆行轨道研究中，DRO 稳定区与 P3DRO 周围的黏附区一起构成一道稳定屏障，使航天器难以从 DRO 附近偏离，也使外来轨迹难以直接进入 DRO。黏附区内轨迹的停留时间很长，航天器可在附近长期停留 \cite{wangMechanismAnalysisDRO2025}。

## 物理机制与工程价值

黏附来自稳定岛链之间的分界层相互交叠：岛与岛的分离层越靠近边界越薄，轨迹在这些薄层之间缓慢扩散，宏观上表现为卡住很久才离开。DRO 在地月系统中线性稳定，周围分布着倍周期等分岔产生的高周期轨道岛 \cite{asanoAnalysisPeriodmultiplyingBifurcations2022}，岛链之间的混沌带就是黏附区所在。从能量上看，这道屏障把稳定区内部与外部可达区分开，所以从外部低能进入 DRO 的轨迹必须穿过黏附区，可行解对进入时的几何与能量条件很敏感，需要借助日月引力和月球借力把轨迹送到合适的入口。所引研究在平面双圆限制性四体模型里分析低能进入 2:1 共振 DRO 的问题，黏附区为理解这类进入困难提供了一个动力学视角。

反过来，已停在黏附区附近的航天器漂出得很慢，可以用很少的轨道保持代价长期驻留。但进入该区域的碎片或废弃航天器也会长期滞留，这对编目和避让不利。

## 相关概念

- 三体问题（Three-Body Problem）
- 最优控制（Optimal Control）
- 轨迹优化（Trajectory Optimization）
- [拟周期远距离逆行轨道（Quasi-Periodic Distant Retrograde Orbit, QPDRO）](/glossary/orbits/quasi-periodic-dro/)
- [远距离逆行轨道（Distant Retrograde Orbit, DRO）](/glossary/orbits/distant-retrograde-orbit-dro/)
- [双圆限制性四体问题（Bicircular Restricted Four-Body Problem, BCR4BP）](/glossary/dynamics/libration-point-orbits/bcr4bp/)
- [KAM理论与长期稳定性（KAM Theory and Long-Term Stability）](/glossary/dynamics/libration-point-orbits/kam-theory/)

---
title: 轴向共振轨道（Axial Resonant Orbit, ARO）
description: 三维共振轨道的一种，关于x轴对称，类似平动点轨道中的轴向轨道，通过分岔理论从平面共振轨道产生。
keywords: 轴向共振轨道, Axial Resonant Orbit, ARO, ARO, 地月空间, cislunar
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 轴向共振轨道（Axial Resonant Orbit, ARO）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 轴向共振轨道详解 | 术语定义
  description: 三维共振轨道的一种，关于x轴对称，类似平动点轨道中的轴向轨道，通过分岔理论从平面共振轨道产生。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 轴向共振轨道详解 | 术语定义
  description: 三维共振轨道的一种，关于x轴对称，类似平动点轨道中的轴向轨道，通过分岔理论从平面共振轨道产生。
  image: /logo.png
permalink: /glossary/orbits/aro/
---

# 轴向共振轨道（Axial Resonant Orbit, ARO）

## 定义

轴向共振轨道是三维共振轨道的一类，其周期与月球公转周期成简单整数比，轨道关于 x 轴对称，并以垂直于 x 轴的方式穿越 x 轴，几何上类似平动点轨道族中的轴向轨道。它由平面共振轨道经分岔产生 \cite{vaqueroLeveragingResonantorbitManifolds2014}。

## 物理机制与工程价值

平面共振族沿雅可比常数延拓时，垂直稳定性指数会在某个成员处穿过临界值，平面轨道在该点分岔出三维族，按对称性分为轴向与垂直两类。共振轨道每个周期至少接近月球一次，等价于一次或多次天然借力，因此它的不变流形同时经过 L1 与 L2 附近，并与两侧平动点轨道的流形相交。借助这一结构，可以在 L1 侧与 L2 侧的晕轨道、Lyapunov 轨道之间搭起转移桥，而不必靠大脉冲变轨。

设计时先按周期比选出共振轨道，计算其流形与目标轨道流形的交点，再用微分修正把拼接处收敛。轴向与垂直两族对应不同的穿越几何，覆盖不同振幅的目标轨道。限制是共振轨道本身多不稳定，飞行时间长，对交点处的相位误差敏感。

## 相关概念

- 利差点轨道（Libration Point Orbit）
- 状态转移矩阵（State Transition Matrix）
- 六自由度（Six-Degree-of-Freedom）
- [高斯伪谱法（Gauss Pseudospectral Method）](/glossary/dynamics/optimal-control/pseudospectral-method/)
- [共振轨道族（Resonant Orbit Family）](/glossary/orbits/resonant-orbit-family/)
- [分岔（Bifurcation）](/glossary/orbits/bifurcation/)
- [轴向轨道（Axial Orbit）](/glossary/orbits/axial-orbit/)
- [垂直临界轨道（Vertical Critical Orbit）](/glossary/orbits/vertical-critical-orbit/)

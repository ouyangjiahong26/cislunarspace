---
title: 特殊长周期轨道（Special Long-Period Orbit, SLPO）
description: 基于平动点不变流形拼接形成的三体动力学轨道，由两条L1点Halo轨道及其低能转移轨道拼接而成，周期约79天，覆盖整个地月空间。
keywords: 特殊长周期轨道, Special Long-Period Orbit, SLPO, SLPO, 地月空间, cislunar
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 特殊长周期轨道（Special Long-Period Orbit, SLPO）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 特殊长周期轨道详解 | 术语定义
  description: 基于平动点不变流形拼接形成的三体动力学轨道，由两条L1点Halo轨道及其低能转移轨道拼接而成，周期约79天，覆盖整个地月空间。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 特殊长周期轨道详解 | 术语定义
  description: 基于平动点不变流形拼接形成的三体动力学轨道，由两条L1点Halo轨道及其低能转移轨道拼接而成，周期约79天，覆盖整个地月空间。
  image: /logo.png
permalink: /glossary/orbits/slpo/
---

# 特殊长周期轨道（Special Long-Period Orbit, SLPO）

## 定义

特殊长周期轨道是基于平动点不变流形拼接形成的三体动力学轨道，由两条 L1 点晕轨道及其之间的低能转移轨道拼接而成，周期约 79 天，轨道范围覆盖整个地月空间 \cite{tengAutonomousOrbitDetermination2025}。

## 物理机制与工程价值

单条晕轨道局限在 L1 附近的局部区域，而把一条晕轨道的不稳定流形与另一条晕轨道的稳定流形在相位与能量匹配处拼接，航天器就能沿低能弧段在两条轨道之间转移，来回闭合后形成一条周期为各段之和的长周期轨道。因为拼接弧段从地球附近一直延伸到月球以远，整条轨道扫过地月空间的大部分区域，这是它被称为特殊长周期轨道的原因。周期长、尺度大，也使它对拼接处的误差敏感，需要在星历模型中用微分修正保持闭合。

在导航应用里，多颗卫星分布在这种轨道的不同相位上，彼此之间形成很长的星间基线，通过星间测距就能自主定轨并守时，减少对地面站的依赖。轨道覆盖广，也让地面用户与环月用户都能被服务到。

## 相关概念

- 状态转移矩阵（State Transition Matrix）
- 六自由度（Six-Degree-of-Freedom）
- [高斯伪谱法（Gauss Pseudospectral Method）](/glossary/dynamics/optimal-control/pseudospectral-method/)
- [圆型非线性相对运动方程（Circular Non-linear Equations of Relative Motion）](/glossary/dynamics/relative-guidance-control/cnerm/)
- [晕轨道（Halo Orbit）](/glossary/orbits/halo-orbit/)
- [异宿轨道转移（Heteroclinic Orbit Transfer）](/glossary/dynamics/libration-point-orbits/heteroclinic-orbit-transfer/)
- [流形连接（Manifold Connection）](/glossary/orbits/manifold-connection/)
- [轨道保持（Stationkeeping）](/glossary/orbits/stationkeeping/)

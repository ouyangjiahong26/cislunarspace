---
title: 流形插入（Manifold Insertion）
description: 直接晕轨道转移中的第二次脉冲机动，在流形段上某点执行切向脉冲，使航天器进入流形段并沿稳定流形渐近飞向目标晕轨道。
keywords: 流形插入, Manifold Insertion, ΔV_MI, 轨道, 转移, 周期轨道
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 流形插入（Manifold Insertion）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 流形插入详解 | 术语定义
  description: 直接晕轨道转移中的第二次脉冲机动，在流形段上某点执行切向脉冲，使航天器进入流形段并沿稳定流形渐近飞向目标晕轨道。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 流形插入详解 | 术语定义
  description: 直接晕轨道转移中的第二次脉冲机动，在流形段上某点执行切向脉冲，使航天器进入流形段并沿稳定流形渐近飞向目标晕轨道。
  image: /logo.png
permalink: /glossary/orbits/vmi/
---

# 流形插入（Manifold Insertion）

## 定义

流形插入是直接晕轨道转移中的第二次脉冲机动：航天器飞抵转移段与流形段的交接处时施加切向脉冲，使脉冲后的状态落在目标晕轨道的稳定流形上，此后不再机动，沿流形渐近飞向目标晕轨道 \cite{parkerDirectLunarHalo2008,gordon2008transfers}。

## 物理机制与工程价值

稳定流形是渐近趋向晕轨道的轨线集合，在旋转坐标系中呈管状，越靠近晕轨道越收拢，越远离越展开。流形插入的约束是脉冲后的状态满足目标晕轨道的雅可比常数并位于流形管内。插入点沿流形的位置决定到达流形所需的速度改变与对到达时刻、位置的要求，流形管越细处对状态精度要求越高。插入点越远离晕轨道，可选位置越多，飞行时间越长。这一取舍决定了插入点是直接转移设计里最费燃料的变量之一。

工程上把转移段与流形段放在同一个微分修正问题里求解：以出发条件、插入点在流形上的相位和积分时长为变量，使脉冲前后的速度失配最小，再过渡到星历模型。利用月球近旁飞越改变能量的转移，也以同样方式在 L2 晕轨道的稳定流形上收尾 \cite{gordon2008transfers}。

## 相关概念

- 月球自由返回轨道（Lunar Free-Return Orbit, LFO）
- [弱稳定边界弹道转移（Weak Stability Boundary-like Ballistic Transfer, WSB-like）](/glossary/orbits/weak-stability-boundary-transfer-trajectory/)
- [平面月球轨道（Planar Lunar Orbit）](/glossary/orbits/moon-centered-orbit/)
- [低推力轨道转移（Low-thrust Orbit Transfer）](/glossary/orbits/low-thrust-orbit-transfer/)
- [Halo轨道插入（Halo Orbit Insertion, HOI）](/glossary/orbits/hoi/)
- [稳定流形插入（Stable Manifold Insertion, MOI）](/glossary/orbits/moi/)
- [不变流形（Invariant Manifold）](/glossary/dynamics/libration-point-orbits/invariant-manifold/)

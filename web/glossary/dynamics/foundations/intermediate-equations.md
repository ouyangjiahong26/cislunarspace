---
title: 中间方程（Intermediate Equations）
description: 介于双圆问题和真实运动方程之间的简化模型，仅保留与太阳会合周期相同的周期项及其时间独立项，用于计算中间周期轨道。
keywords: 中间方程, Intermediate Equations, 轨道动力学, 多体问题, 平动点
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 中间方程（Intermediate Equations）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 中间方程详解 | 术语定义
  description: 介于双圆问题和真实运动方程之间的简化模型，仅保留与太阳会合周期相同的周期项及其时间独立项，用于计算中间周期轨道。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 中间方程详解 | 术语定义
  description: 介于双圆问题和真实运动方程之间的简化模型，仅保留与太阳会合周期相同的周期项及其时间独立项，用于计算中间周期轨道。
  image: /logo.png
permalink: /glossary/dynamics/foundations/intermediate-equations/
---

# 中间方程（Intermediate Equations）

## 定义

中间方程是介于双圆问题和真实运动方程之间的简化模型，只保留与太阳会合周期相同的周期项及其时间独立项，用来计算中间周期轨道 \cite{gomezDynamicsMissionDesign2001f}。

## 物理机制与工程价值

双圆问题假设地球绕太阳、月球绕地球都做圆周运动，写在随地球与月球一起旋转的坐标系里，太阳以会合周期运动，方程显含时间而不是自治的。真实模型中地球轨道有偏心率、月球轨道有倾角和偏心率，太阳在旋转坐标系里以会合周期缓慢移动，运动方程显含时间。把太阳摄动项按会合周期角展成 Fourier 级数，中间方程只保留常数项和一次谐波，丢掉高次谐波，得到一个以会合周期为周期的周期系数方程组。

周期系数方程可以应用 Floquet 理论，在中间模型里算出周期解。这些中间周期轨道比双圆问题里的周期轨道更接近真实模型中的拟周期轨道，再经过小幅修正就能过渡到准双圆模型或星历模型 \cite{andreuQuasibicircularProblem1998}。地月平动点轨道的设计里，这一步常用来构造高保真模型中微分修正的初值，太阳摄动引起的周期和稳定性变化也在这一层模型里得到体现。

## 相关概念

- 平动点轨道（Libration Point Orbit）
- [不变流形（Invariant Manifold）](/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- 脉冲机动（Impulsive Maneuver）
- [晕轨道（Halo Orbit）](/glossary/orbits/halo-orbit/)
- [双圆限制性四体问题（Bicircular Restricted Four-Body Problem）](/glossary/dynamics/libration-point-orbits/bcr4bp/)
- [会合周期（Synodic Period）与会合频率](/glossary/fundamentals/synodic-period/)
- [两级微分修正（Two-Level Differential Correction）](/glossary/dynamics/numerical-methods/two-level-differential-correction/)

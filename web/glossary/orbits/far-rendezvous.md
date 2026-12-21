---
title: 远距离交会（Far Rendezvous）
description: 交会过程的第一阶段，追踪航天器从数十公里外用多脉冲逼近目标轨道并建立相对导航。
keywords: 远距离交会, Far Rendezvous, 轨道设计, 轨道转移, 周期轨道
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 远距离交会（Far Rendezvous）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 远距离交会详解 | 术语定义
  description: 交会过程的第一阶段，追踪航天器从数十公里外用多脉冲逼近目标轨道并建立相对导航。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 远距离交会详解 | 术语定义
  description: 交会过程的第一阶段，追踪航天器从数十公里外用多脉冲逼近目标轨道并建立相对导航。
  image: /logo.png
permalink: /glossary/orbits/far-rendezvous/
related:
  - ref: navigation/proximity-operations
    relation: related
---

## 定义

远距离交会是交会对接过程的第一阶段，追踪航天器从与目标相距数十到数百公里的位置出发，经多次脉冲机动逼近到目标轨道后方几公里处，为近距离交会建立初始条件。这一阶段主要依靠地面测控或星上自主测轨确定绝对状态，相对状态由绝对状态之差给出，制导采用 Lambert 解或 CW 方程的多脉冲方案 \cite{lizy-destrezRendezvousStrategiesVicinity2019}。

## 物理机制与工程价值

远距离交会的核心是相位调整与安全逼近。追踪器先进入略低于目标的调相轨道，利用轨道周期的差异追赶目标，到达目标后方合适距离时抬升轨道，使相对速度衰减到接近零。地月空间的远距离交会有两类特殊场景：在平动点轨道附近，相对运动由强非线性动力学支配，CW 线性化只在极短距离内成立，需要用流形与非线性制导；在环月轨道，月球非球形引力使相对轨道漂移，调相策略要考虑摄动。远距离交会结束时追踪器进入相对导航传感器的作用范围，交会雷达或光学相机接管，转入近距离交会。

## 相关概念

- 周期轨道（Periodic Orbit）
- 平动点轨道（Libration Point Orbit）
- [接近操作（Proximity Operations）](/glossary/navigation/proximity-operations/)
- [Lambert问题（Lambert Problem）](/glossary/orbits/lambert-problem/)
- [月球上升飞行器（LAE）](/glossary/programs/lunar-ascent-element/)

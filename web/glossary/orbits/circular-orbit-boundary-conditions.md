---
title: 圆形轨道边界条件（Circular Orbit Boundary Conditions）
description: 以圆形轨道位置和速度作为边值问题起点和终点的条件设置，是连续推力转移分析的基本假设。
keywords: 圆形轨道边界条件, Circular Orbit Boundary Conditions, 轨道, 周期轨道, Halo轨道
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 圆形轨道边界条件（Circular Orbit Boundary Conditions）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 圆形轨道边界条件详解 | 术语定义
  description: 以圆形轨道位置和速度作为边值问题起点和终点的条件设置，是连续推力转移分析的基本假设。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 圆形轨道边界条件详解 | 术语定义
  description: 以圆形轨道位置和速度作为边值问题起点和终点的条件设置，是连续推力转移分析的基本假设。
  image: /logo.png
permalink: /glossary/orbits/circular-orbit-boundary-conditions/
---

# 圆形轨道边界条件（Circular Orbit Boundary Conditions）

## 定义

圆形轨道边界条件指在连续推力转移的两点边值问题里，把起点与终点的位置和速度约束在圆轨道上：位置半径等于给定值，速度等于当地圆速度且垂直于径向。它是连续推力转移分析的基本假设 \cite{thorneOptimalContinuousthrustOrbit1996}。

## 物理机制与工程价值

圆轨道约束把端点的六个状态量压缩到一个自由量，即航天器在圆轨道上的相位，其余五个由半径决定，边值问题因此适定，求解只需对相位、飞行时间与控制量迭代。相切条件还简化了横截条件：端点处的位置协态只需满足沿径向的约束，启动与关机时刻的判断归结为关于相位角和转移角的方程。按半径比与转移角参数化，就得到一族转移解，可供延拓与快速查表。

在地月转移里，这一假设对应近地停泊轨道与目标圆轨道（如环月低轨）两端，转移角由两端的相位差给定。它的限制是忽略了端轨道的偏心率与摄动，端轨道偏心率越大、摄动越强，圆轨道假设带来的误差越大，所以求得的解只作初值，后续要在高精度模型里修正。

## 相关概念

- [异系统Halo轨道（Heterospace-system Halo Orbit）](/glossary/orbits/halo-orbit/)
- [晕轨道族（Halo Orbit Family）](/glossary/orbits/halo-orbit/)
- 转移-停泊-交会一体化轨道设计（Integrated Transfer-Parking-Rendezvous Orbit Design）
- [低推力轨道转移（Low-thrust Orbit Transfer）](/glossary/orbits/low-thrust-orbit-transfer/)
- [初始周期轨道（Initial Periodic Orbit）](/glossary/orbits/ipo/)
- [控制加速度（Control Acceleration）](/glossary/orbits/control-acceleration/)
- [多重打靶法（Multiple Shooting Method）](/glossary/orbits/multiple-shooting/)

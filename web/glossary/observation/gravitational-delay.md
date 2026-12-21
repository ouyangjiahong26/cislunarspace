---
title: 引力时延（Gravitational Delay）
description: 电磁信号经过大质量天体附近时由引力场引起的额外传播时延，地月精密测距必须扣除。
keywords: Gravitational Delay, 引力时延, 测量, 跟踪, 雷达
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 引力时延（Gravitational Delay）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 引力时延详解 | 术语定义
  description: 电磁信号经过大质量天体附近时由引力场引起的额外传播时延，地月精密测距必须扣除。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 引力时延详解 | 术语定义
  description: 电磁信号经过大质量天体附近时由引力场引起的额外传播时延，地月精密测距必须扣除。
  image: /logo.png
permalink: /glossary/observation/gravitational-delay/
---

## 定义

引力时延是广义相对论效应：电磁信号在引力场中传播时，路径弯曲与时间膨胀使传播时间比平直时空的直线传播更长。当天体位于信号路径附近时，额外时延为 $\Delta t=\dfrac{2GM}{c^3}\ln\dfrac{r_1+r_2+R}{r_1+r_2-R}$，其中 $r_1$、$r_2$ 是天体到两端点的距离，$R$ 是两端点间距。这一结果由 Shapiro 于 1964 年给出，也称 Shapiro 时延，是太阳系检验广义相对论的四大经典实验之一 \cite{valladoFundamentalsAstrodynamicsApplications2022}。

## 物理机制与工程价值

量级随天体质量与几何变化。地月链路中地球引力引起的时延约几十皮秒，月球约 1 皮秒以内，太阳在合日附近可达百微秒量级。地月距离测量、甚长基线干涉测量与双程测距的精度已进入毫米与皮秒量级，引力时延必须逐项扣除，否则直接进入钟差与测站坐标的估计。探测器定轨中，太阳、地球、月球的引力时延按信号路径逐段计算，并与对流层、电离层时延一起作为观测量改正。

## 相关概念

- 单脉冲雷达（Monopulse Radar）
- 像素偏斜（Pixel Skewing）
- 地面跟踪（Ground Tracking）
- 状态监测（State Monitoring）
- [星间测距（Inter-Satellite Ranging）](/glossary/navigation/inter-satellite-ranging/)
- [甚长基线干涉测量（Very Long Baseline Interferometry）](/glossary/navigation/vlbi/)
- [摄动与力模型](/glossary/dynamics/perturbation-models/)

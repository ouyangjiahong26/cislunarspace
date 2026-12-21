---
title: 标称轨道（Nominal Orbit）
description: 设计的参考轨道状态，如标称Halo轨道，是实际流形偏离和优化的基准 。
keywords: 标称轨道, Nominal Orbit, 轨道设计, 周期轨道, 转移轨道
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 标称轨道（Nominal Orbit）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 标称轨道详解 | 术语定义
  description: 设计的参考轨道状态，如标称Halo轨道，是实际流形偏离和优化的基准 。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 标称轨道详解 | 术语定义
  description: 设计的参考轨道状态，如标称Halo轨道，是实际流形偏离和优化的基准 。
  image: /logo.png
permalink: /glossary/orbits/nominal-orbit/
---

# 标称轨道（Nominal Orbit）

## 定义

标称轨道是设计阶段按名义动力学模型与名义参数求得、用作飞行中偏离度量与修正基准的参考轨道状态序列，如标称晕轨道。地月空间的标称轨道通常从圆型限制性三体问题的周期解出发，再在星历模型下用微分修正收敛得到 \cite{gomezDynamicsMissionDesign2001Vol1}。

## 物理机制与工程价值

标称轨道的实质是一组带历元的状态量以及沿线的状态转移关系。平动点附近的周期轨道大多线性不稳定，偏离沿不稳定方向按指数放大，标称轨道上任何一点的偏差都会随时间增长。工程上正是利用这一放大关系，把导航残差折算成未来时刻的预测误差，并据此安排修正机动的时刻与大小 \cite{duOrbitalPerturbationAnalysis2022}。

在设计流程中，标称轨道把幅值、周期、与地球和月球的几何关系以及通信观测条件固定为一组离散时刻的状态，转移轨道、入轨机动与保持策略都以它为参照。低推力任务的标称轨道还含推力弧段，机动执行偏差会改变后续整条轨迹，因此标称解常与控制律联合生成，并随飞行进程更新 \cite{duOrbitalPerturbationAnalysis2022}。

## 相关概念

- 同宿轨道连接（Homoclinic Connection）
- [z振幅（Z-amplitude）](/glossary/orbits/halo-orbit/)
- 平面窗口（Plane Window）
- [长路径转移轨道（Long-Path Transfer Orbit）](/glossary/orbits/long-path-transfer-orbit/)
- [标称转移（Nominal Transfer）](/glossary/orbits/nominal-transfer/)
- [近直线晕轨道（Near Rectilinear Halo Orbit, NRHO）](/glossary/orbits/nrho/)
- [轨道保持（Stationkeeping）](/glossary/orbits/stationkeeping/)

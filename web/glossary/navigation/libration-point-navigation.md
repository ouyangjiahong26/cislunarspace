---
title: 地月拉格朗日点导航（Libration Point Navigation）
description: 利用地月系统L1和L2平动点附近的引力不对称性，通过星间链路实现绝对定位的导航体制。
keywords: 地月拉格朗日点导航, Libration Point Navigation, 导航, 定轨, GNSS
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 地月拉格朗日点导航（Libration Point Navigation）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 地月拉格朗日点导航详解 | 术语定义
  description: 利用地月系统L1和L2平动点附近的引力不对称性，通过星间链路实现绝对定位的导航体制。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 地月拉格朗日点导航详解 | 术语定义
  description: 利用地月系统L1和L2平动点附近的引力不对称性，通过星间链路实现绝对定位的导航体制。
  image: /logo.png
permalink: /glossary/navigation/libration-point-navigation/
---

# 地月拉格朗日点导航（Libration Point Navigation）

## 定义

地月拉格朗日点导航是利用地月系统 L1 和 L2 平动点附近引力场的不对称性，通过星间链路测距实现航天器绝对定位的导航体制。它与只能确定相对几何的星间测距不同，不需要地面测控支持即可给出地心坐标系下的绝对轨道 \cite{tengAutonomousOrbitDetermination2025}。

## 物理机制与工程价值

单纯的星间测距只能约束两颗卫星之间的距离，整个星座沿轨道平移或旋转后距离不变，所以只有相对测量时绝对位置不可观测。平动点附近的动力学打破了这种对称性：L1、L2 附近地球与月球的引力加上旋转坐标系的离心力后接近平衡，微小的位置变化就会打破这种平衡，使轨道周期、振幅和相位随之变化。当一颗参考卫星位于平动点轨道、用户位于月球附近或地月转移轨道上时，两者之间距离的变化与各自的绝对位置一一对应，引力不对称性把相对测量转化成了绝对信息。地月平动点导航把参考星布设在平动点轨道上，通过星间链路同时获得距离和距离变化率，在星上用卡尔曼型滤波器联合估计参考星与用户的轨道，从而实现自主定轨。影响定轨精度的因素包括链路噪声、动力学模型误差、太阳引力与光压建模误差以及观测几何，对这些因素的仿真分析表明，合理选择参考星位置和观测弧段是保证精度的关键 \cite{OuYangJiaYiDiYuePingDongDianDaoHangYingXiangYinSuFangZhenFenXi2019}。工程价值在于减少对地面深空测控网的依赖，基于特殊长周期轨道的导航系统在自主定轨、守时与服务性能方面的分析验证了这一体制的可行性 \cite{tengAutonomousOrbitDetermination2025}。其限制是可观测性依赖用户与平动点的相对几何，用户远离平动点、与参考星共线或距离过远时精度下降。

## 相关概念

- 单差观测（Single-Difference Observation）
- 芯片级原子钟（Chip Scale Atomic Clock）
- 粒子滤波（Particle Filter）
- 测轨误差（Orbit Determination Error）
- [平动点引力不对称](/glossary/fundamentals/gravitational-asymmetry-at-libration-points/)
- [联络导航（Liaison Navigation）](/glossary/navigation/liaison-navigation/)
- [平动点导航星座（Libration Point Navigation Constellation）](/glossary/navigation/libration-point-navigation-constellation/)
- [星间测距（Inter-Satellite Ranging）](/glossary/navigation/inter-satellite-ranging/)
- [自主定轨（Autonomous Orbit Determination）](/glossary/navigation/aod/)

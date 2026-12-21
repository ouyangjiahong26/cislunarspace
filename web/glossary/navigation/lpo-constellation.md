---
title: 地月平动点轨道星座（LPO Constellation）
description: 以地月平动点轨道（LPO）为基础卫星轨道，通过优化配置多颗卫星实现地月空间通信与导航服务的星座系统。相比传统卫星轨道，平动点轨道提供更多样化的轨道选项和更灵活的空间布局。
keywords: 地月平动点轨道星座, LPO Constellation
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 地月平动点轨道星座（LPO Constellation）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 地月平动点轨道星座详解 | 术语定义
  description: 以地月平动点轨道（LPO）为基础卫星轨道，通过优化配置多颗卫星实现地月空间通信与导航服务的星座系统。相比传统卫星轨道，平动点轨道提供更多样化的轨道选项和更灵活的空间布局。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 地月平动点轨道星座详解 | 术语定义
  description: 以地月平动点轨道（LPO）为基础卫星轨道，通过优化配置多颗卫星实现地月空间通信与导航服务的星座系统。相比传统卫星轨道，平动点轨道提供更多样化的轨道选项和更灵活的空间布局。
  image: /logo.png
permalink: /glossary/navigation/lpo-constellation/
---

# 地月平动点轨道星座（LPO Constellation）

## 定义

地月平动点轨道星座是以地月平动点轨道（LPO）作为基础卫星轨道，通过优化多颗卫星的轨道类型、振幅和相位配置，在地月空间提供通信与导航服务的星座系统。与传统的开普勒轨道相比，平动点轨道提供了更多样的轨道选项和更灵活的空间布局 \cite{tengAutonomousOrbitDetermination2025}。

## 物理机制与工程价值

地月 L1、L2 附近的平动点轨道族包含平面与垂直 Lyapunov 轨道、Halo 轨道、近直线晕轨道以及拟周期轨道，它们在振幅、周期、稳定性和相对地球与月球的视角上各不相同：有的几乎同时看到月球背面与地球，适合做通信中继。有的面外振幅大，对月球极区有长时间的高仰角覆盖。有的周期长，便于用少量卫星维持对地月空间的持续服务。星座设计把轨道类型、各轨道上的卫星数、振幅和相位作为决策变量，以覆盖重数、几何精度衰减因子、导航精度、部署与维持代价为目标进行优化，多目标优化框架可以在这些相互冲突的指标之间给出帕累托前沿 \cite{heMultiobjectiveOptimizationLunar2023}。基于特殊长周期轨道的导航系统研究进一步分析了这类星座在自主定轨、守时和服务性能方面的表现 \cite{tengAutonomousOrbitDetermination2025}。工程上的限制是：Halo 和 Lyapunov 轨道动力学不稳定，需要周期性的轨道保持机动。平动点轨道距月面远，信号强度和定位几何不如近月轨道。部署需要从地球出发的转移轨道，入轨成本高于近月轨道。因此平动点轨道星座常与近月轨道或地球导航星座混合使用。

## 相关概念

- 月面接收机（Lunar Surface Receiver）
- [精度衰减因子（Dilution of Precision, DOP）](/glossary/navigation/dilution-of-precision/)
- [星间测距（Satellite-to-Satellite Tracking, SST）](/glossary/navigation/inter-satellite-ranging/)
- [平动点周期轨道（Libration Point Orbit, LPO）](/glossary/orbits/libration-point-periodic-orbit/)
- [导航星座（Navigation Constellation）](/glossary/navigation/navigation-constellation/)
- [平动点导航星座（Libration Point Navigation Constellation）](/glossary/navigation/libration-point-navigation-constellation/)
- [晕轨道（Halo Orbit）](/glossary/orbits/halo-orbit/)
- [近直线晕轨道（Near-Rectilinear Halo Orbit, NRHO）](/glossary/orbits/nrho/)

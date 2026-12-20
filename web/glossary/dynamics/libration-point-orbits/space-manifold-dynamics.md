---
title: 空间流形动力学（Space Manifold Dynamics）
description: 将动力系统理论应用于航天任务设计的统称。以平动点周期轨道、不变流形、流形拼接为核心工具，把多体引力环境中的相空间结构转化为低燃料消耗的转移通道。
keywords: 空间流形动力学, Space Manifold Dynamics, SMD, 动力系统方法, Dynamical Systems Approach, 不变流形, 平动点轨道, 低能转移, 流形拼接
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: 空间流形动力学（Space Manifold Dynamics）
  desc: 动力系统方法在航天任务设计中的应用统称。
  image: /logo.png
og:
  title: 空间流形动力学详解 | 动力系统与任务设计
  description: 将动力系统理论应用于航天任务设计的统称。以平动点周期轨道、不变流形、流形拼接为核心工具。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 空间流形动力学详解 | 动力系统与任务设计
  description: 将动力系统理论应用于航天任务设计的统称。以平动点周期轨道、不变流形、流形拼接为核心工具。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/space-manifold-dynamics/
aliases:
  - 空间流形动力学
  - Space Manifold Dynamics
  - SMD
  - 动力系统方法
  - Dynamical Systems Approach
related:
  - ref: dynamics/libration-point-orbits/invariant-manifold
    relation: related
  - ref: dynamics/libration-point-orbits/low-energy-transfer
    relation: related
  - ref: dynamics/libration-point-orbits/center-manifold
    relation: related
  - ref: dynamics/libration-point-orbits/heteroclinic-orbit-transfer
    relation: related
  - ref: dynamics/libration-point-orbits/cr3bp
    relation: related
---

# 空间流形动力学（Space Manifold Dynamics）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

空间流形动力学（Space Manifold Dynamics, SMD）是把动力系统理论应用于航天任务设计的统称，核心是借助相空间中的不变流形、平动点周期轨道、异宿或同宿连接来构造低燃料消耗的转移轨道\cite{perozziSpaceManifoldDynamics2010,koonDynamicalSystemsThreeBody2000}。它不把多体引力当作需要抵消的误差，而是把流形管、颈口、共振结构当作可规划的运输通道。

## 核心构成

SMD 的分析对象是圆形限制性三体问题（[CR3BP](/glossary/dynamics/libration-point-orbits/cr3bp/)）及其扩展模型中的相空间结构。平动点附近的 Lyapunov 轨道、Halo 轨道、Lissajous 轨道提供基准周期或拟周期解，其稳定流形与不稳定流形在相空间中形成管道，把不同区域连接起来\cite{gomezDynamicsMissionDesign2001b}。设计者由[单值矩阵](/glossary/dynamics/libration-point-orbits/monodromy-matrix/)的特征向量构造流形初值，沿时间正向或反向积分得到管道，再在[庞加莱截面](/glossary/dynamics/libration-point-orbits/poincare-section/)上寻找不同管道的交点，用[微分修正](/glossary/dynamics/numerical-methods/differential-correction/)把近似交点收敛为满足任务约束的轨迹\cite{howellTransfersEarthMoon2006}。

这条方法链包含三个层次。周期轨道的计算与延拓给出基准解。不变流形的生成与拼接把基准解扩展为跨区域的通道。拼接结果的轨道确定与保持把几何方案落到工程可实现的轨迹。中心流形约化、Floquet 模态、KAM 理论用于判断稳定性与长期行为，低能转移、弹道捕获、异宿轨道转移是它的典型应用。

## 与相邻概念的分工

SMD 是方法论层面的统称，不替代具体的数学对象与转移类型。[不变流形](/glossary/dynamics/libration-point-orbits/invariant-manifold/)是它使用的基本几何对象，[中心流形](/glossary/dynamics/libration-point-orbits/center-manifold/)与法向双曲不变流形是约化平动点动力学的工具，[低能转移](/glossary/dynamics/libration-point-orbits/low-energy-transfer/)描述一类以极小燃料为目标的转移结果，[异宿轨道转移](/glossary/dynamics/libration-point-orbits/heteroclinic-orbit-transfer/)描述跨两个周期轨道的具体连接方式。读者需要流形计算细节时应查阅不变流形词条，需要任务级转移设计时应查阅低能转移词条。

## 适用边界

SMD 的适用前提是引力多体结构在任务时间尺度内可近似为自治或周期时变的动力系统。强摄动、频繁机动或大气阻力主导的场景里，流形管道的几何结构会被破坏，方法退化为提供初值或定性判断。流形管道还对初始条件敏感，工程实现需要导航误差与轨道保持的配合。

## 相关概念

- [不变流形（Invariant Manifold）](/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [低能转移（Low-Energy Transfer）](/glossary/dynamics/libration-point-orbits/low-energy-transfer/)
- [中心流形与法向双曲不变流形（Center Manifold & NHIM）](/glossary/dynamics/libration-point-orbits/center-manifold/)
- [异宿轨道转移（Heteroclinic Orbit Transfer）](/glossary/dynamics/libration-point-orbits/heteroclinic-orbit-transfer/)
- [圆形限制性三体问题（CR3BP）](/glossary/dynamics/libration-point-orbits/cr3bp/)

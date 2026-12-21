---
title: DRO捕获投影面（DRO Capture Projection Surface）
description: 以月球为中心、半径取月球引力作用范围五倍的球面，用于记录远距离逆行轨道捕获轨迹与转移轨迹的交点。
keywords: DRO捕获投影面, DRO Capture Projection Surface, 观测, 传感器, 态势感知
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: DRO捕获投影面（DRO Capture Projection Surface）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: DRO捕获投影面详解 | 术语定义
  description: 以月球为中心、半径取月球引力作用范围五倍的球面，用于记录远距离逆行轨道捕获轨迹与转移轨迹的交点。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: DRO捕获投影面详解 | 术语定义
  description: 以月球为中心、半径取月球引力作用范围五倍的球面，用于记录远距离逆行轨道捕获轨迹与转移轨迹的交点。
  image: /logo.png
permalink: /glossary/observation/dro-capture-projection-surface/
---

## 定义

DRO 捕获投影面是以月球为中心、半径取月球引力作用范围（SOI）半径五倍的球面。远距离逆行轨道的捕获轨迹与外来转移轨迹在该球面上的穿越点被记录下来，两组轨迹在投影面上的交点就是可以拼接的位置，拼接后的轨迹即从转移段进入捕获段再进入 DRO 的完整路径 \cite{wangMechanismAnalysisDRO2025}。

## 物理机制与工程价值

投影面的作用是把高维的拼接问题降为二维匹配：捕获轨迹族按初始条件在投影面上形成一条曲线，转移轨迹族形成另一条曲线，两曲线的交点给出拼接点与所需的脉冲。半径取五倍 SOI 使球面位于月球引力主导区域之外、地月空间内部，既避开月球非球形摄动，又能覆盖到达端的能量范围。交点处的位置与速度差决定拼接脉冲，交点的分布决定捕获窗口。该方法是 Wang 等分析 DRO 捕获机理与低能转移门户的基础工具。

## 相关概念

- 在轨标定（On-orbit Calibration）
- 多源信息融合（Multi-Source Information Fusion）
- 视线测量（Line-of-Sight Measurement）
- 精度标校（Precision Calibration）
- [远距离逆行轨道（Distant Retrograde Orbit, DRO）](/glossary/orbits/distant-retrograde-orbit-dro/)
- [低能转移（Low-Energy Transfer）](/glossary/orbits/low-energy-transfer/)
- [庞加莱截面（Poincaré Section / Surface of Section）](/glossary/dynamics/libration-point-orbits/poincare-section/)

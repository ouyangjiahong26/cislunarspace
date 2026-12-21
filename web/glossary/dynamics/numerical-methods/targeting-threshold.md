---
title: 瞄准阈值（Targeting Threshold）
description: 控制器内部用于收敛判断的容忍度。在PC-SCoP中显式作为约束条件给出，取代了微分修正中非直觉的权重参数，可直接从任务需求推导。
keywords: 瞄准阈值, Targeting Threshold, 动力学, 控制, 优化, 稳定性分析
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 瞄准阈值（Targeting Threshold）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 瞄准阈值（Targeting Threshold）详解 | 术语定义
  description: 控制器内部用于收敛判断的容忍度。在PC-SCoP中显式作为约束条件给出，取代了微分修正中非直觉的权重参数，可直接从任务需求推导。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 瞄准阈值（Targeting Threshold）详解 | 术语定义
  description: 控制器内部用于收敛判断的容忍度。在PC-SCoP中显式作为约束条件给出，取代了微分修正中非直觉的权重参数，可直接从任务需求推导。
  image: /logo.png
permalink: /glossary/dynamics/numerical-methods/targeting-threshold/
---

# 瞄准阈值（Targeting Threshold）

## 定义

瞄准阈值是控制器内部用于判断瞄准是否收敛的容忍度。在 PC-SCoP 站位保持方法中，它以显式约束的形式给出，取代微分修正中含义不直观的权重参数，可以直接从任务需求推导 \cite{shimaneOptimizationbasedPhaseconstrainedXaxis2025}。

## 物理机制与工程价值

平动点轨道附近的误差沿不稳定方向指数增长，站位保持的通常做法是在轨道与 x 轴相交等事件点施加脉冲，把轨道拉回参考轨道附近。PC-SCoP 把每次事件点的机动设计写成一个序列二阶锥规划：目标函数衡量机动代价，约束则要求下一次穿越 x 轴时的状态与参考状态之差落在瞄准阈值给定的范围内，并对近月点通过时刻加上相位约束，防止航天器相对参考轨道超前或滞后 \cite{shimaneOptimizationbasedPhaseconstrainedXaxis2025}。

与把位置误差和速度误差加权求和的微分修正不同，阈值直接对应允许偏离参考轨道多远这类任务指标，每个约束的松紧都有明确的物理含义，也便于在推进剂消耗与跟踪精度之间取舍。阈值取得过紧，每次机动都变大，且对导航误差敏感。取得过松，轨道漂移积累，可能违反相位约束或进入难以恢复的状态。该参数在高保真星历模型的蒙特卡洛仿真中被用作可调的设计量。

## 相关概念

- [雅可比积分（Jacobi Integral）](/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [科氏定理（Coriolis Theorem）](/glossary/dynamics/foundations/coriolis-theorem/)
- 速度函数（Velocity Function）
- [轨道保持（Stationkeeping）](/glossary/orbits/stationkeeping/)
- [微分修正与打靶法](/glossary/dynamics/numerical-methods/differential-correction/)
- [单圈xz平面穿越控制](/glossary/dynamics/foundations/single-revolution-xz-plane-crossing-control/)

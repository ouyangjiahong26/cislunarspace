---
title: 最优延续策略（Optimal Continuation Strategy, OCS）
description: 一种平动点轨道驻留机动算法。不依赖参考轨迹，而是通过微分修正和非线性优化，在后续1至2圈轨道周期的x-z截面穿越点上施加位置或速度约束，使航天器始终留在平动点轨道附近。ARTEMIS任务实测年度驻留DV约5至7 m/s。
keywords: 最优延续策略, Optimal Continuation Strategy, OCS, OCS, 轨道优化, 粒子群, 遗传算法, 控制理论
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 最优延续策略（Optimal Continuation Strategy, OCS）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 最优延续策略详解 | 术语定义
  description: 一种平动点轨道驻留机动算法。不依赖参考轨迹，而是通过微分修正和非线性优化，在后续1至2圈轨道周期的x-z截面穿越点上施加位置或速度约束，使航天器始终留在平动点轨道附近。ARTEMIS任务实测年度驻留DV约5至7 m/s。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 最优延续策略详解 | 术语定义
  description: 一种平动点轨道驻留机动算法。不依赖参考轨迹，而是通过微分修正和非线性优化，在后续1至2圈轨道周期的x-z截面穿越点上施加位置或速度约束，使航天器始终留在平动点轨道附近。ARTEMIS任务实测年度驻留DV约5至7 m/s。
  image: /logo.png
permalink: /glossary/dynamics/optimal-control/ocs/
---

# 最优延续策略（Optimal Continuation Strategy, OCS）

## 定义

最优延续策略（Optimal Continuation Strategy，OCS）是一种平动点轨道驻留机动算法。它不依赖预先设计的参考轨迹，而是通过微分修正和非线性优化，在后续一到两个轨道周期内的 x-z 截面穿越点上施加位置或速度约束，使航天器始终留在平动点轨道附近\cite{foltaEarthMoonLibration2014}。ARTEMIS 任务实测的年度驻留速度增量约为 5 至 7 m/s\cite{foltaStationkeepingFirstEarthmoon2012}。

## 物理机制与工程价值

平动点轨道附近的动力学有强不稳定方向，误差沿该方向指数增长，驻留维持的本质是在误差放大之前施加小机动。目标点法只约束下一次穿越点，没有考虑机动对后续圈次的影响，容易一次修正后在下一圈又需要较大机动。OCS 把约束放到未来一到两个周期的 x-z 截面穿越点上：把当前估计状态向前积分，以当前机动量为变量，用微分修正调整机动，使第一次穿越时的位置或速度与参考值一致，后续穿越点的约束再防止误差重新增长。每次机动不仅修正当前偏差，还顺带安排好后续一两圈的状态，机动量分布在多个周期上，单次脉冲更小。

OCS 的流程是先由轨道确定得到当前状态，再以零机动预报未来两个周期的穿越点，比较它们与参考轨道的差别，解一个以总速度增量为目标、穿越点偏差为约束的小型优化问题，得到本次机动。由于约束点在一到两个周期之后，优化对当前轨道确定误差的敏感度降低，允许两次机动之间间隔较长。限制是需要知道参考轨道在穿越点处的状态，参考轨道本身要随时间更新以匹配真实星历环境，摄动突然变化时需要缩短预报跨度。

## 相关概念

- [轨道维持（Station-Keeping / Orbit Maintenance）](/glossary/dynamics/relative-guidance-control/station-keeping/)
- [离散线性二次调节器（Discrete Linear Quadratic Regulator）](/glossary/dynamics/optimal-control/dlqr/)
- [微分修正与打靶法（Differential Correction and Shooting Method）](/glossary/dynamics/numerical-methods/differential-correction/)
- [复合粒子群算法（Compound Particle Swarm Optimization）](/glossary/dynamics/optimal-control/cpso/)
- [椭圆限制性三体问题（Elliptic Restricted Three-Body Problem）](/glossary/dynamics/libration-point-orbits/er3bp/)
- 平均运动共振（Mean Motion Resonance, MMR）
- 推力加速度（Thrust Acceleration）

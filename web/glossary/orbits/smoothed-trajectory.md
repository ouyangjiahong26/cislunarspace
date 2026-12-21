---
title: 平滑轨迹（Smoothed Trajectory）
description: 在星历模型中，通过多段打靶法对圆型限制性三体问题中求得的最优轨迹进行修正后得到的满足高精度动力学的连续轨道。
keywords: 平滑轨迹, Smoothed Trajectory, 轨道设计, 周期轨道, 晕轨道
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 平滑轨迹（Smoothed Trajectory）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 平滑轨迹详解 | 术语定义
  description: 在星历模型中，通过多段打靶法对圆型限制性三体问题中求得的最优轨迹进行修正后得到的满足高精度动力学的连续轨道。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 平滑轨迹详解 | 术语定义
  description: 在星历模型中，通过多段打靶法对圆型限制性三体问题中求得的最优轨迹进行修正后得到的满足高精度动力学的连续轨道。
  image: /logo.png
permalink: /glossary/orbits/smoothed-trajectory/
---

# 平滑轨迹（Smoothed Trajectory）

## 定义

平滑轨迹是在星历模型中，用多段打靶对圆型限制性三体问题里求得的最优轨迹进行修正后得到的连续轨道，它满足高精度动力学，同时保留原设计的控制剖面 \cite{yukikayamaLowthrustTrajectoryDesign2022}。

## 物理机制与工程价值

低推力轨迹优化通常先在圆型限制性三体问题中完成，用直接法或序列凸优化求出满足端点与推力限制的解。把这个解直接放到星历模型里积分，端点条件与连续性约束会因为太阳引力、月球轨道偏心率等摄动而出现残差。多段打靶把轨迹切成若干段，以原解的节点状态为初值，只修正节点状态、每段的控制剖面保持不变或只做小幅调整，对节点处的连续性与端点约束做牛顿迭代，残差收敛后得到的轨迹在段内由高精度模型积分，在节点处连续。

这一步称为平滑，因为它把模型切换造成的间断抹平，而不是重新优化。代价增加通常很小，因为修正只涉及节点状态。但如果原解处于推力饱和边界附近，修正后可能略微越界，需要再跑一次带约束的优化。平滑后的轨迹才是可飞行、可用来作导航与制导基准的标称轨迹。

## 相关概念

- [共谐共振周期轨道（Synodic Resonant Periodic Orbit）](/glossary/orbits/resonant-orbit-family/)
- [晕轨道幅值（Halo Orbit Amplitude）](/glossary/orbits/halo-orbit/)
- [近直线晕轨道（Near-Rectilinear Halo Orbit）](/glossary/orbits/nrho/)
- [轨道稳定度（Orbital Stability Index）](/glossary/orbits/orbital-stability-index/)
- [多重打靶法（Multiple Shooting Method）](/glossary/orbits/multiple-shooting/)
- [低推力轨迹（Low-Thrust Trajectory）](/glossary/orbits/low-thrust-trajectory/)
- [微分修正与打靶法](/glossary/dynamics/numerical-methods/differential-correction/)

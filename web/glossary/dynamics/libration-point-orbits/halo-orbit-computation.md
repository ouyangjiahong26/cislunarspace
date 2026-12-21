---
title: Halo轨道计算（Halo Orbit Computation）
description: 计算晕轨道的三步流程：Richardson 三阶解析初值、微分修正到圆型限制性三体问题、再修正到星历模型。
keywords: Halo Orbit Computation, Halo轨道计算, 三体问题, 动力学分叉, 轨道力学
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: Halo轨道计算（Halo Orbit Computation）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: Halo轨道计算详解 | 术语定义
  description: 计算晕轨道的三步流程：Richardson 三阶解析初值、微分修正到圆型限制性三体问题、再修正到星历模型。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Halo轨道计算详解 | 术语定义
  description: 计算晕轨道的三步流程：Richardson 三阶解析初值、微分修正到圆型限制性三体问题、再修正到星历模型。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/halo-orbit-computation/
---

## 定义

晕轨道计算指求取平动点附近三维周期轨道的过程，分为解析初值、数值修正与星历修正三步。解析初值用 Richardson 三阶展开，在平动点附近把运动方程展开到三阶并消除长期项，得到以面内振幅、面外振幅与频率为参数的周期解 \cite{richardsonAnalyticConstructionPeriodic1980a}。数值修正用微分修正或多重打靶，把初值收敛为圆型限制性三体问题中严格周期的轨道 \cite{howell1987numerical}。星历修正再把周期轨道过渡到含地球、月球、太阳引力与非球形位场的模型，得到准周期轨道 \cite{rossDynamicalSystemsThreebody2022}。

## 物理机制与工程价值

解析解只在振幅较小时准确，面外振幅增大后必须依赖数值修正。数值修正的约束通常取一个周期的位置连续与垂直速度为零，自由变量取初值中的三个分量，迭代用单值矩阵求偏导。星历模型中周期性被破坏，修正后的轨道在一个周期内仍有小的漂移，由轨道维持机动抵消。计算的输出是轨道族的参数表：给定面外振幅即可查到初值，用于转移设计的流形计算与轨道维持的参考。

## 相关概念

- 最小范数解（Minimum Norm Solution）
- 刚体动力学（Rigid Body Dynamics）
- [变长设计空间（Variable-Size Design Space, VSDS）](/glossary/fundamentals/variable-size-design-space/)
- 分析梯度（Analytical Gradient）
- [Richardson三阶解析解](/glossary/dynamics/foundations/richardson-third-order-analytical-solution/)
- [微分修正与打靶法](/glossary/dynamics/numerical-methods/differential-correction/)
- [晕轨道（Halo Orbit）](/glossary/orbits/halo-orbit/)

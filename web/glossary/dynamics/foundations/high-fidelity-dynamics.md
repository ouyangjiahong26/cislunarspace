---
title: 高保真动力学（High-Fidelity Dynamics）
description: 包含地球和月球非球形引力、日月及大行星第三体引力、太阳辐射压、月球固体潮等摄动因素的高精度轨道动力学模型，用于蒙特卡洛仿真验证导航性能。
keywords: 高保真动力学, High-Fidelity Dynamics, 轨道动力学, 轨道优化, 非线性动力学
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 高保真动力学（High-Fidelity Dynamics）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 高保真动力学详解 | 术语定义
  description: 包含地球和月球非球形引力、日月及大行星第三体引力、太阳辐射压、月球固体潮等摄动因素的高精度轨道动力学模型，用于蒙特卡洛仿真验证导航性能。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 高保真动力学详解 | 术语定义
  description: 包含地球和月球非球形引力、日月及大行星第三体引力、太阳辐射压、月球固体潮等摄动因素的高精度轨道动力学模型，用于蒙特卡洛仿真验证导航性能。
  image: /logo.png
permalink: /glossary/dynamics/foundations/high-fidelity-dynamics/
---

# 高保真动力学（High-Fidelity Dynamics）

## 定义

高保真动力学是在限制性三体问题基础上加入地球与月球非球形引力位、太阳及大行星的第三体引力、太阳辐射压和月球固体潮等摄动项的轨道动力学模型，天体位置取自行星历表，月球引力场取自重力场模型。它常作为真值模型在蒙特卡洛仿真中验证导航性能 \cite{chenAutonomousNavigationMethods2026}。

## 物理机制与工程价值

各摄动项的空间尺度不同。月球非球形引力场在低环月轨道处是主要误差源，随高度上升迅速衰减，地球非球形项主要影响近地段。月球影响球外以地球为中心天体、月球和太阳为第三体，影响球内以月球为中心天体、地球和太阳为第三体，太阳引力在地月尺度上量级小，但长期累积会改变轨道能量，是低能转移对日月相位敏感的根源。太阳辐射压取决于面质比，对小卫星不可忽略。固体潮使月球重力场随时间变化，是时变项。

工程用法是分级建模。设计阶段用圆型限制性三体问题或双三体拼接快速搜索，得到的初值经微分修正过渡到高保真模型，再在高保真模型下做蒙特卡洛打靶，评估导航误差、机动脉冲偏差与轨道保持频次。星载导航滤波器采用的模型通常比真值模型简化，蒙特卡洛结果反映的是模型失配下的真实性能 \cite{witteModelFrameworkHighAccuracy2024}。限制是计算量大，蒙特卡洛要积分大量轨迹，摄动项与积分器设置要与精度需求匹配。

## 相关概念

- [高保真模型（High-Fidelity Model）](/glossary/dynamics/foundations/high-fidelity-model/)
- [日月地三体历表模型（Ephemeris-Based N-Body Model）](/glossary/dynamics/libration-point-orbits/ephemeris-based-n-body-model/)
- [圆形限制性三体问题（Circular Restricted Three-Body Problem）](/glossary/dynamics/libration-point-orbits/cr3bp/)
- [微分修正与打靶法](/glossary/dynamics/numerical-methods/differential-correction/)
- 希尔球半径（Hill Sphere Radius）
- [伪谱凸优化（Pseudospectral Convex Optimization）](/glossary/dynamics/optimal-control/pseudospectral-convex-optimization/)
- [庞加莱截面（Poincaré Section / Surface of Section）](/glossary/dynamics/libration-point-orbits/poincare-section/)

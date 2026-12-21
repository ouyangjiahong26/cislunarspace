---
title: PS截面（PS Section）
description: 日-地+月会合坐标系下x=1-μs的Poincaré截面，用于拼接LL2 Lyapunov轨道与EL1（或EL2）Lyapunov轨道的不变流形，是构造弱稳定边界转移的关键工具。
keywords: PS截面, PS Section, 轨道力学, 三体问题, 非线性动力学, 轨道稳定性
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: PS截面（PS Section）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: PS截面详解 | 术语定义
  description: 日-地+月会合坐标系下x=1-μs的Poincaré截面，用于拼接LL2 Lyapunov轨道与EL1（或EL2）Lyapunov轨道的不变流形，是构造弱稳定边界转移的关键工具。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: PS截面详解 | 术语定义
  description: 日-地+月会合坐标系下x=1-μs的Poincaré截面，用于拼接LL2 Lyapunov轨道与EL1（或EL2）Lyapunov轨道的不变流形，是构造弱稳定边界转移的关键工具。
  image: /logo.png
permalink: /glossary/dynamics/foundations/ps-section/
---

# PS截面（PS Section）

## 定义

PS 截面是日-地+月会合坐标系下 x 等于 1 减 μ_s 的庞加莱截面，用于拼接月球 L2 点 Lyapunov 轨道与日地 L1 或 L2 点 Lyapunov 轨道的不变流形，是构造弱稳定边界转移的关键工具 \cite{XuMingDiYueDiNengZhuanYiDeFaShengTiaoJianJiGuiJiGouZao2010}。

## 物理机制与工程价值

在以系统质心为原点的归一化会合坐标系里，太阳位于 x 等于负 μ_s，地月质心位于 x 等于 1 减 μ_s，μ_s 是地月总质量与系统总质量之比。把垂直于 x 轴并过地月质心的平面取作截面，地球位于截面附近，月球 L2 点 Lyapunov 轨道的稳定流形和不稳定流形在日地模型中传播后都穿过这个截面，日地 L1 与 L2 点 Lyapunov 轨道的流形也同样穿过。两组流形在截面上的交点用两个位置坐标和两个速度坐标表示，寻找彼此接近的交点对就能以很小的速度增量实现拼接。

截面选在地月质心处，使两个三体系统的流形都横截穿过，拼接点的地心位置和速度可以直接比较，便于按位置差和速度差筛选拼接点。地月低能转移的发生条件和轨迹构造就用这一方法分析，月球相位另行处理。弱稳定边界与不变流形的关系也借助这类截面说明 \cite{belbrunoWeakStabilityBoundary2010}。

## 相关概念

- [雅可比常数（Jacobi Constant, JC）](/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [希尔区域（Hill Region）](/glossary/dynamics/libration-point-orbits/hill-region-and-hill-problem/)
- [庞加莱映射（Poincaré Map）](/glossary/dynamics/libration-point-orbits/poincare-section/)
- 稳定性（Stability）
- [PS 平面（PS Plane）](/glossary/dynamics/foundations/ps-plane/)
- [Lyapunov 轨道（Lyapunov Orbit）](/glossary/orbits/lyapunov-orbit/)
- [弱稳定性与弱稳定边界（Weak Stability Boundary, WSB）](/glossary/dynamics/libration-point-orbits/wsb/)

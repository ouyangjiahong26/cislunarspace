---
title: 等效平动点（Equivalent Libration Point）
description: 在考虑太阳引力摄动的空间双圆模型中，根据瞬时Hill边界几何定义的引力等效平衡点，其中LL1点是连接地球和月球引力场的临界点，LL2点是连接内部与禁区边界的临界点。
keywords: 等效平动点, Equivalent Libration Point
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 等效平动点（Equivalent Libration Point）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 等效平动点详解 | 术语定义
  description: 在考虑太阳引力摄动的空间双圆模型中，根据瞬时Hill边界几何定义的引力等效平衡点，其中LL1点是连接地球和月球引力场的临界点，LL2点是连接内部与禁区边界的临界点。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 等效平动点详解 | 术语定义
  description: 在考虑太阳引力摄动的空间双圆模型中，根据瞬时Hill边界几何定义的引力等效平衡点，其中LL1点是连接地球和月球引力场的临界点，LL2点是连接内部与禁区边界的临界点。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/equivalent-libration-point/
---

# 等效平动点（Equivalent Libration Point）

## 定义

等效平动点是考虑太阳引力摄动的空间双圆模型中，按瞬时 Hill 边界几何定义的引力等效平衡点。该模型的位势随时间变化，圆型限制性三体问题的五个平动点不再存在，于是把每一时刻零速度面瓶颈处的临界点取作替代：LL1 是连接地球引力场与月球引力场的临界点，LL2 是连接内部区域与禁区边界的临界点 \cite{xuConstructionLowenergyCislunar2013}。

## 物理机制与工程价值

在圆型限制性三体问题里，平动点是有效位势的鞍点，零速度面在这些点处张开形成颈部，Lyapunov 轨道的稳定与不稳定流形穿过颈部把不同区域连接起来。加入太阳引力后，位势多出一个随日地月相位变化的项，鞍点位置和颈部开口大小都随时间变化。类似的时变引力场使平衡点消失的现象在准双圆模型中也得到证实 \cite{andreuQuasibicircularProblem1998}。等效平动点把这种随时间变化的颈部用一组瞬时临界点来代表，使流形拼接和低能转移构造仍能沿用三体问题的思路。

工程上，LL1、LL2 周围的周期或拟周期轨道及其流形能生成从地球到月球的多种低能轨迹类型。所引工作用时变解析模型构造这些轨迹，并以 LL1、LL2 作为分段拼接的接口 \cite{xuConstructionLowenergyCislunar2013}。限制是等效点只是几何意义上的代表而不是真正的平衡点，其附近轨道需要在双圆或星历模型里用微分修正重新收敛。

## 相关概念

- [航迹角γ（Flight-Path Angle）](/glossary/dynamics/foundations/flight-path-angle/)
- [球谐函数模型（Spherical Harmonic Model）](/glossary/dynamics/perturbation-models/spherical-harmonic-model/)
- 星历模型（Ephemeris Model）
- [人工平动点（Artificial Libration Point）](/glossary/dynamics/libration-point-orbits/artificial-libration-point/)
- [平动点（Libration Point / Lagrange Point）](/glossary/dynamics/libration-point-orbits/libration-point/)
- [零速度面（Zero-Velocity Surface）](/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)
- [颈部区域（Neck Region）](/glossary/dynamics/libration-point-orbits/neck-region/)
- [双圆限制性四体问题（Bicircular Restricted Four-Body Problem, BCR4BP）](/glossary/dynamics/libration-point-orbits/bcr4bp/)

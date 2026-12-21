---
title: 允许区域（Allowed Region）
description: 雅可比常数约束下，航天器凭借足够动能可达的空间区域。
keywords: 允许区域, Allowed Region, 轨道动力学, 控制理论, 数值仿真
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 允许区域（Allowed Region）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 允许区域详解 | 术语定义
  description: 雅可比常数约束下，航天器凭借足够动能可达的空间区域。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 允许区域详解 | 术语定义
  description: 雅可比常数约束下，航天器凭借足够动能可达的空间区域。
  image: /logo.png
permalink: /glossary/dynamics/foundations/allowed-region/
---

# 允许区域（Allowed Region）

## 定义

允许区域是雅可比常数给定时航天器动能非负所对应的空间区域，也就是零速度曲面围成的禁用区域以外的部分 \cite{szebehelyTheoryOrbitRestricted1967}。

## 物理机制与工程价值

圆型限制性三体问题中雅可比积分给出速度平方等于有效势的两倍减去雅可比常数。速度平方非负要求有效势不小于雅可比常数的一半，这个不等式在位形空间里划出的集合就是允许区域，边界是速度为零的零速度曲面。允许区域的拓扑随雅可比常数变化：雅可比常数高于 L1 的临界值时，地球区域与月球区域彼此分离，航天器只能在各自区域内运动。降到 L1 临界值以下两个区域连通，降到 L2 临界值以下月球区域向外打开，再依次经过 L3 与三角平动点的临界值后允许区域逐步合并，直到全部连通。

工程上允许区域是给定能量下能否从一处到达另一处的第一道判据。低能转移要求出发点和目标处于同一连通的允许区域，或者通过机动改变雅可比常数让区域连通。地月 L1 的临界值决定月球区域向地球区域打开的能量门槛，允许区域只说明可能与否，不给出路径和时间。在四体模型和星历模型中没有雅可比积分，允许区域要用其他能量类指标或数值方法近似。

## 相关概念

- [禁用区域（Forbidden Region）](/glossary/dynamics/foundations/forbidden-region/)
- [零速度曲面（Zero-Velocity Surface, ZVS）](/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)
- [雅可比积分（Jacobi Integral / Jacobi Constant）](/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [Hill 区域与 Hill 问题（Hill's Region & Hill Problem）](/glossary/dynamics/libration-point-orbits/hill-region-and-hill-problem/)
- [能量水平（Energy Level）](/glossary/dynamics/libration-point-orbits/energy-level/)
- [轨道摄动（Orbital Perturbations）](/glossary/fundamentals/orbital-perturbations/)
- [地月转移轨道设计要素（Cislunar Transfer Design Elements）](/glossary/dynamics/foundations/cislunar-transfer-design-elements/)
- [航天器编队飞行（Spacecraft Formation Flying）](/glossary/dynamics/relative-guidance-control/spacecraft-formation-flying/)

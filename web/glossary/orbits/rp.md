---
title: 近月点半径（Perilune Radius）
description: 近月点半径，轨道到月心距离的最小值，与月球平均半径之差即近月点距离。
keywords: 近月点半径, Perilune Radius, rp, orbits
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-21
wechatShare:
  title: 近月点半径（Perilune Radius）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 近月点半径详解 | 术语定义
  description: 近月点半径，轨道到月心距离的最小值，与月球平均半径之差即近月点距离。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 近月点半径详解 | 术语定义
  description: 近月点半径，轨道到月心距离的最小值，与月球平均半径之差即近月点距离。
  image: /logo.png
permalink: /glossary/orbits/rp/
---

## 定义

近月点半径 $r_p$ 是轨道近月点到月心的距离，二体近似下 $r_p=a(1-e)$。近月点距离等于 $r_p$ 减去月球平均半径 1737.4 km。晕轨道族与远距离逆行轨道族的成员用 $r_p$ 与远月点半径 $r_a$ 表征，二者之比反映轨道的扁率 \cite{zimovanCharacteristicsDesignStrategies2017}。

## 物理机制与工程价值

近月点半径是轨道族分类与选型的基础参数。近直线晕轨道的 $r_p$ 在约 1832 至 17390 km 之间，对应近月点高度约 95 至 15650 km，较小的 $r_p$ 有利于月面进入与极区覆盖，较大的 $r_p$ 降低月球非球形摄动与轨道维持成本 \cite{spreenTrajectoryDesignTargeting2021}。在转移设计中，到达端近月点半径决定进入环月轨道的制动量与捕获条件。在星历模型中 $r_p$ 随周期缓慢变化，轨道维持把其控制在允许区间内。

## 相关概念

- 地月转移窗口（Earth-Moon Transfer Window）
- 近月轨道（Lunar Orbit）
- 椭圆月球冻结轨道（Elliptical Lunar Frozen Orbit）
- [近星点距离（Perilune Distance）](/glossary/orbits/perilune-distance/)
- [近直线晕轨道（Near-Rectilinear Halo Orbit, NRHO）](/glossary/orbits/nrho/)
- [晕轨道（Halo Orbit）](/glossary/orbits/halo-orbit/)

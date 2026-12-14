---
title: 地球静止轨道（Geostationary Orbit, GEO）
description: 地球赤道面内周期等于一个恒星日的顺行圆轨道，卫星相对地面静止。覆盖轨道参数、静止条件、摄动与轨道保持，以及它在地月空间任务中的分段与离轨角色。
keywords: 地球静止轨道, Geostationary Orbit, GEO, 静止轨道, 地球赤道轨道, 定点保持, 南北控制, 东西控制, 通信卫星, 地月转移
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: 地球静止轨道（Geostationary Orbit, GEO）
  desc: 周期等于恒星日的赤道圆轨道，卫星相对地面静止。
  image: /logo.png
og:
  title: 地球静止轨道（Geostationary Orbit, GEO）详解 | 术语定义
  description: 地球静止轨道的定义、轨道参数、定点保持与地月空间任务中的角色。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 地球静止轨道（Geostationary Orbit, GEO）详解 | 术语定义
  description: 周期等于恒星日的赤道圆轨道，卫星相对地面静止。
  image: /logo.png
permalink: /glossary/other/geo/
aliases:
  - 地球静止轨道
  - Geostationary Orbit
  - GEO
  - 静止轨道
  - Geostationary Earth Orbit
related:
  - ref: other/leo
    relation: related
  - ref: other/meo
    relation: related
  - ref: orbits/sgto
    relation: related
  - ref: orbits/two-phase-transfer
    relation: related
  - ref: orbits/north-south-control
    relation: related
  - ref: other/geo-deorbiting
    relation: related
  - ref: other/heo
    relation: related
---

# 地球静止轨道（Geostationary Orbit, GEO）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

地球静止轨道（Geostationary Orbit, GEO）是位于地球赤道面内、轨道周期等于地球自转恒星日的顺行圆轨道。卫星在该轨道上的角速度与地球自转角速度相同，从地面看始终停留在同一经度，因此称为静止轨道\cite{valladoFundamentalsAstrodynamicsApplications2022}。

严格的静止条件有三条：轨道倾角为零、偏心率为零、轨道周期等于一个恒星日（约 23 小时 56 分 4 秒）。由开普勒第三定律，半长轴约 42164 km，对应地面高度约 35786 km，轨道速度约 3.07 km/s\cite{valladoFundamentalsAstrodynamicsApplications2022}。实际卫星通过定点保持把倾角与偏心率维持在接近零的小范围内，并不要求严格为零。

地球静止轨道是地球同步轨道的一个特例。地球同步轨道只要求周期等于一个恒星日，轨道面可以倾斜，偏心率可以非零。倾角非零时星下点轨迹呈南北向的 8 字形，偏心率非零时呈东西向的线段。只有倾角与偏心率同时接近零，星下点才收缩为一个点。

## 摄动与轨道保持

地球静止轨道并不严格稳定。地球非球形引力场的田谐项使卫星沿经度方向漂移，日月引力使轨道倾角缓慢增大。前者由东西控制修正，后者由南北控制修正。南北控制是主要的推进剂开销，典型量级为每年几十米每秒，东西控制通常为每年数米每秒\cite{valladoFundamentalsAstrodynamicsApplications2022}。若不实施南北控制，倾角每年约增长 0.85 度，十余年后星下点会出现明显的南北摆动。

轨道位置因此成为地球静止轨道上的稀缺资源，使用前需要完成频率与轨位协调。

## 在地月空间任务中的角色

地球静止轨道距地心约 42164 km，已位于近地轨道之外。随着高度增加，日月第三体摄动与太阳光压相对地球中心引力的比重上升，低推力转移的形状函数需要分段处理。地月低推力转移常以地球静止轨道高度作为分段点，该高度以下第三体效应较弱，可用经典形状函数描述，该高度以上则需要修正形状函数\cite{vellutiniShapebasedDesignLowthrust2014}。两段式转移即按这一高度划分阶段，见[两段式转移](/glossary/orbits/two-phase-transfer/)。

地球静止轨道也可以作为地月转移的出发或到达轨道。已有研究利用脉冲转移把地球静止轨道卫星送往月球引力捕获轨道，为通信卫星寿命末期的月球观测或处置提供路径\cite{silvaExtendingGeostationaryOrbit2019}。在空间碎片治理中，寿命末期卫星的降轨与离轨是地月空间低能转移的一类应用，见[GEO降轨](/glossary/other/geo-deorbiting/)\cite{liangClassificationCislunarTrajectories2016}。

## 相关概念

- [低地球轨道（Low Earth Orbit, LEO）](/glossary/other/leo/)
- [中地球轨道（Medium Earth Orbit, MEO）](/glossary/other/meo/)
- [高地球轨道（High Earth Orbit, HEO）](/glossary/other/heo/)
- [超地球同步转移轨道（Super-Geostationary Transfer Orbit, sGTO）](/glossary/orbits/sgto/)
- [两段式转移（Two-Phase Transfer）](/glossary/orbits/two-phase-transfer/)
- [南北控制（North-South Control）](/glossary/orbits/north-south-control/)
- [GEO降轨（GEO Deorbiting）](/glossary/other/geo-deorbiting/)

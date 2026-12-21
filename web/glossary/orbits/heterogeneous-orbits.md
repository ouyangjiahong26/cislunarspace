---
title: 异构轨道（Heterogeneous Orbits）
description: 由不同类型的轨道（如圆轨道和Halo轨道）组成的卫星轨道配置，各轨道卫星互补覆盖，弥补单一轨道的覆盖空白。
keywords: Heterogeneous Orbits, 周期轨道, 异构轨道, 晕轨道, 转移轨道
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 异构轨道（Heterogeneous Orbits）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 异构轨道详解 | 术语定义
  description: 由不同类型的轨道（如圆轨道和Halo轨道）组成的卫星轨道配置，各轨道卫星互补覆盖，弥补单一轨道的覆盖空白。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 异构轨道详解 | 术语定义
  description: 由不同类型的轨道（如圆轨道和Halo轨道）组成的卫星轨道配置，各轨道卫星互补覆盖，弥补单一轨道的覆盖空白。
  image: /logo.png
permalink: /glossary/orbits/heterogeneous-orbits/
---

# 异构轨道（Heterogeneous Orbits）

## 定义

异构轨道指把不同类型的轨道混合起来组成卫星星座的配置，例如近地圆轨道与地月平动点晕轨道并用。单一轨道要么离用户近但覆盖间断，要么覆盖连续但距离远，异构配置让各类卫星互补，填补单一轨道的覆盖空白 \cite{yuanAgeCislunarCommunication2024}。

## 物理机制与工程价值

互补性来自几何。晕轨道上的中继星离地球和月球都远，长期悬在地月连线的月侧或远侧，能同时看到月球背面与地球，适合承担跨月面的长链路。近地或环月圆轨道上的卫星距离近、链路短、时延小，但每个用户只在轨道周期的一部分时间内能看到它。把两者组合，远距离星负责维持连通，近距离星负责降低时延，星座的信息新鲜度（信息年龄）就能同时受益于两类轨道。

设计变量包括各类轨道上的卫星数量、相位、轨道半径与倾角，约束是用户到中继、中继到地面站的所有链路始终有视线，并满足链路预算与食限。由于覆盖随时间变化很快，优化通常在统计意义下进行，用信息年龄而不是几何覆盖率作目标，再用仿真校核。

## 相关概念

- [低能转移（Low-Energy Transfer）](/glossary/orbits/low-energy-transfer/)
- [准卫星轨道（Quasi-Satellite Orbit）](/glossary/orbits/qso-quasi-satellite-orbit/)
- 混合轨道（Hybrid Trajectory）
- [星座（Multi-Body Constellation）](/glossary/orbits/multi-body-constellation/)
- [晕轨道（Halo Orbit）](/glossary/orbits/halo-orbit/)
- [椭圆月球冻结轨道（Elliptical Lunar Frozen Orbit, ELFO）](/glossary/orbits/elfo/)

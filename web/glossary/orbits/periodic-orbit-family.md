---
title: 周期轨道族（Periodic Orbit Family）
description: 随某一参数连续变化的周期轨道集合，如晕轨道族 。
keywords: 周期轨道族, Periodic Orbit Family, 转移轨道, 周期轨道, 晕轨道
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 周期轨道族（Periodic Orbit Family）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 周期轨道族详解 | 术语定义
  description: 随某一参数连续变化的周期轨道集合，如晕轨道族 。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 周期轨道族详解 | 术语定义
  description: 随某一参数连续变化的周期轨道集合，如晕轨道族 。
  image: /logo.png
permalink: /glossary/orbits/periodic-orbit-family/
---

# 周期轨道族（Periodic Orbit Family）

## 定义

周期轨道族是随某一参数（通常是雅可比常数、能量或某个振幅）连续变化的一组周期轨道，如晕轨道族 \cite{gaoLowthrustStationkeepingControl2023}。族内相邻成员几何相近，族随参数的演化经过分岔与终止，反映系统的全局动力学结构。

## 物理机制与工程价值

族的计算用数值延拓：从一条已知周期解出发，以周期或某个状态分量为延续变量，用微分修正保持周期性条件，步进到相邻成员。当雅可比常数沿族变化时，成员可能由稳定变为不稳定，或与另一族相遇形成分岔，也可能终止于碰撞轨道或退化轨道 \cite{liStabilityBifurcationAnalyses2021}。每个成员的单值矩阵特征乘子给出稳定性，也给出其不变流形的局部方向。

工程上，族把任务需求映射到参数空间：幅值、周期、观测几何与保持代价都沿族变化，设计者在整族上筛选满足约束的成员。转移设计利用族的连续性生成初始猜测，如轨道链式法。目标轨道选定后，保持策略也在该成员及其邻近成员上评估，近直线晕轨道的低推力保持研究就是在晕轨道族的特定成员上展开的 \cite{gaoLowthrustStationkeepingControl2023}。

## 相关概念

- [低能月球转移轨道（Low-Energy Lunar Transfer）](/glossary/orbits/low-energy-transfer/)
- [内外侧转移（Inner and Outer Transfer）](/glossary/orbits/low-energy-transfer/)
- 调相轨迹（Phasing Trajectory）
- 近火卫点距离（Periapsis Distance）
- [晕轨道（Halo Orbit）](/glossary/orbits/halo-orbit/)
- [共振轨道族（Resonant Orbit Family）](/glossary/orbits/resonant-orbit-family/)
- [数值延拓（Numerical Continuation）](/glossary/dynamics/numerical-methods/continuation/)
- [轨道链式法（Orbit Chaining）](/glossary/orbits/orbit-chaining/)

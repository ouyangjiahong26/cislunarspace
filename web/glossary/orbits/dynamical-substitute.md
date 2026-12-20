---
title: 动力学替代轨道（Dynamical Substitute）
description: 真实摄动下取代共线平动点的一族拟周期轨道，起时变平衡点的作用。给出幅度与不稳定性、拟周期级数的计算、李萨如与晕轨道的种子作用、星历模型下周期轨道的对应物，以及消不稳定分量的轨道保持含义。
keywords: 动力学替代轨道, 动力学替代, 动力学替身, dynamical substitute, dynamical substitutes, 时变平衡点, 拟周期轨道, 真实力模型, 星历模型, 共线平动点, 轨道保持
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: 动力学替代轨道（Dynamical Substitute）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 动力学替代轨道详解 | 术语定义
  description: 真实摄动下取代共线平动点的拟周期轨道，起时变平衡点作用。涵盖幅度与不稳定性、计算、星历模型推广与轨道保持含义。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 动力学替代轨道详解 | 术语定义
  description: 真实摄动下取代共线平动点的拟周期轨道，起时变平衡点作用。涵盖幅度与不稳定性、计算、星历模型推广与轨道保持含义。
  image: /logo.png
permalink: /glossary/orbits/dynamical-substitute/
aliases:
  - dynamical substitute
  - dynamical substitutes
  - 动力学替代
  - 动力学替身
  - 动力学替代点
related:
  - ref: fundamentals/invariant-torus
    relation: related
  - ref: fundamentals/numerical-ephemeris
    relation: related
  - ref: orbits/quasi-halo-orbit
    relation: related
---

# 动力学替代轨道（Dynamical Substitute）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

动力学替代轨道（dynamical substitute）是真实力模型或星历模型下取代平动点的拟周期轨道。在圆型限制性三体问题中，共线平动点是平衡点，探测器可以停留或绕其作周期运动。计入太阳引力与月球轨道偏心率等摄动后，共线平动点不再是平衡点，只保留几何意义。把月球运动按拟周期性处理后，几何点附近存在一族特殊的拟周期轨道，这族轨道起时变平衡点（time-varying equilibrium point）的作用，称为动力学替代轨道，简称动力学替代 \cite{houStationkeepingSmallAmplitude2011,houQuasiperiodicMotionsCollinear2011a}。

从动力学角度看，围绕几何平动点的运动实际上是围绕动力学替代轨道的运动。任务设计中说在 L1 或 L2 附近运行，真实力模型中的运动对象是动力学替代轨道，而不是那个几何点 \cite{houStationkeepingSmallAmplitude2011}。

## 幅度与不稳定性

在真实地月系统中，三个共线点的动力学替代相对长度单位都很小。Hou、Liu 与 Tang 取地月平均距离为长度单位 $[L]=384\,747\,981$ m，原文图 1 的三帧分别用 $[L]/10^6$、$[L]/10^5$、$[L]/10^3$ 作显示单位，依次对应 L1、L2、L3 的替代 \cite{houStationkeepingSmallAmplitude2011}。

动力学替代一般不稳定。在其附近作线性化，无控运动分解为不稳定、稳定与中心三个分量。只保留中心分量得到李萨如轨道，振幅增大时出现晕轨道。轨道保持的常见做法是消去不稳定分量，Hou 等据此以动力学替代轨道本身为标称轨道给出两种保持策略，并在 L2 算例中比较了 380 km 与 3800 km 两种振幅的保持代价 \cite{houStationkeepingSmallAmplitude2011}。

## 计算

Hou 与 Liu 在月球运动拟周期的假设下构造动力学替代轨道。它写成含月球运动基频的拟周期级数，基频集合由 FFT 分析得到。忽略行星项时集合含四个频率，在 Hou 等采用的归一化单位下数值约为 0.9915、0.0748、0.9252、1.0040 \cite{houStationkeepingSmallAmplitude2011}。对 L1 与 L2，他们把动力学替代轨道附近的变分方程化为近常系数矩阵，用准 Floquet 理论分离三个分量，构造中心流形的高阶解析式，再以解析解为初值数值计算李萨如轨道与晕轨道 \cite{houQuasiperiodicMotionsCollinear2011a}。

## 星历模型下的推广

同一称呼也用于更高保真模型里周期轨道的对应物。Baresi 在椭圆限制性三体问题（ER3BP）中，以 (2:9) 与 (1:4) 会合共振近直线晕轨道为 Gateway 基线，先计算这些轨道的动力学替代，再用二维环面映射生成星历模型轨道的初值，轨迹优化据此得到绕月连续弹道弧超过一年 \cite{baresiTransitionTwodimensionalQuasiperiodic2023}。

Qiao 等把动力学替代轨道的计算推广到星历模型。他们用哈密顿框架解耦受迫运动并计算替代轨迹，重构一个恢复平衡点特征的动力学系统，用基于频率分析的迭代方法给出五个平动点在 360 年跨度上的近似解析解 \cite{qiaoCalculationDynamicalSubstitute2025}。

## 概念辨析

与平动点。平动点是 CR3BP 的平衡点，位置由质量比固定。动力学替代只在真实力或星历模型中有意义，位置随月球运动变化，承担时变平衡点的角色。

与一般拟周期轨道。动力学替代是一族特定的拟周期轨道，判据是它取代几何平动点并承担时变平衡点的角色。动力学替代附近的运动可以取中心分量得到李萨如轨道，振幅增大后过渡为晕轨道，这些轨道与动力学替代本身不是同一个对象 \cite{houStationkeepingSmallAmplitude2011}。

与拟晕轨道。拟晕轨道是 CR3BP 中围绕晕轨道作天平动的准周期轨道 \cite{gomezQuasihaloOrbitsAssociated1998}。动力学替代是高保真模型中对平动点或参考周期轨道的替代对象。两者都属准周期运动，但在模型层级与被替代的对象上不同。

与不变环面。动力学替代是拟周期轨道，状态密布在一个不变环面上，前者看轨迹，后者看承载轨迹的几何结构。这也是二维环面映射能用来生成星历轨道初值的原因 \cite{baresiTransitionTwodimensionalQuasiperiodic2023}。

## 相关概念

- [共线平动点（Collinear Libration Points）](/glossary/dynamics/libration-point-orbits/collinear-libration-points/)
- [平动点（Libration Point / Lagrangian Point）](/glossary/orbits/lagrangian-point/)
- [不变环面与准周期轨道（Invariant Torus & Quasi-Periodic Tori）](/glossary/fundamentals/invariant-torus/)
- [数值历表（Numerical Ephemeris）](/glossary/fundamentals/numerical-ephemeris/)
- [拟晕轨道（Quasi-Halo Orbit）](/glossary/orbits/quasi-halo-orbit/)
- [李萨如轨道（Lissajous Orbit）](/glossary/orbits/lissajous-orbit/)
- [晕轨道（Halo Orbit）](/glossary/orbits/halo-orbit/)
- [近直线晕轨道（Near-Rectilinear Halo Orbit, NRHO）](/glossary/orbits/nrho/)
- [平动点周期轨道（Libration Point Periodic Orbit）](/glossary/orbits/libration-point-periodic-orbit/)

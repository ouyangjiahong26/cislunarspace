---
title: 平面圆形限制性三体问题（PCR3BP）
description: CR3BP 的平面特例，航天器始终在两天体轨道面内运动，系统降为两个自由度、四维相空间。覆盖平面运动方程、雅可比常数与零速度曲线、平面 Lyapunov 轨道与不变流形、庞加莱截面上的相空间结构，以及低能月球转移中的应用。
keywords: 平面圆形限制性三体问题, PCR3BP, Planar CR3BP, Planar Circular Restricted Three-Body Problem, 平面圆型限制性三体问题, 零速度曲线, 平面Lyapunov轨道, 庞加莱截面, 管动力学, 低能转移
author: 天疆说
date: 2026-11-07
lastUpdated: 2026-11-15
wechatShare:
  title: 平面圆形限制性三体问题（PCR3BP）
  desc: 六个自由度降为四个的 CR3BP：平面限制下的相空间结构与低能转移。
  image: /logo.png
og:
  title: 平面圆形限制性三体问题（PCR3BP）详解 | 术语定义
  description: CR3BP 中 z=0 平面保持不变，系统降为两个自由度。覆盖平面运动方程、零速度曲线、平面 Lyapunov 轨道、不变流形与庞加莱截面，以及 PCR3BP 在低能月球转移中的应用。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 平面圆形限制性三体问题（PCR3BP）详解 | 术语定义
  description: CR3BP 的平面特例，两个自由度、四维相空间，用庞加莱截面观察不变曲线与混沌海。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/pcr3bp/
aliases:
  - Planar Circular Restricted Three-Body Problem
  - Planar Circular Restricted Three-Body Problem (PCR3BP)
  - Planar CR3BP
  - PCR3BP
  - PCRTBP
  - 平面圆型限制性三体问题
related:
  - ref: dynamics/libration-point-orbits/cr3bp
    relation: broader
  - ref: dynamics/libration-point-orbits/poincare-map
    relation: related
  - ref: dynamics/libration-point-orbits/zero-velocity-surface
    relation: related
  - ref: dynamics/libration-point-orbits/low-energy-transfer
    relation: related
---

# 平面圆形限制性三体问题（PCR3BP）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

平面圆形限制性三体问题（Planar Circular Restricted Three-Body Problem，PCR3BP）是[圆形限制性三体问题](/glossary/dynamics/libration-point-orbits/cr3bp/)的平面特例：两天体绕公共质心作圆运动，航天器质量可忽略，且始终在两天体的轨道面内运动。取会合坐标系的 $xOy$ 平面与轨道面重合，约束写为 $z = \dot z = 0$\cite{szebehelyTheoryOrbitRestricted1967}。

这一约束是自洽的。CR3BP 的面外方程 $\ddot z = \Omega_z$ 在 $z = \dot z = 0$ 时给出 $\ddot z = 0$，因此该平面是相空间中的不变集，初始面外位置与速度为零的轨道永远不离开平面。

运动方程化为两个二阶方程：

$$
\ddot x - 2\dot y = \Omega_x, \qquad \ddot y + 2\dot x = \Omega_y,
$$

其中有效势函数为

$$
\Omega(x,y) = \frac{1}{2}(x^2 + y^2) + \frac{1-\mu}{r_1} + \frac{\mu}{r_2},
$$

$r_1 = \sqrt{(x+\mu)^2 + y^2}$、$r_2 = \sqrt{(x-1+\mu)^2 + y^2}$ 分别为航天器到两个主天体的距离。单位、质量参数 $\mu$ 与坐标原点约定与 CR3BP 相同，见[圆形限制性三体问题](/glossary/dynamics/libration-point-orbits/cr3bp/)。

## 相空间与守恒量

PCR3BP 的自由度从 CR3BP 的三个降为两个，状态变量为 $(x, y, \dot x, \dot y)$，相空间维数为四。雅可比常数

$$
C = 2\Omega(x,y) - (\dot x^2 + \dot y^2)
$$

仍是唯一的运动积分。给定 $C$ 后，等能面是三维的，再取一张二维庞加莱截面，就能把连续流降为二维映射，直接观察不变曲线、岛链与混沌海\cite{henripoincareMethodesNouvellesMecanique1892}。这一降维是 PCR3BP 相对三维 CR3BP 的主要分析优势。

零速度曲面在平面情形退化为零速度曲线：令 $\dot x = \dot y = 0$ 得 $2\Omega(x,y) = C$。曲线围出的 Hill 区域给出给定能量下航天器可达与不可达的位形范围，随 $C$ 从 $L_1$、$L_2$、$L_3$ 处临界值下降而逐级打开，见[零速度曲面](/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)。

## 平动点与周期轨道

五个平动点都在轨道面内。共线点 $L_1$、$L_2$、$L_3$ 在平面线性化下为鞍与中心的组合，对任意 $0 < \mu < 1/2$ 都不稳定。三角点 $L_4$、$L_5$ 在 $\mu < \mu_R \approx 0.03852$（Routh 临界值）时线性稳定。地月系 $\mu \approx 0.01215$ 满足该条件\cite{szebehelyTheoryOrbitRestricted1967}。

共线点附近的平面周期轨道称平面 Lyapunov 轨道。以平面 Lyapunov 轨道为种子，用延拓法可生成 Halo 轨道等三维族，因此 PCR3BP 中的平面解常作为三维设计的初值。平面 Lyapunov 轨道的稳定与不稳定流形在能量面上形成管状结构（管动力学），把 L1 与 L2 颈部附近的轨道分成穿越管与俘获管\cite{conleyLowEnergyTransit1968}。在二维庞加莱截面上，这些管表现为映射的不变流形分支，与周期轨道的不动点相连。

具体到地月系，L1 与 L2 的平面 Lyapunov 轨道及其流形构成低能转移的骨架。Koon 等把地月低能转移分解为地球逃逸、L1 转移、L1 到 L2 的穿越与月球捕获四段，在 PCR3BP 中用流形拼接得到小动力的转移轨道\cite{koonHeteroclinicConnectionsPeriodic2000,koonLowEnergyTransfer2001}。

## 与相邻模型的区别

PCR3BP 同时施加两个限制：主天体作圆运动（圆形假设），航天器在轨道面内运动（平面假设）。以下模型各放宽其中一个：

| 模型 | 主天体轨道 | 航天器运动 | 自由度 |
| :--- | :--- | :--- | ---: |
| CR3BP | 圆 | 三维 | 3 |
| ER3BP | 椭圆 | 三维 | 3 |
| PCR3BP | 圆 | 平面 | 2 |

平面假设与主天体偏心率无关，CR3BP 与 ER3BP 都有各自的平面版本。地月任务中，Halo 轨道、近直线晕轨道等面外运动必须用三维模型描述，PCR3BP 的结果通常只作概念设计与初值来源，再转到全维模型与星历模型精化。

## 工程意义

PCR3BP 的价值在于以最低维数保留三体引力场的核心拓扑：平动点、零速度曲线、周期轨道与不变流形都能在平面内完整呈现，且可用庞加莱截面直接观察。轨道设计的常见流程是先在 PCR3BP 中构造平面转移与捕获方案，确认能量与拓扑可行，再延拓到三维 CR3BP，最后用含星历的 n 体模型修正。低能月球转移、弱稳定边界转移与共振跃迁的初始设计都建立在这一模型上\cite{koonLowEnergyTransfer2001}。

## 相关概念

- [圆形限制性三体问题](/glossary/dynamics/libration-point-orbits/cr3bp/)
- [椭圆限制性三体问题](/glossary/dynamics/libration-point-orbits/er3bp/)
- [限制性三体问题](/glossary/dynamics/libration-point-orbits/r3bp/)
- [庞加莱映射](/glossary/dynamics/libration-point-orbits/poincare-map/)
- [零速度曲面](/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)
- [平动点](/glossary/dynamics/libration-point-orbits/libration-point/)
- [低能转移](/glossary/dynamics/libration-point-orbits/low-energy-transfer/)
- [不变流形](/glossary/dynamics/libration-point-orbits/invariant-manifold/)

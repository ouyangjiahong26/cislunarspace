---
title: 限制性三体问题（Restricted Three-Body Problem）
description: 经典三体问题在第三体质量可忽略时的特殊情形：两个主天体按二体问题运动，第三体只受二者引力作用而不反作用于主天体。覆盖模型假设、运动方程、圆形与椭圆变体、守恒量与不可积性，以及在地月空间任务设计中的作用。
keywords: 限制性三体问题, Restricted Three-Body Problem, Restricted problem of three bodies, R3BP, 第三体, 主天体, 圆形限制性三体问题, 椭圆限制性三体问题, 会合坐标系, 雅可比积分
author: 天疆说
date: 2026-11-07
lastUpdated: 2026-11-07
wechatShare:
  title: 限制性三体问题（R3BP）详解
  desc: 第三体质量可忽略时的三体模型：从模型假设到圆形与椭圆变体，从雅可比积分到地月任务设计。
  image: /logo.png
og:
  title: 限制性三体问题（R3BP）详解 | 地月空间动力学基础
  description: 两个主天体按二体问题运动，第三体质量可忽略的三体模型。覆盖模型假设、运动方程、圆形与椭圆变体、守恒量与工程应用。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 限制性三体问题（R3BP）详解 | 地月空间动力学基础
  description: 两个主天体按二体问题运动，第三体质量可忽略的三体模型。覆盖模型假设、运动方程、圆形与椭圆变体、守恒量与工程应用。
  image: /logo.png
permalink: /glossary/dynamics/libration-point-orbits/r3bp/
aliases:
  - Restricted Three-Body Problem
  - Restricted problem of three bodies
  - R3BP
related:
  - ref: dynamics/libration-point-orbits/n-body-dynamics
    relation: broader
  - ref: dynamics/libration-point-orbits/cr3bp
    relation: related
  - ref: dynamics/libration-point-orbits/er3bp
    relation: related
  - ref: dynamics/libration-point-orbits/bcr4bp
    relation: related
---

# 限制性三体问题（Restricted Three-Body Problem）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

限制性三体问题（Restricted Three-Body Problem，R3BP）是经典三体问题在第三体质量趋于零时的特殊情形。两个主天体在彼此引力作用下按二体问题运动，第三体受两个主天体的引力作用，但其质量小到不能对主天体的运动产生可观测影响，因此主天体的轨道可以预先给定，第三体的运动化为在给定引力场中的被动运动\cite{szebehelyTheoryOrbitRestricted1967,koonDynamicalSystemsThreebody1999}。经典文献常把这一模型称为 restricted problem of three bodies，Szebehely 1967 的专著即以 The Restricted Problem of Three Bodies 为题。

“限制性”指对第三体质量的限制，与空间区域的限制无关。第三体通常代表质量可忽略的航天器、小行星或星子。

## 模型假设

限制性三体问题在一般三体问题的基础上作三条简化：

- 质量层级：第三体质量 $m_3$ 远小于两个主天体质量 $m_1$、$m_2$，第三体对主天体的引力反作用忽略。
- 主天体二体运动：两个主天体只受彼此引力，相对轨道为开普勒圆锥曲线。轨道为圆时得到圆形限制性三体问题，为椭圆时得到椭圆限制性三体问题。
- 质点引力：只计牛顿质点引力，暂不计非球形引力、太阳光压、大气阻力等其他作用力。

第三体的位置是系统唯一的未知量，运动自由度为 3。主天体的位置和速度由二体问题的解给出，作为第三体运动方程中的已知时间函数。正是这一步把原本相互耦合的三体系统变成单粒子在预设引力场中的运动，使平动点、周期轨道与不变流形等结构可以系统分析\cite{szebehelyTheoryOrbitRestricted1967}。

## 运动方程

在惯性系中，设两个主天体的位置为 $\mathbf r_1(t)$ 与 $\mathbf r_2(t)$，第三体位置为 $\mathbf r$，运动方程为

$$
\ddot{\mathbf r}
= -\mu_1 \frac{\mathbf r - \mathbf r_1(t)}{\lVert \mathbf r - \mathbf r_1(t) \rVert^3}
- \mu_2 \frac{\mathbf r - \mathbf r_2(t)}{\lVert \mathbf r - \mathbf r_2(t) \rVert^3},
$$

其中 $\mu_1$、$\mu_2$ 为两个主天体的引力常数。$\mathbf r_1(t)$、$\mathbf r_2(t)$ 由主天体的二体相对轨道给出，不含第三体质量。这是一组三个二阶常微分方程，右端显含时间，一般没有解析解。

当两个主天体作匀速圆运动时，转入随主天体连线同步旋转的会合坐标系，方程化为自治形式

$$
\ddot{x} - 2\dot{y} = \frac{\partial \Omega}{\partial x}, \qquad
\ddot{y} + 2\dot{x} = \frac{\partial \Omega}{\partial y}, \qquad
\ddot{z} = \frac{\partial \Omega}{\partial z},
$$

其中有效势函数为

$$
\Omega(x,y,z) = \frac{1}{2}(x^2 + y^2) + \frac{1-\mu}{r_1} + \frac{\mu}{r_2},
$$

$r_1$、$r_2$ 分别为第三体到两个主天体的距离，$\mu$ 为较小主天体质量与总质量之比。方程左端多出的科里奥利项来自坐标系的旋转，右端的离心项包含在 $\Omega$ 中。完整的推导、无量纲化与平动点分析见[圆形限制性三体问题](/glossary/dynamics/libration-point-orbits/cr3bp/)。主天体椭圆运动时的脉动会合系形式见[椭圆限制性三体问题](/glossary/dynamics/libration-point-orbits/er3bp/)。

## 分类与相关模型

限制性三体问题的常见变体以及由它派生的相邻模型如下：

| 模型 | 主天体相对轨道 | 主要特征 | 主要用途 |
| :--- | :--- | :--- | :--- |
| 圆形限制性三体问题（CR3BP） | 圆 | 会合系中自治，存在雅可比积分 | 平动点轨道族设计与低能转移 |
| 椭圆限制性三体问题（ER3BP） | 椭圆 | 时变，非自治，无雅可比积分 | 主天体偏心率效应分析 |
| 平面限制性三体问题（PR3BP） | 圆或椭圆 | 运动限于主天体轨道面 | 庞加莱截面与周期轨道族研究 |
| Hill 问题 | 圆，且质量参数趋于 0 | 自治，存在类雅可比积分 | 近地或近月的局部动力学 |
| 双圆限制性四体问题（BCR4BP） | 圆，另加一个圆运动的天体 | 非自治 | 太阳等第四体引力摄动 |

Hill 问题是 CR3BP 在质量参数趋于 0 时的极限，BCR4BP 则在 CR3BP 框架上引入第四个天体。两者都保留第三体质量可忽略的假设，但已超出圆形限制性三体问题的标准设定。限制区等术语中的“限制”与此处的质量限制不是同一概念。

## 守恒量与可积性

一般三体问题没有足够的解析首次积分，运动在相空间中表现出混沌，限制性三体问题并未改变这一本质。第三体质量趋于零只切断了第三体对主天体的反作用，没有消除第三体轨道的非可积性。

圆形限制性三体问题存在唯一的运动积分，即雅可比常数

$$
C = 2\Omega - v^2,
$$

其中 $v$ 为会合系中的速度大小。雅可比常数等价于旋转系中的能量，它的存在把三维位形空间中的可达域与不可达域分开，并给出零速度曲面与平动点的能量层次。空间情形下系统有三个自由度，六维相空间在一张能量面上降到五维。平面情形下系统有两个自由度，四维相空间在一张能量面上降到三维，再取庞加莱截面降到二维，从而能观察不变曲线与混沌海。

椭圆限制性三体问题的主天体间距随时间周期变化，方程非自治，雅可比常数不再守恒。此时第三体的机械能随主天体间距的周期变化而起伏，稳定性分析通常借助单值矩阵与 Floquet 乘子\cite{szebehelyTheoryOrbitRestricted1967,gomezDynamicsMissionDesign2001f}。

## 工程意义

地月空间中的航天器质量比地球和月球小若干数量级，对两个主天体的反作用完全可以忽略，因此限制性三体问题是任务设计的自然起点。CR3BP 给出平动点、Halo 轨道、近直线晕轨道、远距离逆行轨道与不变流形等相空间结构，是低能转移与轨道保持方案的概念设计模型。高保真阶段再用含星历的 n 体模型与非保守摄动修正。

Newton 1959 研究星子近距离飞掠两个引力天体的周期轨道时采用这一模型框架\cite{newtonPeriodicOrbitsPlanetoid1959}。该模型的价值在于用一个可解析构造、可数值延拓的低维系统抓住三体引力场的主要拓扑特征，而不在于给出真实任务的最终轨迹。

## 相关概念

- [n体动力学](/glossary/dynamics/libration-point-orbits/n-body-dynamics/)
- [圆形限制性三体问题](/glossary/dynamics/libration-point-orbits/cr3bp/)
- [椭圆限制性三体问题](/glossary/dynamics/libration-point-orbits/er3bp/)
- [双圆限制性四体问题](/glossary/dynamics/libration-point-orbits/bcr4bp/)
- [会合坐标系](/glossary/fundamentals/synodic-frame/)
- [雅可比积分](/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [平动点](/glossary/dynamics/libration-point-orbits/libration-point/)
- [零速度曲面](/glossary/dynamics/libration-point-orbits/zero-velocity-surface/)

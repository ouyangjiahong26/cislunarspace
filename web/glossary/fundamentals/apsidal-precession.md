---
title: 拱线进动（Precession of the Line of Apsides）
description: 轨道拱线在空间中缓慢转动的现象，进动率等于近地点幅角的变率。给出 J2 摄动下的解析式、临界倾角与冻结轨道条件、月球拱线约 8.85 年的顺行进动，以及 Newton 1959 对近距离通过地球与月球的周期轨道给出的每周期进动 T 减 2π 的结果。
keywords: 拱线进动, apsidal precession, precession of the line of apses, 拱线旋转, 近地点幅角进动, 近拱点, 远拱点, 临界倾角, 冻结轨道, 月球拱线进动, J2 摄动, 三体轨道
author: 天疆说
date: 2026-11-07
lastUpdated: 2026-11-07
wechatShare:
  title: 拱线进动（Precession of the Line of Apsides）
  desc: 轨道长轴的缓慢转动，从 J2 摄动到三体近距离通过，每周期进动都有闭式表达。
  image: /logo.png
og:
  title: 拱线进动（Precession of the Line of Apsides）详解 | 术语定义
  description: 轨道拱线在空间中缓慢转动的现象，进动率等于近地点幅角的变率。覆盖 J2 摄动、临界倾角、月球拱线进动与 Newton 1959 的每周期进动结果。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 拱线进动（Precession of the Line of Apsides）详解 | 术语定义
  description: 轨道拱线在空间中缓慢转动的现象，进动率等于近地点幅角的变率。覆盖 J2 摄动、临界倾角、月球拱线进动与 Newton 1959 的每周期进动结果。
  image: /logo.png
permalink: /glossary/fundamentals/apsidal-precession/
aliases:
  - apsidal precession
  - precession of the line of apses
  - precession of the line of apsides
  - apsidal advance
  - apsidal motion
  - 拱线旋转
  - 近地点幅角进动
related:
  - ref: fundamentals/orbital-perturbations
    relation: related
  - ref: dynamics/foundations/orbital-element-drift
    relation: related
  - ref: fundamentals/osculating-orbital-elements
    relation: related
  - ref: dynamics/libration-point-orbits/cr3bp
    relation: related
  - ref: fundamentals/lunar-orbit-eccentricity
    relation: related
---

# 拱线进动（Precession of the Line of Apsides）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

拱线进动（apsidal precession，又称拱线旋转、近地点幅角进动）指轨道拱线在空间中缓慢转动的现象。拱线通过近拱点与远拱点，方向由近地点幅角 $\omega$ 给出，进动率即 $\dot\omega$。对倾角不为零的轨道，常用近地点经度 $\varpi=\omega+\Omega$ 的变率 $\dot\varpi$ 描述，它同时包含拱线在轨道面内的转动与交点退行，两者满足 $\dot\varpi=\dot\omega+\dot\Omega$。

进动方向与轨道运动同向时取正。拱线转过一周所需时间为进动周期 $T_\text{aps}=2\pi/|\dot\omega|$。在二体问题中拱线固定不动。只要摄动在轨道面内产生径向或切向加速度，$\dot\omega$ 就不再为零，拱线随之进动\cite{valladoFundamentalsAstrodynamicsApplications2022}。

拱线进动是一阶长期项，与偏心率、近地点幅角的短周期振荡不同。密切根数的瞬时 $\omega$ 会在一个轨道周期内摆动，只有对其长期部分取平均，才得到本文所说的进动率。

## 力学来源

### 中心天体扁率

中心天体 J2 项引起的拱线进动率为

$$\dot\omega=\frac{3}{4}nJ_2\left(\frac{R}{p}\right)^2\left(5\cos^2 i-1\right),$$

其中 $n=\sqrt{\mu/a^3}$ 为平均运动，$p=a(1-e^2)$ 为半通径，$R$ 为中心天体赤道半径，$i$ 为轨道倾角\cite{valladoFundamentalsAstrodynamicsApplications2022}。$0\le i<63.43\degree$ 时 $\dot\omega>0$，拱线顺行进动。$63.43\degree<i<116.57\degree$ 时 $\dot\omega<0$，拱线逆行退行。$i>116.57\degree$ 时 $\dot\omega$ 重新为正。

令 $\dot\omega=0$ 的倾角称为临界倾角：

$$i_c=\arccos\frac{1}{\sqrt5}\approx63.43\degree\ \text{或}\ 116.57\degree.$$

在临界倾角附近，J2 引起的近地点漂移被抑制，近地点高度可在较长时间内保持稳定，这是构造冻结轨道的条件之一。冻结轨道还要求偏心率与近地点幅角同时满足 $\dot e=0$ 与 $\dot\omega=0$，仅取临界倾角并不充分。

### 第三体与潮汐

第三体引力在轨道面内产生周期性变化的径向与切向加速度，其长期平均不为零时同样驱动拱线进动。月球绕地球的轨道是典型例子：月球拱线约 8.85 年顺行一周，近地点持续东移，近点月（27.5545 天）因此长于恒星月（27.3217 天）。对环月轨道，地球第三体摄动是近地点漂移的主要来源之一，与月球非球形引力共同决定环月停泊轨道的近地点高度演化\cite{valladoFundamentalsAstrodynamicsApplications2022}。

拱线进动率对摄动模型敏感。中心天体扁率、第三体位置、潮汐隆起与相对论修正都会改变 $\dot\omega$，长期任务设计需要用高保真模型数值积分后再提取长期项，不能只依赖 J2 解析式。

## 三体问题中的拱线进动

三体问题中没有全局的 Kepler 椭圆。拱线必须相对某个主天体定义，取地球或月球为参考会得到不同的拱线。Newton 1959 研究反复近距离通过地球 $E$ 与月球 $M$ 的星子周期轨道，取地月会合周期为 $2\pi$ 归一化时间，轨道周期记为 $T$。未受扰周期为 $2\pi$，受扰周期相对它的超出量就是每个周期的拱线进动：

$$\Delta\varpi=T-2\pi,$$

以地月旋转方向为正，单位为弧度\cite{newtonPeriodicOrbitsPlanetoid1959}。对绕 $E$ 顺行的轨道 $T<2\pi$，$\Delta\varpi<0$，即逆地月旋转方向进动。对绕 $E$ 逆行的轨道 $T>2\pi$，$\Delta\varpi>0$。论文进一步指出，拱线进动方向始终与星子在地球附近的运动方向相反。

这些轨道的形状并非固定的椭圆。Newton 指出，逆行轨道在惯性系中呈进动椭圆，其长轴在相邻两圈交替伸缩，近距离通过月球会使密切轨道根数产生大幅短周期变化\cite{newtonPeriodicOrbitsPlanetoid1959}。因此每周期进动 $T-2\pi$ 描述的是拱线方向的长期推进，不能把某一时刻的密切椭圆直接当作整条轨道。

## 与相邻概念的区别

拱线进动不同于交点进动。交点进动是轨道面与参考面交线的转动，由 $\dot\Omega$ 描述，改变轨道面的朝向。拱线进动是轨道面内长轴的转动，由 $\dot\omega$ 描述，改变近地点在轨道面内的位置。对倾角为零的轨道，交点没有定义，拱线进动仍然存在。

轨道根数漂移是更宽的概念，包含半长轴、偏心率、倾角、交点经度与近地点幅角等全部根数的长期变化，拱线进动只是其中 $\omega$ 分量。近地点高度设计需要同时看 $\dot\omega$ 与 $\dot e$，只看拱线进动会漏掉形状变化。

## 相关概念

- [轨道摄动（Orbital Perturbations）](/glossary/fundamentals/orbital-perturbations/)
- [轨道根数漂移（Orbital Element Drift）](/glossary/dynamics/foundations/orbital-element-drift/)
- [吻切轨道根数（Osculating Orbital Elements）](/glossary/fundamentals/osculating-orbital-elements/)
- [圆形限制性三体问题（CR3BP）](/glossary/dynamics/libration-point-orbits/cr3bp/)
- [月球轨道偏心率（Lunar Orbit Eccentricity）](/glossary/fundamentals/lunar-orbit-eccentricity/)

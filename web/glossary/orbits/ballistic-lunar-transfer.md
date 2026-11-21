---
title: 弹道月球转移（Ballistic Lunar Transfer）
description: 利用太阳摄动与月球借力、以低能弹道捕获到达月球附近目标轨道的转移方案。飞行时间为数月量级，主弧段无动力滑行，实际任务仍需轨迹修正机动。
keywords: 弹道月球转移, Ballistic Lunar Transfer, BLT, 弹道月球转移轨道, 低能转移, 太阳摄动, 弹道捕获, NRHO, CAPSTONE, 地月转移
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-21
wechatShare:
  title: 弹道月球转移（Ballistic Lunar Transfer）
  desc: 利用太阳摄动与月球借力的低能地月转移，飞行时间为数月量级。
  image: /logo.png
og:
  title: 弹道月球转移详解 | 术语定义
  description: 利用太阳摄动与月球借力、以低能弹道捕获到达月球附近目标轨道的转移方案。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 弹道月球转移详解 | 术语定义
  description: 利用太阳摄动与月球借力、以低能弹道捕获到达月球附近目标轨道的转移方案。
  image: /logo.png
permalink: /glossary/orbits/ballistic-lunar-transfer/
aliases:
  - 弹道月球转移
  - 弹道式月球转移
  - 弹道月球转移轨道
  - Ballistic Lunar Transfer
  - BLT
related:
  - ref: orbits/low-energy-transfer
    relation: broader
  - ref: orbits/weak-stability-boundary-transfer-trajectory
    relation: related
  - ref: orbits/ballistic-capture
    relation: related
  - ref: orbits/nrho
    relation: related
  - ref: orbits/capstone
    relation: related
  - ref: orbits/tcm
    relation: related
  - ref: orbits/earth-moon-transfer-orbit
    relation: related
---

# 弹道月球转移（Ballistic Lunar Transfer）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

弹道月球转移（Ballistic Lunar Transfer, BLT）是一类利用太阳摄动和月球借力、以低能方式到达月球附近目标轨道的转移方案。它属于低能转移，主转移弧段长时间不施加推力，飞行时间为数月量级，出发端可以是近地停泊轨道 \cite{parkerLowenergyBallisticLunar2007,scheuerleConstructionBallisticLunar2021a}。从 Gateway 等地月平动点轨道出发的 BLT 也已研究 \cite{elankumaranLeveragingBallisticLunar2025}。到达端通常为弹道捕获，与直接转移相比，BLT 用更长的飞行时间换取更低的近月捕获速度增量 \cite{parrishBallisticLunarTransfers2020,parrishSurveyBallisticLunar2020}。

弹道描述的是主弧段的无动力滑行，不表示全程没有机动。BLT 对初值和摄动敏感，实际任务要在转移途中安排轨迹修正机动，并按导航精度确定跟踪节奏 \cite{parrishBallisticLunarTransfers2020}。见[轨迹修正机动](/glossary/orbits/tcm/)。

## 力学机制

BLT 的构造通常在日地月四体模型或分段拼接模型中进行。太阳引力持续改变航天器的地心轨道能量，使转移弧段扩展到地月距离以外，并在回程中降低相对月球的多体能量 \cite{scheuerleConstructionBallisticLunar2021a,parkerModelingLowenergyBallistic2008}。月球借力可以进一步改变地心轨道的能量和方向，常用来塑造出发段或到达段的几何 \cite{parkerLowenergyBallisticLunar2007}。

到达端通常依靠弹道捕获。航天器接近月球时，相对月球的二体能量由正转负，近月点无需消除全部双曲超速，只需较小的入轨机动即可稳定到目标轨道 \cite{belbrunoSunperturbedEarthtomoonTransfers1993,topputoOptimalTwoimpulseEarth2013a}。弹道捕获是到达机制，不是整条转移的同义词，见[弹道捕获](/glossary/orbits/ballistic-capture/)。

设计方法用动力系统理论。常见做法是在圆型限制性三体问题或双圆限制性四体问题中构造流形拼接与周期轨道连接，再用微分修正把拼接点拼成连续轨迹 \cite{parkerModelingLowenergyBallistic2008,scheuerleConstructionBallisticLunar2021a}。与纯地月系内的不变流形转移相比，BLT 的关键是把太阳摄动当作设计变量，而不是当作误差 \cite{scheuerleConstructionBallisticLunar2021a}。

## 与相邻概念的关系

低能转移是更宽的类别。BLT 是低能转移中依赖太阳摄动的一支，低能转移还包括纯地月系内的流形转移与弱稳定边界转移 \cite{parker2014low}。见[低能转移](/glossary/orbits/low-energy-transfer/)。

弱稳定边界转移与 BLT 高度重叠，但不是同一个概念。Belbruno 与 Miller 的 WSB 转移经月球借力飞抵地球弱稳定边界，再以近零机动衔接月球 WSB 上的弹道捕获轨道 \cite{belbrunoSunperturbedEarthtomoonTransfers1993}。BLT 作为类别名还覆盖在日地月四体模型中直接构造的转移与从 Gateway 出发的转移 \cite{scheuerleConstructionBallisticLunar2021a,elankumaranLeveragingBallisticLunar2025}。中文文献有时把月球弹道转移轨道直接当作 WSB 转移的别名使用 \cite{PengQiBoZaiRenDengYueDiYueZhuanYiGuiDaoFangAnZongShu2016}，遇到该用法时应按上下文判断。见[弱稳定边界转移轨道](/glossary/orbits/weak-stability-boundary-transfer-trajectory/)。

## 任务应用

CAPSTONE 是 BLT 的代表任务。它用 BLT 把立方星送入地月 L2 南族 NRHO，验证了该转移在小型任务上的可行性 \cite{agasidCapstoneMissionOverview2023}。CAPSTONE 的转移途中安排了多次轨迹修正，第一次用于清理发射入轨误差，后续修正逐步瞄准 NRHO 入轨状态 \cite{agasidCapstoneMissionOverview2023}。见[CAPSTONE 任务](/glossary/orbits/capstone/)。

Gateway 货运与 NRHO 转移是 BLT 的另一类应用。Ikenaga 等研究低能量弹道月球转移用于 Gateway 货运，Parrish 等把 BLT 到 NRHO 的机动布置、跟踪节奏与统计速度增量需求放在一起评估 \cite{ikenagaStudyLowenergyBallistic2020,parrishBallisticLunarTransfers2020}。Elankumaran 与 Kawaguchi 进一步用 BLT 组合构造从 Gateway 出发到 NRHO 的外部转移 \cite{elankumaranLeveragingBallisticLunar2025}。

Parrish 等的综述整理了 BLT 到 NRHO 的设计空间 \cite{parrishSurveyBallisticLunar2020}。选择 BLT 的主要权衡是飞行时间与速度增量，飞行时间越长，导航与测控的约束越重 \cite{parrishBallisticLunarTransfers2020}。

## 相关概念

- [低能转移（Low-Energy Transfer）](/glossary/orbits/low-energy-transfer/)
- [弱稳定边界转移轨道（Weak Stability Boundary Transfer Trajectory）](/glossary/orbits/weak-stability-boundary-transfer-trajectory/)
- [弹道捕获（Ballistic Capture）](/glossary/orbits/ballistic-capture/)
- [近直线晕轨道（Near Rectilinear Halo Orbit）](/glossary/orbits/nrho/)
- [CAPSTONE 任务（CAPSTONE Mission）](/glossary/orbits/capstone/)
- [轨迹修正机动（Trajectory Correction Maneuver）](/glossary/orbits/tcm/)
- [地月转移轨道（Earth-Moon Transfer Orbit）](/glossary/orbits/earth-moon-transfer-orbit/)

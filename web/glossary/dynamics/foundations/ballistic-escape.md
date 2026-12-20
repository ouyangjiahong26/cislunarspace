---
title: 弹道逃逸（Ballistic Escape）
description: 航天器不实施逃逸机动，仅靠地球、月球与太阳的引力摄动从地月系统进入日心轨道的动力学过程。覆盖以地球为参考的二体能量正负穿越判据、月球共振轨道与共振跃迁、弱稳定边界通道、CR3BP 与日地月四体模型的差异，以及低能行星际转移中的应用。
keywords: 弹道逃逸, Ballistic Escape, 自由弹射, Free Ejection, 月球共振轨道, 共振跃迁, 弱稳定边界, 低能转移, 日心轨道, 二体能量, 地月系统逃逸
author: 天疆说
date: 2026-11-07
lastUpdated: 2026-11-07
wechatShare:
  title: 弹道逃逸（Ballistic Escape）
  desc: 不施机动，仅靠月球共振与太阳摄动离开地月系统的动力学过程。
  image: /logo.png
og:
  title: 弹道逃逸（Ballistic Escape）详解 | 术语定义
  description: 航天器不实施逃逸机动，仅靠地球、月球与太阳的引力摄动从地月系统进入日心轨道的动力学过程。覆盖二体能量判据、月球共振轨道、弱稳定边界通道与低能行星际转移。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 弹道逃逸（Ballistic Escape）详解 | 术语定义
  description: 不实施逃逸机动，仅靠月球共振与太阳摄动从地月系统进入日心轨道。
  image: /logo.png
permalink: /glossary/dynamics/foundations/ballistic-escape/
aliases:
  - Ballistic Escape
  - 弹道式逃逸
  - 自由弹射
  - Free Ejection
related:
  - ref: dynamics/foundations/ballistic-capture
    relation: related
  - ref: dynamics/libration-point-orbits/wsb
    relation: related
  - ref: dynamics/libration-point-orbits/low-energy-transfer
    relation: broader
  - ref: dynamics/libration-point-orbits/resonance-transition
    relation: related
  - ref: orbits/earth-escape-spiral
    relation: related
---

# 弹道逃逸（Ballistic Escape）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

弹道逃逸（ballistic escape）指航天器不实施逃逸机动，仅依靠地球、月球与太阳的引力作用，从地月系统脱离并进入日心轨道的动力学过程。Topputo、Belbruno 与 Gidea 在日地月四体问题研究中把这种自由弹射称为 ballistic escape\cite{topputoResonantMotion2008}。这里的“弹道”沿用航天动力学的用法，指不施加推力的自由飞行，不表示二体开普勒轨道。

以地球为参考天体，弹道逃逸的能量判据是航天器相对地球的二体能量由非正值转为正值，且没有推进剂消耗。弹道捕获的能量判据相反，是相对目标天体的二体能量由正转负\cite{topputoOptimalTwoimpulseEarth2013a}。在保守两体问题中，对同一参考天体，时间反演把逃逸与捕获互相映射。弹道逃逸与弹道捕获因此共享同一能量判据，只是参考天体与能量符号不同。

## 能量判据

以地球为参考天体，航天器的二体能量为

$$E_\oplus = \frac{1}{2} v_\oplus^2 - \frac{\mu_\oplus}{r_\oplus}$$

其中 $v_\oplus$、$r_\oplus$ 分别为相对地球的速度与距离，$\mu_\oplus$ 为地球引力常数。$E_\oplus \le 0$ 时航天器被地球引力束缚，$E_\oplus > 0$ 时航天器可进入日心轨道。弹道逃逸要求 $E_\oplus$ 在无推力条件下完成从非正到正的穿越，太阳摄动是完成这一穿越的能量来源。

## 动力学机制

### 月球共振轨道与共振跃迁

弹道逃逸的自然通道由与月球处于平均运动共振的轨道提供。这类轨道的周期与月球公转周期成简单整数比，航天器每次运行到月球附近时与月球交会。月球引力在交会中反复改变轨道偏心率与近地点幅角，使轨道从一个共振比向另一个共振比迁移，这一过程称为共振跃迁\cite{topputoResonantMotion2008}。共振跃迁不依赖推力，其相空间结构由平动点周期轨道的稳定流形与不稳定流形给出\cite{koonDynamicalSystemsThreeBody2000}。

### 弱稳定边界穿越

Topputo 等在不同能级的庞加莱截面上同时绘出弱稳定边界与共振轨道，数值显示发生共振跃迁的轨道会穿过弱稳定边界\cite{topputoResonantMotion2008}。弱稳定边界是弱捕获与逃逸之间的过渡区域，航天器进入该区域后，轨道对太阳摄动高度敏感。共振轨道提供到达边界的自然通道，弱稳定边界给出逃逸窗口的几何条件。

### 太阳摄动与自由弹射

在日地月四体动力学中，太阳引力对地月系统的潮汐摄动持续改变航天器相对地球的能量。共振轨道的远地点可达月球轨道以外，航天器在远地点附近运动缓慢，太阳摄动有更长的作用时间。当 $E_\oplus$ 由负转正时，航天器脱离地球引力束缚，进入日心轨道。Topputo 等的数值结果表明，对相当宽的一类初始条件都会发生这种逃逸。论文把这种无推进的离开称为 free ejection\cite{topputoResonantMotion2008}，并把它命名为 ballistic escape。

### CR3BP 中的对应图像

在圆型限制性三体问题中，雅可比常数守恒，航天器不能通过第三体摄动改变能量。当雅可比常数低于 $L_2$ 点的临界值 $C_2$（地月系约 3.172）时，$L_2$ 颈部打开，航天器可沿不稳定流形无动力离开地月系统\cite{koonDynamicalSystemsThreeBody2000,szebehelyTheoryOrbitRestricted1967}。该模型不含太阳，只能描述离开地月系统的局部过程，不能描述进入日心轨道的全过程。弹道逃逸的完整图像需要日地月四体模型。

## 工程应用

- 行星际低能转移：Mingotti、Topputo 与 Bernelli-Zazzera 在月球摄动的日地问题中设计弹道逃逸段，利用月球引力辅助把航天器送入日心转移轨道，再在日火系统实施低推力捕获\cite{mingottiEarthMarsTransfers2011}。
- 出发速度增量：航天器不必在一次机动中提供全部逃逸能量，太阳摄动在共振轨道上逐步抬高其相对地球的能量。代价是飞行时间延长，发射窗口受日地月几何相位约束。
- 地月系统寿命末期处置：从地月空间进入日心轨道的逃逸，可用于避免航天器长期滞留地月空间。相关处置轨迹在双圆限制性四体问题中按直接逃逸、间接逃逸与捕获分类研究\cite{boudad2018disposal}。

## 与相邻概念的辨析

- 弹道捕获：能量判据与弹道逃逸相反，是相对目标天体的二体能量由正转负。前者用于到达月球，后者用于离开地月系统。在保守两体问题中，对同一参考天体，二者互为时间反演。
- 逃逸螺旋：小推力持续作用使轨道半长轴逐渐增大，属于连续推力逃逸，不是弹道逃逸\cite{klueverOptimalLowthrustThreedimensional1995}。
- 月球引力辅助：飞越月球可改变航天器的日心速度，但本身不构成弹道逃逸。弹道逃逸可以利用月球引力辅助，也可以依靠共振轨道与太阳摄动完成。
- 弱稳定边界转移：通常指利用弱稳定边界进入月球捕获的低能转移，弹道逃逸是其离开地月系统的对应过程。

## 相关概念

- [弹道捕获（Ballistic Capture）](/glossary/dynamics/foundations/ballistic-capture/)

- [共振跃迁（Resonance Transition）](/glossary/dynamics/libration-point-orbits/resonance-transition/)

- [轨道共振（Orbital Resonance）](/glossary/dynamics/libration-point-orbits/orbital-resonance/)

- [弱稳定边界（Weak Stability Boundary）](/glossary/dynamics/libration-point-orbits/wsb/)

- [低能转移（Low-Energy Transfer）](/glossary/dynamics/libration-point-orbits/low-energy-transfer/)

- [圆形限制性三体问题（CR3BP）](/glossary/dynamics/libration-point-orbits/cr3bp/)

- [不变流形（Invariant Manifold）](/glossary/dynamics/libration-point-orbits/invariant-manifold/)

- [逃逸螺旋（Earth-Escape Spiral）](/glossary/orbits/earth-escape-spiral/)

- [平动点（Libration Point）](/glossary/fundamentals/libration-point/)

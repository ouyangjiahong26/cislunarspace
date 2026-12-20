---
title: 弱捕获（Weak Capture）
description: 航天器相对次主天体的开普勒能量只在有限时间内非正、随后重新转正的暂时弹道捕获。捕获发生在捕获与逃逸的过渡区，对初始条件高度敏感，运动不稳定并呈混沌特征，地月系统中的持续时间通常为数天到数周。
keywords: 弱捕获, Weak Capture, weak capture, 暂时弹道捕获, 弹道捕获, 弱稳定边界, WSB, 开普勒能量, 共振跃迁, 不稳定捕获
author: 天疆说
date: 2026-11-07
lastUpdated: 2026-11-07
wechatShare:
  title: 弱捕获（Weak Capture）
  desc: 捕获与逃逸过渡区的暂时弹道捕获，及其能量判据、弱稳定边界与工程实例。
  image: /logo.png
og:
  title: 弱捕获详解 | 术语定义
  description: 弱捕获是开普勒能量只在有限时间内非正的暂时弹道捕获，运动不稳定且混沌，发生在弱稳定边界附近，地月系统中通常持续数天到数周。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 弱捕获详解 | 术语定义
  description: 弱捕获是开普勒能量只在有限时间内非正的暂时弹道捕获，运动不稳定且混沌，发生在弱稳定边界附近。
  image: /logo.png
permalink: /glossary/dynamics/foundations/weak-capture/
aliases:
  - Weak Capture
  - 弱捕获
related:
  - ref: dynamics/libration-point-orbits/wsb
    relation: related
  - ref: dynamics/libration-point-orbits/resonance-transition
    relation: related
  - ref: orbits/ballistic-capture
    relation: related
  - ref: dynamics/libration-point-orbits/survival-map
    relation: related
---

# 弱捕获（Weak Capture）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

弱捕获（weak capture）指航天器相对次主天体的开普勒能量只在有限时间内保持非正的暂时弹道捕获。航天器进入次主天体引力范围时相对速度很小，开普勒能量由正转负，绕行若干圈后能量重新转正并逃逸。捕获发生在捕获与逃逸的过渡区，轨道对初始条件高度敏感，运动不稳定并呈混沌特征\cite{belbrunoCaptureDynamicsChaotic2004,topputoResonantMotion2008}。地月系统中弱捕获通常持续数天到数周，太阳-木星系统中的同类捕获可持续数月到数年。

## 能量判据

在圆型限制性三体问题（CR3BP）中，记航天器相对次主天体 $P_2$ 的开普勒能量

$$
E_2=\frac{1}{2}v_2^2-\frac{\mu_2}{r_2},
$$

其中 $v_2$ 与 $r_2$ 是相对 $P_2$ 的速度与距离，$\mu_2$ 是 $P_2$ 的引力参数。弹道捕获的判据是 $E_2\le 0$。暂时弹道捕获要求在区间 $[t_1,t_2]$ 内 $E_2(t)\le 0$，区间外 $E_2(t)>0$，两端满足 $E_2(t_1)=E_2(t_2)=0$。弱捕获是这类暂时捕获中运动不稳定的一支，捕获前后开普勒能量在零附近变化，相对速度很小，因此称为“弱”。

在旋转坐标系中，弱捕获对应的雅可比常数 $C$ 略低于 $L_1$ 点的临界值 $C_1$，$L_1$ 颈部打开而 $L_2$ 颈部仍然关闭。地月系中 $C_1\approx 3.188$，$C_2\approx 3.172$，典型的弱捕获窗口位于 $C_2<C\lesssim C_1$ 的窄能量带内\cite{belbrunoCaptureDynamicsChaotic2004}。$C$ 继续降低会打开 $L_2$，航天器可在绕月数圈后从 $L_2$ 逃逸。

## 弱稳定边界与共振跃迁

弱捕获发生的相空间区域由弱稳定边界（WSB）描述。Belbruno 把 WSB 定义为运动处于捕获与逃逸之间的相空间集合，并用稳定运动衰减的数值判据逐点构造\cite{belbrunoCaptureDynamicsChaotic2004}。在 WSB 附近，初始条件的微小差异会改变捕获圈数与持续时间，使捕获呈现分形结构。

Topputo 等用新的 WSB 定义和不同能级上的庞加莱截面研究地月共振轨道，发现发生共振跃迁的轨道穿过弱稳定边界，共振跃迁机制与弱捕获直接相关\cite{topputoResonantMotion2008}。在集合描述中，开普勒能量非正的部分对应弱捕获，开普勒能量略为正的部分对应伪弹道捕获，两者共同构成捕获与逃逸的过渡带。

## 与弹道捕获的关系

弹道捕获是按能量判据定义的大类，$E_2\le 0$ 即成立，包含暂时捕获与永久捕获。弱捕获不是另一种捕获机制，而是对暂时弹道捕获中不稳定、混沌那一类的称呼，文献中常与暂时弹道捕获混用。两者的差别在稳定性与持续时间，不在能量判据。

永久弹道捕获要求 $E_2$ 在某个有限时刻之后一直非正。自然动力学下永久捕获的解集测度为零，地月转移框架中只有暂时捕获，因此工程上只能先实现弱捕获，再用耗散力或小脉冲把轨道稳定为永久捕获。稳定化所需的速度增量远小于直接进行月球轨道插入的制动量。

## 工程实例

1991 年 Hiten 与 2004 年 SMART-1 的月球捕获都利用弱捕获进入绕月轨道。两者都没有执行常规的月球轨道插入制动，捕获时的轨道处在捕获与逃逸的过渡区，需要后续修正才能长期维持\cite{belbrunoCaptureDynamicsChaotic2004,parker2014low}。Hiten 先在距离地球约 150 万千米的弱稳定边界附近施加约 14 m/s 的速度增量，再沿弱捕获轨迹返回月球。

地月低能转移设计把弱捕获作为到达端状态。任务先以 WSB 转移或不变流形管到达月球附近，再在弱捕获轨道上选择近月点施加小脉冲，进入稳定的环月轨道。

## 相关概念

- [弹道捕获（Ballistic Capture）](/glossary/orbits/ballistic-capture/)
- [弱稳定边界（Weak Stability Boundary, WSB）](/glossary/dynamics/libration-point-orbits/wsb/)
- [共振跃迁（Resonance Transition）](/glossary/dynamics/libration-point-orbits/resonance-transition/)
- [生存图（Survival Map）](/glossary/dynamics/libration-point-orbits/survival-map/)
- [不变流形（Invariant Manifold）](/glossary/dynamics/libration-point-orbits/invariant-manifold/)
- [雅可比积分（Jacobi Integral）](/glossary/dynamics/libration-point-orbits/jacobi-integral/)
- [低能转移（Low-Energy Transfer）](/glossary/orbits/low-energy-transfer/)

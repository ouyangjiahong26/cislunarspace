---
title: 多圈转移（Multi-Revolution Transfer）
description: 航天器从出发轨道到目标轨道的转移弧在中心天体周围或会合坐标系中绕行超过一圈的转移方式，按推力形式分为脉冲多圈转移与连续低推力多圈螺旋转移，长弧敏感度决定其计算依赖多重打靶与微分修正。
keywords: 多圈转移, 多圈螺旋转移, Multi-Revolution Transfer, Multi-Revolution Spiral Transfer, 多圈晕轨道, 多圈近直线晕轨道, 低推力螺旋, 轨道设计
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: 多圈转移（Multi-Revolution Transfer）
  desc: 转移弧跨越多圈的地月空间转移方式，含脉冲多圈转移与低推力多圈螺旋转移。
  image: /logo.png
og:
  title: 多圈转移（Multi-Revolution Transfer）详解 | 术语定义
  description: 航天器从出发轨道到目标轨道的转移弧在中心天体周围或会合坐标系中绕行超过一圈的转移方式，按推力形式分为脉冲多圈转移与连续低推力多圈螺旋转移，长弧敏感度决定其计算依赖多重打靶与微分修正。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 多圈转移（Multi-Revolution Transfer）详解 | 术语定义
  description: 航天器从出发轨道到目标轨道的转移弧在中心天体周围或会合坐标系中绕行超过一圈的转移方式，按推力形式分为脉冲多圈转移与连续低推力多圈螺旋转移，长弧敏感度决定其计算依赖多重打靶与微分修正。
  image: /logo.png
permalink: /glossary/orbits/multi-revolution-transfer/
aliases:
  - 多圈转移
  - 多圈螺旋转移
  - Multi-Revolution Transfer
  - Multi-Revolution Spiral Transfer
  - 多圈转移轨道
  - Multi-Revolution Transfer Orbit
related:
  - ref: orbits/earth-escape-spiral
    relation: related
  - ref: orbits/low-thrust-orbit-transfer
    relation: related
  - ref: orbits/insertion-phase-angle
    relation: related
  - ref: orbits/orthogonal-plane-crossing-condition
    relation: related
  - ref: orbits/multiple-shooting
    relation: related
---

# 多圈转移（Multi-Revolution Transfer）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

多圈转移（Multi-Revolution Transfer）指航天器从出发轨道到目标轨道的转移弧在中心天体周围或会合坐标系中绕行超过一圈的转移方式。转移弧跨越多圈，入轨点的相位与逐圈累积的能量、轨道面、近心点高度变化共同决定终端状态，因此圈数是独立于出发与到达条件的设计变量。

多圈转移按推力形式分为两类。脉冲多圈转移在两次机动之间完成多圈无动力滑行。连续低推力多圈螺旋转移以小推力逐圈缓慢改变轨道，轨迹在旋转坐标系中呈螺旋。两类转移都跨越多圈，但动力学机制、代价结构与数值处理方法不同。

在椭圆型限制性三体问题框架下，周期轨道本身即多圈轨道，圆型问题的周期解不能直接沿用，需要按偏心率延拓，或把整条多圈轨迹作为单个弧段求解 \cite{neelakantanDesignMultirevolutionOrbits2021}。地月系的双脉冲多圈晕轨道转移就是在这种框架下提出的，月球轨道偏心率使主天体间距逐圈变化，转移弧不再是重复的开普勒椭圆 \cite{neelakantanTwoimpulseTransferMultirevolution2022}。

## 脉冲多圈转移

脉冲多圈转移通常由出发脉冲与入轨脉冲两次机动构成。出发脉冲把航天器送入跨多圈的转移弧，航天器在到达目标轨道区域前完成若干圈无动力飞行，再施加一次入轨脉冲进入目标轨道。转移弧的圈数由飞行时间与轨道周期之比决定，圈数越多，出发窗口与入轨点相位的耦合越强。

该类转移的待求量包括出发时刻、到达时刻、圈数与入轨点状态。圈数增加时，解对出发状态的敏感度上升，打靶残差在终端放大。多圈轨道的设计可以从圆型问题的周期解出发，按偏心率延拓，也可以把整条多圈轨迹作为单个弧段交给全局优化，避免延拓与分段带来的初值依赖 \cite{neelakantanDesignMultirevolutionOrbits2021}。

地月系的双脉冲多圈晕轨道转移把两次脉冲与多圈滑行弧组合，入轨点落在多圈晕轨道的周期解上，终端条件同时包含位置、速度与周期性条件 \cite{neelakantanTwoimpulseTransferMultirevolution2022}。多圈晕轨道在同一周期下可能存在多组解，出发时刻与圈数的组合需要在代价与飞行时间之间筛选。

## 连续低推力多圈螺旋转移

连续低推力多圈螺旋转移由发动机持续提供小推力，轨道半径或能量逐圈变化，轨迹在旋转坐标系中近似为螺旋。推力极低时轨道在转移全程保持近似圆形，近圆轨道之间的转移可用 Edelbaum 公式估算速度增量与转移时间，避免逐圈数值积分的计算开销 \cite{edelbaumPropulsionRequirementsControllable1961}。

从近地停泊轨道出发的逃逸螺旋是这类转移的典型例子。初始推重比 $3\times10^{-3}$ 的电推进约需 2.2 天完成 12 圈螺旋逃逸，轨道半径逐圈增大，最终脱离地球引力束缚 \cite{klueverOptimalLowthrustThreedimensional1995}。推力方向与轨道面的夹角决定能量变化与倾角变化在推力分量中的分配，连续推力下没有脉冲转移的瞬时速度跳变，代价转移到更长的转移时间上。

低推力多圈螺旋的圈数与推力加速度、允许的转移时间直接相关。推力越小，完成同样的能量变化需要的圈数越多，轨迹对摄动与推力方向误差的累积越敏感。轨迹优化中常把多圈螺旋作为初始猜测，再用高保真模型修正终端状态。

## 数值计算与设计约束

多圈转移的计算难点是长弧敏感度。状态转移矩阵的条件数随圈数增长，单次打靶在星历模型下难以收敛。多重打靶把多圈弧拆成若干段，在拼接点同时修正状态与时间，把条件数控制在可接受范围 \cite{liuNoteComputationMultirevolution2025}。对星历模型下的多圈近直线晕轨道，近月点半径小于 12000 km 的 L1 成员或周期小于 8.8 天的 L2 成员至少可计算到 30 圈，每圈可用低至 2 段，拼接点应避开月球附近，段数增加时才允许靠近 \cite{liuNoteComputationMultirevolution2025}。

设计约束还包括[入轨相位角](/glossary/orbits/insertion-phase-angle/)与[正交穿平面条件](/glossary/orbits/orthogonal-plane-crossing-condition/)。入轨相位角确定入轨点在目标轨道上的位置 \cite{renFamiliesTransfersMoon2020}。正交穿平面条件要求多圈弧在指定时刻以指定方向穿过参考平面，把终端状态固定到目标轨道的周期解上 \cite{neelakantanTwoimpulseTransferMultirevolution2022}。二者共同约束多圈弧的终端几何，圈数则决定从出发到入轨之间积累多少圈相位。

## 概念辨析

多圈转移不等于低推力螺旋转移。低推力螺旋是多圈转移的一种实现，脉冲多圈转移同样跨越多圈，但不保持近似圆轨道，也不要求连续推力。把两者当作同义词会混淆推力形式与转移弧圈数这两个独立维度。

多圈转移也不等于多圈 Lambert 问题。多圈 Lambert 问题是边值问题按圈数分支的数学解，给出固定两点与飞行时间下的多圈弧。多圈转移是任务设计层面的转移方式，可以选择脉冲或连续推力，还要满足入轨相位与周期解约束。多圈 Lambert 解可以作为脉冲多圈转移的初值。

与单圈转移相比，多圈转移多出圈数这个离散变量。同一组出发与到达条件可能对应多个圈数的解，各解的飞行时间、速度增量与敏感度不同，需要在方案筛选阶段逐一评估。

## 相关概念

- [逃逸螺旋](/glossary/orbits/earth-escape-spiral/)
- [低推力轨道转移](/glossary/orbits/low-thrust-orbit-transfer/)
- [入轨相位角](/glossary/orbits/insertion-phase-angle/)
- [正交穿平面条件](/glossary/orbits/orthogonal-plane-crossing-condition/)
- [多重打靶法](/glossary/orbits/multiple-shooting/)

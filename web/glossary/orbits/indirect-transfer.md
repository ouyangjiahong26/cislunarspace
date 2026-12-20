---
title: 间接转移（Indirect Transfer）
description: 地球到近直线晕轨道的转移方案，经地月转移注入、动力月球借力、NRHO 入轨完成，飞行约 5.8 天，含 TLI 的总速度增量约 593 m/s。JAXA 的论文写作 In-Direct Transfer（IDT）。
keywords: 间接转移, Indirect Transfer, In-Direct Transfer, IDT, 地月转移, NRHO, orbits
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: 间接转移（Indirect Transfer）
  desc: 地球到近直线晕轨道、经动力月球借力的短周期转移方案。
  image: /logo.png
og:
  title: 间接转移（Indirect Transfer）详解 | 术语定义
  description: 地球到近直线晕轨道的转移方案，经地月转移注入、动力月球借力、NRHO 入轨完成，飞行约 5.8 天，含 TLI 的总速度增量约 593 m/s。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 间接转移（Indirect Transfer）详解 | 术语定义
  description: 地球到近直线晕轨道的转移方案，经地月转移注入、动力月球借力、NRHO 入轨完成，飞行约 5.8 天，含 TLI 的总速度增量约 593 m/s。
  image: /logo.png
permalink: /glossary/orbits/indirect-transfer/
aliases:
  - 间接转移
  - Indirect Transfer
  - In-Direct Transfer
  - IDT
related:
  - ref: orbits/direct-transfer
    relation: related
  - ref: orbits/eprm
    relation: related
  - ref: orbits/weak-stability-boundary-transfer-trajectory
    relation: related
  - ref: orbits/nrho
    relation: related
  - ref: orbits/plsb
    relation: related
  - ref: dynamics/relative-guidance-control/nrhoi
    relation: related
  - ref: orbits/tcm
    relation: related
---

# 间接转移（Indirect Transfer）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

间接转移（Indirect Transfer，IDT）是地球到近直线晕轨道（NRHO）的一类转移方案。航天器经地月转移注入（TLI）进入地月转移轨道，在月球近旁执行动力月球借力飞行（PLSB），再在转移末段施加 NRHO 入轨机动（NRHOI）进入目标 NRHO，全程约 5.8 天，含 TLI 的总速度增量约 593 m/s \cite{kikuchiComparisonTransferTrajectory2024,matsumotoEfficientSearchScheme2022}。同一论文的摘要给约 7 天与大于 400 m/s 的概述值，转移方案对比给 5.8 天与含 TLI 的 593 m/s。

JAXA 的论文把这一方案写作 In-Direct Transfer，缩写 IDT。本文按通用拼写写作 Indirect Transfer，检索时两种拼写都指向本词条。

## 转移过程

间接转移的出发段是地月转移注入。运载火箭把航天器送入近地停泊轨道后，TLI 把近地点速度提高到地月转移所需值，航天器沿地月转移轨道飞向月球 \cite{kikuchiComparisonTransferTrajectory2024}。到达月球近旁后，航天器在近月点附近执行 PLSB，用一次脉冲改变相对月球的双曲线超速度，借月球引力改变地心轨道 \cite{matsumotoEfficientSearchScheme2022}。

转移末段施加 NRHOI。与近月点交会法在近月点沿速度方向入轨不同，间接转移的 NRHOI 在真近点角 160° 处施加，脉冲含较大的非速度方向分量，用于同时调整速度大小、方向，速度增量约 240 m/s \cite{kikuchiComparisonTransferTrajectory2024}。速度方向上的分量只占一部分，这是间接转移入轨代价偏高的来源。

间接转移的转移时间主要花在地月转移段、月球飞越段，PLSB 之后到 NRHOI 只有约一天，轨迹修正机动必须落在这段窗口内 \cite{kikuchiOffNominalTrajectoryDesign2024}。窗口短意味着修正更依赖转移末段的轨道确定，修正间隔拉长会迅速抬高所需速度增量。

## 与其他转移方案的对比

地球到 NRHO 的转移方案在飞行时间、速度增量之间取舍，间接转移处在时间最短的一端 \cite{kikuchiComparisonTransferTrajectory2024}。

| 方案 | 飞行时间 | 速度增量 | NRHOI 特征 |
| :--- | :--- | :--- | :--- |
| 间接转移（IDT） | 约 5.8 天 | 约 593 m/s（含 TLI） | 真近点角 160° 施加，含非速度方向分量，约 240 m/s |
| 近月点交会法（PRM） | 约 18.3 天 | 约 545 m/s | 近月点沿速度方向，约 55 m/s |
| 扩展近月交会法（EPRM） | 19 至 37 天 | 最低约 260 m/s（不含 TLI） | 多次小推力机动后在近月点入轨 |
| 弱稳定边界转移（WSB） | 超过 100 天 | 低于 100 m/s | 低能转移，入轨代价最小 |

表中 IDT、PRM、WSB 的时间、速度增量来自 Kikuchi 等的对比 \cite{kikuchiComparisonTransferTrajectory2024}，IDT 的数值含 TLI，摘要另给约 7 天与大于 400 m/s 的概述值。EPRM 的数值来自扩展近月交会法论文 \cite{kikuchiExtendedPeriluneRendezvous2024}，260 m/s 为转移段数值，不含 TLI。NRHOI 的 240 m/s、55 m/s 分别是两种方案在入轨机动上的对比 \cite{kikuchiComparisonTransferTrajectory2024}。

## 适用任务

间接转移适合对时间敏感的任务，例如载人飞行、需要快速补给的货运任务。它的飞行时间在几种地球到 NRHO 的方案中最短，但入轨机动的方向偏差大，速度增量代价最高 \cite{kikuchiComparisonTransferTrajectory2024}。对时效要求不高的货运任务，近月点交会法、扩展近月交会法用更长的飞行时间换取更低的代价，弱稳定边界转移把时间拉长到 100 天以上，代价进一步降低。

间接转移的短窗口也带来操作约束。PLSB 之后到 NRHOI 只有约一天，轨迹修正、导航更新都要在这段窗口内完成 \cite{kikuchiOffNominalTrajectoryDesign2024}。窗口越短，修正越依赖入轨前的轨道确定，单次修正能消化的误差越小。

## 概念辨析

间接转移与直接转移不是同一概念。本站的[直接转移](/glossary/orbits/direct-transfer/)词条指从近地停泊轨道出发、经两次机动到达远距逆行轨道的方案，飞行 5 至 9 天 \cite{welchMissionConsiderationsTransfers2015a}。间接转移的目标是 NRHO，路径包含月球借力、在真近点角 160° 处施加的 NRHOI，两者的目标轨道、机动结构都不同。

间接转移与近月点交会法的差别在入轨几何。近月点交会法先用 PLSB 制动进入长椭圆绕月轨道，等待约两周让轨道面与 NRHO 对齐，再在近月点沿速度方向施加 NRHOI，入轨代价降到约 55 m/s \cite{kikuchiPeriluneRendezvousMethod2022}。间接转移不在近月点入轨，NRHOI 含较大的非速度方向分量，代价更高但等待时间更短。扩展近月交会法在近月点交会法的基础上延长等待，增加小推力机动，把代价压到两者之间 \cite{kikuchiExtendedPeriluneRendezvous2024}。

## 相关概念

- [直接转移](/glossary/orbits/direct-transfer/)
- [扩展近月交会法](/glossary/orbits/eprm/)
- [动力月球借力飞行](/glossary/orbits/plsb/)
- [NRHO入轨](/glossary/dynamics/relative-guidance-control/nrhoi/)
- [近直线晕轨道](/glossary/orbits/nrho/)
- [弱稳定边界转移轨道](/glossary/orbits/weak-stability-boundary-transfer-trajectory/)
- [轨迹修正机动](/glossary/orbits/tcm/)

---
title: 双向对发星间测距（Bidirectional Inter-Satellite Ranging）
description: 两颗航天器通过同时相互发射与接收测距信号并解算飞行时延以完全消除星载时钟钟差的高精度相对测量体制。
keywords: 双向对发星间测距, Bidirectional Inter-Satellite Ranging, 双向单程测距, Dual One-Way Ranging, DOWR, 求和组合, 求差组合, 自主导航, 星间链路, 钟差消除
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-11-12
wechatShare:
  title: 双向对发星间测距（Bidirectional Inter-Satellite Ranging）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
permalink: /glossary/navigation/bidirectional-inter-satellite-ranging/
aliases:
  - 双向单程测距
  - Dual One-Way Ranging
  - DOWR
  - 求和组合
  - 双程测距求和组合
  - Summation Combination of Dual One-Way Ranging
related:
  - ref: navigation/doppler-velocity-measurement
    relation: related
---

# 双向对发星间测距（Bidirectional Inter-Satellite Ranging）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

双向对发星间测距（Bidirectional Inter-Satellite Ranging）是指两颗处于空间轨道运行的航天器，在近似相同的历元时刻互相向对方发射无线电微波（如 Ka 频段）或激光测距测速信号，并分别测量记录各自接收到对方信号的单程传播时延，通过联合差分代数处理消除两星时钟物理钟差的相对测量技术。

## 物理机制与工程价值

在地月空间深空自主导航中，单向测距（One-Way Ranging）包含巨大的星载原子钟或晶振钟差参数，容易造成状态估计维数膨胀与几何秩亏。传统的转发式双向测距（Transponding Ranging）又存在转发应答机转发时延抖动及信道占用的局限。

双向对发体制的物理机制与工程优势在于：

1. 完全解耦物理钟差：设两星发射时刻偏差为 $\Delta \tau$，光速为 $c$，两星测得的伪距分别为 $\rho_{12} = d + c\Delta \tau$ 与 $\rho_{21} = d - c\Delta \tau$。通过对称求和相加 $\rho = (\rho_{12} + \rho_{21})/2$ 即可解析消除纳秒级星载钟差，获得几何真实距离 $d$。
2. 高精度相对论修正：结合地月引力势引起的引力红移（Gravitational Redshift）与二阶多普勒效应相对论修正，在毫米级测距误差（如 Ka/激光测距）下即可直接解算轨道动力学曲率。
3. 摆脱地基测控依赖：在地月 $L_1/L_2$ 平动点星群、月球中继星与环月星座之间构建双向链路网，能够实现厘米级几何距离测量与亚米级星载全自主协同定轨。

该技术是地月空间自主时空基准建立与多星分布式协同导航的关键支撑\cite{CongDianWeiDiYueKongJianHangTianQiZiZhuDaoHangJiShuJiYanJiuJinZhan2025}。

## 求和组合与求差组合

双向单程测距的每条链路只给出含钟差的单程距离，需要把两条方向相反的观测组合起来使用。工程上以求和组合消除钟差，以求差组合解算钟差\cite{CaoJianFengDiYueKongJianDanChengCeLiangGuanCeJianMoYuSuanFaShiXian2025a}。

设在坐标时 $T$ 上两星分别接收对方信号，两条单程观测记为 $\rho_{BA}(T)$ 与 $\rho_{AB}(T)$，下标表示信号从哪颗星发往哪颗星。求和组合定义为

$$\rho_{+}(T)=\rho_{BA}(T)+\rho_{AB}(T).$$

同一颗星的接收钟差与发射钟差在相加时成对相减，剩下的是一个信号飞行时间内的钟漂，短时间内近似为零。两星各自的钟差因此不进入求和组合，剩下的量是两段几何距离之和，加上设备硬件时延、电离层时延、原时与坐标时之差以及随机噪声。设备硬件时延由发射端与接收端各自引入，走不同路径，求和不抵消，处理时按事先标定的偏差扣除。在质心天球参考系下建模时，原时与坐标时的差异由引力势与速度项沿路径积分给出，每天变化数十微秒。相对论效应在地月空间的位置转换中产生 10 m 量级差异。

求和组合要求两颗星在同一个坐标时接收信号。钟面时刻相同不等于坐标时相同，残余的相对钟差 $\delta T$ 会以 $\delta \rho_{+}=\delta T\,\dot{\rho}_{BA}$ 的形式进入观测量，其中 $\dot{\rho}_{BA}$ 是两星距离变化率。数据处理时先做钟差补偿，再做时标对齐，使接收时刻在坐标时上一致。

求差组合把同一历元的两条观测相减：

$$\rho_{-}(T)=\rho_{BA}(T)-\rho_{AB}(T).$$

求差组合保留两星的相对钟差与两段几何距离之差，用于估计星间相对钟差与时间同步。求和组合给距离，求差组合给钟差，两者合起来才能把几何量与时钟量分开。

## 相关概念

- [星间测距（Inter-Satellite Ranging）](/glossary/navigation/inter-satellite-ranging/)
- [组合自主定轨（CAOD）](/glossary/navigation/caod/)
- [地月空间时空基准（High-Precision Cislunar Space-Time Benchmark）](/glossary/navigation/high-precision-cislunar-space-time-benchmark/)
- [双层星间链路（Dual-Layer ISL）](/glossary/navigation/dual-layer-isl/)

## 参考文献

- 丛佃伟, 郑晋生, 高为广, 等. 地月空间航天器自主导航技术及研究进展. 宇航学报, 2025, 46(1): 16-30.
- Liu, L., Xu, T. H., & Yang, Y. X. Autonomous orbit determination of navigation constellation based on inter-satellite links. Advances in Space Research, 2018, 62(1): 180-192.

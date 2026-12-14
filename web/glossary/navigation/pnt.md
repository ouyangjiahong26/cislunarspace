---
title: 定位导航授时（PNT）
description: 定位、导航、授时三类服务的统称。地月空间的 PNT 服务受近地 GNSS 覆盖不足、几何构型退化、测控资源有限的约束，通常依靠平动点与月球轨道星座、星间链路自主定轨和时间同步实现。
keywords: 定位导航授时, Positioning Navigation and Timing, PNT, 天基PNT, 地月空间PNT服务, 导航, 授时, 自主定轨
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: 定位导航授时（PNT）
  desc: 定位、导航、授时三类服务的统称，以及地月空间的实现约束。
  image: /logo.png
og:
  title: 定位导航授时（PNT）详解 | 术语定义
  description: 定位、导航、授时三类服务的统称。地月空间 PNT 受 GNSS 覆盖不足与测控资源限制，依靠天基星座与星间链路自主运行。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 定位导航授时（PNT）详解 | 术语定义
  description: 定位、导航、授时三类服务的统称。地月空间 PNT 受 GNSS 覆盖不足与测控资源限制，依靠天基星座与星间链路自主运行。
  image: /logo.png
permalink: /glossary/navigation/pnt/
aliases:
  - Positioning, Navigation and Timing
  - PNT
  - PNT 服务
  - 地月空间 PNT 服务
  - 地月空间 PNT
  - 天基 PNT 体系
related:
  - ref: navigation/cislunar-space-satellite-navigation-system
    relation: related
  - ref: navigation/lgnss
    relation: related
  - ref: navigation/navigation-constellation
    relation: related
  - ref: navigation/time-synchronization-accuracy
    relation: related
  - ref: navigation/high-precision-cislunar-space-time-benchmark
    relation: related
  - ref: navigation/reference-orbit
    relation: related
  - ref: navigation/dilution-of-precision
    relation: related
---

# 定位导航授时（PNT）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

定位导航授时（Positioning, Navigation and Timing, PNT）是定位、导航、授时三类服务的统称，指为用户提供统一时空基准下的位置、速度、时间信息的能力。全球导航卫星系统是提供 PNT 服务的基础设施，导航卫星播发测距信号与星历，用户端据此完成位置解算与时间传递\cite{GuanMeiQianDiYueKongJianZongHePNTXingZuoSheJiJiDaoHangDingWeiXingNengFenXi2023}。三类服务共享同一套参考系、时标、信号体制，回答的问题不同：定位给出用户当前的位置与速度，导航给出从当前状态到目标状态的航路与制导指令，授时给出时间基准及其传递精度。综合 PNT 的思路是以 GNSS 为核心，引入星间链路、天文观测、脉冲星计时等异构信息源，提升服务的可靠性与稳健性\cite{liAllSourcePositioning2020,tengAutonomousTimeSynchronization2025}。

## 三个分量的关系

定位的精度由观测量精度、观测几何、时空基准共同决定，[几何精度因子](/glossary/navigation/dilution-of-precision/)衡量星座构型对定位误差的放大程度。导航在定位结果之上闭环求解航路，要求位置速度估计与动力学模型在同一参考系中一致，参考轨道选取与滤波线性化方式直接影响导引精度。授时在系统层面建立、维持并传递时间基准，卫星导航依靠星间或星地链路估计钟差。时间同步误差按光速折算为测距误差，1 ns 对应约 0.3 m，授时精度因此与测距体制的系统误差直接相关\cite{wangLunarNavigationSatellite2025}。

## 地月空间的约束

近地 GNSS 的服务区集中在地球附近。地月空间用户距离地球远，导航信号只能经由旁瓣覆盖或依赖高灵敏度接收机，到达功率低，可见卫星集中在地球方向的小张角内，定位几何严重退化\cite{CuiZhiYingJiYuHEOXingZuoZengQiangDeDiYueKongJianBeiDouGNSSDingWeiXingNengFenXi2025}。地基测控可以补充导航，但深空测控网资源有限，难以支撑地月空间持续增长的航天器数量\cite{awadAutonomousSmallSatellite2023}。地月空间 PNT 因此要同时解决覆盖、几何、自主运行三个问题。

## 天基星座与自主运行

平动点与月球轨道星座是覆盖地月空间的主要途径。Roberts 与 Bettinger 在圆型限制性三体与双圆型限制性四体动力学下比较晕轨道（Halo Orbit）族等轨道，给出分别对月球南极、全月面、地月走廊保持持续或近持续覆盖的 PNT 架构\cite{robertsPreliminaryAnalysisDesirable2024}。Conti 与 Circi 用 L1、L2 晕轨道组成月球段，用 L3 晕轨道组成地球段，设计 26 颗卫星的星座，同时提供月球 PNT 服务与地月连续通信，月球段约 60 天的站位保持速度增量约 0.76 m/s\cite{contiDesignHaloOrbit2025}。Wang 等以椭圆月球冻结轨道与晕轨道构建月球导航星座，服务月球南极与地月空间用户，并给出单重与四重覆盖南极的两种构型\cite{wangLunarNavigationSatellite2025}。

自主运行依赖星间链路与自主时间同步。Wang 等的星座用星间链路观测完成自主定轨与时间同步，椭圆月球冻结轨道与晕轨道的定轨精度分别优于 10 m 与 30 m，时间同步精度达到纳秒级\cite{wangLunarNavigationSatellite2025}。Teng 等针对 L1 平动点晕轨道与特殊长周期轨道构成的地月空间导航系统，把平动点卫星作为天基跟踪站，融合星间测距与 X 射线脉冲星计时，用扩展卡尔曼滤波实现定轨与自主时间同步\cite{tengAutonomousTimeSynchronization2025}。

## 服务指标与用法

PNT 服务的性能通常从定位精度、授时精度、可用性、连续性、完好性几个方面评价，覆盖重数与几何精度因子决定用户能否在任意时刻获得满足门限的解\cite{robertsPreliminaryAnalysisDesirable2024}。地月空间任务的用法可分为三类：月面与近月用户需要月固坐标下的定位与统一时标，转移段与平动点区域用户需要相对导航与自主定轨，通信中继与导航融合的星座则同时承担数据中继与 PNT 服务\cite{contiDesignHaloOrbit2025}。坐标与时标的定义、参考系之间的转换关系由地月空间天体动力学建模参考统一约定\cite{foltaAstrodynamicsConventionModeling2022}，站内的[高精度地月时空基准](/glossary/navigation/high-precision-cislunar-space-time-benchmark/)词条讨论基准的构建与传递。

## 相关概念

- [地月空间卫星导航系统（Cislunar Space Satellite Navigation System）](/glossary/navigation/cislunar-space-satellite-navigation-system/)
- [月球全球导航卫星系统（Lunar Global Navigation Satellite System）](/glossary/navigation/lgnss/)
- [导航星座（Navigation Constellation）](/glossary/navigation/navigation-constellation/)
- [时间同步精度（Time Synchronization Accuracy）](/glossary/navigation/time-synchronization-accuracy/)
- [高精度地月时空基准](/glossary/navigation/high-precision-cislunar-space-time-benchmark/)
- [参考轨道（Reference Orbit）](/glossary/navigation/reference-orbit/)
- [精度衰减因子（Dilution of Precision, DOP）](/glossary/navigation/dilution-of-precision/)

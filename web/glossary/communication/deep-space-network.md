---
title: 深空网络（Deep Space Network）
description: 由分布在不同经度的地面深空站组成、为月球以远探测器与地月空间目标提供跟踪测量的测控通信网络。以双程相干测距测速与长基线干涉测量获取轨道信息，是地月空间任务的主要地基测控手段，容量有限，相关任务因此发展天基测控与自主导航。
keywords: 深空网络, Deep Space Network, DSN, 深空测控网, 地面测控, 深空站, 双程测距
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: 深空网络（Deep Space Network）
  desc: 地面深空站组成的深空测控通信网络。
  image: /logo.png
og:
  title: 深空网络详解 | 术语定义
  description: 地面深空站组成的测控通信网络，承担月球以远目标与地月空间目标的跟踪测量与导航支持。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 深空网络详解 | 术语定义
  description: 地面深空站组成的测控通信网络，承担月球以远目标与地月空间目标的跟踪测量与导航支持。
  image: /logo.png
permalink: /glossary/communication/deep-space-network/
aliases:
  - 深空网络
  - Deep Space Network
  - DSN
  - 深空测控网
related:
  - ref: communication/space-based-tracking-station
    relation: related
  - ref: navigation/doppler-velocity-measurement
    relation: related
  - ref: navigation/deep-space-navigation-constellation
    relation: related
  - ref: navigation/laod
    relation: related
  - ref: navigation/vlbi
    relation: related
---

# 深空网络（Deep Space Network）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

深空网络（Deep Space Network, DSN）是由分布在不同经度上的地面深空站组成、为月球以远探测器与地月空间目标提供跟踪测量与导航支持的测控通信网络。单座深空站只能在目标过境时观测，网络把多站观测拼接成连续弧段，用无线电测量解算航天器轨道\cite{devraDeepSpaceNetwork2025}。

## 网络构成

NASA 的深空网络由三处站址组成，分别位于美国加利福尼亚州戈尔德斯通、西班牙马德里、澳大利亚堪培拉。三站经度分散，地球自转决定目标何时过境，单站观测还受仰角门限约束，组网后可在过境弧段之间交接观测\cite{devraDeepSpaceNetwork2025}。

中国的深空测控网按全球布局分阶段建成，承担探月工程与后续行星探测任务的测控通信\cite{WuWeiRenZhongGuoShenKongCeKongWangXianZhuangYuZhanWang2020}。嫦娥四号任务中，佳木斯与喀什两座深空站对鹊桥中继星开展干涉测量，为地月转移段、月球至 L2 转移段、Halo 轨道形成段提供测角观测\cite{WangMeiShenKongCeKongWangGanSheCeLiangXiTongZaiQueQiaoRenWuZhongDeYingYongFenXi2018}。

## 测量体制

深空网络的主要观测量是双程相干测距与测速。地面站发出上行载波，航天器相干转发，下行信号与地面频率基准比对得到距离与距离率，星载时钟不进入双程观测\cite{nebeleckyTrackingBiasEstimation2024}。

长基线干涉测量补充测角信息。两座深空站同时接收同一信号，得到时延与时延率，与测距测速联合解算可约束轨道。嫦娥四号中继星的定轨评估中，S 波段测距、多普勒、VLBI 时延、时延率残差的均方根分别约为 0.53 m、0.37 mm/s、1.16 ns、0.67 ps/s\cite{qinOrbitTrackingData2019}。鹊桥任务中深空网络时延观测精度约为 3 ns\cite{WangMeiShenKongCeKongWangGanSheCeLiangXiTongZaiQueQiaoRenWuZhongDeYingYongFenXi2018}。

## 在地月空间任务中的用法

ARTEMIS 任务的 P1 探测器先维持地月 L2 Lissajous 轨道，随后转入 L1 Lissajous 轨道，P2 探测器进入 L1 Lissajous 轨道，两者都用深空网络跟踪数据做定轨与轨道维持\cite{woodardOrbitDeterminationSpacecraft2011}。

Gateway 的近直线晕轨道定轨以深空网络跟踪为基线。近直线晕轨道的近月点动力学变化快，测距与轨道运动的几何在部分弧段可观测性低，测距偏差会直接影响定轨精度\cite{nebeleckyTrackingBiasEstimation2024,newmanStationkeepingOrbitDetermination2018}。为缓解深空网络的调度压力，有研究用月面陨石坑光学测量补充深空网络跟踪\cite{newmanAttitudeControlOrbit2019}。

深空网络的容量是地月空间任务的约束之一。深空网络日益拥挤，调度超订，只能同时支持少量航天器\cite{volleExaminingFeasibilityRelativeonly2018,awadAutonomousSmallSatellite2023}。这一约束推动了自主导航、星间测量方案的发展\cite{awadAutonomousSmallSatellite2023,volleExaminingFeasibilityRelativeonly2018}。

## 概念辨析

深空网络与天基测控站的差别在测量节点位置。深空网络的地面站受地球自转、天气、仰角限制，天基测控站把测控设备放到轨道上，为地面网覆盖不到的弧段补充观测\cite{LiYanHuaTianJiCeKongXiTongYingYongFaZhanQuShiTanTao2012}。

深空网络与深空导航星座是两类设施。前者是地面测控通信网，提供跟踪测量与导航支持，后者是部署在平动点附近、自主提供导航服务的卫星星座。

术语使用上，深空网络指地面测控网，不指由星间链路构成的通信网络，后者一般称中继网络。

## 相关概念

- [天基测控站（Space-based Tracking Station）](/glossary/communication/space-based-tracking-station/)
- [多普勒测速（Doppler Velocity Measurement）](/glossary/navigation/doppler-velocity-measurement/)
- [深空导航星座（deep space navigation constellation）](/glossary/navigation/deep-space-navigation-constellation/)
- [联合自主定轨](/glossary/navigation/laod/)
- [甚长基线干涉测量（Very Long Baseline Interferometry）](/glossary/navigation/vlbi/)

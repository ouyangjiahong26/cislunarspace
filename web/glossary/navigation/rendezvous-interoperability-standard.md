---
title: 交会对接互操作标准（IRSIS）
description: 国际空间站伙伴机构制定的多边交会对接接口标准，统一交会阶段、区域与走廊、轨迹安全判据、星间遥测、乘员能力与相对导航性能，使不同来源的追踪器与目标器在地月空间与深空任务中协同完成交会、接近操作与对接。
keywords: 交会对接互操作标准, International Rendezvous System Interoperability Standards, IRSIS, 交会对接, 轨迹安全, 被动安全, 星间遥测, 相对导航, 二次状态确定, 地月空间
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-12-06
wechatShare:
  title: 交会对接互操作标准（IRSIS）
  desc: 多边交会对接接口标准，统一阶段、安全区域、星间遥测与相对导航接口。
  image: /logo.png
og:
  title: 交会对接互操作标准（IRSIS）详解 | 术语定义
  description: 国际空间站伙伴机构制定的多边交会对接接口标准，统一交会阶段、安全区域、星间遥测与相对导航接口，面向地月空间与深空载人任务。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 交会对接互操作标准（IRSIS）详解 | 术语定义
  description: 多边交会对接接口标准，统一阶段、安全区域、星间遥测与相对导航接口。
  image: /logo.png
permalink: /glossary/navigation/rendezvous-interoperability-standard/
aliases:
  - International Rendezvous System Interoperability Standards
  - International Rendezvous System Interoperability Standard
  - IRSIS
  - 交会对接互操作标准
  - 国际交会对接互操作标准
related:
  - ref: navigation/passive-safety
    relation: related
  - ref: navigation/orbital-rendezvous
    relation: related
  - ref: navigation/close-range-rendezvous
    relation: related
  - ref: navigation/nrho-rendezvous-and-docking
    relation: related
  - ref: navigation/deficient-rank
    relation: related
  - ref: navigation/liaison-navigation
    relation: related
  - ref: navigation/proximity-operations
    relation: related
  - ref: navigation/sun-referenced-lvlh
    relation: related
  - ref: navigation/keep-out-sphere
    relation: related
  - ref: navigation/automatic-abort-corridor
    relation: related
  - ref: navigation/approach-ellipsoid
    relation: related
  - ref: navigation/on-orbit-servicing
    relation: related
---

# 交会对接互操作标准（IRSIS）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

交会对接互操作标准（International Rendezvous System Interoperability Standards, IRSIS）是国际空间站伙伴机构共同制定的一组接口标准，目标是让不同国家或商业机构研制的追踪航天器与目标航天器，在地月空间与深空载人任务中按统一的术语、阶段划分与安全判据协同完成交会、[接近操作](/glossary/navigation/proximity-operations/)与对接\cite{internationalRendezvousSystemInteroperability2019}。标准只给出接口层面的共同设计参数，不规定接口背后的系统实现，具体任务要求仍由各自的接口控制文件定义。

2019 年 3 月基线由多边协调委员会（Multilateral Coordination Board, MCB）负责构型控制，NASA 载人探索与运行任务部（Human Exploration and Operations Mission Directorate, HEOMD）承担配置管理。文件由 NASA、ESA、加拿大航天局与日本文部科学省签署，俄罗斯国家航天集团的签署栏在基线中标注为待签。本版聚焦地月空间任务，并作为后续深空任务的起点\cite{internationalRendezvousSystemInteroperability2019}。

## 范围与阶段

标准覆盖从初始相对机动到首次机械接触之间的交会操作，也包括从分离开始的撤离操作，标称与非标称情形都在范围内。首次机械接触之后的对接与停靠不在 IRSIS 内\cite{internationalRendezvousSystemInteroperability2019}。

阶段按发射入轨、转移、交会、远交会、近交会、接近、绕飞、近距离操作、对接、停靠捕获、撤离、分离、后退、保持、自由漂移、中止划分，用于统一术语，适用范围以上一段的边界为准。阶段转换处设决策点。决策点从计划级的元素就绪开始，之后依次为交会入口、接近起始、最终逼近、对接或捕获、分离、返回。检查点则由各飞行器按任务设计设置，标准只统一检查点的设计准则，以兼顾不同追踪器的能力差异\cite{internationalRendezvousSystemInteroperability2019}。

## 区域与轨迹安全

标准在目标航天器周围定义四个区域，作为需要各参与方共同满足的初始设计点。交会球（Rendezvous Sphere, RS）是以目标质心为球心、半径 10 km 的球，用于判定交会入口决策。逼近球（Approach Sphere, AS）半径为 1 km。安全球（Keep-Out Sphere, KOS）半径为 200 m。接近与撤离走廊在安全球内以对接端口轴线为中心，张角为 $\pm 10^\circ$。这些数值在基线中标注为待确认项，实际尺寸按追踪器能力与任务目标裁剪\cite{internationalRendezvousSystemInteroperability2019}。

轨迹安全条款要求追踪器在接近起始机动之前，所有滑行轨迹至少 24 h 不进入逼近球。追踪器只能在获得推进许可后沿接近走廊进入安全球。中止指令须把追踪器置于 24 h 安全自由漂移轨迹。24 h 时长同样标注为待确认项，需要按地月与深空任务的动力学另行确定\cite{internationalRendezvousSystemInteroperability2019}。[被动安全](/glossary/navigation/passive-safety/)词条给出的三个球体尺寸与 24 h 判据即来自这一标准。NRHO、DRO 与地月 L2 Halo 等轨道的相对动力学与近地轨道差别很大，区域与走廊要按相对动力学、构型与导航精度重新分析，这也是标准把相关数值列为初始设计点的原因。

## 星间接口

标准规定的接口分为运行原则、轨迹安全、星间遥测、乘员能力、通用显示与操作产品、演示验证、射频测距与二次状态确定几类。坐标系部分采用国际天球参考系与地心 J2000 惯性系，并定义月球中心惯性系、会合旋转系（SRF）、目标器质心太阳参考 LVLH 系以及飞行器本体坐标系，对接、停靠坐标系沿用 IDSS 的定义。时间部分要求所有飞行器维持统一的协调世界时，以简化儒略日格式交换并逐项给出数据时标\cite{internationalRendezvousSystemInteroperability2019}。

星间遥测在交会期间经无线链路双向交换，最小数据集包括逐项数据有效性标志、绝对导航数据、追踪器与目标器各自的相对导航数据、追踪器飞行模式与目标器状态。相对位置与速度须同时给出质心之间与机械接口之间两组数据，前者在目标器质心太阳参考 LVLH 系表达，后者在对接或停靠坐标系表达，姿态用四元数表示，角速度在飞行器本体坐标系表达。遥测格式统一后，乘员显示、训练与飞行软件可以跨飞行器复用\cite{internationalRendezvousSystemInteroperability2019}。

射频测距在约 400 km 以内提供距离与距离变化率，作为远距离的相对导航手段。二次状态确定系统（Secondary State Determination System, SSDS）在约 750 m 以内接替射频测距，提供独立的相对导航数据供乘员交叉核对。性能表给出目标捕获时间不超过 90 s、跟踪更新率不低于 1 Hz、视场大于 $45^\circ \times 20^\circ$、视线角偏差小于 $0.3^\circ$、视线角噪声小于 $0.15^\circ$、测距偏差与噪声小于目标距离的 0.5%，以及六自由度位姿与相对姿态在最近距离和最远距离的精度要求，并要求太阳进入视场时仍满足指标\cite{internationalRendezvousSystemInteroperability2019}。这些数值多为初步指标，部分带待确认或待复查标记。

## 与 IDSS 的分工

IRSIS 与 IDSS 的分工按接触时刻切开。IRSIS 管交会到首次机械接触之前的操作、安全与信息接口，国际对接系统标准（International Docking System Standard, IDSS）管对接机构的机械接口、捕获包络与对接坐标系。停靠捕获之后的机械臂操作由机器人操作文档负责。两者合起来才覆盖交会对接的完整链路，单独引用其中一份都不足以定义跨飞行器接口\cite{internationalRendezvousSystemInteroperability2019}。

## 在地月空间任务中的意义

Artemis 计划的 Gateway 与载人着陆系统来自多个伙伴，交会对接必须跨飞行器互操作。IRSIS 提供共同的阶段术语、安全区域与遥测格式，降低各方各自定义接口的成本与风险。JAXA 的 HTV-X 月球门户补给任务研究按该标准的 24 h 被动安全判据设计 NRHO 交会轨迹，从 NRHO 插入到距 Gateway 500 m 的最终逼近开始之前，任一计划机动之后的自由漂移轨迹都不得进入禁止集\cite{nakamuraRendezvousTrajectoryDesign2023}。

标准的后续议题包括小型卫星与自由飞行器的适用性，以及低月球轨道、火星轨道等天体附近轨道上区域与走廊的裁剪。前者决定标准是否延伸到非载人任务，后者决定地月空间之外的适用边界\cite{internationalRendezvousSystemInteroperability2019}。

## 相关概念

- [被动安全（Passive Safety）](/glossary/navigation/passive-safety/)
- [轨道交会（Orbital Rendezvous）](/glossary/navigation/orbital-rendezvous/)
- [近距离逼近（Close-Range Rendezvous）](/glossary/navigation/close-range-rendezvous/)
- [近直线晕轨道交会对接（NRHO Rendezvous and Docking）](/glossary/navigation/nrho-rendezvous-and-docking/)
- [秩亏（Deficient Rank）](/glossary/navigation/deficient-rank/)
- [联络导航（Liaison Navigation）](/glossary/navigation/liaison-navigation/)
- [接近操作（Proximity Operations）](/glossary/navigation/proximity-operations/)
- [太阳参考 LVLH 系（Sun-Referenced LVLH Frame）](/glossary/navigation/sun-referenced-lvlh/)
- [安全球（Keep-Out Sphere, KOS）](/glossary/navigation/keep-out-sphere/)
- [自动中止走廊（Automatic Abort Corridor, AAC）](/glossary/navigation/automatic-abort-corridor/)
- [接近椭球（Approach Ellipsoid, AE）](/glossary/navigation/approach-ellipsoid/)
- [在轨服务（On-Orbit Servicing, OOS）](/glossary/navigation/on-orbit-servicing/)

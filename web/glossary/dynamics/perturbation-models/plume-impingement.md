---
title: 羽流冲击（Plume Impingement）
description: 航天器发动机排出的高速燃气羽流撞击羽流源以外表面引起的力、热与污染相互作用。覆盖羽流流场从连续流到自由分子流的结构、三种效应的机制、月面羽流扬尘，以及交会对接、极近距离编队与月面着陆中的约束处理。
keywords: 羽流冲击, Plume Impingement, 羽流污染, plume contamination, 羽流表面相互作用, 近距操作, 交会对接, 着陆扬尘, 月尘, 极近距离编队
aliases:
  - Plume Impingement
  - plume impingement
  - 羽流污染
author: 天疆说
date: 2026-11-13
lastUpdated: 2026-11-13
wechatShare:
  title: 羽流冲击（Plume Impingement）
  desc: 发动机羽流撞击邻近表面的力、热与污染相互作用，交会对接、编队与月面着陆的关键约束。
  image: /logo.png
og:
  title: 羽流冲击（Plume Impingement）详解 | 术语定义
  description: 航天器发动机排出的高速燃气羽流撞击羽流源以外表面引起的力、热与污染相互作用：羽流流场结构、月面羽流扬尘与近距任务中的约束处理。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 羽流冲击（Plume Impingement）详解 | 术语定义
  description: 发动机羽流撞击邻近表面的力、热与污染相互作用，近距操作与月面着陆的关键约束。
  image: /logo.png
permalink: /glossary/dynamics/perturbation-models/plume-impingement/
related:
  - ref: dynamics/relative-guidance-control/spacecraft-formation-flying
    relation: related
  - ref: navigation/close-range-rendezvous
    relation: related
  - ref: navigation/nrho-rendezvous-and-docking
    relation: related
---

# 羽流冲击（Plume Impingement）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

羽流冲击（plume impingement）指航天器推进系统排出的高速燃气羽流撞击羽流源以外的表面时发生的力、热与污染相互作用。受冲击表面可以是同一任务中的另一颗航天器（交会对接的目标、编队成员），可以是月面等天体表面，也可以是航天器自身的太阳翼、散热面与光学敏感器等外露部件。羽流冲击本身不是推进性能问题，而是羽流对邻近物体的环境效应问题，在近距操作中与碰撞规避同列为基础安全性约束。

## 羽流流场结构

发动机喷管出口的燃气以超声速向外膨胀，羽流随离喷管距离增大依次经过核心区、过渡区与自由分子流区。羽流远场的扩张角显著大于喷管扩张半角，偏离喷管轴线的表面仍可能受到冲击，评估时不能只考虑喷管几何指向。推力器脉冲关机后的残余放气与姿控推力器的间歇工作同样形成羽流源。

## 三种效应

力的效应：羽流气体在受冲击表面沉积动量，产生附加压力与剪切力。对近距相对运动这是扰动加速度，对姿态这是扰动力矩。含氢比例高的推进剂（液氢液氧、肼类）燃烧产物分子量小、排气速度高，单位质量流量传递的动量大，力效应更显著。

热的效应：羽流气体对受冲击表面对流加热，燃气组分在表面复合时还放出化学复合热，可能使表面温度超出材料许限或破坏热控平衡。

污染的效应：未完全反应的推进剂与燃烧产物分子在冷表面凝结，形成分子污染层，使光学表面透过率与太阳翼输出功率退化。真空紫外辐照会使污染层固化，低温表面沉积更快。污染是累积效应，长期驻留任务需要按表面污染预算管理。

## 月面羽流扬尘

着陆器发动机羽流撞击月面时侵蚀并挟带月壤颗粒，形成向外高速抛射的尘埃羽流。颗粒速度可达每秒公里量级，一部分进入月球逃逸速度域，溅落在着陆区附近的资产上。Wittal 等对这类高速尘埃行为做了专门分析\cite{wittalBehaviorHighvelocityDust2021}。Apollo 12 在 Surveyor 3 附近着陆后，Surveyor 3 表面记录到被羽流扬起月尘抛击的痕迹，是月面羽流冲击的实测先例。羽流与月面的相互作用因此成为月面着陆与起飞任务设计中的独立学科方向，月球南极着陆区的扬尘对着陆器自身与邻近资产都是约束。

## 近距任务中的约束处理

交会对接：对接走廊内追踪航天器的反推与姿控发动机羽流直接冲击目标航天器。轨迹优化把羽流冲击与碰撞规避一起写成路径约束，例如用复合状态触发约束只在追踪器进入对接走廊后激活羽流限制\cite{TrajectoryOptimizationSpacecraft}。地月空间的 NRHO 交会对接近距段同样要做这一评估。

极近距离编队：百米以内编队靠连续小推力维持，羽流污染邻近成员是该尺度上化学推进不适用的关键原因，候选替代是库仑力编队与微电推进。

月面着陆与起飞：羽流扬尘威胁着陆器的光学敏感器与机构活动面，也涉及对着陆区既有资产与历史遗址的保护。

## 与相邻概念的辨析

羽流污染是羽流冲击三种效应中的污染子集，站内编队词条按这一狭义使用。推进误差关注推力大小与方向的实现偏差，羽流冲击是羽流对外部表面的作用，两者都是近距控制的扰动来源，但机制不同。月壤侵蚀与扬尘是羽流冲击作用在天体表面上激起的次级过程，讨论对象从受冲击表面转向抛出物本身。

## 相关概念

- [航天器编队飞行（Spacecraft Formation Flying）](/glossary/dynamics/relative-guidance-control/spacecraft-formation-flying/)

- [近距离逼近（Close-Range Rendezvous）](/glossary/navigation/close-range-rendezvous/)

- [近直线晕轨道交会对接（NRHO Rendezvous and Docking）](/glossary/navigation/nrho-rendezvous-and-docking/)

- [轨道交会（Orbital Rendezvous）](/glossary/navigation/orbital-rendezvous/)

- [电推进（Electric Propulsion, EP）](/glossary/fundamentals/ep/)

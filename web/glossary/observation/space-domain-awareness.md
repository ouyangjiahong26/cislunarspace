---
title: 空间态势感知（Space Domain Awareness, SDA）
description: 对空间环境中的目标与事件形成可用认知的能力集合，覆盖探测、跟踪、编目、表征、意图评估，产出支撑任务规划与安全决策的环境描述。这是通用概念，英文旧称 Space Situational Awareness（SSA），近十余年改用 Space Domain Awareness（SDA）。地月场景下受距离尺度、三体动力学、观测几何约束，需天基传感器补充观测。
keywords: 空间态势感知, Space Domain Awareness, SDA, Space Situational Awareness, SSA, 空间域感知, 态势感知, 目标监视, 编目, 意图评估, 地月空间
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-22
wechatShare:
  title: 空间态势感知（SDA）详解
  desc: 从 SSA 到 SDA 的术语演进、能力构成、在地月空间任务中的落点。
  image: /logo.png
og:
  title: 空间态势感知（SDA）详解 | 术语定义
  description: 对空间环境中的目标与事件形成可用认知的能力集合。覆盖探测、跟踪、编目、表征、意图评估，辨析与编目、威胁评估、地月空间域感知的边界。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 空间态势感知（SDA）详解 | 术语定义
  description: 对空间环境中的目标与事件形成可用认知的能力集合。覆盖探测、跟踪、编目、表征、意图评估，辨析与编目、威胁评估、地月空间域感知的边界。
  image: /logo.png
permalink: /glossary/observation/space-domain-awareness/
aliases:
  - 空间域感知
  - Space Situational Awareness
  - SSA
  - 态势感知
related:
  - ref: observation/cda
    relation: related
  - ref: observation/space-threat-assessment
    relation: related
  - ref: observation/absolute-magnitude
    relation: related
---

# 空间态势感知（Space Domain Awareness, SDA）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

空间态势感知（Space Domain Awareness，SDA）是对空间环境中的目标与事件形成可用认知的能力集合，覆盖探测、跟踪、编目、表征、意图评估，产出用于任务规划、碰撞规避、安全决策的环境描述\cite{holzingerChallengesPotentialSpace2018,knisterEvaluationFrameworkCislunar2020}。它回答三个问题，空间里有什么，目标在哪里，目标可能做什么，并把这些信息组织成可以直接支撑决策的形式。

早期文献与机构多用空间态势感知（Space Situational Awareness，SSA）指称同一能力。SSA 强调对空间物体与事件的知晓，SDA 在知晓之上加入对行为、能力与意图的理解，强调面向决策的环境认知。近十余年英文文献与机构逐步由 SSA 转向 SDA，两者在本词典中视为同一概念的先后称法。

## 能力构成

SDA 不是孤立的传感器指标，而是一条从观测到决策的能力链。

- 探测与跟踪。用光学与雷达传感器获取目标的视线方向、距离或距离变化率，维持对已编目目标的跟踪，发现新目标并重捕获失跟目标。
- 编目与表征。把观测关联到目标目录，维护身份、轨道、物理属性、状态历史，估计目标尺寸、形状、姿态等特征。
- 行为与意图评估。从机动历史、轨道几何、任务背景推断目标的运动意图与操作意图，判断其能力边界。
- 环境描述与决策支持。把上述信息综合成碰撞风险、覆盖缺口等环境描述结论，驱动规避机动与观测资源调度，并作为空间目标威胁评估的输入。

链条上游的观测与编目精度决定下游结论的可信度，因此 SDA 系统通常同时给出状态估计及其协方差，而不是单一确定值\cite{knisterEvaluationFrameworkCislunar2020}。

## 与相邻概念的区别

SDA 与目标编目、威胁评估、地月空间域感知常被混用，边界需要分清。

目标编目是持续维护目标目录的过程，为 SDA 提供输入，但不判断目标的能力与意图。空间目标威胁评估是 SDA 下游的决策层，把目标状态与保护对象放在同一动力学框架内，输出可比较的威胁等级或概率。SDA 描述环境，威胁评估针对特定保护对象给出判断，见[空间目标威胁评估](/glossary/observation/space-threat-assessment/)。

地月空间域感知（Cislunar Domain Awareness，CDA）是 SDA 在地月空间的具体形态，见[地月空间域感知](/glossary/observation/cda/)。SDA 是通用概念，CDA 强调地月距离尺度、三体动力学、观测几何带来的特殊性。

## 地月空间中的落点

地月空间内的物体距地表约为地球静止轨道高度的十倍，地基观测受距离、光照、观测几何限制，覆盖存在大片盲区，需要天基传感器在平动点轨道与地月轨道上补充观测\cite{fowlerObservabilityMetricsSpacebased2023,baker-mcevillyComprehensiveReviewCislunar2024}。观测者轨道的选择、传感器部署、星座架构设计因而成为地月 SDA 的核心问题\cite{klonowskiCislunarSpaceDomain2024}。纯角度定轨等地月观测方法为 SDA 提供初始轨道与跟踪信息，见[纯角度定轨](/glossary/navigation/angles-only-orbit-determination/)。国内对地月空间态势感知技术的现状与发展有系统综述\cite{SunCongDiYueKongJianTaiShiGanZhiJiShuYanJiuXianZhuangYuFaZhan2025a}。

## 相关概念

- [地月空间域感知（Cislunar Domain Awareness）](/glossary/observation/cda/)
- [空间目标威胁评估（Space Threat Assessment）](/glossary/observation/space-threat-assessment/)
- [纯角度定轨（Angles-Only Orbit Determination）](/glossary/navigation/angles-only-orbit-determination/)
- [有价值区域（Valuable Region）](/glossary/observation/valuable-region/)
- [接力观测（Relay Observation）](/glossary/observation/relay-observation/)
- [绝对星等（Absolute Magnitude, H）](/glossary/observation/absolute-magnitude/)

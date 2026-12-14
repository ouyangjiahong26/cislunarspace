---
title: 原位资源利用（In-Situ Resource Utilization, ISRU）
description: 在月球等探测目标就地采集和处理当地物质，把推进剂、生命保障物资、结构材料从地球补给改为当地生产，是长期驻留与地月空间经济的基础。
keywords: 原位资源利用, ISRU, In-Situ Resource Utilization, 就地资源利用, 月球水冰, 月壤制氧, 原位推进剂, 月球经济, 地月空间
aliases:
  - ISRU
  - ISRU (In-Situ Resource Utilization)
  - In-Situ Resource Utilization
  - In Situ Resource Utilization
  - 就地资源利用
author: 天疆说
date: 2026-11-21
lastUpdated: 2026-11-21
wechatShare:
  title: 原位资源利用（ISRU）
  desc: 用月面资源替代地球补给的工程体系与任务价值。
  image: /logo.png
og:
  title: 原位资源利用（ISRU）详解 | 术语定义
  description: 在月球等探测目标就地采集和处理当地物质，替代从地球运送的推进剂、生保物资、结构材料。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 原位资源利用（ISRU）详解 | 术语定义
  description: 在月球等探测目标就地采集和处理当地物质，替代从地球运送的推进剂、生保物资、结构材料。
  image: /logo.png
permalink: /glossary/other/isru/
related:
  - ref: programs/lunar-gateway
    relation: related
  - ref: programs/dro
    relation: related
  - ref: programs/lunar-ascent-element
    relation: related
---

# 原位资源利用（In-Situ Resource Utilization, ISRU）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

原位资源利用（In-Situ Resource Utilization, ISRU）指在探测目标天体就地开采、处理、储存并使用当地物质，把原本需要从地球发射运送的推进剂、生命保障物资、结构材料改为当地生产\cite{carrioConceptLunarElectromagnetic2025}。在地月空间语境下，开采对象是月球表面的水冰、月壤、月岩，从中提取氧与金属，产物用于推进剂补加、生命保障、辐射屏蔽、设施建造。它与地球补给的区别不只是运输质量，供应链的驱动方式也从发射窗口改为当地的生产节奏。

## 资源类型与处理链

月球原位资源的候选对象按赋存形式和提取难度分为四类，处理链通常从采矿、加热或化学分解开始，到推进剂或材料成品结束。

1. 水冰：水冰保存在月球极区永久阴影区的冷阱中。开采时加热含冰月壤使水升华，冷凝收集后电解为氢和氧，作为低温推进剂与生命保障的气源\cite{thomasSituPropellantAlternatives2023}。这是当前论证最充分的推进剂原位生产路线，产物直接对应液氧液氢推进剂组合。
2. 含氧矿物：月壤和月岩中的钛铁矿可与氢发生还原反应，产出水与金属铁，水再电解得到氧\cite{steinertLocationdependentFlightCost2024}。也可对月壤直接实施熔融氧化物电解，把氧作为阳极产物析出，同时得到铁、钛、铝等金属。这条路线不依赖水冰赋存，适用于中低纬度着陆区。
3. 金属与建材：上述冶金过程的金属产物可用于结构件、工具、导电部件。月壤经烧结或增材制造可制成砖块、防护层、道路铺面，用于着陆场、辐射屏蔽、居住舱建设。
4. 挥发性物质：月壤中还含有氨、二氧化碳、甲烷等挥发分，可作为生命保障系统的原料和化工合成的碳源\cite{thomasSituPropellantAlternatives2023}。

## 任务价值

原位资源利用的价值来自质量链的替换。从地球发射的推进剂在到达使用点之前要消耗数倍于自身质量的运载能力，就地生产把这项持续补给转换成一次性投入的开采与处理设备，任务规模越大、驻留时间越长，收益越明显\cite{gallbrechtMoonEffectivePropellant2024}。

在任务架构上，原位产物可以直接接入地月空间的既有节点。月球门户运行在近直线晕轨道，是往返月面的中转站，也是加注原位推进剂的候选节点\cite{miyajimaLogisticsModelingSimulation2021}。远距离逆行轨道服务站承担类似的仓储与转运职能，二者都把产物的运输距离压缩到地月系统的短程段。

原位资源利用设施的选址同时受资源品位和运输成本约束。从月面不同位置向轨道燃料库运送产物的飞行成本差异显著，选址评估需要在同一框架内比较资源丰度、光照条件、飞行成本\cite{steinertLocationdependentFlightCost2024}。无人值守是另一项设计要求，开采、处理、储存环节需要具备自主运行与故障处置能力，才能把人员从长期驻留中解放出来\cite{spolzinoAutonomousISRUSystem2023}。

## 工程约束

资源提取和处理是高能耗过程，从提取到存储的全链条㶲效率决定了方案能否在能量上自持\cite{gallbrechtMoonEffectivePropellant2024}。月夜持续约 14 个地球日，永久阴影区没有阳光，能源方案通常在小规模阶段用光伏配储能，在规模化阶段引入核电源。

设备自身的发射质量构成盈亏平衡点。处理设备的产能、寿命、可靠性必须使累计产物质量超过设备与备件的发射质量，净收益才为正。月壤磨蚀性强、真空与低温环境对密封和运动部件提出额外要求，地面验证通常先用月壤模拟物在热真空舱内完成。

## 相关概念

- [月球门户（Lunar Gateway）](/glossary/programs/lunar-gateway/)
- [远距离逆行轨道服务站（Distant Retrograde Orbit Service Station）](/glossary/programs/dro/)
- [月球上升飞行器（LAE）](/glossary/programs/lunar-ascent-element/)

## 参考文献

- Carrio L, Barr J, Lillard A, et al. Concept for a Lunar Electromagnetic Launch System Architecture. 2025 IEEE Aerospace Conference, Big Sky, 2025.
- Gallbrecht M M, Cervone A, Vincent-Bonnieu S. The Moon as an Effective Propellant Source: A Comprehensive Exergy Analysis from Extraction to Depot. Acta Astronautica, 2024, 218: 307-313.
- Miyajima H. Logistics Modeling and Simulation for Lunar and Mars Mission Architecture Analysis. International Conference on Environmental Systems, Reston, 2021.
- Spolzino R J. Autonomous ISRU System Architecture to Support Lunar Operations and Beyond. Master's thesis, University of Houston, 2023.
- Steinert S J, Zabel P, Quantius D. Location-Dependent Flight Cost Difference from the Lunar Surface to an Orbital Fuel Depot and Its Influence on in Situ Resource Utilisation Location Selection. Frontiers in Space Technologies, 2024, 5: 1-12.
- Thomas D N, L. In Situ Propellant Alternatives for a Lunar Ascent/Descent Vehicle. Journal of Spacecraft and Rockets, 2023, 60(5): 1505-1516.

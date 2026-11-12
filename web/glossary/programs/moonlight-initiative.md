---
title: 月球照明计划（Moonlight Initiative）
description: ESA 主导的月球通信与导航服务计划，先以月球探路者中继验证月球附近的通信与 GNSS 导航，再部署 4 颗椭圆冻结轨道卫星组成环月星座，为月球南极等区域提供数据中继与定位、导航、授时服务，并与 LunaNet 体系互操作。
keywords: 月球照明计划, Moonlight Initiative, 月球通信与导航服务, LCNS, 月球探路者, Lunar Pathfinder, 通导一体化, 月球南极, 椭圆冻结轨道
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: 月球照明计划（Moonlight Initiative）
  desc: ESA 主导的月球通信与导航服务计划，覆盖月球探路者中继与环月通信导航星座。
  image: /logo.png
og:
  title: 月球照明计划（Moonlight Initiative）详解 | 术语定义
  description: ESA 主导的月球通信与导航服务计划，先以月球探路者中继验证通信与 GNSS 导航，再部署环月星座提供数据中继与定位、导航、授时服务。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 月球照明计划（Moonlight Initiative）详解 | 术语定义
  description: ESA 主导的月球通信与导航服务计划，覆盖月球探路者中继与环月通信导航星座。
  image: /logo.png
permalink: /glossary/programs/moonlight-initiative/
aliases:
  - Moonlight Initiative
  - Moonlight
  - 月光倡议
  - 月光计划
  - 月球通信与导航服务
related:
  - ref: communication/lunar-communications-relay
    relation: related
  - ref: communication/hybrid-communication-navigation-constellation
    relation: related
  - ref: programs/lunar-segment-constellation
    relation: related
  - ref: navigation/lunar-global-positioning-satellite-constellation
    relation: related
  - ref: programs/lunar-landing-window
    relation: related
  - ref: programs/orbit-selection-evaluation
    relation: related
---

# 月球照明计划（Moonlight Initiative）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

月球照明计划（Moonlight Initiative）是 ESA 为建立月球通信与导航服务（Lunar Communication and Navigation Service, LCNS）系统及相关基础设施提出的计划，目标是支持未来的政府与商业月球探测任务，并随月球活动增长培育月球经济\cite{WangShuaiGuoWaiDiYueKongJianTongXinYuDaoHangFuWuXiTongFaZhanYanJiu2024a}。计划在月球周围部署一组通信与导航卫星，为月面设施与环月航天器提供数据中继以及定位、导航与授时（Positioning, Navigation and Timing, PNT）服务。与单次任务自带的测控链路不同，这类系统作为独立运行的基础设施服务多个航天器，可减少用户航天器的通信与导航终端，降低探月任务的成本与门槛\cite{WangShuaiGuoWaiDiYueKongJianTongXinYuDaoHangFuWuXiTongFaZhanYanJiu2024a}。

## 系统组成与规划

月球探路者（Lunar Pathfinder）是计划的先驱任务。ESA 在 2018 年与英国萨瑞卫星技术有限公司签署商业月球任务支持服务合作协议，由后者研制并发射这颗通信中继卫星，2021 年又签署首份商业月球服务合同，采购其通信服务并在星上搭载有效载荷。卫星携带 ESA 的导航月球（NaviMoon）接收机，用于检测 GPS 与 Galileo 的微弱信号，验证月球附近的 GNSS 导航能力。月球探路者完全纳入月球照明计划，作为先驱任务并在后续融入服务网络\cite{WangShuaiGuoWaiDiYueKongJianTongXinYuDaoHangFuWuXiTongFaZhanYanJiu2024a}。

LCNS 星座按 2024 年的公开规划由 4 个航天器组成，运行在半长轴约 9750 km 的大偏心率环月轨道上，可为月球南极区域提供每天至少 15 h 的连续 PNT 服务。ESA 计划在 2027 年具备初始运行能力，届时至少 1 个航天器播发增强前向信号，2030 年具备全面运行能力\cite{WangShuaiGuoWaiDiYueKongJianTongXinYuDaoHangFuWuXiTongFaZhanYanJiu2024a}。2025 年的研究把星座轨道写为椭圆冻结轨道（Elliptical Lunar Frozen Orbit, ELFO），以 4 颗卫星覆盖月球南半球，并提出联合处理 GNSS 伪距、伪距率与星间多普勒测量的半自主定轨架构，星间链路在提高自主性的同时降低对地面测控的时间同步与遥测遥控依赖\cite{tartagliaSemiautonomousNavigationLunarConstellation2025}。

## 通导一体化与互操作

月球照明计划把通信与导航放在同一套空间段与地面段中设计，属于通导一体化的发展路线。NASA 的 LunaNet、ESA 的月球照明计划与 JAXA 的月球导航卫星系统共同构成月球增强导航服务（Lunar Augmented Navigation Service, LANS）的合作基础，三方计划在 2028 年开展首次月球 PNT 互操作演示，相关系统遵从 LunaNet 互操作性规范\cite{WangShuaiGuoWaiDiYueKongJianTongXinYuDaoHangFuWuXiTongFaZhanYanJiu2024a}。地面段方面，康士伯卫星服务公司作为萨瑞领导的团队成员研究地面段方案，规划由 3 个站点组成的专用月球通信地面网，为月球任务提供从发射到月面运行各阶段的地面网络支持\cite{WangShuaiGuoWaiDiYueKongJianTongXinYuDaoHangFuWuXiTongFaZhanYanJiu2024a}。

与依赖 L1、L2 平动点 Halo 轨道的通用[月球段星座（Lunar Segment Constellation）](/glossary/programs/lunar-segment-constellation/)方案不同，月球照明计划的服务星座采用椭圆冻结轨道，用较少的卫星优先保证月球南半球的覆盖，工程重心放在通信与导航服务的商业交付与互操作上。

## 相关概念

- [月球通信中继（Lunar Communications Relay）](/glossary/communication/lunar-communications-relay/)
- [混合通信导航星座](/glossary/communication/hybrid-communication-navigation-constellation/)
- [月球段星座（Lunar Segment Constellation）](/glossary/programs/lunar-segment-constellation/)
- [月球全球定位卫星星座](/glossary/navigation/lunar-global-positioning-satellite-constellation/)
- [登月窗口（Lunar Landing Window）](/glossary/programs/lunar-landing-window/)
- [轨道选择评估（Orbit Selection Evaluation）](/glossary/programs/orbit-selection-evaluation/)

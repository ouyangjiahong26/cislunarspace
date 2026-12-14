---
title: 在轨服务（On-Orbit Servicing, OOS）
description: 把服务航天器放置并维持在目标附近或附着状态，实施检查、捕获、维修、维护、加注、离轨清除等操作的空间活动，Always/Never 安全框架把 RPO 与在轨服务的安全一并建模。
keywords: 在轨服务, On-Orbit Servicing, OOS, on-orbit servicing, 在轨维修, 在轨加注, 离轨清除, 交会与接近操作, RPO, 生命期延长, 地月空间
aliases:
  - On-Orbit Servicing
  - on-orbit servicing
  - OOS
  - 在轨服务
  - 在轨维修
author: 天疆说
date: 2026-12-06
lastUpdated: 2026-12-06
wechatShare:
  title: 在轨服务（On-Orbit Servicing, OOS）
  desc: 在目标附近或附着状态下实施检查、维修、加注、离轨的空间操作。
  image: /logo.png
og:
  title: 在轨服务（On-Orbit Servicing, OOS）详解 | 术语定义
  description: 把服务航天器放置并维持在目标附近或附着状态，实施检查、捕获、维修、维护、加注、离轨清除等操作的空间活动。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 在轨服务（On-Orbit Servicing, OOS）详解 | 术语定义
  description: 在目标附近或附着状态下实施检查、捕获、维修、加注、离轨的空间操作。
  image: /logo.png
permalink: /glossary/navigation/on-orbit-servicing/
related:
  - ref: navigation/orbital-rendezvous
    relation: related
  - ref: navigation/proximity-operations
    relation: related
  - ref: navigation/rendezvous-interoperability-standard
    relation: related
---

# 在轨服务（On-Orbit Servicing, OOS）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

在轨服务（On-Orbit Servicing, OOS）指把服务航天器放置并维持在目标物体附近或附着状态，以实施检查、捕获或部署、对接与分离、维修、维护、加注、离轨清除等活动的空间操作。Sandia 国家实验室的报告给出量化语境：目标附近指约 1 km 以内距离与 0.1 m/s 以内相对速度的伴随状态，附着指与服务对象的物理连接\cite{drewienAlwaysNeverSafety2020}。

在轨服务以[轨道交会](/glossary/navigation/orbital-rendezvous/)与[接近操作](/glossary/navigation/proximity-operations/)（合称 RPO）为前提：RPO 把两颗卫星经一系列轨道机动接近到约 10 km 以内，实现检查与诊断。在此基础上继续逼近、接触并转入附着后的服务作业，才构成完整的在轨服务\cite{drewienAlwaysNeverSafety2020}。

## 运行阶段

Always/Never 安全框架把 RPO 与在轨服务统一划分为六个阶段：转移（Transit，对应 CONFERS 的 Reposition）、接近（Approach）、对接（Docking）、服务与捕获（Service/Capture）、分离（Undocking）、撤离（Depart），并以接近椭球、安全球、禁入区作为阶段边界。服务与捕获段指附着后的集成操作。若任务只交会而不实施服务，对接、服务、分离三段不适用\cite{drewienAlwaysNeverSafety2020}。

框架按运行模式组织安全行为：客户星与服务星在正常环境下从运行模式（Operational）经授权转入服务模式（Service）等模式，保留指向控制并按需供电，异常时转入安全（Safe）、生存（Survival）或恢复（Recovery）模式\cite{drewienAlwaysNeverSafety2020}。

## 安全框架

Sandia 的研究把美国核武器领域发展出的 Always/Never 可靠性安全框架移植到无人 RPO 与在轨服务：系统在不希望其动作的时候总是安全（always safe），在需要其动作的时候总是可用，二者合成为“永不失安全”（never unsafe）的设计目标\cite{drewienAlwaysNeverSafety2020}。无人交会服务活动的后果不可忽视：碰撞、失控、意外解体产生的碎片会危及其他航天器，可能带来国家安全层面影响，这是把高等级安全框架引入 RPO 与 OOS 的动因\cite{drewienAlwaysNeverSafety2020}。

## 地月空间视角

在地月空间，长期驻留设施与星座的在轨维护、补给、延寿依赖跨飞行器的交会互操作，交会对接互操作标准（IRSIS）为此类任务提供统一的阶段术语、安全区域、遥测格式\cite{internationalRendezvousSystemInteroperability2019}。轨道选择、转移设计与调度的地月在轨服务网络框架也已进入研究视野，把单个服务任务扩展为覆盖多目标的服务网络规划问题\cite{waldeckerOnorbitServicingNetworks2025}。

## 相关概念

- [轨道交会（Orbital Rendezvous）](/glossary/navigation/orbital-rendezvous/)
- [接近操作（Proximity Operations）](/glossary/navigation/proximity-operations/)
- [交会对接互操作标准（IRSIS）](/glossary/navigation/rendezvous-interoperability-standard/)
- [安全球（Keep-Out Sphere, KOS）](/glossary/navigation/keep-out-sphere/)
- [接近椭球（Approach Ellipsoid, AE）](/glossary/navigation/approach-ellipsoid/)

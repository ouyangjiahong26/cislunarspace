---
title: 接近椭球（Approach Ellipsoid, AE）
description: 以目标航天器质心为中心的椭球形阶段边界，进出该椭球标志交会接近阶段的起止，ISS 传承定义为 4 km × 2 km × 2 km、长轴沿 V-Bar。
keywords: 接近椭球, Approach Ellipsoid, AE, approach ellipsoid, 阶段边界, 交会阶段, 转移段, 接近段, 安全球, 交会对接, IRSIS
aliases:
  - Approach Ellipsoid
  - approach ellipsoid
  - AE
  - 接近椭球
author: 天疆说
date: 2026-12-06
lastUpdated: 2026-12-06
wechatShare:
  title: 接近椭球（Approach Ellipsoid, AE）
  desc: 划分转移段与接近段的椭球边界，ISS 传承定义 4 km × 2 km × 2 km。
  image: /logo.png
og:
  title: 接近椭球（Approach Ellipsoid, AE）详解 | 术语定义
  description: 以目标航天器质心为中心的椭球形阶段边界，进出该椭球标志交会接近阶段的起止，ISS 传承定义为 4 km × 2 km × 2 km、长轴沿 V-Bar。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 接近椭球（Approach Ellipsoid, AE）详解 | 术语定义
  description: 划分转移段与接近段的椭球边界，ISS 传承定义 4 km × 2 km × 2 km。
  image: /logo.png
permalink: /glossary/navigation/approach-ellipsoid/
related:
  - ref: navigation/rendezvous-interoperability-standard
    relation: related
  - ref: navigation/keep-out-sphere
    relation: related
  - ref: navigation/close-range-rendezvous
    relation: related
---

# 接近椭球（Approach Ellipsoid, AE）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

接近椭球（Approach Ellipsoid, AE）是以目标航天器质心为中心的椭球形区域，用作交会运行阶段的边界：飞行器在椭球之外属转移段，进入椭球内即为接近段，撤离时以退出椭球为界。进出该椭球因此标志接近阶段的起止\cite{drewienAlwaysNeverSafety2020,internationalRendezvousSystemInteroperability2019}。

交会对接互操作标准（IRSIS）术语表给出的具体定义沿用国际空间站传承文件 SSP 50808 附录 B：接近椭球为 $4 \times 2 \times 2$ km，中心取国际空间站质心，长轴沿 V-Bar 轴，即交会相对运动坐标系中沿目标轨道速度方向的轴向\cite{internationalRendezvousSystemInteroperability2019}。

## 在阶段划分中的作用

Sandia 国家实验室的 Always/Never 安全框架按接近椭球、安全球、禁入区三类边界划分 RPO 与在轨服务的运行阶段。六个阶段为转移（Transit）、接近（Approach）、对接（Docking）、服务与捕获（Service/Capture）、分离（Undocking）、撤离（Depart）。转移段在围绕空间物体的接近椭球外飞行，可包含调相。接近段在椭球与安全球内运动，最终逼近推进到米级接触。撤离段以退出接近椭球为阶段终点\cite{drewienAlwaysNeverSafety2020}。

椭球是三个边界中最外层的阶段边界，往内依次是半径 200 m 量级的[安全球](/glossary/navigation/keep-out-sphere/)与米级禁入区。安全球与禁入区可触发对接子段的起止，也用于确定对接前的中止安全距离\cite{drewienAlwaysNeverSafety2020}。

## 术语辨析

接近椭球与两个球形区域容易混淆：椭球（km 量级）是阶段边界，进出它切换运行阶段。逼近球（Approach Sphere, 1 km）与安全球（Keep-Out Sphere, 200 m）是 IRSIS 定义的受控球区，进入安全球须凭推进许可沿接近走廊进行。三者从外到内构成椭球外套球、球内套走廊的嵌套结构\cite{internationalRendezvousSystemInteroperability2019,drewienAlwaysNeverSafety2020}。

## 相关概念

- [交会对接互操作标准（IRSIS）](/glossary/navigation/rendezvous-interoperability-standard/)
- [安全球（Keep-Out Sphere, KOS）](/glossary/navigation/keep-out-sphere/)
- [近距离逼近（Close-Range Rendezvous）](/glossary/navigation/close-range-rendezvous/)
- [被动安全（Passive Safety）](/glossary/navigation/passive-safety/)

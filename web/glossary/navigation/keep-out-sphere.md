---
title: 安全球（Keep-Out Sphere, KOS）
description: 以目标航天器质心为球心、未经许可不得进入的安全区，交会对接互操作标准（IRSIS）基线半径 200 m，进入须经接近走廊并取得推进许可。
keywords: 安全球, Keep-Out Sphere, KOS, keep-out sphere, 禁入球, 交会球, 逼近球, 接近走廊, 撤离走廊, 被动安全, 交会对接, IRSIS, 轨迹安全
aliases:
  - Keep-Out Sphere
  - keep-out sphere
  - KOS
  - 安全球
author: 天疆说
date: 2026-12-05
lastUpdated: 2026-12-06
wechatShare:
  title: 安全球（Keep-Out Sphere, KOS）
  desc: 目标器周围的禁入安全区，IRSIS 基线半径 200 m，经接近走廊凭许可进入。
  image: /logo.png
og:
  title: 安全球（Keep-Out Sphere, KOS）详解 | 术语定义
  description: 以目标航天器质心为球心、未经许可不得进入的安全区，IRSIS 基线半径 200 m，进入须经接近走廊并取得推进许可。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 安全球（Keep-Out Sphere, KOS）详解 | 术语定义
  description: 目标器周围的禁入安全区，IRSIS 基线半径 200 m，经接近走廊凭许可进入。
  image: /logo.png
permalink: /glossary/navigation/keep-out-sphere/
related:
  - ref: navigation/rendezvous-interoperability-standard
    relation: related
  - ref: navigation/passive-safety
    relation: related
  - ref: navigation/close-range-rendezvous
    relation: related
  - ref: navigation/nrho-rendezvous-and-docking
    relation: related
  - ref: navigation/automatic-abort-corridor
    relation: related
  - ref: navigation/approach-ellipsoid
    relation: related
---

# 安全球（Keep-Out Sphere, KOS）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

安全球（Keep-Out Sphere, KOS）是交会对接互操作标准（IRSIS）在目标航天器周围定义的禁入安全区：以目标器质心为球心的球，基线半径 200 m。追踪航天器只能在获得推进许可（authority to proceed, ATP）后经接近走廊进入安全球，安全球内的绕飞同样沿事先分析并授权的预定义走廊进行\cite{internationalRendezvousSystemInteroperability2019}。

200 m 是标准的初始设计点，带待确认（TBC）标记，实际尺寸按追踪器能力与任务目标裁剪。接近走廊与撤离走廊以对接端口轴线为中心、张角 $\pm 10^\circ$，位于安全球内，是进出安全球的唯一受控通道\cite{internationalRendezvousSystemInteroperability2019}。

## 在交会安全区层级中的位置

IRSIS 按半径从大到小在目标器周围定义三个同心球。交会球（Rendezvous Sphere, RS）半径 10 km，用于判定交会入口决策。逼近球（Approach Sphere, AS）半径 1 km。安全球半径 200 m，是最内一层。三个球把交会末段分成逐级收缩的受控区段，尺寸都是带待确认标记的初始设计点，按追踪器能力与任务目标裁剪\cite{internationalRendezvousSystemInteroperability2019}。

## 与被动安全判据的关系

[被动安全](/glossary/navigation/passive-safety/)要求追踪器在任一计划机动失效后，24 h 自由漂移轨迹不进入逼近球与安全球。安全球在这里充当禁止集的内边界：追踪器失去控制后必须自然停留在安全球之外，不依赖故障后的规避机动。IRSIS 的轨迹安全条款把这一判据写入了接近起始之前的轨迹要求，24 h 时长同样带待确认标记\cite{internationalRendezvousSystemInteroperability2019}。

## 应用要点

安全球与走廊共同构成地月空间交会的轨迹安全骨架。Sandia 国家实验室的 Always/Never 安全框架用接近椭球、安全球与禁入区三类边界划分 RPO 与在轨服务的运行阶段。转移段指在围绕空间物体的接近椭球之外飞行，可包含调相。进入接近椭球后即转入接近段，随后的运动发生在接近椭球与安全球内，最终逼近推进到米级接触。报告插图中的接近椭球取 4 km × 2 km × 2 km，安全球半径 200 m\cite{drewienAlwaysNeverSafety2020}。按 IRSIS，进入安全球须凭推进许可（ATP）沿接近走廊进行\cite{internationalRendezvousSystemInteroperability2019}。Artemis 任务的 Gateway 补给交会按这一套区域与走廊设计轨迹，区域尺寸要按 NRHO 的相对动力学、构型与导航精度重新分析裁剪\cite{internationalRendezvousSystemInteroperability2019,nakamuraRendezvousTrajectoryDesign2023}。

## 相关概念

- [交会对接互操作标准（IRSIS）](/glossary/navigation/rendezvous-interoperability-standard/)
- [被动安全（Passive Safety）](/glossary/navigation/passive-safety/)
- [近距离逼近（Close-Range Rendezvous）](/glossary/navigation/close-range-rendezvous/)
- [近直线晕轨道交会对接（NRHO Rendezvous and Docking）](/glossary/navigation/nrho-rendezvous-and-docking/)
- [自动中止走廊（Automatic Abort Corridor, AAC）](/glossary/navigation/automatic-abort-corridor/)
- [接近椭球（Approach Ellipsoid, AE）](/glossary/navigation/approach-ellipsoid/)

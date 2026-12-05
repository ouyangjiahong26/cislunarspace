---
title: 自动中止走廊（Automatic Abort Corridor, AAC）
description: 自动模式下追踪器自主监测、越界即自动执行中止的走廊，交会对接互操作标准（IRSIS）初始上限 ±7.5°，是交会末段轨迹安全的自动把关边界。
keywords: 自动中止走廊, Automatic Abort Corridor, AAC, 中止走廊, 手动中止走廊, MAC, 中止, 轨迹安全, 交会对接, IRSIS, 蒙特卡洛
aliases:
  - Automatic Abort Corridor
  - AAC
  - 自动中止走廊
author: 天疆说
date: 2026-12-06
lastUpdated: 2026-12-06
wechatShare:
  title: 自动中止走廊（Automatic Abort Corridor, AAC）
  desc: 自动模式下越界即自动中止的走廊，IRSIS 初始上限 ±7.5°。
  image: /logo.png
og:
  title: 自动中止走廊（Automatic Abort Corridor, AAC）详解 | 术语定义
  description: 自动模式下追踪器自主监测、越界即自动执行中止的走廊，IRSIS 初始上限 ±7.5°，是交会末段轨迹安全的自动把关边界。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 自动中止走廊（Automatic Abort Corridor, AAC）详解 | 术语定义
  description: 自动模式下越界即自动中止的走廊，IRSIS 初始上限 ±7.5°。
  image: /logo.png
permalink: /glossary/navigation/automatic-abort-corridor/
related:
  - ref: navigation/rendezvous-interoperability-standard
    relation: related
  - ref: navigation/passive-safety
    relation: related
  - ref: navigation/nrho-rendezvous-and-docking
    relation: related
---

# 自动中止走廊（Automatic Abort Corridor, AAC）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

自动中止走廊（Automatic Abort Corridor, AAC）是交会对接互操作标准（IRSIS）定义的中止走廊之一：追踪航天器以自动模式飞行时，自主监测这条预定义走廊，一旦感知越界即自动执行中止\cite{internationalRendezvousSystemInteroperability2019}。走廊的初始上限取 $\pm 7.5^\circ$，在基线中带待确认（TBC）标记，后续按蒙特卡洛分析加 3 倍方差轨迹散布细化，取值是带安全裕度的分析空间边界，兼顾目标器安全与任务成功\cite{internationalRendezvousSystemInteroperability2019}。

中止指令把追踪器置于 24 h 安全自由漂移轨迹，该 24 h 时长在基线中带待确认标记。IRSIS 要求追踪器具备执行三类中止指令的能力：机载系统自动发出的、乘员发起的、以及来自目标器乘员或地面控制的外部指令\cite{internationalRendezvousSystemInteroperability2019}。

## 与手动中止走廊的关系

与 AAC 并列的是手动中止走廊（Manual Abort Corridor, MAC）：由任一方航天器乘员或地面操作人员监测，观测到越界时由人执行中止。MAC 初始尺寸为 $\pm 10^\circ$，同样带待确认标记。MAC 必须大于 AAC 并留出监视误差（相机指向误差、姿态误差等）的余量，又要小于监视能力（相机视场），三者构成 AAC 最小、MAC 居中、视场最大的嵌套关系\cite{internationalRendezvousSystemInteroperability2019}。

## 设计动机

走廊尺寸标准化的动机来自国际空间站交会经验：各追踪飞行器的中止走廊各不相同、分别写在各自的接口控制文件里，乘员与地面人员需要分别训练与核对。IRSIS 把走廊定义标准化，以减轻乘员负担。具体尺寸仍按各飞行器动力学、系统能力与环境裁剪\cite{internationalRendezvousSystemInteroperability2019}。

## 相关概念

- [交会对接互操作标准（IRSIS）](/glossary/navigation/rendezvous-interoperability-standard/)
- [被动安全（Passive Safety）](/glossary/navigation/passive-safety/)
- [近直线晕轨道交会对接（NRHO Rendezvous and Docking）](/glossary/navigation/nrho-rendezvous-and-docking/)
- [安全球（Keep-Out Sphere, KOS）](/glossary/navigation/keep-out-sphere/)

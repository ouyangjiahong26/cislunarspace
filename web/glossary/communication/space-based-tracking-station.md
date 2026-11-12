---
title: 天基测控站（Space-based Tracking Station）
description: 部署在轨道上、为其他航天器提供跟踪测轨、遥测与指令传输的测控节点。可建在中继卫星、低轨卫星或地月平动点轨道卫星上，为地月空间航天器补充地面测控网覆盖不到的弧段，支持定轨、时间同步与目标编目。
keywords: 天基测控站, 天基跟踪站, Space-based Tracking Station, 天基测控, 中继卫星, 星间测量链路, 测控覆盖
author: 天疆说
date: 2026-11-12
lastUpdated: 2026-11-12
wechatShare:
  title: 天基测控站（Space-based Tracking Station）
  desc: 轨道平台承担跟踪测轨、遥测与指令传输的测控节点。
  image: /logo.png
og:
  title: 天基测控站详解 | 术语定义
  description: 部署在轨道上、为其他航天器提供跟踪测轨、遥测与指令传输的测控节点。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 天基测控站详解 | 术语定义
  description: 部署在轨道上、为其他航天器提供跟踪测轨、遥测与指令传输的测控节点。
  image: /logo.png
permalink: /glossary/communication/space-based-tracking-station/
aliases:
  - Space-based Tracking Station
  - 天基跟踪站
related:
  - ref: communication/relay-communication
    relation: related
  - ref: communication/l2-point-relay-communication
    relation: related
  - ref: navigation/aod
    relation: related
  - ref: observation/dynamics-based-statistical-orbit-determination
    relation: related
  - ref: communication/deep-space-network
    relation: related
---

# 天基测控站（Space-based Tracking Station）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

部署在轨道上、为其他航天器提供跟踪测轨、遥测与指令传输的测控节点，通常由一颗卫星或一组卫星构成。它把测控设备从地面搬到空间平台，使测控链路不再受地球曲率、大气衰减与地面站布站位置的限制。英文名称 Space-based Tracking Station 强调跟踪测量职能，中文名称中的测控同时涵盖遥测与指令传输\cite{LiYanHuaTianJiCeKongXiTongYingYongFaZhanQuShiTanTao2012}。

## 物理机制与工程价值

天基测控站的平台可以是地球静止轨道上的中继卫星，也可以是低地球轨道卫星，还可以是地月平动点轨道或远距离逆行轨道、近直线晕轨道等周期轨道上的卫星。中继卫星通过天地链路转发测控信号，多颗中继卫星组网后可覆盖近地轨道航天器的绝大部分弧段。低轨平台作为天基测控站时，先接收 GNSS 导航信号完成自身实时定轨与授时，再与地月空间航天器建立星间测距链路，用自身高精度状态解算目标轨道\cite{jinghuiSpacebasedOrbitDetermination2023}。平动点轨道平台可同时服务月球背面与地月空间目标，并可把星间链路与 X 射线脉冲星计时等观测联合起来完成自主时间同步\cite{tengAutonomousTimeSynchronization2025}。

相对地面站，天基测控站的测量链路不经过大气层，不受对流层延迟与电离层扰动影响，对地月空间目标的不可见间隔更短，测量几何变化更快，有利于提高定轨的收敛速度与精度。多颗天基测控站组网后，可对非合作目标开展天基光学观测与动态统计定轨，用于地月空间目标编目与态势监视\cite{chenResearchObservationMechanism2025}。天基测控系统的发展方向包括抗干扰抗截获、更高码速率传输与多用户网络化\cite{LiYanHuaTianJiCeKongXiTongYingYongFaZhanQuShiTanTao2012}。

## 在地月空间任务中的用法

月球背面着陆任务依赖部署在地月 L2 点附近的中继卫星作为天基测控站，为着陆器与巡视器提供对地测控与数据转发，嫦娥四号任务即由鹊桥一号中继星承担这一角色\cite{WuWeiRenChangE4HaoYueQiuBeiMianRuanZhaoLuRenWuSheJi2017}。在载人登月与月球科研站任务规划中，天基测控站用于补齐地面深空测控网在月球背面的覆盖空隙，并为月面设施与环月飞行器提供连续链路。

低轨天基测控站可为地月空间航天器提供快速定轨与时间同步，平动点平台可承担导航星座的自主时间同步，远距离逆行轨道与近直线晕轨道平台可承担地月空间目标编目。三类平台按任务覆盖需求组合，构成天地一体的测控网络。

## 相关概念

- [中继通信（Relay Communication）](/glossary/communication/relay-communication/)
- [L2点中继通信（L2 Point Relay Communication）](/glossary/communication/l2-point-relay-communication/)
- [自主定轨（Autonomous Orbit Determination）](/glossary/navigation/aod/)
- [动力学统计定轨（Dynamics-Based Statistical Orbit Determination）](/glossary/observation/dynamics-based-statistical-orbit-determination/)
- [深空网络（Deep Space Network）](/glossary/communication/deep-space-network/)

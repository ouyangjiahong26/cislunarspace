---
title: 地月空间（Cislunar Space）
description: 地球空间与月球空间重叠的区域，工程上大致对应地球静止轨道高度以外延伸到月球以远的空域，是连接地球与太阳系深空的转移走廊所在区域。
keywords: 地月空间, Cislunar Space, cislunar space, Earth-Moon Space, 地月空间范围, 地球空间, 月球空间, 地月转移走廊, 希尔球, 空间划分
aliases:
  - Cislunar Space
  - cislunar space
  - Earth-Moon Space
  - 地月空间
author: 天疆说
date: 2026-12-05
lastUpdated: 2026-12-05
wechatShare:
  title: 地月空间（Cislunar Space）
  desc: 地球空间与月球空间重叠的区域，连接地球与深空的转移走廊。
  image: /logo.png
og:
  title: 地月空间（Cislunar Space）详解 | 术语定义
  description: 地球空间与月球空间重叠的区域，工程上大致对应地球静止轨道高度以外延伸到月球以远的空域。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 地月空间（Cislunar Space）详解 | 术语定义
  description: 地球空间与月球空间重叠的区域，连接地球与深空的转移走廊。
  image: /logo.png
permalink: /glossary/fundamentals/cislunar-space/
related:
  - ref: fundamentals/multi-body-dynamical-environment
    relation: related
  - ref: dynamics/foundations/cislunar-transfer-design-elements
    relation: related
  - ref: orbits/cislunar-periodic-orbit
    relation: related
---

# 地月空间（Cislunar Space）

> 本文作者：天疆说
>
> 本站地址：[https://cislunarspace.cn](https://cislunarspace.cn)

## 定义

地月空间（Cislunar Space）指地球空间与月球空间重叠的区域。地球空间是地球引力作用的空间范围，以地球静止轨道高度（约 35 786 km）为界分为近地空间与远地空间。月球空间是月球引力作用的空间范围，以距月球中心 80 000 km 为界分为近月空间与远月空间。两个划分点都是文献约定的量度基准，两个空间之间没有天然的物理分界线。

英文文献中该区域的通行名称是 Cislunar Space，部分文献也写作 Earth-Moon Space，本站采用前者。

## 范围与尺度

重叠形成的地月空间在工程上通常对应远地空间与月球空间，大致从地球静止轨道高度以外延伸到月球以远。连接两者的地月转移走廊与流形通道贯穿其中。范围描述只是定位参考，不同文献对外边界的口径不一：有把外边界延展到地球希尔球（距地心约 150 万公里）以覆盖日地平动点附近任务环境的说法。

尺度上，地球静止轨道半径约 42 164 km，地月平均距离约 384 402 km（约 9.12 倍地球静止轨道半径）\cite{holzingerPrimerCislunarSpace2021}。地月空间是一个远大于地球静止轨道包络的三维体积，一些地月转移轨迹还会延伸到月球以远、超过 150 万公里（约 35 倍地球静止轨道半径）的距离\cite{holzingerPrimerCislunarSpace2021}。

## 动力学环境

地月空间中的航天器同时受地球、月球、太阳引力作用，处于限制性三体乃至四体动力学环境，无法用经典二体开普勒轨道长期描述。平动点附近的[周期轨道](/glossary/orbits/cislunar-periodic-orbit/)（NRHO、Halo、DRO 等）与低能转移走廊是该区域的典型轨道形态，轨迹在旋转系中重复或在族与准周期邻域中有界漂移\cite{holzingerPrimerCislunarSpace2021}。

这片区域也是深空任务的中转通道：依托平动点与低能转移走廊，航天器可以较小的速度增量在地月各轨道之间转移。地月空间域感知、通信中继、在轨服务等活动都以对这一区域的理解为前提。

## 相关概念

- [多体动力学环境（Multi-Body Dynamical Environment）](/glossary/fundamentals/multi-body-dynamical-environment/)
- [地月转移轨道设计要素（Cislunar Transfer Design Elements）](/glossary/dynamics/foundations/cislunar-transfer-design-elements/)
- [地月周期轨道（Cislunar Periodic Orbit）](/glossary/orbits/cislunar-periodic-orbit/)
- [月球会合共振（Lunar Synodic Resonance, LSR）](/glossary/dynamics/libration-point-orbits/lsr/)

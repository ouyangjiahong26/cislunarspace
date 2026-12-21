---
title: 月球中继通信卫星架构
description: 由多颗运行在地月平动点轨道上的卫星组成的通信网络，旨在为月球南极提供持续通信覆盖。
keywords: 月球中继通信卫星架构, Lunar Relay Communication Satellite Architecture, 通信, 信号, 链路
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 月球中继通信卫星架构
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 月球中继通信卫星架构详解 | 术语定义
  description: 由多颗运行在地月平动点轨道上的卫星组成的通信网络，旨在为月球南极提供持续通信覆盖。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 月球中继通信卫星架构详解 | 术语定义
  description: 由多颗运行在地月平动点轨道上的卫星组成的通信网络，旨在为月球南极提供持续通信覆盖。
  image: /logo.png
permalink: /glossary/communication/lunar-relay-communication-satellite-architecture/
---

# 月球中继通信卫星架构

## 定义

月球中继通信卫星架构是由多颗运行在地月平动点轨道上的卫星组成的通信网络，旨在为月球南极提供持续通信覆盖。

## 物理机制与工程价值

月球南极位于从地球看去的月球边缘附近，极区深坑内的着陆点和巡视器受地形遮挡，往往看不到地球，地球轨道上的单颗中继星也难以长期覆盖。地月 L2 点附近的 Halo 或 Lissajous 轨道把中继星悬挂在月球背面一侧，使其同时看见月背和南极边缘区域以及地球，因而成为中继星座的基本轨道族。轨道振幅决定中继星能偏离地月连线多远，既要避开地球方向与太阳方向重合造成的干扰，又要保证对南极的仰角。单颗 L2 中继星对南极的覆盖存在间隙，因此架构上用多颗卫星在不同振幅或不同相位的轨道上互补，或把平动点轨道与大椭圆冻结轨道组合，以提高可用度并降低信息年龄 \cite{zhangDevelopmentProspectChinese2021,yuanAgeCislunarCommunication2024}。

架构设计要确定卫星数量、轨道族与振幅、相位、星间链路与星地链路的分配、数据率和可用度指标。链路预算以自由空间传播损耗为主，距离随轨道相位变化，天线波束宽度要覆盖整个服务区。为月球南极区域设计保证连续通信的轨道基础设施是这类架构的直接目标 \cite{trabacchinDesignOrbitalInfrastructure2025}，地月 L2 中继星的轨道分析与设计给出了振幅、相位和保持策略的具体做法 \cite{GaoShanDiYueLaGeLangRiL2DianZhongJiXingGuiDaoFenXiYuSheJi2017}。平动点轨道在月球探测中可作为长期停泊点和中继平台，中继星入轨依靠低能或低推力转移 \cite{ozimekLowthrustTransfersEarthmoon2010}。

## 相关概念

- 自由空间传播损耗（Free-space Propagation Loss）
- 调度策略（Scheduling Strategy）
- [地月Halo中继路径（Earth-Halo-Moon Relay Path, EHM Path）](/glossary/communication/ehm/)
- [月球背面通信（Far Side Communication）](/glossary/communication/far-side-communication/)
- [L2点中继通信（L2 Point Relay Communication）](/glossary/communication/l2-point-relay-communication/)
- [异构中继星座（Heterogeneous Relay Constellation）](/glossary/communication/heterogeneous-relay-constellation/)
- [月球通信中继（Lunar Communications Relay）](/glossary/communication/lunar-communications-relay/)

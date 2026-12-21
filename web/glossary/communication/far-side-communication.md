---
title: 月球背面通信（Far Side Communication）
description: 通过地月L2晕轨道中继卫星实现月球背面与地球之间的直接通信。
keywords: 月球背面通信, Far Side Communication, 通信, 星间链路, 导航信号
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 月球背面通信（Far Side Communication）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 月球背面通信详解 | 术语定义
  description: 通过地月L2晕轨道中继卫星实现月球背面与地球之间的直接通信。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 月球背面通信详解 | 术语定义
  description: 通过地月L2晕轨道中继卫星实现月球背面与地球之间的直接通信。
  image: /logo.png
permalink: /glossary/communication/far-side-communication/
---

# 月球背面通信（Far Side Communication）

## 定义

月球背面通信是通过地月 L2 点晕轨道中继卫星实现月球背面与地球之间的通信：月球背面永远背对地球，地面站无法直接可见，必须由位于月球背面一侧的中继卫星转发 \cite{WuWeiRenChangE4HaoYueQiuBeiMianRuanZhaoLuRenWuSheJi2017}。

## 物理机制与工程价值

月球被地球潮汐锁定，背面永远不会朝向地球。无线电波沿直线传播，月球本体把背面与地球之间的视线完全遮挡，地面测控站对背面着陆器和巡视器既看不到也测不到。解决办法是把中继卫星放在地月连线的延长线上、月球背面一侧的地月 L2 点附近：卫星在那里同时看到月面背面与地球，把着陆器的信号放大后转发回地面。选用晕轨道而不是停留在 L2 点本身，一是因为 L2 点不稳定、无法定点停留，二是晕轨道的振幅让卫星偏离地月连线，避免太阳靠近地球方向时对星地链路的干扰。轨道保持不可缺少，否则卫星会沿不稳定方向漂走。

链路结构一般是着陆器到中继星、中继星到地面站的弯管转发，也可以在星上解调后再转发。中继星同时提供测量：它的多普勒和测距可用于月球背面目标的定位，形成弯管导航 \cite{LeiWenYingDiYueL2ZhongJiXingDanXingDuoYuanZhuanFaYueQiuBeiMianWanGuanDaoHang2020}。嫦娥四号任务在月球背面软着陆，依靠鹊桥中继星实现与地球的通信，其任务设计给出了中继星轨道与链路的整体方案 \cite{WuWeiRenChangE4HaoYueQiuBeiMianRuanZhaoLuRenWuSheJi2017,Wang2020}。工程上要权衡覆盖占空比、链路预算、天线指向、日凌中断和中继星的寿命。中国月球中继通信卫星的发展与展望把这一技术扩展到通信、导航与测量综合的星座 \cite{zhangDevelopmentProspectChinese2021}。

## 相关概念

- 波束张角（Beam Width Angle）
- 星间链路（Inter-Satellite Link）
- 信息年龄（Age of Information）
- 牛顿万有引力定律（Newton's Law of Gravitation）
- [月球中继通信卫星架构（Lunar Relay Communication Satellite Architecture）](/glossary/communication/lunar-relay-communication-satellite-architecture/)
- [L2点中继通信（L2 Point Relay Communication）](/glossary/communication/l2-point-relay-communication/)
- [嫦娥四号（Chang'e 4）](/glossary/programs/change-4/)

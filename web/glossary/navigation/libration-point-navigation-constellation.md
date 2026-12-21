---
title: 平动点导航星座（Libration Point Navigation Constellation）
description: 将多颗导航卫星部署在地月平动点轨道（如L3、L4、L5的Lyapunov或Vertical轨道）和DRO上，利用星间链路测距和引力不对称性实现自主定轨，以少量卫星覆盖整个地月空间的导航系统。
keywords: 平动点导航星座, Libration Point Navigation Constellation, 自主导航, 星间测距, 轨道确定
author: 天疆说
date: 2026-07-31
lastUpdated: 2026-12-22
wechatShare:
  title: 平动点导航星座（Libration Point Navigation Constellation）
  desc: 地月空间研究前沿、术语定义与工具资源一站式学习。
  image: /logo.png
og:
  title: 平动点导航星座详解 | 术语定义
  description: 将多颗导航卫星部署在地月平动点轨道（如L3、L4、L5的Lyapunov或Vertical轨道）和DRO上，利用星间链路测距和引力不对称性实现自主定轨，以少量卫星覆盖整个地月空间的导航系统。
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: 平动点导航星座详解 | 术语定义
  description: 将多颗导航卫星部署在地月平动点轨道（如L3、L4、L5的Lyapunov或Vertical轨道）和DRO上，利用星间链路测距和引力不对称性实现自主定轨，以少量卫星覆盖整个地月空间的导航系统。
  image: /logo.png
permalink: /glossary/navigation/libration-point-navigation-constellation/
---

# 平动点导航星座（Libration Point Navigation Constellation）

## 定义

平动点导航星座是把多颗导航卫星部署在地月平动点轨道（例如 L3、L4、L5 附近的 Lyapunov 轨道或垂直轨道）和远距离逆行轨道上，利用星间链路测距和引力不对称性实现自主定轨，以少量卫星覆盖整个地月空间的导航系统 \cite{liuNovelAutonomousNavigation2024}。

## 物理机制与工程价值

平动点导航星座的核心是选长期稳定、不需要轨道保持的轨道作为导航星平台：三角平动点附近的动力学替代轨道和 DRO 在完整力模型下都具有长期稳定性，卫星入轨后可长期运行，星座构型不漂移。定轨依靠星间链路的距离数据：各导航星之间互相测距，星上滤波器以完整力模型为动力学约束，联合估计所有导航星的轨道。由于不同平动点轨道和 DRO 之间的动力学差异，星间距离的变化与绝对位置一一对应，相对测量得以转化为绝对轨道，且不依赖地面测控。以地月转移轨道用户为例的仿真表明，在星间测距误差从米级到百米级的条件下，定轨精度可以达到观测数据水平，验证了星座的导航能力 \cite{liuNovelAutonomousNavigation2024}。工程上平动点轨道距地球和月球都远，信号弱、几何精度衰减因子大，需要与近月轨道或地球导航星座联合。星座的概要设计需要从轨道选择、空间覆盖、精度衰减因子和信号传输等方面综合评估 \cite{MengYunHeDiYuePingDongDianDaoHangXingZuoDeGaiYaoSheJiYuXingNengFenXi2014a}。地月空间平动点导航星座的设计与性能研究则进一步分析了多类平动点轨道组合下的定轨与授时性能 \cite{JinShouCongDiYueKongJianPingDongDianDaoHangXingZuoSheJiYuXingNengYanJiu2025}。

## 相关概念

- 链路自主行星际卫星轨道导航（Linked, Autonomous, Interplanetary Satellite Orbit Navigation, LiAISON）
- 自由空间损耗（Free Space Loss）
- 绕飞段（Flyby Phase）
- 求和线性组合（Sum Linear Combination）
- [联络导航（Liaison Navigation）](/glossary/navigation/liaison-navigation/)
- [地月拉格朗日点导航（Libration Point Navigation）](/glossary/navigation/libration-point-navigation/)
- [远距离逆行轨道（Distant Retrograde Orbit, DRO）](/glossary/orbits/distant-retrograde-orbit-dro/)
- [三角平动点（Triangular Libration Point）](/glossary/dynamics/libration-point-orbits/triangular-libration-point/)
- [垂直Lyapunov轨道族（Vertical Lyapunov Orbit）](/glossary/dynamics/libration-point-orbits/vertical-lyapunov-orbit/)
